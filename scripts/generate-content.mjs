import fs from 'node:fs';
import path from 'node:path';

const root=process.cwd();
const brands=[
 ['kuaili','快狸','KuaiLi','https://aolaiyun01.kuailiaff.com/#/?code=OYKzjZdm','kl888','¥15/月','50–100GB/月','IEPL / 自研客户端','本站主推第 1 名。公开页面的入门流量存在两种口径，适合先用月付确认实际套餐。'],
 ['kexin','可信云','Kosing','https://yp76688.kosingaff.com/#/register?code=KJxZyDig','kxy80','¥15/月起','以结算页为准','IEPL / 自研客户端','本站主推第 2 名。公开资料的入门价格口径不完全一致，重点核对结算页和客户端兼容。'],
 ['gnt','光年梯','GNT','https://1579.gntaff.com/#/?code=PzvG9uPl','GNT80','¥18/月','110GB/月','自研客户端','本站主推第 3 名。入门月付清晰，购买前应确认专属客户端是否支持自己的系统。'],
 ['edgenova','边缘节点','EdgeNova','https://everett7623.edgenovaaff.cc/#/register?code=tT3McfnN','xk808','¥15/月','72GB/月','IEPL / VLESS','有低门槛月付小包，适合把首月作为线路与客户端的测试周期。'],
 ['sujie','速界','SpeedWorld','https://lqy001.speedworldaff.com/#/?code=ysM6ozIh','sujie888','¥25/月','120GB/月','IEPL','另有长周期体验方案，比较时要区分真实月付价格和年付折算价格。'],
 ['jly','极连云','JiLian','https://157935.jlyvipaff.com/#/register?code=Sm7oT61X','JLY888','¥18/月','100GB/月','中转 / 待核验','部分公开资料对品牌和线路描述存在差异，建议优先短周期验证。'],
 ['yuntu','云图','YunTu','https://vip.ytjcok.org/#/register?code=Av0K1D4P','yt88','¥25/月','150GB/月','专线 / AnyTLS','公开运营记录相对较短，适合重视新协议体验并愿意自行验证的用户。'],
 ['shunyun','瞬云','ShunYun','https://ddd.jichang.best/#/register?code=2V1VS30h','—','¥19.9/月','300GB/月','中转 / 专线','月付流量较大，同时存在年付小流量方案，选择时要看真实使用量。'],
 ['kunpeng','鲲鹏加速','KunPeng','https://kunpengjiasu.com/#/register?code=ffBfF3Zi','—','¥12/月','99GB/月','VLESS 中转','提供低门槛体验档，适合先验证连接成功率和晚高峰表现。'],
 ['flashleap','闪跃','FlashLeap','https://jielun0227.flashleapaff.com/#/?code=uyTPETiU','kuaili','¥24/月','150GB/月','IPLC','同时提供年付小流量方案，长周期优惠不应替代首月实测。'],
 ['dalao','大佬云','DaLao Cloud','https://liu01.dalaoyunaff.com/#/?code=2t5G89x2','dly88','¥23/月','120–130GB/月','专线 / 待核验','公开资料对入门流量有不同标注，下单前应记录结算页的最终数值。'],
 ['shenxing','神行加速','ShenXing','https://fugui0077.shenxingaff.com/#/?code=ah9JbqpX','sx0077','¥23/月','120GB/月','自研客户端','有月付和年付优惠方案，适合希望简化配置但能够接受专属客户端的用户。'],
 ['huanqiu','环球梯','HuanQiu','https://123pps01.huanqiutiaff.com/#/?code=ah9JbqpX','hq66','¥22/月','120GB/月','VLESS / 专线','线路描述覆盖 VLESS 与专线，活动码的适用套餐和期限需在结算页核对。'],
 ['liulian','榴莲云','LiuLian','http://853vip01.liulianyunaff.com/#/?code=3fXIMN8g','ll88','¥24/月','140GB/月','IPLC','公开低价档存在不同口径，购买时不要只看折算价格。'],
 ['shandian','闪电鼠','ShanDian','https://eothvip01.shandianshuaff.com/#/?code=kfF5SFIV','sd88','¥22/月','120GB/月','VLESS / IEPL','同时存在月付与年付小流量套餐，适合先按设备和流量需求排除不合适档位。'],
 ['yunjiexian','云界线','YunJieXian','https://youxia01.yunjiexianaff.com/#/?code=5O2Y3U7j','yjx888','¥22–25/月','150GB/月','IPLC','卡片价和详情价曾出现差异，必须以订单确认页的实际支付金额为准。']
].map(([slug,name,en,url,coupon,price,flow,type,note],i)=>({slug,name,en,url,coupon,price,flow,type,note,rank:i+1}));

const topics=[
 ['vpn-recommendation','VPN推荐','综合选购','如何根据用途、系统、付款周期和隐私边界选择，而不是照抄排行榜','兼容设备、协议透明度、退款规则、日志说明','先月付测试，再比较常用网站的成功率与晚高峰波动'],
 ['airport-service','翻墙机场','综合选购','理解订阅制节点服务的价格结构、线路标签和运营风险','流量重置、设备限制、订阅安全、售后入口','把月付成本视为验证费用，不因超低年付一次投入过多'],
 ['scientific-internet','科学上网','综合选购','从合法合规、工具选择、账号安全和网络诊断建立基础框架','所在地规则、账号双重验证、DNS 与本地网络','先明确访问目的，再选择最少权限和最短付款周期的方案'],
 ['accelerator-guide','加速器','综合选购','区分游戏加速、跨境办公、影音访问和通用代理需求','目标应用、节点地区、延迟、丢包和带宽','使用相同设备与时段比较，避免被单次峰值测速误导'],
 ['v2ray-guide','V2Ray','线路与协议','理解 V2Ray 生态、配置结构、传输层和客户端兼容关系','订阅来源、核心版本、传输参数、日志与更新','优先使用持续维护的客户端，不运行来历不明的整合包'],
 ['trojan-guide','Trojan','线路与协议','说明 Trojan 的连接思路、证书依赖和常见配置问题','域名证书、SNI、端口、系统时间和客户端支持','连接失败先核对证书与时间，再检查网络和服务端状态'],
 ['hysteria2-guide','Hysteria2','线路与协议','理解基于 QUIC 的传输特点、适用网络和流量消耗','UDP 可用性、拥塞控制、端口限制、客户端版本','在移动网络与固定宽带分别测试，不把理论速度当实际保证'],
 ['iplc-iepl-guide','IPLC-IEPL','线路与协议','比较 IPLC、IEPL 与普通中转的宣传口径和判断方法','入口运营商、跨境段、备用线路、晚高峰表现','线路名称只用于初筛，最终依据连续多时段测试'],
 ['netflix-airport','Netflix机场','影音与社交','围绕地区片库、清晰度、带宽和节点持续可用性选择','目标地区、解锁状态、4K 带宽、同屏设备','先用目标账号和设备实测，不把解锁截图当长期承诺'],
 ['tiktok-accelerator','TikTok加速器','影音与社交','分析地区、IP 一致性、移动端环境和账号风控之间的关系','目标国家、IP 稳定性、时区语言、SIM 与账号资料','避免频繁切换国家和共享节点，保持登录环境一致'],
 ['disney-plus','Disney+观看','影音与社交','处理地区可用性、播放设备、DNS 和高清播放需求','账号地区、节点地区、DRM、设备认证与带宽','先确认服务条款和地区支持，再排查播放错误代码'],
 ['chatgpt-accelerator','ChatGPT加速器','AI与开发','从地区支持、IP 稳定、账号安全和长连接体验评估','支持地区、固定出口、登录验证、网页与 API 区别','避免多人共享账号和频繁换区，开启双重验证'],
 ['claude-dedicated','Claude专用','AI与开发','解释所谓 Claude 专用线路应该检查的实际指标','支持地区、IP 信誉、长对话稳定、文件上传','专用只是营销描述，仍要用自己的账号与工作流验证'],
 ['github-accelerator','Github加速','AI与开发','分别处理网页访问、Git clone、release 下载和包管理器问题','DNS、HTTPS、SSH、镜像可信度、仓库体积','优先官方源与可验证镜像，不执行来源不明的加速脚本'],
 ['google-search','谷歌搜索','AI与开发','从搜索可达性、验证码、语言地区和账号登录角度排查','IP 信誉、Cookie、地区设置、DNS、浏览器扩展','验证码频繁时先减少共享出口和异常切换，不盲目清空所有数据'],
 ['windows-accelerator','Windows加速器','客户端教程','介绍 Windows 客户端选择、系统代理、TUN 模式和故障诊断','官方来源、数字签名、系统代理、DNS、开机启动','先使用普通系统代理，确有全局需求再理解 TUN 权限'],
 ['android-proxy','安卓翻墙','客户端教程','说明 Android 客户端、VPN 权限、后台限制和分应用代理','安装来源、电池优化、VPN 权限、分应用、私人 DNS','不要授予无关权限，系统清理后检查后台是否被停止'],
 ['ios-shadowrocket','iOS小火箭','客户端教程','介绍 Shadowrocket 类客户端的购买、订阅、规则与隐私注意事项','商店地区、正版应用、订阅链接、按需连接、证书','不要安装陌生描述文件或共享 Apple ID，订阅泄露后立即重置'],
 ['mac-airport','Mac机场','客户端教程','比较 macOS 系统代理、菜单栏客户端和 TUN 模式的差异','Apple 芯片、系统版本、签名公证、代理范围、睡眠恢复','优先使用已签名并持续更新的客户端，避免关闭系统安全机制'],
 ['clash-config','Clash配置教程','客户端教程','从订阅导入、策略组、规则模式到 DNS 排障建立完整流程','订阅安全、配置校验、规则顺序、DNS、系统代理','修改前备份配置，一次只改一个变量并保留可回退版本'],
 ['self-hosted-node','自建节点对比','综合选购','比较自建节点与订阅机场在成本、维护、IP 独享和可用性上的差异','服务器费用、流量账单、维护时间、IP 风险、备用线路','有运维能力且需要独享出口再考虑自建，否则先计算时间成本'],
 ['router-plugin','软路由固件插件','客户端教程','梳理 OpenWrt 类软路由插件的部署边界、性能和家庭网络风险','CPU 架构、存储、固件来源、DNS、旁路由拓扑','先备份配置和固件，保留直连管理入口，避免远程操作后失联']
].map(([slug,keyword,category,angle,checks,action])=>({slug,keyword,category,angle,checks,action}));

const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const layout=(title,desc,page,body,base='../')=>`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="stylesheet" href="${base}assets/style.css"><style>.article-label{display:inline-flex;border:1px solid #383e47;border-radius:20px;padding:5px 11px;color:#ff8b43;font-size:12px}.review-score{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:25px 0}.review-score div{background:#12151a;border:1px solid #292e36;border-radius:10px;padding:14px}.review-score small{display:block;color:#7e8792}.review-score b{font-size:18px}@media(max-width:650px){.review-score{grid-template-columns:1fr}}</style></head><body data-page="${page}"><header id="site-header"></header>${body}<footer id="site-footer"></footer><script src="${base}assets/app.js"></script></body></html>`;

function topicContent(t){return `
<p>搜索“${t.keyword}”时，最常见的问题不是缺少名单，而是信息太多却没有统一判断标准。本文不把某个工具描述成永久有效的答案，而是围绕${t.angle}。网络环境、服务地区、账号规则和客户端版本都会变化，因此任何建议都应通过自己的设备和常用时段重新验证。</p>
<h2 id="meaning">${t.keyword}首先要解决什么问题</h2>
<p>${t.keyword}相关需求通常混合了连接、速度、地区和账号四个层面。连接成功不代表应用一定可用，测速数值高也不代表视频、代码仓库或长对话稳定。开始之前应写下目标应用、常用设备、所在网络、可接受预算和使用频率。目标越具体，越容易排除只靠宣传词吸引用户的方案。</p>
<p>判断时重点核对：${t.checks}。如果页面只反复强调“高速”“稳定”“不限速”，却没有付款周期、流量重置、设备限制和故障公告，就应该把它视为需要进一步验证的候选，而不是直接购买的理由。</p>
<h2 id="choose">如何筛选合适的方案</h2>
<p>第一步是确认系统与客户端兼容，包括 Windows、Android、iOS、macOS 或路由器。第二步区分真实月付和年付折算价，首次使用优先短周期。第三步检查目标地区和常用功能，而不是只看节点总数。第四步阅读退款、流量倍率、同时在线设备和公平使用规则。</p>
<p>若需要比较多个方案，应在同一设备、同一网络和相近时段测试。记录首次连接成功率、晚高峰加载速度、断线恢复、延迟波动和连续使用体验。${t.action}。这种记录比一次峰值测速更接近真实使用。</p>
<h2 id="security">隐私与账号安全</h2>
<p>订阅链接、配置文件和登录验证码都应视为敏感信息。不要把订阅上传到陌生转换网站，不要将完整二维码发布到群聊，也不要运行来源不明的“一键优化”脚本。客户端应从项目官网、可信应用商店或可验证的发布页下载，并及时更新安全修复。</p>
<p>涉及账号的平台还要保持地区、时区、语言和登录环境相对一致。频繁切换共享出口可能触发验证码或风控。重要账号建议使用独立强密码和双重验证，恢复邮箱与手机号码也要保持可用。网络工具只能改善连接，不能替代账号安全措施。</p>
<h2 id="trouble">常见误区与排障顺序</h2>
<p>遇到问题时先检查本地网络，再检查客户端，然后查看服务公告，最后更换节点。可以依次重启客户端、确认系统时间、关闭冲突代理、核对订阅是否过期、切换协议或入口，并用其他网络交叉测试。不要同时修改 DNS、规则、协议和系统代理，否则很难判断真正原因。</p>
<p>另一个误区是把“专线”“原生 IP”“专用节点”等标签直接等同于效果。这些词需要结合路由、出口、负载和目标服务验证。即使今天可用，也不代表未来不会调整，所以应保留备用方案，避免一次购买过长周期。</p>
<h2 id="conclusion">${t.keyword}选择结论</h2>
<p>选择${t.keyword}相关工具时，先明确任务，再核对兼容、价格、规则和安全边界，最后用短周期完成真实测试。不要因折扣忽略风险，也不要把排行榜当作适用于所有地区的结论。</p>`}

function reviewContent(b){const top=b.rank<=3?`在本站推荐顺序中位列第 ${b.rank}，属于当前重点展示品牌。`:'在品牌库中作为对比候选收录，不属于当前前三主推。';return `
<p>${b.name}（${b.en}）是一项订阅制网络服务。${top}本篇${b.name}测评基于公开套餐、线路描述、客户端信息和购买规则整理，不把宣传参数当作统一测速结论。不同地区、宽带运营商和使用时段可能出现完全不同的体验，最可靠的方法仍是短周期本地测试。</p>
<div class="review-score"><div><small>参考入门价</small><b>${b.price}</b></div><div><small>参考流量</small><b>${b.flow}</b></div><div><small>优惠码</small><b>${b.coupon}</b></div></div>
<h2 id="overview">${b.name}基本信息与定位</h2>
<p>${b.note}当前公开线路或客户端标签为“${b.type}”。这类标签可以帮助用户完成第一轮筛选，但不能单独证明晚高峰速度、出口质量或长期稳定性。建议把${b.name}与一到两个同价位方案放在同一网络环境中比较。</p>
<h2 id="plan">套餐价格和流量怎么看</h2>
<p>${b.name}目前记录的参考入门价格为 ${b.price}，参考流量为 ${b.flow}。价格页面可能随活动、付款周期和套餐上下架变化，尤其要区分“每月支付”和“一次付全年后折合每月”。首次购买不建议仅为了折扣选择超长周期，应先确认流量重置日、倍率、限速规则和是否支持升级。</p>
<p>估算流量时，可把网页与聊天视为轻量需求，把高清视频、云盘同步、系统更新和多设备共享视为高消耗需求。购买大流量并不能弥补线路不适配，反过来，线路表现不错但流量过小也会带来频繁加购成本。</p>
<h2 id="route">线路、客户端与实际体验</h2>
<p>${b.name}公开标签为 ${b.type}。线路名称只是架构描述的一部分，实际体验还受到本地入口、出口负载、运营商路由、客户端版本和目标网站影响。测试应覆盖工作日晚高峰、周末和常用场景，并观察连续连接，而不是只保存一次测速截图。</p>
<p>安装客户端时只使用服务商正式页面或可信发布渠道。自研客户端要核对系统支持、更新方式和权限；订阅制客户端要保护好订阅链接。出现连接失败时，先查看公告和套餐状态，再依次排除本地网络、系统代理冲突、DNS、客户端核心和节点故障。</p>
<h2 id="pros">${b.name}适合哪些用户</h2>
<p>如果你能够接受先月付验证，并且${b.type}与自己的设备和使用场景匹配，${b.name}可以列入候选。重视简单操作的用户应优先确认客户端教程是否完整；重视线路质量的用户要观察晚高峰和故障切换；预算敏感用户则要计算真实支付金额，而不是只看折算价。</p>
<p>不适合的情况包括：必须获得长期不变的固定出口、不能接受服务规则调整、需要企业级 SLA，或希望一次付款后完全不用维护。零售订阅服务很难提供绝对保证，重要工作应保留合规备用连接方式。</p>
<h2 id="coupon">${b.name}优惠码怎么用</h2>
<p>${b.coupon==='—'?`${b.name}当前没有录入可确认的优惠码，购买时直接核对订单页价格。`:`本站记录的${b.name}优惠码为“${b.coupon}”。在创建订单或结算页面输入后，应确认最终金额确实发生变化。`}优惠码可能仅限新用户、首购或指定套餐，也可能无法与活动价叠加。订单提交前应保存套餐名称、周期、流量与实际付款金额。</p>
<h2 id="result">${b.name}测评结论</h2>
<p>${b.name}的公开信息可以用于建立初步预期，但不能替代你的本地实测。建议先选择最短可接受周期，连续测试连接、晚高峰、常用应用和设备兼容，再决定是否续费。</p>
<p><a class="btn primary" href="${b.url}" target="_blank" rel="nofollow sponsored noopener">访问 ${b.name} 注册页面 ↗</a></p>`}

function articlePage(t){const content=topicContent(t);const metaDesc=`2026最新${t.keyword}指南：系统介绍${t.keyword}的核心概念、选择标准与配置思路。围绕${t.angle}，重点核验${t.checks}，并提供隐私安全保护与常见网络排障方法，助您快速上手。`;return layout(`${t.keyword}指南：选择、配置与避坑方法 - 机场图鉴`,metaDesc,'articles',`<main><section class="page-hero shell"><span class="article-label">${t.category}</span><h1>${t.keyword}指南</h1><p>${t.angle}，并提供可执行的选择、测试与排障步骤。</p></section><section class="shell content-layout"><article class="prose">${content}</article><aside class="toc"><b>文章目录</b><a href="#meaning">核心问题</a><a href="#choose">选择方法</a><a href="#security">隐私安全</a><a href="#trouble">排障误区</a><a href="#conclusion">选择结论</a></aside></section></main>`)}
function reviewPage(b){const couponText=b.coupon==='—'?'暂无专属优惠码':'可用优惠码'+b.coupon;const metaDesc=`${b.name}（${b.en}）怎么样？2026最新${b.name}机场深度测评：为您整理${b.price}入门月付价格、${b.flow}参考流量、${b.type}线路配置及${couponText}。全面分析晚高峰稳定性、客户端支持与购买避坑建议。`;return layout(`${b.name}怎么样？${b.name}机场测评、套餐与优惠码 - 机场图鉴`,metaDesc,'reviews',`<main><section class="page-hero shell"><span class="article-label">机场测评 · ${b.rank<=3?'主推 TOP '+b.rank:'品牌档案'}</span><h1>${b.name}机场测评</h1><p>套餐、线路、客户端、优惠码和风险提示一次看清。资料核验日期：2026 年 10 月 12 日。</p></section><section class="shell content-layout"><article class="prose">${reviewContent(b)}</article><aside class="toc"><b>测评目录</b><a href="#overview">品牌定位</a><a href="#plan">套餐流量</a><a href="#route">线路客户端</a><a href="#pros">适合人群</a><a href="#coupon">优惠码</a><a href="#result">测评结论</a></aside></section></main>`)}

function countText(html){return html.replace(/<[^>]+>/g,'').replace(/\s/g,'').length}
fs.mkdirSync(path.join(root,'reviews'),{recursive:true});
fs.mkdirSync(path.join(root,'guides'),{recursive:true});
for(const b of brands)fs.writeFileSync(path.join(root,'reviews',`${b.slug}.html`),reviewPage(b),'utf8');
for(const t of topics)fs.writeFileSync(path.join(root,'guides',`${t.slug}.html`),articlePage(t),'utf8');

const reviewCards=brands.map(b=>`<a class="article-card" href="reviews/${b.slug}.html"><span class="num">${b.rank<=3?'TOP 0'+b.rank:'REVIEW'} / ${b.type}</span><h3>${b.name}机场测评</h3><p>${b.note}</p><span class="meta">${b.price} · ${b.flow} →</span></a>`).join('');
const reviewsIndex=layout('机场测评｜16 个机场套餐、线路与优惠码评测 - 机场图鉴','机场测评合集：收录快狸、可信云、光年梯、边缘节点等16家主流机场深度独立测评报告。每篇涵盖真实月付套餐价格、流量配额、IEPL/IPLC线路延迟、自研客户端体验、最新优惠码及防坑建议。','reviews',`<main><section class="page-hero shell"><span class="kicker">AIRPORT REVIEWS / 16 REPORTS</span><h1>机场测评</h1><p>每篇测评约 900–1200 字，按统一维度查看价格、流量、线路、客户端、优惠码和适合人群。本站主推顺序为快狸、可信云、光年梯。</p><div class="notice">测评基于公开资料整理，不代表在所有地区完成统一测速。购买前请用短周期在自己的网络环境中验证。</div></section><section class="shell"><div class="article-list">${reviewCards}</div></section></main>`,'');
fs.writeFileSync(path.join(root,'reviews.html'),reviewsIndex,'utf8');

const existing=[
 {slug:'articles/how-to-choose.html',keyword:'2026 机场怎么选',category:'综合选购',desc:'从线路、流量到付款周期建立完整方法。'},
 {slug:'articles/iepl-iplc.html',keyword:'IEPL、IPLC 与中转区别',category:'线路与协议',desc:'理解线路名词的真实含义和使用边界。'},
 {slug:'articles/avoid-risk.html',keyword:'机场购买风险',category:'综合选购',desc:'降低预付、客户端和订阅泄露风险。'},
 {slug:'articles/streaming-emby.html',keyword:'流媒体与 Emby 机场盘点',category:'影音与社交',desc:'精选Netflix/Disney+全解锁、YouTube 4K秒开且附赠Emby影视库的流媒体机场。'},
 {slug:'articles/client-selection-guide.html',keyword:'全平台客户端横评与选型',category:'客户端教程',desc:'对比 Clash、Shadowrocket 与 Sing-box 特性，提供分流与配置建议。'},
 {slug:'articles/monthly-vs-yearly-plans.html',keyword:'机场月付 vs 年付终极对比',category:'综合选购',desc:'全面剖析真实月付与超低价年付的风险收益比，拒绝跑路智商税。'},
 {slug:'articles/dns-leak-and-ip-purity.html',keyword:'DNS 泄露与 IP 纯净度检测',category:'AI与开发',desc:'排查连上机场仍进不去 ChatGPT/Claude 与频繁验证码的根因与修复方案。'},
 {slug:'articles/shared-vs-dedicated-ip.html',keyword:'共享节点 vs 独享住宅 IP 对比',category:'线路与协议',desc:'对比共享专线机场与独享原生住宅 IP 的成本、风控与跨境业务搭配方案。'}
];
const allArticles=[...existing,...topics.map(t=>({slug:`guides/${t.slug}.html`,keyword:t.keyword,category:t.category,desc:t.angle}))];
const cats=[...new Set(allArticles.map(a=>a.category))];
const catButtons=['全部文章',...cats].map((c,i)=>`<button class="cat-btn ${i===0?'active':''}" data-cat="${c}"><span>${c}</span><b>${c==='全部文章'?allArticles.length:allArticles.filter(a=>a.category===c).length}</b></button>`).join('');
const articleCards=allArticles.map((a,i)=>`<a class="article-card" data-category="${a.category}" href="${a.slug}"><span class="num">${String(i+1).padStart(2,'0')} / ${a.category}</span><h3>${a.keyword}</h3><p>${a.desc}</p><span class="meta">READ GUIDE →</span></a>`).join('');
const articleIndex=`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>科学上网科普文章与配置教程 - 机场图鉴</title><meta name="description" content="科学上网科普与网络加速指南文库：系统收录VPN选购、翻墙机场原理、V2Ray与Trojan协议解析、IPLC专线剖析、流媒体解锁、AI工具访问，以及Windows/Mac/iOS/安卓客户端详细配置教程。"><link rel="stylesheet" href="assets/style.css"><style>.library{display:grid;grid-template-columns:250px 1fr;gap:32px;padding:55px 0 90px}.category-panel{position:sticky;top:100px;align-self:start;background:#12151a;border:1px solid #292e36;border-radius:16px;padding:12px}.cat-btn{width:100%;display:flex;justify-content:space-between;border:0;background:transparent;color:#d4d7dc;padding:13px 14px;border-radius:10px;cursor:pointer;text-align:left}.cat-btn b{color:#878e98}.cat-btn.active,.cat-btn:hover{background:#22262d;color:white}.library .article-list{grid-template-columns:repeat(2,1fr);padding:0}.library .article-list .article-card:first-child{grid-column:auto;display:block;background:#12151a}.library .article-list .article-card:first-child h3{font-size:23px}.hidden-card{display:none!important}@media(max-width:760px){.library{grid-template-columns:1fr}.category-panel{position:static}.library .article-list{grid-template-columns:1fr}}</style></head><body data-page="articles"><header id="site-header"></header><main><section class="page-hero shell"><span class="kicker">WIKI / 25 GUIDES</span><h1>科普文章库</h1><p>按使用目的和技术主题分类。每篇关键词文章约 800–1200 字，提供选择、配置、安全和排障方法。</p></section><section class="shell library"><aside class="category-panel">${catButtons}</aside><div class="article-list" id="knowledgeGrid">${articleCards}</div></section></main><footer id="site-footer"></footer><script src="assets/app.js"></script><script>document.querySelectorAll('.cat-btn').forEach(b=>b.onclick=()=>{document.querySelectorAll('.cat-btn').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.querySelectorAll('#knowledgeGrid .article-card').forEach(c=>c.classList.toggle('hidden-card',b.dataset.cat!=='全部文章'&&c.dataset.category!==b.dataset.cat))})</script></body></html>`;
fs.writeFileSync(path.join(root,'articles.html'),articleIndex,'utf8');

const urls=['index.html','brands.html','coupons.html','reviews.html','articles.html','ai-tools.html','compare.html','faq.html','about.html','privacy.html',...brands.map(b=>`reviews/${b.slug}.html`),...topics.map(t=>`guides/${t.slug}.html`),...existing.map(a=>a.slug)];
fs.writeFileSync(path.join(root,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u=>`  <url><loc>https://jichangtu.online/${u==='index.html'?'':u}</loc><lastmod>2026-10-12</lastmod></url>`).join('\n')}\n</urlset>\n`,'utf8');

const report={reviews:brands.map(b=>({slug:b.slug,chars:countText(reviewContent(b))})),articles:topics.map(t=>({slug:t.slug,chars:countText(topicContent(t))}))};
fs.writeFileSync(path.join(root,'content-report.json'),JSON.stringify(report,null,2),'utf8');
console.log(`Generated ${brands.length} reviews and ${topics.length} keyword articles.`);
