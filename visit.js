'use strict'
const flights=[['乐天城市酒店 · 日夜通道','https://app.lottehotel.com/gimpo-city/ko/about/location'],['金浦国际线楼层 · 日航','https://www.jal.co.jp/jp/en/inter/airport/gmp/info/index.html'],['值机到安检 · 全日空','https://cad.www.ana.co.jp/en/jp/guide/prepare/airport-guide/international/gmp.html'],['金浦机场 · 流程','https://www.airport.co.kr/gimpo/cms/frCon/index.do?CONTENTS_NO=4&MENU_ID=1130']]
const farePages=[['韩国旅游发展局 · 购卡','https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140663'],['机场铁路 · 票价表','https://www.airportrailroad.com/train/normal/fare'],['单程卡图解','https://www.airportrailroad.com/train/normal/ticket']]
const directoryRefs=[['金浦乐天 · 商户表','https://maisondetalents.com/guide/store/lotte-gimpo-airport/brands'],['金浦乐天 · 服务设施','https://www.icn-info.co.kr/gimpo/facilities/lotte-mall'],['韩国公共数据 · 商圈名录','https://www.data.go.kr/data/15083033/fileData.do']]
const itineraries=[
 ['dosan','狎鸥亭','岛山旗舰店','suin3','换乘 1 次','55–70','昂跑、眼镜与香氛','第一选择，留出一小时试穿。','用约半小时看一栋楼，先挑最想逛的楼层。'],
 ['hongdae','弘大','弘大夜逛','hg1','机场铁路直达','20–30','韩牌、夜街与晚餐','想买衣服又想拍夜街，选这条。','这时进城最轻松，晚餐也从容。'],
 ['gmp','金浦','金浦乐天','gm1','地下通道','5–15','百货、韩餐与书店','下雨或不想赶车，留在金浦。','晚到、累了都适合，吃完就能回。']
]
let arrival=17, hotelMins=30, icn='T1', picked='food', zoneName='岛山'
const cnOf=p=>NOTES[p.id]?.cn||p.name
const cnLine=p=>cnOf(p)===p.name?'':`<div class="translated">${esc(cnOf(p))}</div>`
function report(p){
 const n=NOTES[p.id];if(!n)return ''
 return `<section class="review"><small>中文名 / 常用译名或店型说明</small><h3>${esc(n.cn)}</h3><p>${esc(n.biz)}</p>
 <h4>${esc(n.kind)} ${n.score?`<span>${esc(n.score)}</span>`:''}</h4>
 <p>${esc(n.good)}</p><p><strong>留意</strong>　${esc(n.caution)}</p>${n.order?`<p><strong>看什么 / 点什么</strong>　${esc(n.order)}</p>`:''}
 ${n.way?`<p><strong>到店</strong>　${esc(n.way)}</p>`:''}
 ${links(n.refs.filter((r,i,a)=>a.findIndex(x=>x[1]===r[1])===i))}</section>`
}
function shots(keys){return `<div class="shots">${keys.map(k=>`<figure><button data-photo="${k}" aria-label="放大${esc(IMAGES[k][0])}">${img(k)}</button><figcaption>${esc(IMAGES[k][0])}</figcaption></figure>`).join('')}</div>`}
function group(type,options,current,label){
 return `<div class="switches" role="group" aria-label="${label}">${options.map(([id,t])=>`<button data-${type}="${id}" aria-pressed="${id===current}">${t}</button>`).join('')}</div>`
}
const timeSwitch=()=>group('arrival',[[16,'16:00'],[17,'17:00']],arrival,'到金浦酒店的时间')
const areaFor=k=>itineraries.find(a=>a[0]===k)||itineraries[0]
function shortcuts(){return `<div class="quick">${[['tickets','train','地铁怎么买票'],['picks','food','吃什么 · 买什么'],['catalog','grid','查店铺名录']].map(([h,i,t])=>`<a href="#${h}">${ic(i,18)} ${t} ${ic('next',15)}</a>`).join('')}</div>`}
function front(){
 return `<section class="front"><div class="heading"><h2>今晚去哪儿</h2><div class="arrival"><small>到金浦酒店</small>${timeSwitch()}</div></div>
 <div class="choices">${(arrival===17?[itineraries[1],itineraries[0],itineraries[2]]:itineraries).map(([k,a,t,p,r,m,d,b,c],i)=>`<a href="${planHref(k)}" class="choice"><div class="visual">${img(p)}<span>0${i+1}　${r}</span></div>
 <h3>${t} ${ic('arrow',19)}</h3><small>从金浦机场站约 ${m} 分钟</small><p>${arrival===16?b:c}</p></a>`).join('')}</div>
 <a class="compare-link" href="${planHref('all')}">按星期对比五条路线和回酒店时间 ${ic('arrow',18)}</a>
 ${filmBanner()}${shortcuts()}</section>`
}
function nextDay(){
 return `<section class="tomorrow"><div class="heading"><h2>次日 08:00 · 金浦国际线</h2></div>
 <p>建议 <b>06:00 前到国际航站楼</b>，预留两小时。实际开柜、托运行李截止和登机时间以承运航司通知为准。若航司要求更早，整体前移。</p>
 <div class="twocol">${note('前晚 · 确认酒店到航站楼','先问前台清晨通道和接驳时间。若住乐天城市酒店，按酒店路线反向，从 1F 大堂经影院一侧走地面斑马线到国际楼 1 号门，别依赖商场开门。备好护照，整理托运，通道不通就请前台约车。给司机看 김포공항 국제선 출발층（金浦机场国际线出发层）。')}
 ${note('清晨 · 按酒店位置倒推','若退房及等车共 15 分钟，去航站楼用 20 分钟，05:20 到前台，预计 05:55 到。抵达后看航班屏，国际楼 2F 值机托运，3F 安检、出境，再去登机口。')}</div>
 ${links(flights)}</section>`
}
function fromIncheon(){
 const t=icn==='T2'
 return `<div class="start"><div class="heading"><h2>仁川落地，直奔金浦</h2>${group('icn',[['T1','仁川 T1'],['T2','仁川 T2']],icn,'抵达航站楼')}</div>
 ${rail(['仁川 '+icn,'入境取行李','交通中心 B1','普通车 → 首尔站方向','金浦机场','酒店放行李'])}
 <p>入境、取行李、过海关后跟 <b>Airport Railroad / 공항철도</b>。在 B1 坐 <b>일반열차</b>，到 <b>김포공항</b> 下车。${t?'T2 发车后先经 T1，全程约 44 分，成人卡 ₩4,950。':'T1 出发约 38 分，成人卡 ₩4,350。'}另算步行、等车和去酒店的时间。大箱多就从正式出租车站给司机看酒店韩文地址。</p>
 ${go('看图买票','#tickets')} ${go('双机场指南','#airports')}</div>`
}
function tickets(){
 const t=icn==='T2'
 view.innerHTML=`${back()}${cover('ar1','ICN　→　GMP　/　AREX','地铁怎么买票','每人一张卡，普通车到金浦。进出站都要刷。')}
 <div class="heading"><h2>只待一晚，怎么买</h2>${group('icn',[['T1','仁川 T1'],['T2','仁川 T2']],icn,'抵达航站楼')}</div>
 <div class="twocol">${note('省事 · T-money 交通卡','到达厅找 CU、GS25 或 7-Eleven。成人每人买一张普通卡，常见卡费 ₩3,000–5,000，另用韩元现金充 ₩15,000。每人约备 ₩20,000，卡面不同价格会变。')}
 ${note('省钱 · 单次乘车卡','只坐几趟，按程买通常更便宜。到 B1 普通车售票机选中文 → 单程票 → 金浦机场 김포공항 → 成人及人数 → 投入韩元 → 取票找零。每次出闸后，去押金退款机 보증금 환급기 插卡退 ₩500。')}</div>
 <div class="say"><small>给便利店店员看 · 一张卡充一万五</small><strong lang="ko">티머니 카드 한 장 주세요.<br>만 오천 원 충전해 주세요.</strong><span>请给我一张 T-money 卡，充值 15,000 韩元。</span></div>
 <div class="heading"><h2>${icn} 到金浦 · 成人一人</h2></div>
 <div class="price"><div>刷交通卡<strong>₩${t?'4,950':'4,350'}</strong>直接从余额扣</div><div>单次票实付<strong>₩${t?'5,550':'4,950'}</strong>含可退押金 ₩500</div><div>退押金后票价<strong>₩${t?'5,050':'4,450'}</strong>比刷卡多 ₩100</div></div>
 <p class="lead">例如再坐金浦 ⇄ 弘大，每程刷卡 ₩1,650。三程合计刷卡 ₩${t?'8,250':'7,650'}，另算购卡费。三次单程票退押后共 ₩${t?'8,550':'7,950'}。</p>
 ${shots(['gmst1','tik1','ar1'])}
 <div class="signs"><div><b>일반열차</b><span>All Stop Train</span>坐这班 · 金浦停靠</div><div><b>직통열차</b><span>Express Train</span>跳过 · 不停金浦</div></div>
 <div class="heading"><h2>过闸以后认这几个词</h2></div>
 <div class="steps">${[['01','일반열차 · All Stop Train','在仁川跟 B1 机场铁路标志，选往 서울역（首尔站）的普通车。橙色 Express 直达车不停金浦。'],['02','김포공항 · Gimpo Airport','进闸用卡贴感应区，听到提示收好卡。约 '+(t?44:38)+' 分钟到金浦，带好行李。出闸再刷同一张卡。'],['03','갈아타는 곳 · Transfer','进城换乘时跟换乘标志，经过换乘闸机按提示刷同一张卡，留在付费区内。单次票按最终到达站购买。'],['04','나가는 곳 · Exit','到站按出口号码走，找电梯认 엘리베이터。余额不够就去站内 충전 充值机，选中文、放卡、选金额、放现金，等写入完成取卡。']].map(step).join('')}</div>
 ${links(farePages)}${go('看今晚的来回路线','#plan')}　${go('查全城交通','#transit')}`
}
function step([time,title,body]){return `<article><time>${time}</time><div><h3>${title}</h3><p>${body}</p></div></article>`}
function localRoutes(){
 const linksTo=(s)=>s.split(' ').map(x=>short(x,cnOf(byId[x]))).join(' → ')
 return `<div class="heading"><h2>岛山的三条小街</h2></div>
 <p class="lead">从狎鸥亭罗德奥站 5 号口出发，挑一条走。数字是门牌号。想拍建筑就走第一条，想试眼镜就走第三条。</p>
 <div class="lanes">${[
  ['선릉로153길','35　37　38','manmade-dosan supreme-dosan lv-dosan','韩国设计师男装、纽约滑板街牌和路易威登图书馆外墙。先拍 38 号外立面，再问 Seoul Grey 尺码，35 号可逛到约 20:30。'],
  ['언주로168길','30　31','on-dosan wiggle-dosan','跑鞋和运动外套放在 30 号试，31 号看彩色家居和倒置房间。两家都按 20:00 关门算。隔壁贝果店 18:00 就收。'],
  ['압구정로46길','78　55　50','stussy-seoul perfumer-h haus-dosan','先看街头服饰，再试英国香水。两家 20:00 关，最后把时间给 21:00 关的眼镜、香氛与装置空间。']
 ].map(([name,num,ids,copy])=>`<article><small lang="ko">${name}　${num}</small><h3>${linksTo(ids)}</h3><p>${copy}</p>${ext('在地图找这条街',where('서울 강남구 '+name),'maplink')}</article>`).join('')}</div>`
}
function sequence(k){
 const late=arrival===17
 const base=arrival*60+hotelMins
 const wrap=late?Math.min(180,20*60+30-base):215
 const time=(n)=>tt(base+n)
 const items=[[tt(arrival*60),'金浦酒店 · 办入住','放好行李，存下酒店韩文名和地址。'+(k==='gmp'?'问前台怎么走到乐天商场。':'到金浦机场站，以下从进站候车算起。')]]
 if(k==='dosan'){
  items.push([time(0),'金浦机场站 → 宣靖陵','认 <b>9 号线 급행</b>，往中央报勋医院 중앙보훈병원 方向。坐到 <b>선정릉</b>，别看成 선릉。普通车会多停，若坐普通车按导航重算。'],
  [time(50)+' 左右','站内转黄色水仁·盆唐线','认 <b>수인분당선</b>，朝江南区厅、往十里 왕십리 方向。经过江南区厅 강남구청，第 2 站到 <b>狎鸥亭罗德奥 압구정로데오</b>。找 K212 的 5 号口，别跑去 3 号线狎鸥亭。'],
  [time(70),'5 号口 → 岛山街区','出站后再走 10–15 分钟。按 70 分钟到站预算，实际以急行和换乘等待为准。'],
  [time(85),late?'先看一栋复合旗舰':'先试跑鞋，再拍彩色杂货店',late?`按地图步行到 ${short('haus-dosan','HAUS 岛山')}，2F 试光学镜框，3F 看墨镜，4F 闻香氛。时间只够选一两层，B1 甜品排队就跳过。`:`先试 ${short('on-dosan','昂跑 On')} 的跑鞋和外套，过到 31 号 ${short('wiggle-dosan','扭扭花')} 拍彩色陈列。只对眼镜感兴趣就换成 ${short('haus-dosan','HAUS 岛山')}。`],
  [time(late?wrap-60:155),'往车站走，吃一锅安东炖鸡',`走去餐厅留 10–15 分钟。${short('bongchu-rodeo','凤雏炖鸡')} 在 2F，小锅约 ₩27,000。周日按 20:20 截单提前入座。若需等位超过 10 分钟，改吃快餐或回金浦，别临时加烤肉。`],
  [time(wrap),'从餐厅返程','回 K212，水仁·盆唐线往江南区厅方向坐两站到宣靖陵，在站内转 9 号线往金浦机场 김포공항。优先选停靠金浦的急行，核对列车终点。'],
  [time(wrap+90),'预计回到酒店','回程给步行、等车、换乘和末段共留 90 分钟。若 19:30 才到岛山，保留一家店，晚餐改简餐。'])
 }else if(k==='hongdae'){
  items.push([time(0),'机场铁路普通车 · 往首尔站','从 김포공항 坐 공항철도 普通车。若终点标数字媒体城，下一班再上。经过麻谷渡口、数字媒体城，第 3 站弘大入口 홍대입구。车上约 14–15 分钟，成人卡 ₩1,650。'],
  [time(30),'杨花路 · 帽子和韩牌',`先走 8 号口。杨花路 176 号 ${short('emis-hongdae','艾米斯')} 试帽，164 号 ${short('musinsa-hongdae','武神社服饰集合店')} 试夹克。想翻唱片，${filmDay==='sun'&&arrival===17?'今天 18:00 关门，直接跳过。':short('gimbab','紫菜包饭唱片行')+' 要放在晚饭前，周日 18:00 关，周一至四 17:30–18:00 暂停。'}`],
  [time(90),'先吃饭，控制等位',`8 号口附近 ${short('donsubaek','豚水白')} 点一碗 ₩9,000 汤饭。想吃烤肉则往 9 号口那侧走，${short('jeju-grill','济州特别家')} 两人分 500 克，若排队直接吃汤饭。`],
  [time(150),'弘益路 · 试鞋与夜街',`${short('kicks-hongdae','MUSINSA 鞋店')} 看鞋，路上拍店招霓虹。若烤肉吃得久，删掉试鞋，按时回地铁站。`],
  [time(200),'弘大入口 → 金浦机场','跟蓝色机场铁路 공항철도 走，选往仁川机场 인천공항 或黔岩 검암 的普通车。经过数字媒体城、麻谷渡口，在金浦机场下。'],
  [time(245),'预计回到酒店','含车站步行和最后一段约 45 分钟。购物袋多就先比较出租车门到门时间。'])
 }else{
  items.push([time(0),'沿 롯데몰 指示步行','从酒店按前台指引去乐天商场。若经金浦机场站，走 3 号口一侧的地下通道。商场分购物中心 쇼핑몰 和百货 백화점，GF 对应地下二层，MF 对应地下一层。'],
  [time(15),'百货 GF · 先逛早关的店',`${short('gmp-marithe','玛丽黛')} 看针织与牛仔，平日按 20:00 关。留意百货休店日。`],
  [time(60),'购物中心 GF · 吃晚饭',`${short('gmp-jeonghee','贞熙')} 的蕨菜奶油面片配青花鱼锅巴饭，20:00 截单。满座就上 MF 找 ${short('gmp-manseok','满石庄嫩豆腐锅')}。`],
  [time(115),'购物中心 GF · 衣服与玩具',`${short('gmp-satur','SATUR 周六服饰')} 试短夹克，${short('gmp-musinsa','武神社标准系列')} 比较长裤。想吃甜品，先在同层买 ${short('gmp-knotted','Knotted 甜甜圈')} 再上楼。`],
  [time(165),'百货 MF · 书与唱片',`在 ${short('gmp-books','永丰文库')} 翻摄影书和实体专辑。晚间沿原路回酒店，不必再下楼找甜甜圈。`],
  [time(200),'原路回酒店','回到地下通道，按酒店方向走。预留 20 分钟，晚间如有封闭，向服务台问地面出口。'],
  [time(220),'预计回到酒店','前晚买好伴手礼，次日清晨优先过安检。'])
 }
 return items
}
function mainPlan(k){
 const [,a,t,p,r,m,d]=areaFor(k), seq=sequence(k),ap=k==='dosan',hh=k==='hongdae'
 const dest=AREAS[a]
 view.innerHTML=`${back()}${cover(p,'ICN　→　GMP　/　ONE NIGHT','首晚路线','今晚只逛一片，明早从金浦出发。')}
 ${travelSettings(k)}
 <div class="it-summary"><small>${a}　/　${r}　·　${m} 分钟</small><h2>${ap&&arrival===17?'HAUS 岛山 · 眼镜与香氛':d}</h2>
 <p>${ap&&arrival===17&&hotelMins===45?'约 19:10 才到店，建议改弘大。坚持去岛山就只选 HAUS。':areaFor(k)[arrival===16?7:8]} <span class="rt">约 <b>${seq.at(-1)[0]}</b> 回酒店</span></p></div>
 <p class="hint">全程为韩国时间。站到出口用时含候车，时刻是行程预算。周五晚、节假日及下雪多留 15 分钟。若预计 22:00 后才回酒店，先删最后一家店，或改弘大、金浦。</p>
 ${fromIncheon()}
 <div class="heading"><h2>${t} · 来回走法</h2></div>
 ${hh?trainHints():''}
 ${rail(ap?['金浦机场 9','宣靖陵 换线','江南区厅','罗德奥 K212','5 号口']:hh?['金浦机场','麻谷渡口','数字媒体城','弘大入口','8 / 9 号口']:['金浦机场站','롯데몰','百货 GF','购物中心 GF','MF 书店'])}
 ${shots(ap?['nine5','sele3','suin3']:hh?['hotong6','hotong1','hg1']:['gm1','gmst6','bowl4'])}
 <div class="steps">${seq.map(step).join('')}</div>
 <div class="cross">${go('沿途怎么拍','#picks/photo')}${go('看 2026 新店','#picks/recent')}${go('查限定款','#picks/limit')}</div>
 ${note('打车判断',ap?'17–19 时跨城容易堵，默认 9 号线急行。返程若太挤，先看地图实时车程，加上等车仍能省 15 分钟再打车。':hh?'机场铁路直达，往返优先坐车。逛完提着多袋东西、多人同行或下雪时，比较叫车等待和到店总时间。':'走地下通道不受路堵影响。酒店若在机场外又有大件行李，叫车直接填酒店韩文地址。')}
 ${ap?localRoutes():''}
 <div class="actions"><a class="primary" href="${areaHref(dest)}">看${a}全部精选 ${ic('arrow',18)}</a><a class="secondary" href="#catalog/${k}">查店铺名录</a></div>
 ${nextDay()}${links([...railRefs.slice(0,2),...metroRefs.slice(0,2),...(ap?[['首尔市 · 罗德奥 5 号口','https://english.visitseoul.net/shopping/GentleMonsterHausDosan/ENPozt8oi'],['HAUS 岛山楼层','https://www.nudake.com/kr/ko/cs/faq/teahouse'],['凤雏截单','https://www.diningcode.com/profile.php?rid=6888b1kicrYp']]:hh?[['唱片行营业','https://www.gimbabrecords.com/shopinfo/faq.html']]:[['乐天通道','https://app.lottehotel.com/gimpo-city/ko/about/location']])])}${go('查分区高峰与地铁','#transit')}`
 $('#hotel').onchange=e=>{hotelMins=Number(e.target.value);plan()}
}
const highlights={
 photo:[['lv-dosan','exact0','岛山 · 建筑立面'],['wiggle-dosan','dos1','岛山 · 彩色布景'],['beauty-hongdae','hdn1','弘大 · 亮灯时分'],['gyeongui-forest','yeonnam1','延南 · 街头散步'],['gmp-deck','gm1','金浦 · 飞机与地面标线'],['gmp-museum','gmst6','金浦 · 提早到的备选']],
 recent:[['mtwey','se5','12 月 · 圣水配饰'],['on-dosan','dos1','11 月 · 岛山运动服饰'],['sennok','ss4','10 月 · 圣水香氛'],['miseki','hg1','10 月 · 弘大时装'],['madhappy','coat3','9 月 · 岛山休闲装'],['beauty-hongdae','hdn1','9 月 · 弘大美妆']],
 food:[['bongchu-rodeo','foodchicken2','岛山 · 两人分一锅'],['donsubaek','bab2','弘大 · 一人也好点'],['gmp-jeonghee','suje1','金浦 · 想尝新口味'],['jeju-grill','ding3','弘大 · 两个人吃烤肉'],['dosan-butcher','food1','岛山 · 烤肉备选'],['gmp-manseok','gm1','金浦 · 想喝热汤']],
 buy:[['on-dosan','dos1','岛山 · 2026 新开跑鞋店'],['haus-dosan','exact0','岛山 · 看装置试眼镜'],['manmade-dosan','coat3','岛山 · 韩国设计师成衣'],['kicks-hongdae','hg1','弘大 · 一次试多双鞋'],['gmp-marithe','gm1','金浦 · 针织与牛仔'],['gimbab','hdn1','弘大 · 上楼翻独立唱片']],
 limit:[['lv-dosan','exact0','岛山 · 门店发售记录'],['madhappy','coat1','岛山 · 首尔系列'],['emis-hongdae','hg1','弘大 · 指定渠道'],['gmp-sand','gm1','金浦 · 指定店伴手礼'],['sennok','se5','圣水 · 旗舰店限定记录'],['le-labo','han2','汉南 · 城市香水']]
}
function photoTip(p){
 return ({
 'lv-dosan':'站在人行道内侧，镜头保持水平。先把巨型书脊和路人一起拍，再靠近拍材质，避开车道。外立面依当期主题而变。',
 'gyeongui-forest':'弘大入口站 3 号口起步，沿原铁路的长轴取景。等单人从店铺暖光前走过，再折返车站。',
 'gmp-museum':'先在入口找出机翼和建筑框线重叠的位置，再拍展品细节。17:30 停止入场，17 点才到酒店就跳过。'
 })[p.id]||p.tip
}
function picks(){
 if(Object.hasOwn(highlights,part))picked=part
 const z=highlights[picked]
 const tc=picked==='recent'?['新店']:picked==='photo'?['拍照']:picked==='food'?['美食','咖啡']:picked==='limit'?['限定']:['时尚','购物','唱片']
 const other=places.filter(p=>p.tags.some(t=>tc.includes(t))&&!z.some(x=>x[0]===p.id))
 view.innerHTML=`${back()}${cover(picked==='photo'?'yeonnam4':picked==='recent'?'coat1':picked==='food'?'food1':picked==='buy'?'hg1':'exact0','SEOUL　/　EDITORS’ PICKS','吃喝与购物','按到店方便、特色和晚间营业筛选，再看顾客怎么说。')}
 ${group('pick',[['food','今晚吃什么'],['buy','好逛的店'],['limit','限定购买'],['photo','拍照点'],['recent','2026 新店']],picked,'挑选主题')}
 <p class="lead">${picked==='photo'?'街区配图用于认识周围环境。店内陈列会变化，点进详情可查门店实拍。商店拍摄先问能否取景，机场只在开放观景区拍。':picked==='recent'?'按已查到的开店月份倒序。想把时间花在最新一间，岛山看昂跑，弘大看美妆和潮服。新开业不代表开业赠品还在。':picked==='food'?'先看哪家适合同行人数、几点截单，再看口味。评分附平台与样本，跨平台不直接排名。':picked==='limit'?'有过发售记录，库存待到店确认。可给店员看「이 매장 한정 상품이 있나요?」（这里有门店限定吗？）':'每区先选最值得停留的一间。中文名包含通行译法、音译或店型说明，找店请用韩文名。'}</p>
 <div class="featured-list">${z.map(([id,k,title])=>{
 const p=byId[id],n=NOTES[id]
 return `<a href="${placeHref(p)}"><figure>${img(k)}<figcaption>${esc(IMAGES[k][0])}</figcaption></figure>
 <div><small>${title}</small><h3>${cnOf(p)} ${ic('next',16)}</h3><span>${esc(p.name)}</span>
 <p>${esc(n?.biz||p.desc)}</p><p>${esc(picked==="photo"?photoTip(p):picked==="recent"?p.desc:n?.order||p.tip)}</p>
 <div class="voice"><b>${esc(n?.score||n?.kind||'编辑建议')}</b><p>${esc(n?.good||p.desc)} ${esc(n?.caution||'')}</p></div>
 <small>${esc(p.hours)}</small></div></a>`
 }).join('')}</div>
 ${go('查金浦与首尔店铺名录','#catalog')}
 <details class="more"><summary>其余${picked==='photo'?'拍照点':picked==='recent'?'新店':picked==='food'?'餐饮和咖啡':picked==='buy'?'购物店铺':'限定'} · ${other.length} 处</summary>${list(other)}</details>`
}
const areaNames={dosan:'岛山',hongdae:'弘大',gmp:'金浦',yeonnam:'延南',seongsu:'圣水'}
const slugFor=z=>Object.keys(areaNames).find(k=>areaNames[k]===z)
let registryLoading
function catalog(){
 if(Object.hasOwn(areaNames,part))zoneName=areaNames[part]
 const mall=zoneName==='金浦'
 const area=mall?'金浦':zoneName==='岛山'?'狎鸥亭':zoneName
 view.innerHTML=`${back()}${cover(AREAS[area].photo,'SHOP FINDER　/　SEOUL','店铺名录','按街道、韩文店名或品类查位置，点开地图对分店。')}
 ${group('zone',Object.entries(areaNames),slugFor(zoneName),'名录区域')}
 <p class="lead">${mall?'乐天购物中心和百货分开标楼层。337 条商户与餐饮记录，另有 31 条设施。GF 是地下二层，MF 是地下一层。':'韩国商圈名录 · 2026 年 9 月底。四个范围共 7,453 条餐饮与零售记录，距离按各自中心直线粗算。未逐一核实营业情况。店铺用登记韩名，中文是分类。'}</p>
 ${go('看'+area+'逐店介绍与评价',areaHref(AREAS[area]))}
 <div id="book" aria-live="polite">正在载入名录…</div>
 <details class="more"><summary>覆盖范围与核对方法</summary><p>金浦采用 12 月 13 日的商户楼层整理和 9 月设施表，按店名和楼层整理，同品牌不同楼层分列。楼层表为第三方转载。中文含音译与店型说明，店名以韩文或原文为准。</p>
 <p id="scope"></p><p>「搜评价」会在 Naver 搜索原名、地址及韩文 후기，结果可能含同名分店或推广文章。名录仅用于发现店铺。登记不等于仍营业，韩文招牌和登记名可能有差异。出发前点地图核对地址、近期照片和当日营业时间。登记店名与地图不一致时，用道路地址搜索。单独查过的店有精选详情，名录其余条目没有逐一核实营业与评价。</p>
 ${links(directoryRefs)}</details>`
 setScope()
 if(mall||window.REGISTRY)return fillBook(mall)
 if(!registryLoading)registryLoading=new Promise((resolve,reject)=>{
  let s=document.createElement('script');s.src='data/registry.js';s.onload=resolve;s.onerror=reject;document.head.append(s)
 })
 registryLoading.then(()=>{if(route==='catalog'&&zoneName!=='金浦')fillBook(false)}).catch(()=>{
  registryLoading=null
  if(route==='catalog'&&zoneName!=='金浦')$('#book').innerHTML='<p>名录未能载入。请检查连接后重试。</p><button class="secondary" data-reload>重新载入</button>'
 })
}
function setScope(){
 $('#scope').textContent='从韩国小商工人市场振兴公团的首尔商户资料中筛选餐饮与零售。首尔原始 552,422 条，范围内符合分类的有 7,582 条。按名称和道路地址去重后余 7,453 条。岛山 37.524, 127.0368 周围 650 米，弘大 37.5543, 126.9237 周围 650 米，延南 37.562, 126.922 周围 550 米，圣水 37.5435, 127.054 周围 600 米。重叠归最近中心，部分门牌下可能有多间同名店。未覆盖整座首尔。'
}
function fillBook(mall){
 const rows=mall?GMPINDEX:REGISTRY.filter(r=>r[0]===zoneName)
 const options=i=>[...new Set(rows.map(x=>x[i]))].sort((a,b)=>a.localeCompare(b,'zh')).map(v=>`<option>${esc(v)}</option>`).join('')
 $('#book').innerHTML=`<div class="look"><input id="term" type="search" aria-label="搜名录" placeholder="${mall?'搜中文、韩文、品牌或店型':'搜韩文店名、地址或中文品类'}"><select id="cat" aria-label="类别"><option value="">全部品类</option>${options(mall?2:3)}</select>${mall?`<select id="floor" aria-label="楼层"><option value="">全部楼层</option>${options(1)}</select>`:''}</div>
 <div id="total"></div><div id="rows"></div><button id="moreRows" class="secondary">再看 30 条</button>`
 let limit=30
 function filterBook(){
  const norm=s=>s.normalize('NFKC').toLowerCase().replace(/\s/g,'')
  const term=norm($('#term').value),cat=$('#cat').value,floor=$('#floor')?.value
  const filtered=rows.filter(r=>(!cat||cat===r[mall?2:3])&&(!floor||r[1]===floor)&&(!term||norm((mall?[...r.slice(0,3),...r.slice(4)]:r.slice(1,5)).join(' ')).includes(term)))
  $('#total').textContent=zoneName+' · '+filtered.length.toLocaleString()+' 条匹配 / 共 '+rows.length.toLocaleString()+' 条'
  $('#rows').innerHTML=filtered.slice(0,limit).map(r=>{
   const [primary,sub,tag,address,query]=mall?[r[4],r[0],r[2]+' · '+r[5],r[1],'롯데몰 김포공항 '+r[0]]:[r[1],r[4],r[3]+' · 约 '+r[5]+' 米',r[2],r[1]+' '+r[2]]
   return `<article><div><small>${esc(tag)}</small><h3 lang="ko">${esc(primary)}</h3><p>${esc(sub)}　${esc(address)}</p></div><div>${ext('地图',where(query),'maplink')}${ext('搜评价','https://search.naver.com/search.naver?query='+encodeURIComponent(query+' 후기'),'maplink')}${mall?ext('楼层表',r[3],'maplink'):''}</div></article>`
  }).join('')||'<p>未找到对应记录。试试缩短关键词、换用韩文或取消条件。</p>'
  $('#moreRows').hidden=filtered.length<=limit
 }
 $('#moreRows').onclick=()=>{limit+=30;filterBook()}
 $('#book').oninput=e=>{limit=30;filterBook()}
 filterBook()
}
function methods(){
 const reviewed=Object.values(NOTES)
 return `<div class="heading"><h2>如何选店和核对</h2></div><p>先按金浦出发、晚间营业和末段步行筛路线。按韩文店名与分店地址找品牌店铺表、旅游局资料及当地报道，再用韩文菜单、食记和评论交叉比对。冲突时列出差异，行程按较早的截单时间安排。</p>
 <p>首尔和金浦共 ${reviewed.length} 个精选条目。${['顾客反馈','实访报道','媒体报道','社群反馈','编辑判断'].map(t=>t+' '+reviewed.filter(n=>n.kind===t).length+' 条').join('，')}。顾客反馈可能来自个别评论，分数仅代表标注平台的查阅快照。活动与场地的评价分开看。对没有可靠点评的门店，仅给选购或拍摄建议。</p>
 <p>品牌中文包括常用译名、音译和店型说明，检索请用原文。价格用韩元，限定仅表明有过发售。名录中的登记与楼层记录单列，与精选可重叠。</p>
 ${go('查名录和范围','#catalog')}${links([...directoryRefs,...farePages,...flights])}`
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 const d=b.dataset
 if(d.photo){
  const box=$('#enlarge')
  box.innerHTML=`<button aria-label="关闭大图" data-dismiss>${ic('close',22)}</button>${img(d.photo,false)}<p>${esc(IMAGES[d.photo][0])}　${ext('原图和授权',IMAGES[d.photo][3])}</p>`
  box.showModal()
 }
 if('dismiss' in d)$('#enlarge').close()
 if(d.filmday){filmDay=d.filmday;plan()}
 if(d.arrival){
  arrival=Number(d.arrival)
  if(route==='home')$('.front').outerHTML=front()
  else plan()
 }
 if(d.icn){icn=d.icn;route==='tickets'?tickets():plan()}
 if(d.night||d.pick||d.zone){
  const hash=d.night?planHref(d.night):'#'+route+'/'+(d.pick||d.zone)
  history.replaceState({visited:true},'',hash)
  previousHash=hash
  render()
  const chosen=$('.switches [aria-pressed="true"][data-pick]')
  if(chosen)chosen.parentElement.scrollLeft=chosen.offsetLeft-chosen.parentElement.offsetLeft-24
 }
 if('reload'in d)catalog()
})
// One optional evening on Namdaemun Camera Street. Times are planning buffers.
function filmBanner(){
 return `<a class="film-banner" href="${planHref('film')}">${img('vtca1')}<div><small>摄影专题　/　FILM</small><h3>南大门挑胶片相机</h3><p>${arrival===16?'先逛晓星相机，再去明洞吃刀切面。':'先看闭店时间，再决定去南大门还是弘大。'}</p></div>${ic('arrow',21)}</a>`
}
function filmContact(p){
 const phone={'hyosung-camera':'02-752-9599','ally-camera':'1666-0136'}[p.id]
 return phone?`<div class="actions"><a href="tel:${phone}" class="secondary">致电 ${phone}</a><a class="primary" href="${planHref(p.id==='ally-camera'?'ally':'film')}">看胶片路线 ${ic('arrow',16)}</a></div>`:''
}
// Keep route, day and luggage allowance together in each shareable URL.
const dayChoices=[['any','未定'],['mon','周一、二'],['wed','周三至五'],['sat','周六'],['sun','周日']]
let filmDay='any'
const routeNames={all:'对比',hongdae:'弘大',dosan:'岛山',gmp:'金浦',film:'买相机',ally:'看收藏'}
const planHref=id=>`#plan/${id}/${arrival}/${hotelMins}/${icn}/${filmDay}`
const onWeekend=()=>filmDay==='sat'||filmDay==='sun'
const arexTable=[['金浦机场站 · 时刻表','https://www.airportrailroad.com/train/normal/info/050/0'],['弘大入口站 · 时刻表','https://www.airportrailroad.com/train/normal/info/030/0']]
function trainHints(){
 const dep=arrival*60+hotelMins
 // Use only the documented departures for the two hotel arrival windows.
 const wd=[[3,8,12,17,24,33,39,45,51,59],[3,9,13,17,24,27,31,39,48,53,59]]
 const we=[[3,10,17,24,28,36,44,51,59],[3,10,19,27,32,39,43,51,59]]
 const times=a=>a[arrival-16].filter(m=>m>=hotelMins+4).slice(0,2).map(m=>tt(arrival*60+m)).join('、')
 const b=filmDay==='any'?`平日 ${times(wd)}，休息日 ${times(we)}`:onWeekend()?`休息日 ${times(we)}`:`平日 ${times(wd)}`
 return `<div class="train-tip"><b>${ic('train',18)} ${tt(dep)} 到金浦机场站，参考这两班</b><p>${b}。预留至少 4 分钟进站，选终点首尔站 서울역 的普通车。班次按官方常规表筛选，韩国节假日及临时调整看站台屏幕。</p>${links(arexTable)}</div>`
}
function travelSettings(k){
 return `<div class="heading"><h2>到金浦酒店</h2>${timeSwitch()}</div>
 <div class="setup"><label>入住、放行李和步行 <select id="hotel">${[20,30,45].map(m=>`<option value="${m}" ${m===hotelMins?'selected':''}>${m} 分钟</option>`).join('')}</select></label>
 <span>约 ${tt(arrival*60+hotelMins)} 到车站或商场入口</span></div>
 <div class="dow"><small>当天</small>${group('filmday',dayChoices,filmDay,'出行日')}</div>
 <div class="chooser">${group('night',Object.entries(routeNames),k,'比较或查看路线')}</div>`
}
function cameraFit(id){
 const dep=arrival*60+hotelMins
 const buy=id==='film',early=dep+(buy?45:35),latest=dep+(buy?60:50)
 const close=buy&&filmDay==='sat'?1080:1140
 const closed=buy?filmDay==='sun':filmDay==='mon'
 const spare=close-latest, conditional=filmDay==='any'
 const fit=!closed&&spare>=(buy?20:35)
 const blocked=closed?(buy?'周日店休':'周一、二按休息安排'):'余量太短'
 const range=tt(early)+'–'+tt(latest)
 const when=buy?(conditional?'仅按工作日估算，周六 18:00 关，周日休息。':filmDay==='sat'?'周六按 18:00 关门计算。':'工作日按 19:00 关门计算。'):'展厅按周三至日 12:00–19:00 安排。'
 const tip=fit?`${when} 按较晚到达算，约剩 ${spare} 分钟。${buy?'先确认机型和能否试机。':'只看收藏，体验课另约。'}`:`${blocked}，建议直接去弘大。${closed?'':when}`
 return {buy,early,latest,close,closed,spare,fit,range,tip,conditional,verdict:fit?(buy?(spare<45?'只看指定机型':'可以仔细挑机'):'先确认展厅开放'):blocked}
}
function optionsForTonight(){
 const base=arrival*60+hotelMins
 const h=cameraFit('film'),a=cameraFit('ally')
 const routes=[
 ['hongdae','弘大 · 逛店吃饭','hg1','首选',tt(base+30),tt(base+245),'机场铁路直达，韩牌、汤饭、鞋店和夜街都在步行范围。','不换乘'],
 ['dosan','狎鸥亭 · 岛山旗舰','suin3',base>1050?'偏赶':'看旗舰店',tt(base+85),sequence('dosan').at(-1)[0],arrival===17?('主逛 HAUS 岛山，'+sequence('dosan')[5][0]+' 离店吃炖鸡。别把三条街都排进去。'):'昂跑与扭扭花同街，眼镜和香氛可改选 HAUS 岛山。','换乘 1 次'],
 ['gmp','金浦 · 乐天商场','gm1','最省力',tt(base+15),tt(base+220),'先去早关门的百货，吃贞熙，再看韩牌基础款、摄影书和唱片。','步行'],
 ['ally','城山洞 → 弘大','vtca1',a.verdict,a.range,'21:00',a.fit?'艾莉相机有 500 多台展藏。周三至日先看老机，再去弘大吃饭。':a.tip,'看收藏'],
 ['film','南大门 → 明洞','vtfm2',h.verdict,h.range,'21:15',h.fit?(h.conditional&&arrival===17?'只建议工作日确认现货后去。周六 18:00 即关，周日休息。':h.tip):h.tip,'买机身']
 ]
 return routes.map(([id,name,pic,badge,reach,home,desc,label],i)=>{
  const off=(id==='film'&&!h.fit)||(id==='ally'&&!a.fit)
  return `<a class="option-card${off?' off':''}" href="${planHref(id)}"><div>${img(pic)}<span>0${i+1}　${label}</span></div><section><small>${badge}</small><h3>${name} ${ic('arrow',17)}</h3><p>${desc}</p><div class="timepair">${off?'本时段不安排 · 查看替代走法':`约 ${reach} 到店　/　${home} 回酒店`}</div></section></a>`
 }).join('')
}
function comparePlan(){
 return `${back()}${cover('hg1','GMP　/　ONE NIGHT','首晚怎么选','想逛得从容就选弘大，想试眼镜和香氛就去岛山。')}
 ${travelSettings('all')}
 <p class="hint">以下是五条备选，一晚选一条。相机路线看星期，未指定时分别列出可去的日子。时间含候车、步行和回酒店的估算，未包含排长队。韩国节假日需另核营业。</p>
 <div class="option-list">${optionsForTonight()}</div>
 ${note('为什么不把岛山和弘大串起来','从岛山回弘大要再换乘，留给试穿、晚餐和休息的时间都变短。若过了 18:00 还没进站，优先选弘大或金浦。')}
 ${fromIncheon()}${nextDay()}${go('查高峰时段与打车','#transit')}`
}
function plan(){
 const k=Object.hasOwn(routeNames,part)?part:'all'
 const stamp=planHref(k)
 history.replaceState({visited:true},'',stamp);previousHash=stamp
 if(k==='all')view.innerHTML=comparePlan()
 else if(['film','ally'].includes(k))filmPlan(k)
 else mainPlan(k)
 $('#hotel').onchange=e=>{hotelMins=Number(e.target.value);plan()}
}
function filmPlan(id){
 const {buy,latest,close,fit,range,tip,verdict}=cameraFit(id)
 const dep=arrival*60+hotelMins
 const leave=Math.min(close-5,latest+50)
 const shop=byId[buy?'hyosung-camera':'ally-camera']
 const stops=buy?[
 [tt(dep),'金浦机场 → 首尔站 · 直达','乘往 서울역 的机场铁路普通车坐到底。车站很深，留出从站台走到 4 号口的时间。'],
 [range,'从 4 号口走到晓星相机',`朝崇礼门、南大门市场方向步行约 500 米，找 남대문로 2-4 一楼。${short('hyosung-camera','晓星相机')} 先问指定机型，再看成色和能否试机。`],
 [tt(leave),'离店 → 明洞晚餐',`往会贤站 회현 5 号口走约 300 米。坐 4 号线往明洞、忠武路方向一站到明洞 명동。去 ${short('myeong-kyoja','明洞饺子')} 吃刀切面，若排长队就换附近餐厅。`],
 ['20:00','明洞 → 首尔站 → 金浦机场','4 号线往会贤方向坐两站回首尔站，转机场铁路普通车往仁川机场或黔岩，金浦机场下。给换乘、候车和酒店末段留 60–75 分钟。'],
 ['21:15','预计回到酒店','今晚不再横穿首尔，留出打包和休息时间。']
 ]:[
 [tt(dep),'金浦机场 → 数字媒体城','乘往首尔站的机场铁路普通车。若终点标数字媒体城，下一班再上。经过麻谷渡口，在第二站数字媒体城 디지털미디어시티 下车。若展厅未确认开放，留在车上直接到弘大入口。'],
 [tt(dep+15)+' 左右','在数字媒体城换车','跟京义·中央线 경의중앙선 指示，确认下一站为加佐 가좌，乘普通车一站。加佐与仁川的仁川加佐站不同。'],
 [range,'加佐站 → 城山洞 103 室',`从 2 号口方向出站，地图搜 성암로 28，找 ${short('ally-camera','艾莉相机')} 103 室，105 室是冲扫。若预计晚于 18:25 才到，直接改弘大。`],
 ['18:50','回加佐站 → 弘大入口','进地下站台，找经弘大入口 홍대입구、往龙山方向的车，坐一站。地面往首尔站的支线不经过弘大。'],
 ['19:15','弘大 · 先吃再逛',`8 号口附近吃 ${short('donsubaek','豚水白汤饭')}，有余量再去杨花路 164 号的 ${short('musinsa-hongdae','MUSINSA')}。`],
 ['20:15','从弘大入口回金浦','机场铁路普通车往仁川机场或黔岩，第三站到金浦机场。预计 21:00 左右回酒店。']
 ]
 const timing=fit?`预计 ${range} 到店。${tip} <span class="rt">约 <b>${buy?'21:15':'21:00'}</b> 回酒店</span>`:tip
 view.innerHTML=`${back('#plan','路线对比')}${cover(buy?'vtfm2':'vtca1','FILM　/　SEOUL',buy?'南大门买相机':'城山洞看收藏',buy?'晓星看实机，晚饭去明洞。':'艾莉看老相机，回弘大吃饭。')}
 ${travelSettings(id)}
 <div class="it-summary"><small>${buy?'晓星相机 · 南大门':'艾莉相机 · 加佐站'}</small><h2>${verdict}</h2><p>${timing}</p></div>
 <div class="actions"><a href="${placeHref(shop)}" class="primary">看店铺与评价 ${ic('arrow',17)}</a><a class="secondary" href="tel:${buy?'02-752-9599':'1666-0136'}">致电 ${buy?'02-752-9599':'1666-0136'}</a></div>
 ${fit?`<div class="heading"><h2>从金浦出发</h2></div>
 ${trainHints()}${rail(buy?['金浦机场','首尔站 4 号口','晓星相机','会贤','明洞晚饭']:['金浦机场','数字媒体城','加佐','弘大入口'])}
 ${shots(buy?['ar1','night1','noo1']:['ar1','vtexa3','hg1'])}
 <div class="steps">${stops.map(step).join('')}</div>`:`<div class="actions"><a class="primary" href="${planHref('hongdae')}">改走弘大</a><a class="secondary" href="${planHref('gmp')}">留在金浦</a></div>`}
 <div class="heading"><h2>看收藏和买机身有何区别</h2></div>
 <div class="twocol">${note('买机身 · 晓星相机',`${short('hyosung-camera','Hyosung Camera')} 目录列过尼康 FA、哈苏 503CXi 和 XPan II。工作日 09:00–19:00，周六按经销商的较早时间 18:00 关，周日休。先问店内存货。`)}
 ${note('看收藏 · 艾莉相机',`${short('ally-camera','Ally Camera')} 是设有销售区的小型展馆，500 多台是收藏量，德国老机居多。周三至日 12:00–19:00，周一、二按休息安排。`)}</div>
 ${shots(['vtfm2','vths1','vtexa3'])}
 <p class="hint">相机照片均为机型示意。店铺详情有地址、韩文名和实拍链接，营业以当天为准。</p>
 <div class="say"><small>请前台帮忙电话确认</small><strong lang="ko">${buy?'오늘 매장에서 35mm나 중형 필름카메라를 직접 보고 테스트해 볼 수 있나요?':'오늘 오후 6시쯤 예약 없이 쇼룸을 구경할 수 있나요?'}</strong><span>${buy?'今天能在店里看实物、试一下 35mm 或中画幅胶片相机吗？':'今天傍晚六点左右，可以不用预约参观展厅吗？'}</span></div>
 ${fromIncheon()}${nextDay()}${links([...shop.sources.slice(0,3),metroRefs[0],...(!buy?[['加佐站 · 站台与支线','https://seore.org/w/가좌역'],['同楼商铺 · 出口指引','https://www.deardreamer.co.kr/93/?idx=219']]:[])])}`
}
