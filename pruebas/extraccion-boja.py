import fitz,re,json,collections
from pathlib import Path
import sys
p=fitz.open(sys.argv[1])
base=Path(__file__).resolve().parent.parent; old=json.loads((base/'curriculo-oficial.json').read_text()); print('keys',old.keys())
# collect each page column independently, with page-marker tracking
# use text lines from spans (PyMuPDF line may have blanks between spans but all content preserved)
def lines(pg,x0,x1,y0,y1):
 out=[]
 for b in pg.get_text('dict',clip=fitz.Rect(x0,y0,x1,y1))['blocks']:
  for l in b.get('lines',[]):
   t=''.join(s['text'] for s in l['spans']).strip()
   if t:out.append((l['bbox'][1],l['bbox'][0],t))
 # multiline spans with baseline minor differences can be fragments on same row; join using same y within 1.5 points
 out.sort(key=lambda t:(round(t[0]/2)*2,t[1]))
 return [x[2] for x in out]
def norm(t):
 t=re.sub(r'-\s*\n\s*(?=[a-záéíóúüñ])','',t)
 return re.sub(r'\s+',' ',t).strip()
def collect(ranges,cols,pattern,kind):
 result={}
 for idx,(x0,x1) in enumerate(cols):
  all_lines=[]; pgmap=[]
  for n,y0,y1 in ranges:
   for l in lines(p[n-1],x0,x1,y0,y1):
    all_lines.append(l);pgmap.append(n)
  t='\n'.join(all_lines)
  ms=list(re.finditer(pattern,t,re.M))
  for i,m in enumerate(ms):
   code=m.group(1); text=t[m.end():ms[i+1].start() if i+1<len(ms) else len(t)]
   # remove headings without codes from end of saber
   if kind=='saber': text=re.split(r'(?m)^\s*[A-F]\.\s+[^\n]+',text)[0]
   text=norm(text); page=pgmap[t[:m.start()].count('\n')];endpage=pgmap[t[:max(m.end(), (ms[i+1].start() if i+1<len(ms) else len(t))-1)].count('\n')]
   if code in result: print('DUP',code)
   result[code]={'text':text,'page':page,'endpage':endpage}
 return result
sab={};crit={}
for area,prefix,start,end,lastcut in [('lengua','LCL',99,103,220),('matematicas','MAT',142,150,230)]:
 ranges=[(i,135 if i!=start else 149, lastcut if i==end else 650) for i in range(start,end+1)]
 sab[area]=collect(ranges,[(62,218),(219,374),(375,531)],r'^\s*('+prefix+r'\.\d\.[A-F]\.?\d+(?:\.\d+)?)\.?\s*','saber')
for area,bounds,cols in [('lengua',[(103,275,107,480),(107,536,112,575),(112,630,118,345)],[(211,319),(320,426)]),('matematicas',[(150,282,153,315),(153,369,156,540),(156,593,160,650)],[(226,342),(338,449)])]:
 crit[area]={}
 for cyc,(a,y0,b,y1) in enumerate(bounds,1):
  ranges=[(i,y0 if i==a else 130,y1 if i==b else 650) for i in range(a,b+1)]
  # math cols may overlap x, choose based on actual columns by cycle (inspect boundaries)
  if area=='matematicas': cols2=[(226,342),(342,447)] if cyc==1 else [(226,338),(338,449)]
  else: cols2=cols if cyc==1 else ([(211,318),(319,425)] if cyc==2 else [(211,317),(317,425)])
  crit[area][str(cyc)]=collect(ranges,cols2,r'^\s*(\d+\.\d+\.[ab])\.?\s*','crit')
# coverage
for area,cycles in old.items():
 for cycle,d in cycles.items():
  print(area,cycle,'missing saber',set(d['saberes'])-set(sab[area]),'missing crit',set(d['criteria'])-set(crit[area][cycle]),'extra crit',set(crit[area][cycle])-set(d['criteria']))
  for k,v in crit[area][cycle].items():
   if not v['text'].endswith(('.',')','»')) or len(v['text'])<30 or re.search(r'\b(?:MAT|LCL)\.\d|Criterios de evaluación|Ciclo\)',v['text']): print('CHECK',k,v)
print('sab counts',[(k,len(v)) for k,v in sab.items()]);print('crit counts',[(k,[len(x) for x in v.values()]) for k,v in crit.items()]);
Path(sys.argv[2] if len(sys.argv)>2 else 'extraido.json').write_text(json.dumps({'saberes':sab,'criteria':crit},ensure_ascii=False,indent=2))
