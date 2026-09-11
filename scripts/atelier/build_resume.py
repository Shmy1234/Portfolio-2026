"""Reproducible one-page portfolio résumés, based only on the public factual record.
Run: python3 scripts/atelier/build_resume.py
No private employer audit details, fabricated benchmarks, or academic score.
"""
import json
from pathlib import Path
from xml.sax.saxutils import escape
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, KeepTogether
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_CENTER
from reportlab.lib import colors
ROOT=Path(__file__).resolve().parents[2]
DATA=json.loads((ROOT/'src/data/portfolio.content.json').read_text())
P=DATA['profile']; OUT=ROOT/'public/resume';OUT.mkdir(parents=True,exist_ok=True)
styles={
 'name':ParagraphStyle('name',fontName='Helvetica-Bold',fontSize=21,leading=23,alignment=TA_CENTER,spaceAfter=5),
 'contact':ParagraphStyle('contact',fontName='Helvetica',fontSize=8.6,leading=12,alignment=TA_CENTER,spaceAfter=9),
 'section':ParagraphStyle('section',fontName='Helvetica-Bold',fontSize=10,leading=14,spaceBefore=7,spaceAfter=4,borderColor=colors.HexColor('#203e54'),borderWidth=0,borderPadding=2,textColor=colors.HexColor('#203e54')),
 'role':ParagraphStyle('role',fontName='Helvetica-Bold',fontSize=9.3,leading=12,spaceBefore=4,spaceAfter=2),
 'body':ParagraphStyle('body',fontName='Helvetica',fontSize=9.1,leading=12.1,spaceAfter=3),
 'bullet':ParagraphStyle('bullet',fontName='Helvetica',fontSize=9.1,leading=12.1,leftIndent=8,firstLineIndent=-7,spaceAfter=3),
}
def normalized(s):return s.replace('—',' - ').replace('–','-').replace('’',"'").replace('“','"').replace('”','"').replace('×','x')
def para(s,kind='body'):return Paragraph(normalized(s),styles[kind])
roles={
 'seagulls':[
 'Implemented TypeScript/Next.js authenticated-entry recovery across Gym, Threads, direct messages and Settings, preserving useful content through partial failures and removing unnecessary startup reads.',
 'Authored Vitest/Playwright workout-completion audit tests for editing, replay and recovery; distinguished verified behavior from open completion-hardening contracts.'
 ],
 'applied-optimal':[
 'Delivered membership, roster, activity and role-control workflows through 28 merged PRs across Flutter, FastAPI and PostgreSQL, supporting the team’s launch of ClubConnect to 100+ users.',
 'Protected birth dates and tenant data with server-side age calculations, role-aware APIs and Supabase policies; authored 148 test declarations and reviewed 40 PRs across 25 work items.'
 ],
 'inclusifai':[
 'Embedded Jitsi meetings in funding-opportunity cards with joining, link sharing and automatic cleanup; completed Google/Outlook OAuth calendar synchronization, reminders and integration tests.',
 'Fixed one-day deadline drift and enabled exact meeting times through time-zone-safe parsing and a PostgreSQL DATE-to-TIMESTAMP migration.'
 ],
 'pash-motors':[
 'Helped resolve registration, camera and dashboard failures by tracing JavaScript, API and provider behavior; contributed VIN text/image pipeline investigation and shared regression testing.'
 ],
 'ontario-inc':[
 'Built operational workflows for 5+ stores with React/TypeScript, Python/FastAPI and PostgreSQL; co-led DoorDash integration with another developer and added Linux/Bash diagnostics and tests.'
 ]}
project_bullets={
 'sec-document-copilot':[
 'Built an authenticated research workspace over 25 SEC filings with React, FastAPI, PostgreSQL and pgvector, preserving financial-table row, period and unit context in ingestion.',
 'Combined semantic and full-text retrieval with Reciprocal Rank Fusion; added registered evidence, citation/value checks and no-evidence responses, with bounded model/tool execution.'
 ],
 'accessigo':[
 'Reduced the model artifact approximately 67%, from 44.4 MB to 14.8 MB, using ONNX inference export and eight-input synthetic parity checks at 1e-5 tolerance.',
 'Preserved upload contracts for React and React Native during a Flask-to-FastAPI migration, with reused inference sessions, private storage and per-user PostgreSQL policies.'
 ]}
for mode in ['SWE','AI']:
 story=[para(P['name'],'name'),para(f"U.S. &amp; Canadian Citizen · Toronto, ON · <link href='mailto:{P['email']}'>{P['email']}</link><br/><link href='{P['linkedin']}'>LinkedIn</link> · <link href='{P['github']}'>GitHub</link> · <link href='{P['website']}'>Portfolio</link>",'contact')]
 story+=[para('EDUCATION','section'),para('<b>University of Toronto</b> · Expected May 2028'),para('B.Sc. Computer Science Major; Mathematics &amp; Statistics Minors')]
 story+=[para('TECHNICAL SKILLS','section'),para('<b>Languages:</b> Python, TypeScript, JavaScript, SQL, Java, C++, C, Dart'),para('<b>Engineering:</b> React, React Native, Flutter, FastAPI, Node.js, PostgreSQL, Docker, GitHub Actions, Linux'),para('<b>AI &amp; Quality:</b> TensorFlow, ONNX, PyTorch, LangChain, LangGraph, pgvector, Pytest, Vitest, Jest, Playwright')]
 story.append(para('EXPERIENCE','section'))
 for e in DATA['experiences']:
  block=[para(f"{escape(e['title'])} | {escape(e['company'])} <font name='Helvetica'>· {e['startDate']}–{e['endDate']}</font>",'role')]
  bullets=roles[e['id']].copy()
  if mode=='AI' and e['id']=='applied-optimal':bullets[1]='Built two private LangChain/LangGraph tools for review preparation and engineering catch-up, retaining human approval; protected tenant data through role-aware APIs and Supabase policies.'
  for b in bullets:block.append(para('• '+escape(b),'bullet'))
  story.append(KeepTogether(block))
 story.append(para('SELECTED PROJECTS','section'))
 for project in DATA['projects'][:2]:
  block=[para(f"{escape(project['title'])} <font name='Helvetica'>· {project['ownership']} · <link href='{project['github']}'>GitHub</link></font>",'role')]
  block += [para('• '+escape(b),'bullet') for b in project_bullets[project['id']]]
  story.append(KeepTogether(block))
 path=OUT/f'Sahil-Regonda-{mode}.pdf'
 doc=SimpleDocTemplate(str(path),pagesize=(612,792),leftMargin=32,rightMargin=32,topMargin=25,bottomMargin=25,title=f'Sahil Regonda — {mode} résumé',author='Sahil Regonda')
 doc.build(story)
 print(path)
