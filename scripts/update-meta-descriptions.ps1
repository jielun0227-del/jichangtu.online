$ErrorActionPreference = 'Stop'
$root = $PWD.Path

function Update-MetaDesc($filePath, $newDesc) {
    if (-not (Test-Path $filePath)) {
        Write-Warning "File not found: $filePath"
        return
    }
    $content = Get-Content $filePath -Raw -Encoding UTF8
    $pattern = '<meta\s+name="description"\s+content="[^"]*">'
    $replacement = "<meta name=`"description`" content=`"$newDesc`">"
    if ($content -match $pattern) {
        $updated = [regex]::Replace($content, $pattern, $replacement)
        [System.IO.File]::WriteAllText($filePath, $updated, [System.Text.UTF8Encoding]::new($false))
        Write-Host "Updated ($($newDesc.Length) chars): $filePath"
    } else {
        Write-Warning "No meta description pattern found in: $filePath"
    }
}

# 1. 静态主页及独立页面
Update-MetaDesc (Join-Path $root "index.html") "机场图鉴专注提供客观的翻墙机场测评与科学上网选购指南。本站主推快狸、可信云、光年梯等稳定节点服务，深度整理月付套餐价格、流量测速、IEPL专线、最新优惠码与客户端配置教程，助您避坑省心。"
Update-MetaDesc (Join-Path $root "brands.html") "收录快狸、可信云、光年梯、边缘节点、速界等十余家主流机场品牌详细档案。提供最新参考月付价格、流量额度、IEPL/IPLC专线类型、可用优惠码与官方注册地址，支持多维度筛选核验。"
Update-MetaDesc (Join-Path $root "compare.html") "2026年主流机场横向对比表格：汇总快狸、可信云、光年梯等15家机场的入门月付价格、月流量配额、IEPL/中转专线类型、专属优惠码及特色功能，区分真实月付与年付折算，帮您快速选出高性价比方案。"
Update-MetaDesc (Join-Path $root "coupons.html") "2026最新机场优惠码大全：实时整理快狸、可信云、光年梯、速界、边缘节点等优质机场折扣码与促销活动，附使用门槛、折扣力度、适用套餐及结算核验注意事项，助您以最实惠价格入手高性价比节点。"
Update-MetaDesc (Join-Path $root "faq.html") "机场使用与选购常见问题解答（FAQ）：详细解答月付与年付怎么选、流量重置规则、优惠码失效原因、Clash与小火箭订阅导入报错、晚高峰卡顿排查及设备在线限制等典型疑问，新手入门必备。"
Update-MetaDesc (Join-Path $root "about.html") "关于机场图鉴：我们是专注于科学上网工具与机场测评的独立信息博客。为您公开内容定位、真实价格核验流程、联盟推广披露、信息更正机制与免责声明，坚持不吹捧、不造假、数据公开的原则。"
Update-MetaDesc (Join-Path $root "privacy.html") "机场图鉴隐私政策条款：详细说明本站访问日志、Cookie技术使用、外链与推广链接跟踪说明，以及用户数据保护和第三方服务隐私边界，保障读者在使用本站各类指南与工具时的个人信息安全。"
Update-MetaDesc (Join-Path $root "ai-tools.html") "精选主流 AI 工具导航大全：收录 ChatGPT、Claude、Google Gemini、Perplexity、DeepSeek、Grok、Cursor、Midjourney、Suno 等热门大模型与生产力工具官方直达入口，提供网络环境要求与使用建议。"
Update-MetaDesc (Join-Path $root "reviews.html") "机场测评合集：收录快狸、可信云、光年梯、边缘节点等16家主流机场深度独立测评报告。每篇涵盖真实月付套餐价格、流量配额、IEPL/IPLC线路延迟、自研客户端体验、最新优惠码及防坑建议。"
Update-MetaDesc (Join-Path $root "articles.html") "科学上网科普与网络加速指南文库：系统收录VPN选购、翻墙机场原理、V2Ray与Trojan协议解析、IPLC专线剖析、流媒体解锁、AI工具访问，以及Windows/Mac/iOS/安卓客户端详细配置教程。"
Update-MetaDesc (Join-Path $root "links.html") "机场图鉴友情链接与合作伙伴：汇聚逼哥机场、极客网络实验室、机场结果、机场优选、梯子指南、椰汁网络日志等优质网络科学上网与技术博客，提供高权重互链与行业信息交流。"

# 2. articles 目录下的科普文章
Update-MetaDesc (Join-Path $root "articles/how-to-choose.html") "2026科学上网与翻墙机场选购避坑指南：系统讲解如何根据自身需求判断月流量、节点线路类型、晚高峰稳定性、客户端兼容性与设备在线限制，全面剖析月付与年付风险，附新手购买前自检清单。"
Update-MetaDesc (Join-Path $root "articles/iepl-iplc.html") "深度科普：一文通俗搞懂机场直连、普通中转、IEPL与IPLC专线的核心区别。详细对比各类线路的网络延迟、晚高峰抗波动能力、成本开销与适用场景，帮您识别商家的营销包装与宣传误区。"
Update-MetaDesc (Join-Path $root "articles/avoid-risk.html") "翻墙机场购买防坑指南：全面揭露超低价长周期年付跑路陷阱、虚假专线宣传与客户端安全隐患。提供核验服务商运营历史、保护订阅隐私、售后退款保障及规避网络封锁风险的可操作性建议。"
Update-MetaDesc (Join-Path $root "articles/streaming-emby.html") "2026精选流媒体机场与Emby机场盘点：支持YouTube 4K秒开、Netflix及Disney+全区原生IP解锁。深度解析专线高带宽、低抖动抗封锁优势与附赠Emby私人影视库福利，助您畅享4K原盘观影。"
Update-MetaDesc (Join-Path $root "articles/client-selection-guide.html") "全平台科学上网客户端深度对比：详细评测 Windows、macOS、iOS 与 Android 平台上 Clash Verge、Shadowrocket小火箭、Sing-box 与 Loon 的易用性、分流规则、协议支持与资源占用，助您选出最适合的代理工具。"
Update-MetaDesc (Join-Path $root "articles/monthly-vs-yearly-plans.html") "机场购买周期深度对比：全面剖析真实月付与超低价年付的风险收益比。从跑路概率、线路质量降级、退款难度与资金周转多维度对比，揭秘为何老玩家一律推荐月付试水，附安全订阅核心防坑法则。"
Update-MetaDesc (Join-Path $root "articles/dns-leak-and-ip-purity.html") "深度解析科学上网中的 DNS 泄露、WebRTC 泄露与 IP 纯净度检测方法。教你排查连上机场后仍无法访问 ChatGPT、Claude 封号、频繁出现谷歌人机验证的根因，附 Clash Fake-IP 与分流修复方案。"
Update-MetaDesc (Join-Path $root "articles/shared-vs-dedicated-ip.html") "深度对比共享机场节点与独享原生住宅 IP 的成本、带宽、防风控能力与适用边界。详细分析日常翻墙、AI 办公、TikTok 养号与跨境电商运营如何搭配，避免花冤枉钱或因共享出口导致账号关联封禁。"

# 3. 机场测评 (reviews/*.html)
$brands = @(
    @('kuaili','快狸','KuaiLi','¥15/月','50–100GB/月','IEPL / 自研客户端','kl888'),
    @('kexin','可信云','Kosing','¥15/月起','以结算页为准','IEPL / 自研客户端','kxy80'),
    @('gnt','光年梯','GNT','¥18/月','110GB/月','自研客户端','GNT80'),
    @('edgenova','边缘节点','EdgeNova','¥15/月','72GB/月','IEPL / VLESS','xk808'),
    @('sujie','速界','SpeedWorld','¥25/月','120GB/月','IEPL','sujie888'),
    @('jly','极连云','JiLian','¥18/月','100GB/月','中转 / 待核验','JLY888'),
    @('yuntu','云图','YunTu','¥25/月','150GB/月','专线 / AnyTLS','yt88'),
    @('shunyun','瞬云','ShunYun','¥19.9/月','300GB/月','中转 / 专线','—'),
    @('kunpeng','鲲鹏加速','KunPeng','¥12/月','99GB/月','VLESS 中转','—'),
    @('flashleap','闪跃','FlashLeap','¥24/月','150GB/月','IPLC','kuaili'),
    @('dalao','大佬云','DaLao Cloud','¥23/月','120–130GB/月','专线 / 待核验','dly88'),
    @('shenxing','神行加速','ShenXing','¥23/月','120GB/月','自研客户端','sx0077'),
    @('huanqiu','环球梯','HuanQiu','¥22/月','120GB/月','VLESS / 专线','hq66'),
    @('liulian','榴莲云','LiuLian','¥24/月','140GB/月','IPLC','ll88'),
    @('shandian','闪电鼠','ShanDian','¥22/月','120GB/月','VLESS / IEPL','sd88'),
    @('yunjiexian','云界线','YunJieXian','¥22–25/月','150GB/月','IPLC','yjx888')
)

foreach ($b in $brands) {
    $slug = $b[0]
    $name = $b[1]
    $en = $b[2]
    $price = $b[3]
    $flow = $b[4]
    $type = $b[5]
    $coupon = $b[6]
    $couponText = if ($coupon -eq '—') { "暂无专属优惠码" } else { "可用优惠码${coupon}" }
    $desc = "${name}（${en}）怎么样？2026最新${name}机场深度测评：为您整理${price}入门月付价格、${flow}参考流量、${type}线路配置及${couponText}。全面分析晚高峰稳定性、客户端支持与购买避坑建议。"
    Update-MetaDesc (Join-Path $root "reviews/$slug.html") $desc
}

# 4. 指南库 (guides/*.html)
$topics = @(
    @('vpn-recommendation','VPN推荐','综合选购','如何根据用途、系统、付款周期和隐私边界选择，而不是照抄排行榜','兼容设备、协议透明度、退款规则、日志说明'),
    @('airport-service','翻墙机场','综合选购','理解订阅制节点服务的价格结构、线路标签和运营风险','流量重置、设备限制、订阅安全、售后入口'),
    @('scientific-internet','科学上网','综合选购','从合法合规、工具选择、账号安全和网络诊断建立基础框架','所在地规则、账号双重验证、DNS 与本地网络'),
    @('accelerator-guide','加速器','综合选购','区分游戏加速、跨境办公、影音访问和通用代理需求','目标应用、节点地区、延迟、丢包和带宽'),
    @('v2ray-guide','V2Ray','线路与协议','理解 V2Ray 生态、配置结构、传输层和客户端兼容关系','订阅来源、核心版本、传输参数、日志与更新'),
    @('trojan-guide','Trojan','线路与协议','说明 Trojan 的连接思路、证书依赖和常见配置问题','域名证书、SNI、端口、系统时间和客户端支持'),
    @('hysteria2-guide','Hysteria2','线路与协议','理解基于 QUIC 的传输特点、适用网络和流量消耗','UDP 可用性、拥塞控制、端口限制、客户端版本'),
    @('iplc-iepl-guide','IPLC-IEPL','线路与协议','比较 IPLC、IEPL 与普通中转的宣传口径和判断方法','入口运营商、跨境段、备用线路、晚高峰表现'),
    @('netflix-airport','Netflix机场','影音与社交','围绕地区片库、清晰度、带宽和节点持续可用性选择','目标地区、解锁状态、4K 带宽、同屏设备'),
    @('tiktok-accelerator','TikTok加速器','影音与社交','分析地区、IP 一致性、移动端环境和账号风控之间的关系','目标国家、IP 稳定性、时区语言、SIM 与账号资料'),
    @('disney-plus','Disney+观看','影音与社交','处理地区可用性、播放设备、DNS 和高清播放需求','账号地区、节点地区、DRM、设备认证与带宽'),
    @('chatgpt-accelerator','ChatGPT加速器','AI与开发','从地区支持、IP 稳定、账号安全和长连接体验评估','支持地区、固定出口、登录验证、网页与 API 区别'),
    @('claude-dedicated','Claude专用','AI与开发','解释所谓 Claude 专用线路应该检查的实际指标','支持地区、IP 信誉、长对话稳定、文件上传'),
    @('github-accelerator','Github加速','AI与开发','分别处理网页访问、Git clone、release 下载和包管理器问题','DNS、HTTPS、SSH、镜像可信度、仓库体积'),
    @('google-search','谷歌搜索','AI与开发','从搜索可达性、验证码、语言地区和账号登录角度排查','IP 信誉、Cookie、地区设置、DNS、浏览器扩展'),
    @('windows-accelerator','Windows加速器','客户端教程','介绍 Windows 客户端选择、系统代理、TUN 模式和故障诊断','官方来源、数字签名、系统代理、DNS、开机启动'),
    @('android-proxy','安卓翻墙','客户端教程','说明 Android 客户端、VPN 权限、后台限制和分应用代理','安装来源、电池优化、VPN 权限、分应用、私人 DNS'),
    @('ios-shadowrocket','iOS小火箭','客户端教程','介绍 Shadowrocket 类客户端的购买、订阅、规则与隐私注意事项','商店地区、正版应用、订阅链接、按需连接、证书'),
    @('mac-airport','Mac机场','客户端教程','比较 macOS 系统代理、菜单栏客户端和 TUN 模式的差异','Apple 芯片、系统版本、签名公证、代理范围、睡眠恢复'),
    @('clash-config','Clash配置教程','客户端教程','从订阅导入、策略组、规则模式到 DNS 排障建立完整流程','订阅安全、配置校验、规则顺序、DNS、系统代理'),
    @('self-hosted-node','自建节点对比','综合选购','比较自建节点与订阅机场在成本、维护、IP 独享和可用性上的差异','服务器费用、流量账单、维护时间、IP 风险、备用线路'),
    @('router-plugin','软路由固件插件','客户端教程','梳理 OpenWrt 类软路由插件的部署边界、性能和家庭网络风险','CPU 架构、存储、固件来源、DNS、旁路由拓扑')
)

foreach ($t in $topics) {
    $slug = $t[0]
    $keyword = $t[1]
    $category = $t[2]
    $angle = $t[3]
    $checks = $t[4]
    $desc = "2026最新${keyword}指南：系统介绍${keyword}的核心概念、选择标准与配置思路。围绕${angle}，重点核验${checks}，并提供隐私安全保护与常见网络排障方法，助您快速上手。"
    Update-MetaDesc (Join-Path $root "guides/$slug.html") $desc
}

Write-Host "所有页面元描述更新完毕！"
