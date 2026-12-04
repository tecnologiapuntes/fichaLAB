const fs=require('fs'),vm=require('vm'),path=require('path');const dir=path.resolve(__dirname,'..');global.window=global;for(const f of ['bancos','curriculo','generadores','iconos','iconos410','didactica','calidad'])vm.runInThisContext(fs.readFileSync(dir+'/js/'+f+'.js','utf8'),{filename:f});let seed=1234567;Math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
let total=0,items=0,short=0,dupes=0,errors=[],wrong=[],limited=[];
let images=Object.entries(ICONOS41);let byGraphic=new Map(images.map(([w,x])=>[x.svg,[w,x]]));
for(let id of ['vocales40','imagenes40','silabas','tonica','generonumero','conteo','agrupaciones','repartos'])for(let course=1;course<=6;course++)for(let level=1;level<=5;level++)for(let mode of ['Curricular','Libre']){
 let g=FICHA.catalog.find(g=>g.id===id),c={course,level,mode};if(!CURRICULO.allowed(g,c))continue;
 for(let o of g.opts)c[o.key]=o.type==='text'?'':CURRICULO.recommend(g,o,c);if(['silabas','tonica','generonumero'].includes(id))c.lexVisual43='Con dibujos';
 for(let cat of CURRICULO.opts(g,g.opts.find(o=>o.key==='iconCategory'),c))for(let dm of g.opts.find(o=>o.key==='didacticMode')?CURRICULO.opts(g,g.opts.find(o=>o.key==='didacticMode'),c):[null]){
  let cfg={...c,iconCategory:cat};if(dm)cfg.didacticMode=dm;total++;
  try{let es=FICHA.generate(id,cfg,5);items+=es.length;dupes+=es.length-new Set(es.map(FICHA.itemKey)).size;if(es.length<5){short++;limited.push({id,course,level,mode,cat,dm,n:es.length})}for(let e of es){if(!e.graphic||!e.graphic.includes('<svg')||!String(e.a).trim())wrong.push({id,course,level,cat,reason:'sin gráfico o respuesta'});if(cat!=='Todas'&&!images.some(([w,x])=>x.category===cat&&e.graphic.includes(x.svg)))wrong.push({id,course,level,cat,reason:'imagen de otra categoría'});if(id==='conteo'){let n=(e.graphic.match(/<g transform=/g)||[]).length;if(n!==+e.a)wrong.push({id,course,level,cat,reason:'conteo incorrecto',n,a:e.a})}if(['silabas','tonica','generonumero'].includes(id)&&!images.some(([w,x])=>x.language&&e.q.includes('«'+w+'»')&&e.graphic.includes(x.svg)))wrong.push({id,course,level,cat,reason:'palabra y dibujo no coinciden'});}}
  catch(e){errors.push({id,course,level,mode,cat,dm,error:e.message})}
 }
}
let result={cases:total,items,short,dupes,errors,wrong,limited};fs.writeFileSync(dir+'/pruebas/resultado-visual-v43.json',JSON.stringify(result,null,2));console.log(JSON.stringify({...result,limited:limited.slice(0,12),wrong:wrong.slice(0,5),errors:errors.slice(0,5)}));
