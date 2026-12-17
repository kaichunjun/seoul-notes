// Run with node check.cjs. Uses only built-in Node modules.
const fs=require('node:fs'), assert=require('node:assert/strict'),path=require('node:path')
const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8')
global.window={PLACES:[],NOTES:{}}
for(const [,src] of html.matchAll(/<script src="(data\/[\w.-]+)(?:\?v=\d+)?"><\/script>/g))require('./'+src)
const {PLACES,AREAS,IMAGES,REFERENCES}=window,ids=new Set(Object.values(AREAS).map(a=>a.key))
const tags=['胶片相机','时尚','新店','限定','购物','美食','咖啡','玩乐','拍照','唱片','当季']
const urls=new Set()
for(const p of PLACES){
 assert.match(p.id,/^[a-z][a-z0-9-]+$/)
 assert(!ids.has(p.id),'Duplicate id '+p.id);ids.add(p.id)
 assert(AREAS[p.area],'Invalid area '+p.area)
 for(const key of ['name','ko','desc','hours','spot','tip'])assert(p[key]?.trim(),p.id+' missing '+key)
 assert(p.tags.length&&p.tags.every(t=>tags.includes(t)),p.id+' tags')
 if(p.end||p.start){
  for(const d of [p.start,p.end])assert.equal(new Date(d).toISOString().slice(0,10),d)
  assert(p.start<=p.end,p.id+' date order')
 }
 assert(p.sources.length,p.id+' missing sources')
 for(const [name,url] of p.sources){assert(name&&new URL(url).protocol==='https:',p.id+' source');urls.add(url)}
}
for(const a of Object.values(AREAS))assert(IMAGES[a.photo],a.name)
for(const [id,[caption,by,lic,url,licenseUrl]] of Object.entries(IMAGES)){
 assert(fs.existsSync(path.join(__dirname,'assets',id+'.webp')),id)
 assert(caption&&by&&lic&&url.startsWith('https://')&&(licenseUrl.startsWith('https://')||lic==='Public domain'),id)
}
for(const [k,refs] of Object.entries(REFERENCES))for(const [name,url] of refs)assert(name&&new URL(url).protocol==='https:',k)
console.log(PLACES.length+' entries, '+Object.keys(AREAS).length+' areas, '+urls.size+' distinct place sources, '+Object.keys(IMAGES).length+' photos.')

const {NOTES,GMPINDEX}=window
const current=PLACES.filter(p=>p.area!=='仁川')
const types={}
const refs=new Set()
for(const p of current){
 const n=NOTES[p.id]
 assert(n,p.id+' missing notes')
 for(const k of ['cn','biz','good','caution','kind'])assert(n[k]?.trim(),p.id+' '+k)
 assert(n.refs.length,p.id+' missing review source')
 for(const [label,url] of [...n.refs,...p.sources]){assert(label&&new URL(url).protocol==='https:'&&!/\s/.test(url),p.id+' link');refs.add(url)}
 types[n.kind]=(types[n.kind]||0)+1
}
assert(Object.keys(NOTES).every(id=>current.find(x=>x.id===id)))
assert.equal(GMPINDEX.length,368)
assert.equal(new Set(GMPINDEX.map(x=>x[0]+'|'+x[1])).size,GMPINDEX.length)
for(const row of GMPINDEX)assert(row.length===6&&row.every(v=>v.trim())&&new URL(row[3]).protocol==='https:')
console.log(current.length,'active selections,',refs.size,'sources,',GMPINDEX.length,'mall rows,',Object.values(NOTES).filter(n=>n.score).length,'scored.',types)
require('./data/registry.js')
const radii={'岛山':650,'弘大':650,'延南':550,'圣水':600},totals={}
for(const row of window.REGISTRY){
 const [area,name,address,cn,kr,meters]=row
 assert.equal(row.length,6)
 assert(Object.hasOwn(radii,area)&&Number.isInteger(meters)&&meters>=0&&meters<=radii[area])
 assert([name,address,cn,kr].every(s=>s.trim().length))
 assert(!/[\r\n\0]/.test(name+address))
 totals[area]=(totals[area]||0)+1
}
assert.equal(Object.keys(totals).length,4)
assert(!fs.readFileSync(path.join(__dirname,'data/registry.js'),'utf8').includes('<'))
console.log('Official merchant directory',window.REGISTRY.length,totals)
