# 首尔漫游 · Seoul Notes

[打开网站](https://kaichunjun.github.io/seoul-notes/) · [首晚路线](https://kaichunjun.github.io/seoul-notes/#plan) · [交通指南](https://kaichunjun.github.io/seoul-notes/#transit) · [双机场](https://kaichunjun.github.io/seoul-notes/#airports)

中文城市图文指南。所有时间按韩国当地时间，行程选项只在页面内计算。收藏保存在本机浏览器，清除站点数据会移除收藏。网站不收集定位和酒店信息。

## 继续加地点

在 [data/updates.js](data/updates.js) 的 `window.PLACES.push(` 后参照已有条目插入一组数据，条目之间用逗号分开。运行 `node check.cjs` 核对 ID、分类、日期、地址、来源和配图。发布源为 main 分支根目录，提交更新后 GitHub Pages 自动重新部署。不需要安装运行依赖。双击 index.html 可预览，也可以在这里运行 `python3 -m http.server 8080 --bind 127.0.0.1`。

- 每个地点用唯一小写英文 id，供分享链接和收藏引用。旧 id 不要改。详情链接使用 `#place/英文id`，街区使用 `#area/区域英文key`。
- area 与 [data/areas.js](data/areas.js) 中的中文对应。新街区还需录入照片、当地交通和所在区车速。新机场区域须明确边界与航站楼。
- ko 用 Naver 能搜索的韩文店名，spot 写地址和楼层。登记开业日期，再标「新店」。限量商品注明范围、时间和有无库存依据。
- 临时活动填 start / end，格式 YYYY-MM-DD。到期后从探索和搜索隐藏，保留收藏与旧链接。常设店内的促销写明日期并定期复查。更新资料核验日期时请同步 index.html。
- [data/images.js](data/images.js) 存放图源、许可、署名和原文件名。[照片列表](https://kaichunjun.github.io/seoul-notes/#sources) 提供逐图链接。各图沿用其原有授权，页面内使用 WebP 和响应式裁切。配图展示街区或活动环境，具体门店另附原始来源和图片搜索。
- [交通来源](data/traffic.js) 包含分区统计与时间依据。车程为行程预算，车速使用首尔市 2025 年统计，实际交通、班次、库存和营业时间需当天复核。未接入自动抓取或实时定位。

## 文件分工

| 文件 | 内容 |
|---|---|
| data/west.js、east.js | 街区、店铺与体验 |
| data/airports.js | 仁川和金浦，包括区内限制 |
| data/season.js、updates.js | 冬季活动、城市补充和后续更新 |
| app.js | 行程、收藏、检索、地点详情和筛选 |
| style.css | 桌面与手机界面 |

## 首晚攻略和门店核查

- [其他路线存档](https://kaichunjun.github.io/seoul-notes/#plan/all/17/30) · [岛山旗舰店](https://kaichunjun.github.io/seoul-notes/#plan/dosan/17/30) · [17 点到酒店 · 弘大](https://kaichunjun.github.io/seoul-notes/#plan/hongdae/17/30) · [步行逛金浦](https://kaichunjun.github.io/seoul-notes/#plan/gmp) · [地铁买票](https://kaichunjun.github.io/seoul-notes/#tickets)。
- [吃喝](https://kaichunjun.github.io/seoul-notes/#picks/food) · [购物](https://kaichunjun.github.io/seoul-notes/#picks/buy) · [限定](https://kaichunjun.github.io/seoul-notes/#picks/limit) · [名录](https://kaichunjun.github.io/seoul-notes/#catalog/gmp)。
- 2026 年 12 月 17 日版收录首尔和金浦精选 123 条，含顾客反馈 75、实访报道 13、媒体报道 2、社群反馈 3、编辑判断 30。62 条有平台分数和样本说明。精选地点及补充说明共引用 308 个不同链接。部分限期活动会在过期后从列表隐藏。旧版仁川十条保留数据及详情旧链接，行程、搜索与街区索引不再推荐停留。
- 地点补充保存在 [岛山](data/dosan.js)、[金浦](data/gimpo.js)、[首尔西部等](data/mapo.js)、[其余商圈](data/city.js)、[补充核对](data/more.js)。每个新地点还要以相同 id 添加一条 window.NOTES，至少写 cn 中文名或店型、biz 主营、kind 信息来源类型、good 看点、caution 注意事项、refs 来源数组。可补 score 分数和样本、way 到店走法、order 点单或购买建议。未经核实的分店不能借用品牌或其他分店评分。
- [金浦楼层名录](data/gmp-index.js) 按门牌原名、楼层、类别、来源、中文译名或店型以及主营六列维护。目录来自两份公开整理，商户和服务设施分列，不代表每一家当天营业。先核对标题、地址、分店、楼层，再查用餐时段和截单，最后对照顾客评论与品牌资料。
- [visit.js](visit.js) 负责购票、晚间路线、精选及名录。行程链接依次为路线、到店小时、办入住和进站分钟、仁川航站楼、星期分组。所有操作在本地运行，导航至外部地图后依照相应服务的隐私规则。

### 首尔商圈名录

[查看岛山](https://kaichunjun.github.io/seoul-notes/#catalog/dosan) · [拍照点](https://kaichunjun.github.io/seoul-notes/#picks/photo) · [2026 新店](https://kaichunjun.github.io/seoul-notes/#picks/recent)

[韩国公共数据门户](https://www.data.go.kr/data/15083033/fileData.do) 的商圈资料由韩国小商工人市场振兴公团提供，原始快照为 2026 年 9 月 30 日。按经营分类和四个步行选店范围筛选，重叠部分归最近中心，按标准化店名与道路地址去重。[名录](data/registry.js) 仅在查找街区店铺时载入，字段依次为片区、韩文店名、道路地址、中文分类、韩文小类、圆心直线距离（米）。中文按韩文小类归并，可能涵盖多个相近店型。

岛山 2131 条、弘大 2493 条、延南 1481 条、圣水 1348 条，共 7453 条，25 个中文分类。商户登记与精选可能重合。关店、迁址、菜单、库存和等位情况要另查，不能由历史登记推出。

### 胶片相机

[按星期和到店时间比较](https://kaichunjun.github.io/seoul-notes/#plan/film/17/30) · [晓星相机](https://kaichunjun.github.io/seoul-notes/#place/hyosung-camera) · [艾莉相机城山洞总店](https://kaichunjun.github.io/seoul-notes/#place/ally-camera)

优先前往南大门的晓星，实际可选机型请先致电。平日按 19 时、周六按 18 时关门计算，周日跳过。从金浦进站到相机店给 45–60 分钟。按较晚抵达时刻计算，少于 20 分钟就建议换路线，20–44 分钟提示提前问货，45 分钟起可从容比较。艾莉的展售区在加佐站附近，已更新原延南展厅地点和相关行程。器材照片供机型辨识，店内照片见资料链接。

### 17 点到金浦酒店

[对比五条路线](https://kaichunjun.github.io/seoul-notes/#plan/all) 默认按 17:00 到酒店、30 分钟入住及步行估算。可切换为 16:00 或更改准备时间。星期未定时不假设店铺必开。弘大、岛山、金浦分别适合夜逛、旗舰店和室内购物。南大门买机和城山洞看展分开排，周六、周日和周一二都会重算。出站到店时间和回酒店时间是预算，韩国节假日、店休和航司要求需当天再查。

[工作日和休息日班次](https://www.airportrailroad.com/train/normal/info/050/0) 根据 2026 年 12 月 17 日检索的常规表，给进站预留至少四分钟后展示两个候选。航站楼选择仅影响入境交通说明。

### 金浦出发，只去狎鸥亭

[首晚默认行程](https://kaichunjun.github.io/seoul-notes/#plan/dosan/17/30) 为 HAUS 岛山、可选的 WORKSOUT 和罗德奥分店炖鸡。同区可换成[同街少走路](https://kaichunjun.github.io/seoul-notes/#plan/street/17/30)或[球鞋与新店](https://kaichunjun.github.io/seoul-notes/#plan/season/17/30)。19:40 吃饭，20:30 返程。按参观、餐食、步行和换乘预算估算，未预约或下单。班次见 visit.js 的 dosanTime、dosanSteps 及 dosanRail。购物分组的小插画为原创商品类别示意，街区及菜式配图见署名页。限期活动按首尔日期移出推荐。
