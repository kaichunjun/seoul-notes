// Run with node check.cjs. Uses only built-in Node modules.
const fs=require('node:fs'), assert=require('node:assert/strict'),path=require('node:path')
const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8')
global.window={PLACES:[]}
for(const [,src] of html.matchAll(/<script src="(data\/[\w.-]+)"><\/script>/g))require('./'+src)
const {PLACES,AREAS,IMAGES,REFERENCES}=window,ids=new Set(Object.values(AREAS).map(a=>a.key))
const tags=['时尚','新店','限定','购物','美食','咖啡','玩乐','拍照','唱片','当季']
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
