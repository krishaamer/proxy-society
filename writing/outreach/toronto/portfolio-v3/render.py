#!/usr/bin/env python3
"""Render the independent Toronto portfolio correspondence edition; --check verifies parity."""
import argparse,csv,io,json,re
from pathlib import Path
from urllib.parse import urlsplit
HERE=Path(__file__).resolve().parent
ROOT=HERE.parents[3]
def md(lines):return '\n'.join(str(x).rstrip() for x in lines).rstrip()+'\n'
def safe(s):return str(s).replace('|','\\|').replace('\n',' ')
def validate(d):
 m=d['metadata'];rs=d['records'];ids={r['id'] for r in rs};old=json.loads((ROOT/m['research_source']).read_text());research={r['id']:r for r in old['people']+old['referrals']}
 hooks={r['id']:r for r in json.loads((ROOT/m['opening_research_source']).read_text())['records']}
 assert len(ids)==len(rs)==36 and ids==set(research)
 assert ids==set(hooks)
 assert len({r['subject'] for r in rs})==len(rs) and len({r['body'] for r in rs})==len(rs)
 c=dict(named_people=sum(r['record_type']=='Named person' for r in rs),institutional_referrals=sum(r['record_type']=='Institutional referral' for r in rs),prepared_texts=len(rs),emails=sum(r['kind']=='Email' for r in rs),form_statements=sum(r['kind']=='Contact-form statement' for r in rs),admissions_discussion_notes=sum(r['kind']=='Admissions discussion statement' for r in rs),named_holds=sum(r['route_status'].startswith('Hold') for r in rs if r['record_type']=='Named person'),institutional_holds=sum(r['route_status'].startswith('Hold') for r in rs if r['record_type']=='Institutional referral'))
 assert m['counts']==c
 for r in rs:
  assert r['prepared_on']==m['prepared_on'] and r['route_checked_on']==m['current_route_check_date']
  assert r['status']=='Unsent; human review required' and r['delivery_status']=='Not sent' and r['attachments']==[]
  assert r['existing_relationship']=='Unknown' and r['response']==''
  assert r['body_word_count']==len(r['body'].split()) and r['body'].strip()
  assert r['author']=='Kris Haamer' and re.search(r'\nKris(?: Haamer)?\n',r['body'])
  assert '—' not in r['body'] and '—' not in r['subject']
  assert r['first_ask'] in r['body'] and r['body'].startswith(r['salutation'])
  hook=hooks[r['id']]
  assert r['opening_hook_id']==r['id'] and r['body'].split('\n\n')[1]==hook['opening_paragraph']
  assert r['opening_source_url']==hook['source']['url'] and r['contact_discovery_url']==hook['contact_discovery']['url']
  context=r['adjacent_context_sentence']
  assert r['body'].count(context)==1 and len(re.findall(r'[.!?](?:\s|$)',context))==1
  assert r['adjacent_context_sources'] and set(r['adjacent_context_sources'])<={s['path'] for s in m['source_snapshots']}
  assert 'https://proxysociety.org/architecture' in r['body']
  assert r['portfolio_basis'] and r['route_sources'] and r['source_notes']
  assert all(s['finding'] and s['review_limit'] and urlsplit(s['url']).scheme in ['http','https'] for s in r['route_sources'])
  assert r['kind'] in ['Email','Contact-form statement','Admissions discussion statement']
  assert (ROOT/r['path']).parent==HERE and (ROOT/r['research_path']).exists() and (ROOT/r['earlier_draft_path']).exists()
  if r['email']:assert re.fullmatch(r'[^@\s]+@[^@\s]+\.[^@\s]+',r['email'])
  else:assert r['kind']=='Contact-form statement'
  assert not re.search(r'\b(?:we met|we discussed|I attended|I am enrolled|attached is|please find attached|I.ll be in Toronto|I am visiting Toronto|my completed architectural study)\b',r['body'],re.I)
  if research[r['id']]['route_status'].startswith('Hold'):assert r['route_status'].startswith('Hold')
 assert len(m['priority_ids'])==6 and set(m['priority_ids'])<=ids
 for g in d['coordination_groups']:assert set(g['people'])<=ids

def render(d):
 validate(d);m=d['metadata'];rs=d['records'];by={r['id']:r for r in rs};c=m['counts'];out={}
 intro=[f"Prepared **{m['prepared_on']}, {m['timezone']}**. Current review copy for **33 named people and three separately counted institutional routes**. All **36 texts are unsent**: 34 email drafts, one contact-form statement and one held admissions-discussion note.",'',m['provenance'],'',
 'Recipient route/process checks were made on 17 November; per-source retrieval limits are explicit. The underlying full research cohort remains the dated 13 October snapshot. A published address does not establish delivery, interest, capacity or funding.','',
 '**No CV, transcript, drawing, model, study packet or other attachment is included.** Six named holds and one institutional hold remain recorded. Robotics doctoral-enquiry guidance additionally recommends a current CV for Nejat; this is general preparation advice, not a verified personal requirement.','',
 '[Six priority drafts](priority-six.md) · [All 36 texts](all-drafts.md) · [CSV](drafts.csv) · [Canonical JSON](drafts.json) · [Opening sources and quotations](../../../../research/phd-contact-map/toronto/outreach-hooks.md) · [Approach strategy](../portfolio-approaches.md) · [October research](../../../../research/phd-contact-map/toronto/README.md).']
 lines=['# Toronto — revised correspondence, version 3','']+intro+['','## Priority review order','','| Recipient | Subject / draft | Route |','| --- | --- | --- |']
 for id in m['priority_ids']:
  r=by[id];lines.append(f"| {r['name']} | [{safe(r['subject'])}]({id}.md) | {safe(r['email'])} |")
 lines+=['','## All recipients','','| Recipient | Draft | Channel / route status |','| --- | --- | --- |']
 for r in rs:lines.append(f"| {safe(r['name'])} | [{safe(r['subject'])}]({r['id']}.md) | {safe(r['kind'])}; {safe(r['route_status'])} |")
 lines+=['','## Coordinate first approaches','']
 for g in d['coordination_groups']:lines.append('- **'+', '.join(by[id]['name'] for id in g['people'])+':** '+g['instruction'])
 lines+=['','## Version and source boundaries','','This is the current review copy. The wording has not been approved by Kris. The October and earlier November drafts remain historical alternatives. This revision changes wording and presentation; source facts and route checks remain separately dated. The form and admissions-discussion texts remain separate channels rather than email substitutes.','',
 'The openings identify a reviewed public source and a specific reason to write. Seven use short attributed quotations; other openings use concrete projects, publications or process guidance. Source evidence, contact routes, dates and interpretation limits are in the opening-source supplement. Each text also includes one short sentence about adjacent Proxy Society work, chosen for the recipient. The propositions and proposed studies are not presented as completed findings. Local project records include pending work. Their source snapshots are recorded in JSON; this edition does not approve, publish or modify those project implementations. Raw correspondence, participant information and private applicant materials stay outside public artifacts.','',
 'Edit drafts.json, then regenerate or check:','','```sh','python3 writing/outreach/toronto/portfolio-v3/render.py','python3 writing/outreach/toronto/portfolio-v3/render.py --check','```']
 out[HERE/'README.md']=md(lines)
 def channel(r):
  if r['kind']=='Admissions discussion statement':return 'Reserved for an appropriate admissions discussion; published email is reference only: '+r['email']
  return r['email'] if r['kind']=='Email' else r['contact_url']
 for r in rs:
  lines=['# '+r['kind']+' — '+r['name'],'',f"**Status:** {r['status']}. Prepared {r['prepared_on']}; {r['version']}. **Delivery:** Not sent.",'', '**To / channel:** '+channel(r),'','**Route status:** '+r['route_status'],'','**Subject:** '+r['subject'],'','## Prepared text','',r['body'],'','## Provenance and use','',m['provenance'],'','**Portfolio basis:** '+'; '.join(r['portfolio_basis'])+'.','','**Attachments:** None. Proposed next artifacts in the text have not been represented as completed.','','**Channel scope:** '+r['route_scope'],'','**Supervision evidence from the October research record:** '+r['supervision_evidence'],'','**Current route/process check:** '+r['route_checked_on']+'.','']
  for s in r['route_sources']:lines.append('- [Source]('+s['url']+') — '+s['finding']+' **Review limit:** '+s['review_limit'])
  lines+=['',r['source_notes'],'',f"**Opening sources:** [Relevant published work]({r['opening_source_url']}) · [Published contact route]({r['contact_discovery_url']}) · [Evidence, quotation attribution and limits](../../../../research/phd-contact-map/toronto/outreach-hooks.md).",'',f"[Recipient research](../../../../{r['research_path']}) · [Previous wording](../../../../{r['earlier_draft_path']}) · [Current edition](README.md).",'', 'Use the intended channel and resolve any recorded hold before use. A saved text does not authorize sending, form submission, a meeting or an application.']
  out[HERE/(r['id']+'.md')]=md(lines)
 for filename,title,subset in [('priority-six.md','Toronto — six priority portfolio drafts',[by[id] for id in m['priority_ids']]),('all-drafts.md','Toronto — all portfolio drafts',rs)]:
  lines=['# '+title,'',f"Prepared {m['prepared_on']}. **Unsent; for review.**",'', '[Index and supporting details](README.md).','']
  for r in subset:
   lines+=['## '+r['name'],'','**To / channel:** '+channel(r),'','**Subject:** '+r['subject'],'']
   if r['route_status'].startswith('Hold'):lines+=['**Hold:** '+r['route_status'],'']
   lines += [r['body'],'',f"[Supporting details]({r['id']}.md).",'']
  out[HERE/filename]=md(lines)
 cols=['id','name','record_type','institution','kind','email','contact_url','subject','body','body_word_count','first_ask','portfolio_basis','adjacent_context_sentence','adjacent_context_sources','opening_source_url','contact_discovery_url','route_status','route_checked_on','route_scope','route_sources','source_notes','prepared_on','version','status','delivery_status','path','research_path','earlier_draft_path']
 stream=io.StringIO(newline='');w=csv.DictWriter(stream,fieldnames=cols,lineterminator='\n');w.writeheader()
 for r in rs:
  row={k:r[k] for k in cols};row['portfolio_basis']=' | '.join(r['portfolio_basis']);row['adjacent_context_sources']=' | '.join(r['adjacent_context_sources']);row['route_sources']=' | '.join(s['url'] for s in r['route_sources']);w.writerow(row)
 out[HERE/'drafts.csv']=stream.getvalue()
 return out
if __name__=='__main__':
 parser=argparse.ArgumentParser();parser.add_argument('--check',action='store_true');args=parser.parse_args();d=json.loads((HERE/'drafts.json').read_text());out=render(d)
 if args.check:
  bad=[str(p.relative_to(ROOT)) for p,s in out.items() if not p.exists() or p.read_text()!=s]
  if bad:raise SystemExit('Out of date: '+', '.join(bad))
 else:
  for p,s in out.items():p.write_text(s)
 print(('Verified' if args.check else 'Rendered')+f' {len(out)} exports for 36 unsent portfolio texts; six priority emails, route/process holds and CSV/full-text parity checked.')
