#!/usr/bin/env python3
"""Render the Toronto opening-source supplement and verify its writing links."""
import argparse
import csv
import io
import json
from pathlib import Path
from urllib.parse import urlsplit

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]


def render(data):
    meta, records = data['metadata'], data['records']
    drafts = json.loads((ROOT / meta['writing_source']).read_text())
    by_id = {r['id']: r for r in drafts['records']}
    assert len(records) == meta['record_count'] == 36
    assert {r['id'] for r in records} == set(by_id)
    assert sum(bool(r['quote']) for r in records) == meta['quote_count']
    lines = [
        '# Toronto — contact sources and opening hooks', '',
        f"Prepared **{meta['prepared_on']}, {meta['timezone']}**. {meta['scope']}. "
        f"Seven short attributed quotations; all 36 texts remain **unsent and subject to review**.", '',
        meta['provenance'], '',
        '[Canonical JSON](outreach-hooks.json) · [CSV](outreach-hooks.csv) · '
        '[Current letters](../../../writing/outreach/toronto/portfolio-v3/README.md) · '
        '[October research snapshot](README.md).', '',
        '## Limits', '',
        *['- ' + limit for limit in meta['limits']], '',
    ]
    columns = ['id', 'name', 'kind', 'opening', 'hook_type', 'source_url',
               'source_title', 'source_type', 'published_date', 'checked_on',
               'evidence', 'retrieval_limit', 'contact_source_url', 'contact_source',
               'quote', 'quote_speaker', 'quote_attribution', 'connection', 'draft_path']
    stream = io.StringIO(newline='')
    writer = csv.DictWriter(stream, fieldnames=columns, lineterminator='\n')
    writer.writeheader()
    for record in records:
        draft = by_id[record['id']]
        source, contact, quote = record['source'], record['contact_discovery'], record['quote']
        assert draft['body'].split('\n\n')[1] == record['opening_paragraph']
        assert (draft['name'], draft['kind'], draft['route_status']) == (
            record['name'], record['kind'], record['route_status'])
        assert draft['delivery_status'] == 'Not sent'
        assert source['checked_on'] == contact['checked_on'] == meta['prepared_on']
        assert all(urlsplit(x).scheme in ['http', 'https'] for x in [source['url'], contact['url']])
        assert source['evidence_summary'] and source['retrieval_limit'] and record['connection']
        if quote:
            assert 0 < len(quote['text'].split()) < 20
            assert quote['text'] in record['opening_paragraph']
            assert quote['speaker'] and quote['attribution'] and quote['source_url'] == source['url']
        lines += [
            '## ' + record['name'], '',
            '**Channel:** ' + record['kind'] + '. **Route status:** ' + record['route_status'], '',
            '**Prepared opening**', '', record['opening_paragraph'], '',
            '**Published evidence:** ' + source['evidence_summary'], '',
            f"**Source:** [{source['title']}]({source['url']}). {source['source_type']}. "
            f"Published: {source['published_date'] or 'not stated'}. Checked {source['checked_on']}.", '',
            '**Retrieval and interpretation limit:** ' + source['retrieval_limit'], '',
            f"**Contact source:** [Published route]({contact['url']}). {contact['description']}", '',
            '**Proposed connection, an assessment:** ' + record['connection'], '',
        ]
        if quote:
            lines += ['**Quotation attribution:** ' + quote['attribution'], '']
        for extra in record.get('supporting_sources', []):
            lines += [f"**Supporting source:** [{extra['title']}]({extra['url']}) — "
                      + extra.get('finding', extra.get('evidence_summary', '')), '']
        lines += [f"[Full unsent text](../../../{record['draft_path']}).", '']
        writer.writerow(dict(
            id=record['id'], name=record['name'], kind=record['kind'],
            opening=record['opening_paragraph'], hook_type=record['hook_type'],
            source_url=source['url'], source_title=source['title'], source_type=source['source_type'],
            published_date=source['published_date'], checked_on=source['checked_on'],
            evidence=source['evidence_summary'], retrieval_limit=source['retrieval_limit'],
            contact_source_url=contact['url'], contact_source=contact['description'],
            quote=quote['text'] if quote else '', quote_speaker=quote['speaker'] if quote else '',
            quote_attribution=quote['attribution'] if quote else '', connection=record['connection'],
            draft_path=record['draft_path']))
    return {
        HERE / 'outreach-hooks.md': '\n'.join(lines).rstrip() + '\n',
        HERE / 'outreach-hooks.csv': stream.getvalue(),
    }


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    outputs = render(json.loads((HERE / 'outreach-hooks.json').read_text()))
    if args.check:
        stale = [str(p.relative_to(ROOT)) for p, text in outputs.items()
                 if not p.exists() or p.read_text() != text]
        if stale:
            raise SystemExit('Out of date: ' + ', '.join(stale))
    else:
        for path, text in outputs.items():
            path.write_text(text)
    print(('Verified' if args.check else 'Rendered') +
          ' 36 source-led openings, seven attributed quotations and JSON/CSV/report parity.')
