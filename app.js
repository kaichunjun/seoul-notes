'use strict';
const $=s=>document.querySelector(s), view=$('#view'), dlg=$('#find');
const icons={
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
 heart:'<path d="M20 5.7a5.4 5.4 0 0 0-7.6 0l-.4.5-.4-.5A5.4 5.4 0 0 0 4 13.4l8 7.5 8-7.5a5.4 5.4 0 0 0 0-7.7Z"/>',
 next:'<path d="m9 5 7 7-7 7"/>',prev:'<path d="m15 5-7 7 7 7"/>', arrow:'<path d="M3 12h18m-7-7 7 7-7 7"/>', out:'<path d="M5 19 19 5M6 5h13v13"/>',back:'<path d="M21 12H3m7 7-7-7 7-7"/>',
 pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',copy:'<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.4M3 12h.4M3 19h.4"/>',
 bag:'<path d="M4 8h16l1 13H3L4 8Z"/><path d="M8 10V6a4 4 0 1 1 8 0v4"/>',
 food:'<path d="M4 3v6q0 3 3 3t3-3V3M7 3v18M19 21V3q-5 1-5 11h5"/>',
 coffee:'<path d="M3 8h14v7q0 5-5 5H8q-5 0-5-5ZM17 9h2q3 0 3 3t-5 3M6 3v2M10 3v2M14 3v2"/>',
 camera:'<path d="M3 7h4l2-3h6l2 3h4q1 0 1 2v9q0 2-2 2H4q-2 0-2-2V9q0-2 1-2Z"/><circle cx="12" cy="13" r="4"/>',
 star:'<path d="M10 3q0 9-8 10 8 0 8 9 1-9 9-9-8-1-9-10ZM19 2v6m-3-3h6"/>',
 tag:'<path d="M3 3h9l10 10-9 9L3 12Z"/><circle cx="8" cy="8" r="1.5"/>',
 game:'<path d="M3 8a2 2 0 0 0 0 5v5h18v-5a2 2 0 0 1 0-5V5H3v3Zm11-2v2m0 2v2m0 2v2"/>',
 record:'<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="3"/><path d="M6 12a6 6 0 0 1 6-6m0 12a6 6 0 0 0 6-6"/>',
 shirt:'<path d="m3 5 5-2q4 6 8 0l5 2 1 6-5 1v9H7v-9l-5-1Z"/>',
 train:'<rect x="5" y="2" width="14" height="17" rx="4"/><path d="M5 11h14M5 7h14m-11 8h1m6 0h1M8 19l-3 3m11-3 3 3"/>',
 map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3ZM9 3v15m6-12v15"/>'
}
function ic(name,w=20){return `<svg class="ico" aria-hidden="true" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`}
const esc=v=>String(v).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
const src=(k)=>'assets/'+k+'.webp', img=(k,lazy=true)=>`<img src="${src(k)}" alt="${esc(IMAGES[k][0])}" ${lazy?'loading="lazy"':'fetchpriority="high"'}>`;
const ext=(a,b,cl='')=>`<a class="${cl}" href="${esc(b)}" target="_blank" rel="noopener noreferrer">${esc(a)} ${ic('out',14)}</a>`;
const links=a=>`<div class="links">${a.map(([x,y])=>ext(x,y)).join('')}</div>`
const today=()=>new Date(Date.now()+32400000).toISOString().slice(0,10);
for (const p of PLACES) if(p.end&&!p.tags.includes('当季'))p.tags.push('当季')
const all=Object.values(AREAS), places=PLACES.filter(p=>p.area!=='仁川'&&(!p.end||p.end>=today())), byId=Object.fromEntries(PLACES.map(p=>[p.id,p]));
const areaHref=a=>'#area/'+a.key, placeHref=p=>'#place/'+p.id;
const where=q=>'https://map.naver.com/p/search/'+encodeURIComponent(q);
const nav={home:'探索',plan:'首晚路线',picks:'吃喝购物',transit:'交通',airports:'双机场'};
const cats={'全部':'grid','胶片相机':'camera','新店':'star','当季':'game','时尚':'shirt','限定':'tag','美食':'food','咖啡':'coffee','拍照':'camera','玩乐':'game','唱片':'record','购物':'bag'};
const routes=Object.keys(nav), key='seoul-notes-favorites-v1';
let favorites=new Set(),slide=0,toastTimer,route='',part='',tag='全部',layout='grid';
try{favorites=new Set(JSON.parse(localStorage.getItem(key)||'[]').filter(s=>byId[s]||all.some(a=>s===a.key)))}catch{}
const hero=[
 ['skyr4','首尔漫游','仁川落地，金浦放行李。只逛狎鸥亭，吃完晚饭回酒店。','看狎鸥亭路线','#plan','首尔 · 日落时分'],
 ['se5','逛遍圣水','从延武场街出发，找一间澡堂香氛店，再试首尔新款。','探索圣水','#area/seongsu','圣水 · 延武场街'],
 ['an1','北村慢行','从安国的工艺馆走进韩屋巷，在日落前留出一杯茶的时间。','看看安国','#area/anguk','安国 · 北村韩屋村'],
 ['hdn1','弘大入夜','先选衣服和鞋，再拐进唱片店，最后吃一碗热汤饭。','走进弘大','#area/hongdae','弘大 · 夜街']
]
function seoulTime(){return new Date().toLocaleTimeString('zh-CN',{timeZone:'Asia/Seoul',hourCycle:'h23',hour:'2-digit',minute:'2-digit'})}
function heart(id){
 const selected=favorites.has(id),name=byId[id]?.name||all.find(a=>a.key===id)?.name
 return `<button type="button" data-like="${id}" aria-pressed="${selected}" class="like ${selected?'active':''}" aria-label="${selected?'取消收藏':'收藏'}${esc(name)}">${ic('heart',20)}</button>`
}
function tools(){
 $('#search').innerHTML=ic('search',23)
 $('#saved').innerHTML=ic('heart',21)+'<span>收藏</span><b>'+favorites.size+'</b>'
 $('#saved').setAttribute('aria-label','我的收藏 '+favorites.size)
 document.querySelector('nav').innerHTML=routes.map(n=>`<a href="#${n}" ${((route==="tickets"&&n==="transit")||(route==="catalog"&&n==="picks")||n===route||(n==='home'&&['area','place'].includes(route)))?'aria-current="page"':''}>${nav[n]}</a>`).join('')
}
function message(s){$('#notice').textContent=s;$('#notice').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#notice').classList.remove('show'),1700)}
function toggle(id){
 const has=favorites.has(id)
 if(has) favorites.delete(id);else favorites.add(id)
 let result=has?'已取消收藏':'已加入收藏'
 try{localStorage.setItem(key,JSON.stringify([...favorites]))}catch{result+=' · 仅本次打开有效'}
 tools(); document.querySelectorAll('[data-like="'+id+'"]').forEach(el=>el.outerHTML=heart(id))
 if(route==='saved') saved()
 message(result)
}
const plane=`<svg viewBox="0 0 152 93" aria-hidden="true" class="flight" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path stroke-dasharray="5 6" stroke-width="2.3" d="M4 79C45 76 79 36 57 39C33 42 40 85 111 33"/><path stroke-width="2.6" d="M99 24 145 4 129 49 119 32 99 24 145 4 119 32 116 43 123 39"/></svg>`;
function showHero(){
 const [photo,title,desc,cta,url,label]=hero[slide]
 $('#hero').innerHTML=`${img(photo,false)}<div class="hero-cover"></div>
 <div class="herotext"><div class="eyebrow"><i></i> SEOUL, KR <span>／</span> <time id="time">${seoulTime()}</time> KST</div>
 <h1>${title}${slide===0?plane:''}</h1><p>${slide===0?desc.replace('只逛狎鸥亭，吃完晚饭回酒店。','<span>只逛狎鸥亭，吃完晚饭回酒店。</span>'):desc}</p><a class="primary" href="${url}">${cta} ${ic('arrow',19)}</a></div>
 <div class="hero-nav"><span>${ic('pin',16)}${label}</span><button data-slide="-1" aria-label="上一张">${ic('prev',18)}</button><button data-slide="1" aria-label="下一张">${ic('next',18)}</button></div>
 <div class="pages">${hero.map((_,i)=>`<button aria-label="第 ${i+1} 张" data-index="${i}" class="${i===slide?'on':''}"></button>`).join('')}</div>`
}
function chips(available){
 return `<div class="chips">${Object.entries(cats).filter(([c])=>c==='全部'||available.some(p=>p.tags.includes(c))).map(([c,i])=>`<button data-tag="${c}" class="${tag===c?'on':''}" aria-pressed="${tag===c}">${ic(i,17)}${c}</button>`).join('')}</div>`
}
function card(a,ps){
 const hit=tag!=='全部'&&ps
 return `<article class="card"><a href="${areaHref(a)}${hit?'/'+encodeURIComponent(tag):''}"><div class="frame">${img(a.photo)}<span>${ic('pin',14)}${(ps||places.filter(p=>p.area===a.name)).length} 处</span></div>
 <h3>${a.name} <small lang="ko">${a.ko}</small> ${ic('out',19)}</h3><p>${hit?ps.map(p=>p.name).slice(0,2).join(' · '):a.hook}</p></a>${heart(a.key)}</article>`
}
function period(p){return p.end?`<span class="date">${today()>p.end?'已结束 · ':today()<p.start?'即将开始 · ':''}${p.start.replaceAll('-','.')} – ${p.end.replaceAll('-','.')}</span>`:''}
const badges=p=>`<div class="labels">${p.tags.map(t=>`<span class="${['新店','限定'].includes(t)?'featured':''}">${t}</span>`).join('')}${period(p)}</div>`
function row(p,num){
 return `<article class="row"><a class="row-main" href="${placeHref(p)}"><div class="num">${String(num+1).padStart(2,'0')}</div>
 <div class="info"><div class="kicker">${p.area} &nbsp; / &nbsp; <span lang="ko">${esc(p.ko)}</span></div>
 <h3>${esc(p.name)} ${ic('next',16)}</h3>${cnLine(p)}${badges(p)}<p>${esc(p.desc)}</p><div class="hours">${ic('clock',16)} ${esc(p.hours)}</div></div></a>
 <div class="rowtools">${heart(p.id)}${ext('地图',where(p.ko),'maplink')}</div></article>`
}
const list=ps=>`<div class="plist">${ps.map(row).join('')}</div>`
function filter(ps){return tag==='全部'?ps:ps.filter(p=>p.tags.includes(tag))}
function grid(ps,areas=all){return '<div class="grid">'+areas.map(a=>{let f=ps.filter(p=>p.area===a.name);return f.length?card(a,f):''}).join('')+'</div>'}
function discover(){
 const ps=filter(places),count=new Set(ps.map(p=>p.area)).size
 $('#results').innerHTML=`<div class="heading"><h2>全部街区</h2><small>${count} 个区域 · ${ps.length} 个地点</small>
 <div class="segment"><button data-layout="grid" aria-pressed="${layout==='grid'}">${ic('grid',16)}街区</button><button data-layout="list" aria-pressed="${layout==='list'}">${ic('list',17)}地点</button></div></div>
 ${chips(places)}${tag==='限定'?'<p class="hint">收录有发售记录的门店、城市或渠道限定，库存与补货看当天。</p>':tag==='当季'?'<p class="hint">按首尔日期显示本季活动和即将开放的场次。查看地点详情可见起止日期。</p>':tag==='新店'?'<p class="hint">本辑选自 2026 年开业的实体店，按区域展示。</p>':''}
 ${layout==='grid'?grid(ps):list(ps)}`
}
function home(){
 view.innerHTML='<section id="hero" aria-label="首尔主题推荐"></section>'+front()+'<section id="results"></section>'
 showHero();discover()
 let start;$('#hero').ontouchstart=e=>{start=e.touches[0].clientX}
 $('#hero').ontouchend=e=>{const d=e.changedTouches[0].clientX-start;if(Math.abs(d)>65){slide=(slide+hero.length+(d<0?1:-1))%hero.length;showHero()}}
}
const back=(url='#home',s='探索首尔')=>`<a class="back" href="${url}">${ic('back',17)} ${s}</a>`
const go=(s,h)=>`<a href="${h}" class="go">${s} ${ic('arrow',17)}</a>`
const cover=(photo,k,title,caption='',like='')=>`<section class="cover">${img(photo,false)}<div><small>${k}</small><h1>${esc(title)}</h1>${caption?'<p>'+esc(caption)+'</p>':''}</div>${like?heart(like):''}</section>`
const rail=r=>`<div class="rail">${r.map(s=>'<span>'+s+'</span>').join('')}</div>`
const note=(t,d)=>`<section class="note"><h3>${t}</h3><p>${d}</p></section>`;
function area(){
 if(part==='icn'){airport='T1';return airports()}
 const a=all.find(x=>x.key===(part==='ddp'?'dongdaemun':part));if(!a)return missing()
 const air=['金浦','仁川'].includes(a.name),ps=places.filter(p=>p.area===a.name)
 if(!ps.some(p=>p.tags.includes(tag)))tag='全部'
 const sp=SPEED[a.district]
 view.innerHTML=`${air?back('#airports','双机场'):back()}${cover(a.photo,a.ko+' &nbsp; / &nbsp; '+ps.length+' 处',a.name,a.hook,a.key)}
 <div class="twocol">${note((a.name==='仁川'?'到金浦':a.name==='金浦'?'站内步行':'金浦出发')+' · 约 '+a.time+' 分钟',a.route)}
 ${note('逛法建议',a.walk)}</div>
 <div class="strip">${ic('train')}${sp?a.district+'区 17–19 时均速 '+sp[2].toFixed(1)+' km/h。'+sp[4]:'下午落地先坐机场铁路普通车。'} ${go('交通依据','#transit')}</div>
 ${a.name==="狎鸥亭"?localRoutes():""}
 ${[...Object.values(areaNames)].includes(a.name)||a.name==="狎鸥亭"?go("查周边店铺名录","#catalog/"+(a.name==="狎鸥亭"?"dosan":a.key)):""}
 <div class="heading"><h2>沿途地点</h2><small>${filter(ps).length} 处</small></div>${chips(ps)}${list(filter(ps))}${go('继续探索','#home')}`
}
const photos={'boseung-rodeo':'bab2','humanmade-dosan':'coat1','worksout-dosan':'coat3','gmp-jeonghee':'suje1','ally-camera':'vtca1','hyosung-camera':'vtfm2','turn-down':'yeonnam1','hyundai-seoul':'ys5','manmade-dosan':'coat3','juunj-dosan':'coat3','sinoon-dosan':'coat1','dunst':'coat1','madhappy':'coat1','gwangjang':'noo1','bongchu-rodeo':'foodchicken2','donsubaek':'bab2','seongsu-gamja':'dine2','parc-hannam':'bowl4','jopok':'hot3','bbobbai':'hot3','on-dosan':'dos1','wiggle-dosan':'dos3','dosan-butcher':'food1','gmp-deogin':'bowl4','gate-light':'gwang3','gate-market':'gwang5','lantern':'lantern1','skate':'ice3','palace':'palace5','ddp':'ddp2','ddp-light':'exact2','myeong-kyoja':'myeong2','starfield':'exact3','leeum':'han2','jeju-grill':'ding3','seoul-mochi':'st2','semoca':'skyr1','granhand-gahoe':'skyr9','gyeongui-forest':'y3','musinsa-hongdae':'hg4','beauty-hongdae':'hdn1','haus-nowhere':'ss4','seoullo':'night1','nike-seoul':'me1'}
function place(){
 const p=byId[part];if(!p)return missing()

 const a=AREAS[p.area],photo=photos[p.id]||a.photo
 const others=places.filter(x=>x.area===p.area&&x!==p)
 view.innerHTML=`${back(areaHref(a),p.area+' · 全部地点')}
 <div class="detail"><figure><button data-photo="${photo}" aria-label="放大照片">${img(photo,false)}</button><figcaption>配图 · ${IMAGES[photo][0]} ${ext('署名',IMAGES[photo][3])}</figcaption></figure>
 <div><div class="heading detailtitle"><h1>${esc(p.name)}</h1>${heart(p.id)}</div>
 <button class="copy" data-copy="${p.id}"><span lang="ko">${esc(p.ko)}</span>${ic('copy',16)} 复制韩文</button>${badges(p)}
 ${p.area==='狎鸥亭'?go('回到狎鸥亭行程',planHref('dosan')):''}${filmContact(p)}${report(p)}<p>${esc(p.desc)}</p><p class="advice">${esc(p.tip)}</p>
 <div class="spec">${ic('pin')}${esc(p.spot)}</div><div class="spec">${ic('clock')}${esc(p.hours)}</div>
 <div class="actions">${ext('Naver 地图',where(p.ko),'primary')}${ext('看现场照片','https://search.naver.com/search.naver?where=image&query='+encodeURIComponent(p.ko+' '+a.ko),'secondary')}</div>
 <small>地图按韩文检索，请核对分店与楼层。图片搜索可能含旧照。</small>
 <h4>资料来源</h4>${links(p.sources)}</div></div>
 <div class="heading"><h2>附近顺路逛</h2></div>${list(others.slice(0,3))}${go('查看'+a.name+'全部地点',areaHref(a))}`
}
function saved(){
 tag='全部';const as=all.filter(a=>favorites.has(a.key)),ps=PLACES.filter(p=>favorites.has(p.id))
 view.innerHTML=`${back()}<h1>我的收藏</h1><p class="hint">保存在当前设备的浏览器里。收藏街区和单个地点都可以。</p>
 ${as.length?'<div class="grid">'+as.map(a=>card(a)).join('')+'</div>':''}
 ${ps.length?list(ps):''}
 ${favorites.size?'':'<div class="empty">'+ic('heart',44)+'<h2>还没有收藏</h2><p>看到想去的地方，点一下爱心就能存到这里。</p>'+go('去看街区','#home')+'</div>'}`
}
function missing(){view.innerHTML=back()+'<h1>找不到这个地点</h1>'+go('回到首页','#home')}

const railRefs=REFERENCES['机场铁路'], metroRefs=REFERENCES['地铁与打车'],speedRefs=REFERENCES['拥堵与时段']
const short=(id,text='')=>`<a class="inline" href="#place/${id}">${esc(text||byId[id].name)}</a>`
const tt=t=>[Math.floor(t/60)%24,t%60].map(x=>String(x).padStart(2,'0')).join(':')
function transit(){
 const zones=all.filter(a=>!['仁川','金浦'].includes(a.name))
 view.innerHTML=`${back()}${cover('ar1','02 &nbsp; / &nbsp; GETTING AROUND','地铁与打车','跨区先看轨道，最后一段再比车程。')}
 ${go("图解购票 · T-money 和单次票","#tickets")}
 <div class="heading"><h2>从金浦出发</h2><select aria-label="目的区域" id="to">${zones.map(a=>`<option ${a.name==="狎鸥亭"?"selected":""}>${a.name}</option>`).join('')}</select></div>
 <div id="zone"></div>
 <div class="heading"><h2>什么时候容易堵</h2></div>
 <p class="lead">工作日 07–09 时、17–19 时按通勤高峰安排。首尔市报告中，工作日早、午、晚车速分别为 22.5、22.5、19.0 km/h，周五傍晚低至 18.0。周六、周日傍晚分别为 20.7 和 23.3。</p>
 <div class="speed"><table><thead><tr><th>区域</th><th>07–09</th><th>12–14</th><th>17–19</th><th>沿途判断</th></tr></thead><tbody>
 ${Object.entries(SPEED).map(([name,s])=>`<tr data-zone="${name}"><th>${name}区<small>${s[3]}</small></th>${s.slice(0,3).map((n,i)=>`<td class="${i===2?'slow':''}">${n.toFixed(1)}</td>`).join('')}<td>${s[4]}</td></tr>`).join('')}</tbody></table></div>
 <p class="hint">数值是时段平均车速，单位 km/h，越小越慢。2025 年首尔市交通报告第 15、25–26、31–61 页。分区表和街道均速包含周末，无法精确预测某天某条路开始堵车的时刻。节庆、演出和雪天另查实时路况。</p>
 <div class="twocol">${note('机场铁路 · 看方向','早上 07:30–08:30 最挤区间为桂阳 → 金浦，傍晚 18–19 时为金浦 → 桂阳。金浦去弘大方向相反，仍要留等车时间。')}
 ${note('9 号线 · 先看急行停站','通勤观测时段 07–09、17:30–19:30。2026 年 11 月改表后，往开花、金浦方向最高拥挤率仍有 156% 和 168%。返程若车厢太满，汝矣岛可用 5 号线。')}</div>
 ${links(speedRefs)}
 <div class="heading"><h2>第一次坐首尔地铁</h2></div>
 ${rail(['仁川 T2','仁川 T1','金浦机场','麻谷渡口','数字媒体城','弘大入口','孔德','首尔站'])}
 <small>机场铁路主要站点示意，仁川至金浦之间省略部分站。两座仁川航站楼都在 B1 找车。</small>
 <div class="instructions">
 ${note('01　买卡、充值','便利店买实体 Tmoney，一人一张。卡费常见 ₩3,000–5,000，余额另充。先备韩元现金充 ₩15,000，够这两段还有余量。市内地铁成人卡起步 ₩1,550，距离增加会加价。')}
 ${note('02　选对车和方向','看线路颜色、编号、下一站和终点。在仁川找一般列车 일반열차 / All Stop，往 서울역。直达车 Express 不停金浦和弘大。9 号线 급행 是急行，会跳站。')}
 ${note('03　刷卡、换乘、出站','进出都刷同一张卡。站内跟 갈아타는 곳 或 Transfer，按换乘闸机提示再刷，别提前从 나가는 곳 出站。找电梯认 엘리베이터，出口按地图数字走。')}
 ${note('04　只坐一次','售票机选语种和到达站，普通成人单次票比卡价多 ₩100，另收 ₩500 押金。出站后把单次卡放进 보증금 환급기 退押金。首尔部分机器可用海外卡购票，机场铁路另看机器标识。')}
 </div>${links(metroRefs)}
 <div class="heading"><h2>末班与返程</h2></div>
 <div class="trains"><table><thead><tr><th>区间</th><th>车程</th><th>卡价</th><th>去程末班</th><th>反向末班</th></tr></thead><tbody>
 <tr><th>仁川 T1 → 金浦</th><td>38 分</td><td>₩4,350</td><td>23:56</td><td>00:02</td></tr>
 <tr><th>仁川 T2 → 金浦</th><td>44 分</td><td>₩4,950</td><td>23:50</td><td>00:02</td></tr>
 <tr><th>金浦 → 弘大入口</th><td>14–15 分</td><td>₩1,650</td><td>00:16</td><td>00:08</td></tr></tbody></table></div>
 <p class="hint">均为机场铁路普通车，2026 年 12 月平日及休息日常规表，00 时为次日。仁川末班止于数字媒体城，能去金浦，不能直达弘大。弘大回金浦可坐 23:48 机场方向，或 23:58、00:08 黔岩方向。临时调整看车站公告。</p>
 ${links(railRefs)}
 <div class="heading"><h2>什么时候打车更合算</h2></div>
 <div class="twocol">${note('算门到门时间','把地铁步行、换乘和等车一起算。旅行时我会把省下 15 分钟作为打车参考线。拖大箱子、爬坡或夜里错过末班可直接叫车。机场用正式乘车点，确认目的地、车型和高速费。')}
 ${note('首尔普通中型出租车','1.6 公里起步。日间 ₩4,800，22–23 时及 02–04 时 ₩5,800，23–02 时 ₩6,700。堵车有计时费用，平台费、过路费和其他车型另算。用 Kakao T 或 k.ride 时先检查地图落点。')}</div>
 <p class="lead">上车给司机看酒店完整韩文地址。可以说 <strong lang="ko">이 주소로 가 주세요.</strong>（请去这个地址。）</p>
 ${links([metroRefs[5],metroRefs[6],['Naver 地图','https://map.naver.com/'],speedRefs[0]])}`
 function zone(){const a=AREAS[$('#to').value],s=SPEED[a.district];$('#zone').innerHTML=note(a.name+' · 约 '+a.time+' 分钟',a.route+' '+s[4])+'<p class="hint">估算从金浦机场站候车到目的站出站，酒店到车站及出站后步行另加。</p>'+go('逛'+a.name,areaHref(a)); document.querySelectorAll('[data-zone]').forEach(el=>el.classList.toggle('picked',el.dataset.zone===a.district))}
 $('#to').onchange=zone;zone()
}
let airport='金浦'
function airports(){
 const g=airport==='金浦',t2=airport==='T2'
 const ap=places.filter(p=>p.area==='金浦'&&p.id!=='gmp-lotte')
 view.innerHTML=`${back()}${cover(g?'gm1':'in2','03　/　ICN + GMP','双机场指南','仁川只换乘，逛街留给首尔市区或金浦。')}
 <div class="heading airportfilter"><div class="segment">${['金浦','T1','T2'].map(a=>`<button data-ap="${a}" aria-pressed="${airport===a}">${a==='金浦'?'金浦 GMP':'仁川 '+a}</button>`).join('')}</div></div>
 ${g?note('金浦机场站 → 乐天商场','跟 롯데몰 标志走 3 号口一侧的地下通道。购物中心和百货都分 GF（B2）、MF（B1）。航站楼、百货和购物中心开关门时间不同。')+
 go('金浦晚餐和购物路线','#plan/gmp')+'　'+go('查 368 条商户与设施','#catalog/gmp')+nextDay()+
 '<details class="more"><summary>次日过安检后 · 免税店</summary>'+list([byId['gmp-lotte']])+'</details><div class="heading"><h2>金浦 · 安检外</h2><small>'+ap.length+' 处</small></div>'+list(ap)
 :note(airport+' · 到达层 → B1 交通中心','入境后按行李屏找转盘，过海关，到交通中心找 공항철도。直接坐首尔站方向普通列车，不能搭 Express。'+(t2?'T2 先经过 T1，到金浦约 44 分钟，刷卡 ₩4,950。':'T1 到金浦约 38 分钟，刷卡 ₩4,350。')+'另留入境、取行李、步行和候车时间。')+
 shots(['in2','ar1','gm1'])+note('到站后 · 先去酒店','下车站名 김포공항，出闸刷卡。若酒店在乐天商场一侧，跟 롯데몰 走，其他酒店先对韩文地址和接驳站。大件行李多也可从仁川正式出租车站直达酒店，问清高速费。')+
 go('先把车票买好','#tickets')+'　'+go('看放行李后的行程','#plan')+links(railRefs)}`
}
function sources(){
 view.innerHTML=back()+'<h1>资料与照片</h1><p class="lead">营业时间及活动资料核对至 2026 年 12 月 17 日，按首尔当地时间。地址、发售和活动证据列在各地点末尾。商场、品牌和餐厅可能分别调整营业，遇节假日请按当天公告。路线为编辑建议，未接入实时车流、库存和排队数据。</p>'+
 methods()+Object.entries(REFERENCES).map(([t,v])=>'<h3>'+t+'</h3>'+links(v)).join('')+
 '<div class="heading"><h2>街区实拍与图像授权</h2></div><p class="hint">街区图展示周边环境，活动图可能摄于往届。店内陈列请看各店原文和现场照片链接。照片来自 Wikimedia Commons，按各自许可缩放、压缩为 WebP，版面按比例裁切。若有改编，沿用对应原图许可。</p><div class="credits">'+
 Object.entries(IMAGES).map(([id,[caption,by,license,url,licenseUrl,title]])=>`<figure>${img(id)}<figcaption>${ext(caption,url)} · ${esc(by)} · ${licenseUrl?ext(license,licenseUrl):esc(license)}<small>${esc(title)}</small></figcaption></figure>`).join('')+'</div>'
}
function search(){
 $('.searchbox').innerHTML=`<div class="input">${ic('search')}<input type="search" aria-label="搜索关键词" placeholder="搜街区、店名、韩文或品类" autofocus><button id="close" aria-label="关闭">${ic('close')}</button></div><div id="matches"></div>`
 const input=$('.input input')
 function match(){
  const v=input.value.trim().toLowerCase().normalize('NFKC').replace('胶卷相机','胶片相机').replace(/亚欧亭|狎欧亭|鸭鸥亭|鸭欧亭/,'狎鸥亭').replace('新浦机场','金浦')
  const result= (type,url,x,y)=>`<a href="${url}"><small>${type}</small><div>${esc(x)}<span lang="ko">${esc(y)}</span></div>${ic('next',16)}</a>`
  const hit=a=>a.join(' ').toLowerCase().normalize('NFKC').includes(v)
  const links=all.filter(a=>v?hit([a.name,a.ko,a.key,a.hook,a.district,a.name==='金浦'?'金浦机场 GMP':a.name==='仁川'?'仁川机场 ICN':'']):['狎鸥亭','弘大','圣水','金浦'].includes(a.name)).map(a=>result('区域',areaHref(a),a.name,a.ko))
  const ps=places.filter(p=>v?hit([p.name,p.ko,p.spot,p.area,p.desc,p.tip,p.id,cnOf(p),NOTES[p.id]?.biz,NOTES[p.id]?.order,...p.tags]):p.tags.includes('限定')).map(p=>result(p.area,placeHref(p),p.name,cnOf(p)+' · '+p.ko))
  $('#matches').innerHTML='<p>'+(v?'找到 '+(links.length+ps.length)+' 项':'常用区域与限定')+'</p>'+[...links,...ps,result('名录','#catalog','查更多店铺和楼层','岛山 · 弘大 · 延南 · 圣水 · 金浦'),result('买票','#tickets','地铁怎么买票','T-money · 单次乘车卡')].join('')+(!links.length&&!ps.length?'<p>试试「首尔站」「咖啡」或「唱片」。</p>':'')
 }
 input.oninput=match;$('#close').onclick=()=>dlg.close();match();dlg.showModal();input.focus()
}
function render(){
 const a=location.hash.slice(1).split('/')
 route=a[0]||'home';part=a[1]
 if(route==='plan'){
  if(['16','17'].includes(a[2]))arrival=Number(a[2])
  if(['20','30','45'].includes(a[3]))hotelMins=Number(a[3])
  if(['T1','T2'].includes(a[4]))icn=a[4]
  if(dayChoices.some(x=>x[0]===a[5]))filmDay=a[5];else if(a[5]==='work')filmDay='wed'
 }
 try{tag=decodeURIComponent(a[2]||'全部')}catch{tag='全部'}
 if(!Object.hasOwn(cats,tag))tag='全部'
 layout=part==='list'?'list':'grid'
 if(dlg.open)dlg.close();if($('#enlarge').open)$('#enlarge').close()
 const pages={home,plan,picks,tickets,catalog,area,place,saved,airports,transit,sources}
 tools();if(Object.hasOwn(pages,route))pages[route]();else missing()
 document.title=(route==='home'?'首尔漫游':view.querySelector('h1')?.textContent||'首尔漫游')+' · Seoul Notes'
}
function rerenderFilter(){
 const top=$('.chips')?.getBoundingClientRect().top,x=$('.chips')?.scrollLeft
 const current=route==='area'?part:layout
 history.replaceState({...history.state},'', '#'+route+'/'+current+'/'+encodeURIComponent(tag))
 previousHash=location.hash; if(route==='area')area();else discover()
 const el=$('.chips')
 if(el){el.scrollLeft=x||0;if(top!==undefined)window.scrollBy(0,el.getBoundingClientRect().top-top)}
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('button'), a=e.target.closest('a')
 if(a&&dlg.open)dlg.close()
 if(e.target===dlg)dlg.close()
 if(a&&a.hash&&a.href===location.href){window.scrollTo(0,0)}
 if(!b)return
 const d=b.dataset
 if(d.like)toggle(d.like)
 if(d.search!==undefined)search()
 if(d.slide||d.index!==undefined){slide=d.slide?(slide+hero.length+Number(d.slide))%hero.length:Number(d.index);showHero()}
 if(d.layout){layout=d.layout;rerenderFilter()}
 if(d.tag){tag=d.tag;rerenderFilter()}
 if(d.ap){airport=d.ap;if(airport!=='金浦')icn=airport;airports()}
 if(d.copy){try{await navigator.clipboard.writeText(byId[d.copy].ko);message('韩文名已复制')}catch{const r=document.createRange();r.selectNodeContents(b.querySelector('span'));const s=getSelection();s.removeAllRanges();s.addRange(r);message('已选中，请长按复制')}}
})
document.addEventListener('keydown',e=>{if(e.key==='/'&&!dlg.open&&!$('#enlarge').open&&!e.target.closest('input,select')){e.preventDefault();search()}})
setInterval(()=>{if($('#time'))$('#time').textContent=seoulTime()},10000)
const positions=new Map()
let previousHash=location.hash,goingBack=false
history.scrollRestoration='manual'
window.addEventListener('popstate',e=>{goingBack=!!e.state?.visited})
window.addEventListener('hashchange',()=>{
 positions.set(previousHash,scrollY)
 render();window.scrollTo(0,goingBack?positions.get(location.hash)||0:0)
 previousHash=location.hash;history.replaceState({visited:true},'');goingBack=false
})
history.replaceState({visited:true},'')
render()
