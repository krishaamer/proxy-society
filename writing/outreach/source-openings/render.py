#!/usr/bin/env python3
"""Render and check the source-led opening edition using the two canonical JSON files."""

import argparse
from collections import Counter, defaultdict
import csv
import html
import io
import json
import os
from pathlib import Path
import re
import sys
from urllib.parse import quote, urlsplit


HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
DRAFTS = HERE / "drafts.json"
RESEARCH = ROOT / "research/phd-contact-map/opening-revisions"
EXPECTED_VARIANTS = 690


def require(condition, message):
    if not condition:
        raise ValueError(message)


def text(value):
    if value is None:
        return ""
    if isinstance(value, (dict, list)):
        return json.dumps(value, ensure_ascii=False, sort_keys=True)
    return str(value)


def table(value):
    return text(value).replace("|", "\\|").replace("\n", " ")


def markdown(lines):
    return "\n".join(text(line).rstrip() for line in lines).rstrip() + "\n"


def local_file(value, label):
    require(isinstance(value, str) and value, f"Missing {label}")
    path = (ROOT / value).resolve()
    require(path.is_relative_to(ROOT), f"{label} must be inside the repository: {value}")
    require(path.is_file(), f"Missing {label}: {value}")
    return path


def link(path, directory, anchor=""):
    relative = Path(os.path.relpath(path, directory)).as_posix()
    return quote(relative, safe="/-._~") + ("#" + quote(anchor, safe="-._~") if anchor else "")


def public_url(value, label):
    require(isinstance(value, str) and urlsplit(value).scheme in ("http", "https")
            and bool(urlsplit(value).netloc), f"Invalid public URL for {label}: {value!r}")


def validate(drafts, research):
    metadata, records = drafts["metadata"], drafts["records"]
    source_metadata, sources = research["metadata"], research["records"]
    require(metadata["record_count"] == len(records) == EXPECTED_VARIANTS,
            f"Expected {EXPECTED_VARIANTS} draft variants")
    require(source_metadata["record_count"] == len(sources), "Research record count differs")
    require(source_metadata["variant_count"] == EXPECTED_VARIANTS, "Research variant count differs")
    for key in ("prepared_on", "timezone", "status", "provenance"):
        require(bool(metadata.get(key)), f"Missing draft metadata {key}")
    require(bool(source_metadata.get("prepared_on")) and bool(source_metadata.get("provenance")),
            "Missing research preparation date or provenance")
    source_path = local_file(metadata["research_source"], "research source")
    require(source_path == RESEARCH / "records.json", "Unexpected opening research source")
    actual_counts = dict(Counter(record["cohort"] for record in records))
    require(metadata["cohort_counts"] == actual_counts, "Draft cohort_counts differ from records")
    by_id, variants = {}, {}
    for source in sources:
        identity = source["id"]
        require(identity and identity not in by_id, f"Duplicate or empty research ID: {identity}")
        by_id[identity] = source
        require(source.get("name") and source.get("variants"), f"Empty research record: {identity}")
        evidence, discovery = source["source"], source["contact_discovery"]
        for key in ("url", "title", "type", "checked_on", "verification_status", "evidence", "retrieval_limit"):
            require(bool(evidence.get(key)), f"Missing {key} in research source {identity}")
        require("published_date" in evidence, f"Missing published_date field: {identity}")
        public_url(evidence["url"], identity)
        public_url(discovery["url"], f"{identity} contact discovery")
        require(discovery.get("description") and discovery.get("verification_status"),
                f"Missing contact discovery details: {identity}")
        for variant in source["variants"]:
            variant_id = variant["variant_id"]
            require(variant_id and variant_id not in variants, f"Duplicate source variant: {variant_id}")
            require(variant.get("opening"), f"Missing researched opening: {variant_id}")
            variants[variant_id] = (identity, variant)
        quotation = source.get("quote")
        if quotation is not None:
            for key in ("text", "speaker", "attribution", "source_url"):
                require(bool(quotation.get(key)), f"Missing quotation {key}: {identity}")
            require(len(quotation["text"].split()) < 20, f"Quotation is 20 words or longer: {identity}")
            public_url(quotation["source_url"], f"{identity} quotation")
            require(any(quotation["text"] in variant["opening"] for variant in source["variants"]),
                    f"Quotation absent from linked openings: {identity}")
    require(len(variants) == EXPECTED_VARIANTS, "Research variant total differs")
    draft_ids, anchors = set(), set()
    for record in records:
        variant_id = record["id"]
        require(variant_id not in draft_ids, f"Duplicate draft variant: {variant_id}")
        draft_ids.add(variant_id)
        cohort, lead = record["cohort"], record["lead_id"]
        require(re.fullmatch(r"[a-zA-Z0-9_-]+", cohort), f"Unsafe cohort filename: {cohort}")
        require(isinstance(lead, str) and lead and not any(c in lead for c in '\n\r\"<>'),
                f"Invalid lead anchor: {lead!r}")
        require((cohort, lead) not in anchors, f"Duplicate anchor in {cohort}: {lead}")
        anchors.add((cohort, lead))
        require(variant_id == f"{cohort}:{lead}", f"Draft ID differs from cohort and lead: {variant_id}")
        require(variant_id in variants, f"Missing opening research: {variant_id}")
        research_id, variant = variants[variant_id]
        require(record["research_id"] == research_id, f"Research linkage differs: {variant_id}")
        require(record["opening"] == variant["opening"], f"Opening linkage differs: {variant_id}")
        body = record["body"]
        require(isinstance(body, str) and body.strip(), f"Empty draft body: {variant_id}")
        require(record["body_word_count"] == len(body.split()), f"Body word count differs: {variant_id}")
        require(record["opening"] in body, f"New opening absent verbatim: {variant_id}")
        require("—" not in record["opening"], f"Em dash in new opening: {variant_id}")
        require(not record.get("first_ask") or record["first_ask"] in body,
                f"Original first ask absent verbatim: {variant_id}")
        require(record["delivery_status"] == "Not sent" and record["attachments"] == [],
                f"Draft must remain unsent without attachments: {variant_id}")
        require(bool(record.get("source_checked_on")) and bool(record.get("opening_checked_on")),
                f"Missing separate source/opening dates: {variant_id}")
        require("source_review_hold" in record, f"Missing source-review hold field: {variant_id}")
        require(re.fullmatch(r"[0-9a-f]{64}", record["original_body_sha256"]),
                f"Invalid original body SHA-256: {variant_id}")
        local_file(record["source_path"], f"{variant_id} original source")
        local_file(record["original_draft_path"], f"{variant_id} original draft")
    require(draft_ids == set(variants), "Draft and research variant IDs differ")
    return by_id


def csv_text(records, columns):
    stream = io.StringIO(newline="")
    writer = csv.DictWriter(stream, fieldnames=columns, lineterminator="\n")
    writer.writeheader()
    for record in records:
        writer.writerow({key: text(record.get(key)) for key in columns})
    return stream.getvalue()


def hold(value):
    return text(value) if value else "None recorded."


def channel(record):
    kind = record["kind"].lower()
    if "admissions" in kind and "discussion" in kind:
        return "Future admissions discussion only if invited; any published email below is reference information."
    if "session" in kind and "question" in kind:
        return "Question for an appropriate general session; any published address below is reference information."
    if "form" in kind:
        return "Published contact form; retain all process/materials holds and review the actual fields before use."
    if "telephone" in kind or "phone" in kind:
        return "Telephone routing script; use the published telephone route and retain any routing hold."
    return "Prepared correspondence using the recorded route; resolve its holds before use."


def letter_channel(record):
    """Keep the actual route readable without repeating the full audit block."""
    kind = record["kind"].lower()
    notes = text(record.get("route_notes")).lower()
    status = record["route_status"].lower()
    context = " ".join((kind, status, notes))
    contact = record.get("contact_url") or "route review required"
    if "admissions" in kind and "discussion" in kind:
        return "Future admissions discussion if invited; published email is reference only."
    if ("session" in kind and "question" in kind) or "admissions-process hold" in notes:
        return f"Official general-session/application process: {contact}"
    if "form" in kind or "admissions enquiries use form" in status:
        return f"Contact form: {contact}"
    if "telephone" in kind or "phone" in kind:
        return f"Telephone routing: {record.get('telephone') or contact}"
    if record.get("email"):
        shared = bool(re.search(r"\bshared\b|general (?:office|studio|mailbox)|office route", context))
        label = "Shared office/organisation route" if shared else "Email"
        return f"{label}: {record['email']}"
    return f"Published webpage/contact route: {contact}; enquiry channel needs review."


def original_hold(record):
    if re.search(r"\bhold\b", record["route_status"], re.I):
        return record["route_status"]
    notes = record.get("route_notes") or []
    if not isinstance(notes, list):
        notes = [notes]
    for note in notes:
        if re.search(r"\bhold\b", text(note), re.I):
            return re.split(r"(?<=[.!?])\s+", text(note), maxsplit=1)[0]
    return ""


def common_boundary(metadata):
    return [
        f"Prepared **{metadata['prepared_on']}**, {metadata['timezone']}. **All {EXPECTED_VARIANTS} texts are unsent; attachments: none.**",
        "",
        "This is the current edition for first-contact openings only. Proposed studies remain proposed. Original research/source dates are shown separately from the opening review date. The original drafts remain dated copies; Toronto portfolio v3 remains current separately.",
        "",
        "Counts describe draft variants and research identity labels, not deduplicated people. A public source or address does not establish current supervision capacity, funding, admission, a relationship, site access or willingness to collaborate. No messages, forms or applications have been submitted.",
    ]


def render(drafts, research):
    by_research = validate(drafts, research)
    metadata, records = drafts["metadata"], drafts["records"]
    cohorts = defaultdict(list)
    for record in records:
        cohorts[record["cohort"]].append(record)
    cohorts = dict(sorted(cohorts.items()))
    output = {}
    intro = common_boundary(metadata)
    readme = ["# Source-led first-contact openings", ""] + intro + ["", text(metadata["provenance"]), "",
        "Choose the appropriate city, event or general version for a recipient, and coordinate approaches through shared offices using the original cohort notes.", "",
        "[Canonical drafts](drafts.json) · [CSV with full bodies](drafts.csv) · "
        f"[Evidence and contact-route audit]({link(RESEARCH / 'README.md', HERE)})", "",
        "| Cohort | Unsent draft variants | Full letters | Source audit |",
        "| --- | ---: | --- | --- |"]
    source_readme = ["# First-contact opening source audit", ""] + intro + ["",
        text(research["metadata"]["provenance"]), "",
        f"The canonical research file contains **{len(research['records'])} identity labels** linked to **{EXPECTED_VARIANTS} draft variants**. Labels may combine or repeat people and institutional routes; this is not a count of distinct people.", "",
        f"[Canonical research](records.json) · [One row per draft variant](records.csv) · [Prepared full letters]({link(HERE / 'README.md', RESEARCH)})", "",
        "Published evidence is separate from each draft’s proposed connection and question. Verification status is preserved verbatim, including blocked, indexed, historical and partial retrieval. A checked-on date can record an attempted review; it does not turn an unavailable page into verified evidence.", "",
        "| Cohort | Draft variants | Source audit | Full letters |", "| --- | ---: | --- | --- |"]
    audit_rows = []
    for cohort, subset in cohorts.items():
        draft_path, audit_path = HERE / f"{cohort}.md", RESEARCH / f"{cohort}.md"
        readme.append(f"| {table(cohort)} | {len(subset)} | [Letters]({cohort}.md) | [Audit]({link(audit_path, HERE)}) |")
        source_readme.append(f"| {table(cohort)} | {len(subset)} | [Audit]({cohort}.md) | [Letters]({link(draft_path, RESEARCH)}) |")
        bundle_intro = [
            f"Prepared **{metadata['prepared_on']}**, {metadata['timezone']}. "
            f"**{len(subset)} {cohort} draft variants in this bundle; {EXPECTED_VARIANTS} across the whole edition. "
            "All are unsent; attachments: none.**", "",
        ] + intro[2:]
        letters = [f"# {cohort} — revised openings and full prepared texts", ""] + bundle_intro + ["",
            f"[Edition index](README.md) · [Source audit]({link(audit_path, HERE)})", ""]
        audit = [f"# {cohort} — opening sources and interpretation limits", ""] + intro + ["",
            f"[Research index](README.md) · [Full prepared texts]({link(draft_path, RESEARCH)})", ""]
        for record in subset:
            lead = record["lead_id"]
            source = by_research[record["research_id"]]
            evidence, discovery = source["source"], source["contact_discovery"]
            variant = next(v for v in source["variants"] if v["variant_id"] == record["id"])
            anchor = f'<a id="{html.escape(lead, quote=True)}"></a>'
            source_link = link(audit_path, HERE, lead)
            original_link = link(ROOT / record["original_draft_path"], HERE)
            original_source_link = link(ROOT / record["source_path"], HERE)
            letters += [anchor, "", f"## {record['name']}", "",
                f"**To / channel:** {letter_channel(record)}", "",
                f"**Subject:** {record['subject']}", ""]
            route_hold = original_hold(record)
            if route_hold:
                letters += [f"**Original hold:** {route_hold}", ""]
            letters += [record["body"], ""]
            if record.get("compact_form_body"):
                letters += ["### Optional compact form wording", "", record["compact_form_body"], "",
                    "This wording retains the form channel and its holds; it is not a submission.", ""]
            letters += [f"[Opening evidence and limits]({source_link}) · [Original dated draft]({original_link}) · [Original source record]({original_source_link})", "",
            ]
            if record["source_review_hold"]:
                letters += [f"**Source-review hold:** Required before use; [review the recorded limits]({source_link}).", ""]
            audit += [anchor, "", f"## {record['name']}", "",
                f"**Draft variant:** {record['id']} · **Research identity label:** {source['id']}", "",
                "### Published evidence", "",
                f"**Source:** [{evidence['title']}]({evidence['url']})", "",
                f"**Exact public source URL:** {evidence['url']}", "",
                f"**Type:** {evidence['type']} · **Published date:** {evidence.get('published_date') or 'Not stated.'}", "",
                f"**Opening-source checked on:** {evidence['checked_on']} · **Verification status:** {evidence['verification_status']}", "",
                text(evidence["evidence"]), "", f"**Retrieval/interpretation limits:** {evidence['retrieval_limit']}", "",
                "### Contact discovery and channel", "",
                f"**Exact public contact-discovery URL:** {discovery['url']}", "",
                text(discovery["description"]), "", f"**Route-source verification:** {discovery['verification_status']}", "",
                f"**Actual draft kind/channel:** {record['kind']}. {channel(record)}", "",
                f"**Published route:** email {record.get('email') or 'none recorded'}; telephone {record.get('telephone') or 'none recorded'}; contact URL {record.get('contact_url') or 'none recorded'}.", "",
                f"**Original route status:** {record['route_status']}", "", f"**Original route notes:** {hold(record.get('route_notes'))}", "",
                f"**New source-review hold:** {hold(record['source_review_hold'])}", "",
                f"**Original source checked on:** {record['source_checked_on']} · **Opening checked on:** {record['opening_checked_on']}", "",
                "### Proposed relevance and wording", "",
                "The following connection is a draft interpretation for a proposed study. It does not establish interest, supervision fit or an agreed collaboration.", "", record["opening"], ""]
            if record.get("first_ask"):
                audit += ["**Retained question for the recipient:**", "", record["first_ask"], ""]
            quotation = source.get("quote")
            if quotation and quotation["text"] in record["opening"]:
                audit += ["**Quotation used in this opening:**", "", "> " + quotation["text"], "",
                    f"**Speaker/author:** {quotation['speaker']}. **Attribution:** {quotation['attribution']} "
                    f"[Exact quotation source]({quotation['source_url']}).", ""]
            else:
                audit += ["**Quotation:** None used in this variant; published descriptions are paraphrased.", ""]
            audit += [f"**Revision notes:** {text(variant.get('notes', []))}", "",
                f"**Supervision evidence/limits:** {record.get('supervision_evidence') or 'Not established.'}", "",
                f"[Full prepared text]({link(draft_path, RESEARCH, lead)}) · [Original dated draft]({link(ROOT / record['original_draft_path'], RESEARCH)}) · [Original source record]({link(ROOT / record['source_path'], RESEARCH)})", ""]
            audit_rows.append({"variant_id": record["id"], "research_id": source["id"], "cohort": cohort,
                "lead_id": lead, "name": record["name"], **{f"source_{k}": v for k, v in evidence.items()},
                **{f"contact_discovery_{k}": v for k, v in discovery.items()}, "opening": record["opening"],
                "quote": quotation, "revision_notes": variant.get("notes", []),
                **{k: record.get(k) for k in ("kind", "email", "telephone", "contact_url", "route_status", "route_notes", "source_review_hold", "source_checked_on", "opening_checked_on", "source_path", "original_draft_path", "delivery_status")}})
        output[draft_path] = markdown(letters)
        output[audit_path] = markdown(audit)
    readme += ["", "Regenerate both writing and research exports from the canonical JSON files:", "", "```sh",
        "python3 writing/outreach/source-openings/render.py", "python3 writing/outreach/source-openings/render.py --check", "```", "",
        "The check verifies source/draft linkage, counts, retained questions, verbatim openings, body word counts, short quotation attribution, local provenance paths and export parity. It does not upgrade a source’s verification status."]
    output[HERE / "README.md"] = markdown(readme)
    output[RESEARCH / "README.md"] = markdown(source_readme)
    draft_columns = list(dict.fromkeys(key for record in records for key in record))
    audit_columns = list(dict.fromkeys(key for record in audit_rows for key in record))
    output[HERE / "drafts.csv"] = csv_text(records, draft_columns)
    output[RESEARCH / "records.csv"] = csv_text(audit_rows, audit_columns)
    return output


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Validate canonical data and compare every generated export")
    args = parser.parse_args()
    try:
        drafts = json.loads(DRAFTS.read_text())
        source_path = local_file(drafts["metadata"]["research_source"], "research source")
        research = json.loads(source_path.read_text())
        output = render(drafts, research)
        if args.check:
            stale = [str(path.relative_to(ROOT)) for path, content in output.items()
                     if not path.is_file() or path.read_text() != content]
            require(not stale, "Missing or out-of-date exports: " + ", ".join(stale))
        else:
            for path, content in output.items():
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_text(content)
        print(f"{'Verified' if args.check else 'Rendered'} {len(output)} exports for "
              f"{EXPECTED_VARIANTS} unsent draft variants, with channels and source limits retained.")
    except (OSError, ValueError, KeyError, TypeError) as error:
        print(f"Opening edition check failed: {error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
