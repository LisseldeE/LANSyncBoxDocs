// ============================================================
//  LANSyncBox 文档 · i18n
//  与官网同一套机制：字典 + data-i18n 属性驱动
//  语言优先级：?lang= > localStorage(site-lang) > 浏览器语言
//  中文使用裸地址，英文使用 ?lang=en
// ============================================================

(function () {
    'use strict';

    window.I18N = {
        'zh-cn': {
            // ---------- meta ----------
            'meta.title': '使用文档 · LANSyncBox',
            'meta.description': 'LANSyncBox 使用文档：安装、房间、同步目录与缓存位置、投递与剪贴板、手机访问、疑难排查。',

            // ---------- 顶栏 / 侧栏 ----------
            'brand.tag': '文档',
            'search.placeholder': '搜索：无法连接、找不到设备、防火墙…',
            'search.aria': '搜索文档',
            'lang.aria': '语言 / Language',
            'nav.site': '前往官网',
            'side.toggle': '目录',
            'side.lang': '语言',
            'side.group.start': '开始',
            'side.group.use': '使用',
            'side.group.help': '帮助',
            'side.install': '安装',
            'side.room': '房间',
            'side.sync': '同步',
            'side.delivery': '投递与剪贴板',
            'side.webui': '手机访问',
            'side.trouble': '疑难排查',
            'side.about': '反馈与开源',

            // ---------- 页头 ----------
            'doc.kicker': 'DOCS',
            'doc.title': '使用文档',
            'doc.lead': '写给日常使用：怎么装、怎么进房间、文件放在哪、出问题先查什么。实现细节见文末进阶文档。',

            // ---------- 安装 ----------
            'install.title': '安装',
            'install.lead': '支持 Windows（x64）、Linux（x64）与 macOS（ARM64，macOS 11 及以上）。普通用户权限即可运行，不提供开机自启。',
            'install.win.title': 'Windows',
            'install.win.body': '运行 <code>LANSyncBox_Setup.exe</code> 安装，或在 Microsoft Store 搜索 <b>LANSyncBox</b>。首次运行若出现防火墙提示，请选择允许，否则同房间设备可能找不到这台机器。',
            'install.linux.title': 'Linux',
            'install.linux.body': '下载 <code>.deb</code> 安装包后执行：',
            'install.macos.title': 'macOS',
            'install.macos.body': '下载 <code>LANSyncBox_arm64.dmg</code>，把 <code>LANSyncBox.app</code> 拖入「应用程序」。应用未经 Apple 签名与公证，首次启动会被拦截：右键点击应用选「打开」，或到「系统设置 → 隐私与安全性」点「仍要打开」。放行一次后即可正常启动。',
            'install.note': '安装包统一发布在 GitHub Releases，官网下载按钮会按平台指向对应文件。',

            // ---------- 房间 ----------
            'room.title': '房间',
            'room.create.title': '创建房间',
            'room.create.body': '任意设备点「创建房间」，程序生成房间号，把它发给其他设备即可。创建者成为房间主机，负责房间管理与成员引导。',
            'room.join.title': '加入房间',
            'room.join.body': '另一台设备点「加入房间」，输入房间号等待连接；加入过的房间会留在历史列表中，可直接选择。',
            'room.join.body2': '主机离线时，连接端进入静默待机，每 10 秒自动回探主机；期间保持主机下发的权限档位，已连接设备之间的直连同步不受影响。',
            'room.password.title': '房间密码',
            'room.password.body': '密码可选，创建时填写，加入时需要输入。它是房间属性，与主机无关——主机回到自己创建的房间同样需要验证。',
            'room.password.note': '密码只用于加入时的身份验证，<b>不用于数据加密</b>。传输自 R1.2.2.0 起全程 TLS 1.2 及以上加密。',
            'room.version.title': '版本不一致',
            'room.version.body': '房间列表中出现灰色指示条并标注「不可加入」，说明对方使用的同步逻辑版本与本机不同。把各端升级到同一版本后即可加入。',

            // ---------- 同步 ----------
            'sync.title': '同步',
            'sync.folder.title': '同步目录在哪',
            'sync.folder.lead': '同步目录位于「缓存位置」下的 <code>SyncFolder/&lt;房间号&gt;</code>，创建或加入房间时自动生成，无需手动选择。缓存位置默认在用户主目录：',
            'sync.table.os': '系统',
            'sync.table.path': '默认路径',
            'sync.path.win': '<code>C:\\Users\\&lt;用户名&gt;\\LANSyncBox\\SyncFolder\\&lt;房间号&gt;</code>',
            'sync.path.unix': '<code>~/LANSyncBox/SyncFolder/&lt;房间号&gt;</code>',
            'sync.folder.note': '同步文件、各房间状态库（<code>db</code>）、更新缓存与网页上传缓存都统一存放在缓存位置下。在「设置 → 缓存」中可以查看当前缓存位置与各目录占用、逐个清空，或直接打开 <code>SyncFolder</code> 根目录。',
            'sync.cache.title': '更换缓存位置',
            'sync.cache.body1': '首次启动（含升级到 R1.2.7.0 后的首次启动）会先出现「缓存文件位置」向导：选择「默认」沿用当前保存位置，或选择「自定义」把缓存放到空间更大的磁盘，程序会在所选目录下创建 <code>LANSyncBox_Files</code>。',
            'sync.cache.body2': '之后如需更换：打开「设置 → 缓存」，点击右上角「缓存位置」，重新选择默认或自定义。已有缓存会在确认后自动迁移到新位置，迁移期间请勿关闭程序。',
            'sync.cache.body3': '目标目录需为空或尚不存在，且不能选择当前数据目录（或当前缓存目录）及其子目录；空间不足或目标不可写时不会开始迁移，中途失败会自动回滚并保留原数据。',
            'sync.cache.note': '升级后首次启动的向导只出现一次，保持「默认」继续即可：已有缓存留在原位置，不会被移动或重新传输。',
            'sync.start.title': '开始同步',
            'sync.start.body': '把文件拖入同步列表即可，拖到顶部工具条也能快速添加。首次同步会做全量比对，之后只传输变动部分。',
            'sync.resume.title': '传输中断',
            'sync.resume.body': '中断后自动断点续传，最多尝试 3 次，不会从头重传。程序未设置文件大小上限，实际能力取决于磁盘空间与局域网带宽。',
            'sync.delete.title': '删除与同时修改',
            'sync.delete.body': '在一台设备上删除文件，会同步删除同房间其他设备的对应文件，操作前请确认。',
            'sync.delete.body2': '多台设备同时修改同一文件时，会依据版本向量、逻辑时钟、时间戳与设备标识分层仲裁，最终各端收敛为一致状态，不丢文件、不重复。',
            'sync.security.title': '传输安全',
            'sync.security.body': '全部 TCP 链路（房间控制、端间直连、文件传输、私信）均使用 TLS 1.2 及以上加密，握手失败直接断开、不回退明文。设备使用自签证书并以 TOFU 指纹固定，每条连接另做私钥签名校验。',

            // ---------- 投递 ----------
            'delivery.title': '投递与剪贴板',
            'delivery.lead': '投递需要两个条件：接收端与你在同一房间，并且在线。接收端离线时无法送达。',
            'delivery.text.title': '文本',
            'delivery.text.body': '在一台设备复制文本，内容会写入各端系统剪贴板，直接在目标设备任意位置粘贴即可（Windows / Linux 为 <kbd>Ctrl+V</kbd>，macOS 为 <kbd>Cmd+V</kbd>）。',
            'delivery.file.title': '图片与文件',
            'delivery.file.lead': '图片、文件通过胶囊栏投递：',
            'delivery.file.li1': 'Windows：在需要接收的位置按 <kbd>Ctrl+V</kbd> 执行接收；',
            'delivery.file.li2': 'Linux / macOS：在胶囊栏中点击「接收」，选择保存位置。',
            'delivery.file.note': '显示「已取消」表示接收端主动取消，属于正常行为，不是网络故障。',
            'delivery.chat.title': '私信',
            'delivery.chat.body': '私信是一对一的端到端直连，支持文本与文件，不经过主机中转。',
            'delivery.collect.title': '收集模式与权限',
            'delivery.collect.body': '收集模式用于多人单向提交：连接端把文件提交到主机侧，不反向广播给其他设备。主机可在「权限管理」中按设备授予读写或只读权限。',
            'delivery.collect.body2': '端列表以昵称显示设备，昵称由设备标识稳定派生，同一台设备在任何端显示一致；主机权限面板中悬浮昵称可查看对应 IP。',

            // ---------- 手机访问 ----------
            'webui.title': '手机访问',
            'webui.lead': '手机无需安装客户端，用浏览器即可管理房间文件。',
            'webui.step1': '确认手机与电脑连在同一个 Wi-Fi，不要使用访客网络。',
            'webui.step2': '在电脑端打开房间的手机访问入口，屏幕上出现二维码。',
            'webui.step3': '用手机扫码进入房间，即可浏览文件列表。',
            'webui.body': '进入后可以下载、上传、新建、移动、改名与删除文件，操作会实时同步到房间内其他设备。',
            'webui.note': '打不开时，先确认两端在同一网段，再检查路由器是否开启了 AP 隔离。',

            // ---------- 疑难排查 ----------
            'trouble.title': '疑难排查',
            'trouble.lead': '按「症状 → 可能原因 → 处理」查。先看速查表，再按症状查看下面的详细步骤。',
            'trouble.quick.title': '故障速查',
            'trouble.table.symptom': '症状',
            'trouble.table.check': '先查什么',
            'trouble.table.action': '详情',
            'trouble.row1': '<td>搜不到房间 / 无法连接 / 找不到设备</td><td>同一局域网、房间内至少 1 个端在线、防火墙放行、AP 隔离</td><td><a href="#trouble-discover">查看</a></td>',
            'trouble.row2': '<td>加入房间被拒绝</td><td>版本不一致，或密码错误（区分大小写）</td><td><a href="#trouble-reject">查看</a></td>',
            'trouble.row3': '<td>文件不同步 / 同步没有更新</td><td>文件是否在同步列表、同房间同版本、对方是否在线</td><td><a href="#trouble-sync">查看</a></td>',
            'trouble.row4': '<td>粘贴没有反应 / 投递失败</td><td>接收端是否在线、是否同房间、投递是否完成</td><td><a href="#trouble-paste">查看</a></td>',
            'trouble.row5': '<td>清空缓存后文件不见了</td><td>缓存就是同步目录，清空不可撤销</td><td><a href="#trouble-cache">查看</a></td>',
            'trouble.row6': '<td>删除后残留空目录 / 改名失败</td><td>文件是否被其他程序占用、版本是否最新</td><td><a href="#trouble-readonly">查看</a></td>',
            'trouble.row7': '<td>macOS 提示无法打开</td><td>应用未签名，右键打开或点「仍要打开」</td><td><a href="#trouble-macos">查看</a></td>',
            'trouble.row8': '<td>更换缓存位置失败 / 迁移卡住</td><td>目标目录为空、可写、空间足够，迁移中勿关闭程序</td><td><a href="#trouble-migrate">查看</a></td>',
            'trouble.steps': '处理步骤',

            'trouble.discover.title': '两端互相发现不了 / 无法连接',
            'trouble.discover.cause': '<span class="tag">可能原因</span>不在同一局域网；房间里没有任何在线设备（所有端都退出后，房间不会被扫描到）；多级路由器或 AP 隔离（表现为扫描不到、找不到设备）；防火墙拦截；手动指定 IP 不准确；两端版本不一致。',
            'trouble.discover.s1': '确认两端连在同一路由器 / 同一局域网，且能互相 <code>ping</code> 通；',
            'trouble.discover.s2': '确认房间里至少有一台设备在线：房间由在线成员应答发现，所有设备都退出后不会被扫描到；',
            'trouble.discover.s3': '检查防火墙是否放行本程序的通信（首次运行弹窗请选择允许）；',
            'trouble.discover.s4': '仍失败时，手动指定对方 IP 加入；成功过一次后，该 IP 会随房间保留在历史记录中；',
            'trouble.discover.s5': '最后确认两端为同一版本：房间列表中的灰色「不可加入」就是版本不一致的信号。',

            'trouble.reject.title': '加入被拒绝',
            'trouble.reject.cause': '<span class="tag">可能原因</span>同步逻辑版本号不匹配，或房间密码错误（密码区分大小写）。',
            'trouble.reject.s1': '把所有设备升级到同一最新版本，确认密码输入正确后重试。',

            'trouble.sync.title': '同步没有更新',
            'trouble.sync.cause': '<span class="tag">可能原因</span>文件未进入同步列表；设备不在同一房间或版本不一致；房间内对方不在线；操作后尚未收敛。',
            'trouble.sync.s1': '确认文件已经进入同步列表；',
            'trouble.sync.s2': '确认设备在同一房间、版本一致；',
            'trouble.sync.s3': '确认房间内对方在线；',
            'trouble.sync.s4': '等待片刻再看：程序采用实时事件 + 周期对账，最终会保持一致。',

            'trouble.paste.title': '粘贴没有反应',
            'trouble.paste.cause': '<span class="tag">可能原因</span>接收端离线；不在同一房间；投递尚未完成；接收端主动取消。',
            'trouble.paste.s1': '依次确认接收端在线、与发送端在同一房间、投递已完成。若胶囊栏显示「已取消」，说明接收端主动取消了这次投递。',

            'trouble.cache.title': '清空缓存后文件不见了',
            'trouble.cache.cause': '<span class="tag">可能原因</span>缓存就是各房间的同步目录，清空会删除目录及其中文件，且不可撤销；缓存位置若已改为自定义目录，文件也在新位置下。',
            'trouble.cache.s1': '让其他同房间设备在线，触发重新同步；',
            'trouble.cache.s2': '重要文件请另存备份，不要只依赖单一节点。',
            'trouble.cache.s3': '到「设置 → 缓存」确认「当前缓存位置」，判断文件实际存放在哪里。',

            'trouble.migrate.title': '更换缓存位置失败或迁移卡住',
            'trouble.migrate.cause': '<span class="tag">可能原因</span>目标目录非空；目标目录只读或无权写入；目标磁盘剩余空间不足；迁移过程中关闭了程序；选择了当前数据目录（或当前缓存目录）及其子目录。',
            'trouble.migrate.s1': '目标目录需为空或尚不存在，程序会在所选目录下创建 <code>LANSyncBox_Files</code>；',
            'trouble.migrate.s2': '确认目标磁盘剩余空间不小于当前缓存占用（缓存大小显示在主界面底部与设置页）；',
            'trouble.migrate.s3': '迁移期间不要关闭程序，关闭主窗口会被拦截；',
            'trouble.migrate.s4': '迁移失败会自动回滚，原数据保留在旧位置，处理后重新选择即可；',
            'trouble.migrate.s5': '完成后在「设置 → 缓存」确认「当前缓存位置」已指向新目录，并核对下方各房间目录与网页上传缓存的占用。',

            'trouble.readonly.title': '删除后残留空目录、改名失败',
            'trouble.readonly.cause': '<span class="tag">可能原因</span>文件或目录正被其他程序占用（编辑器、云盘同步、杀毒扫描等），系统拒绝删除或改名；版本较旧时，也可能因只读属性处理不完整而失败。',
            'trouble.readonly.s1': '关闭可能占用该文件的程序后重试；',
            'trouble.readonly.s2': '升级到最新版本：删除与改名会自动清除只读属性并重试。',

            'trouble.macos.title': 'macOS 提示「无法打开，因为无法验证开发者」',
            'trouble.macos.cause': '<span class="tag">可能原因</span>应用未经 Apple 签名与公证，首次启动被 Gatekeeper 拦截，属于正常现象。',
            'trouble.macos.s1': '在「应用程序」中右键点击（或按住 Control 点击）应用，选「打开」，再在弹窗中点「打开」；',
            'trouble.macos.s2': '若已被拦截，前往「系统设置 → 隐私与安全性」，在「安全性」一栏点「仍要打开」；',
            'trouble.macos.s3': '放行一次后即可正常启动。',

            // ---------- 反馈与开源 ----------
            'about.title': '反馈与开源',
            'about.lead': '项目基于 GNU GPL v3.0 开源，免费、无广告、无内购，也没有账号体系。数据在局域网内点对点传输，不经过任何服务器。',
            'about.issues': '问题与建议：<a class="inline" href="https://github.com/LisseldeE/LANSyncBox/issues" target="_blank" rel="noopener">GitHub Issues</a>',
            'about.qq': '使用交流：QQ 群 <b>1074184946</b>',
            'about.email': '邮件：<a class="inline" href="mailto:hello@lansyncbox.com">hello@lansyncbox.com</a>',
            'about.deep.title': '进阶文档',
            'about.deep.lead': '本页只讲怎么用。协议、架构与同步算法维护在 GitHub Wiki：',
            'about.arch': '<a class="inline" href="https://github.com/LisseldeE/LANSyncBox/wiki/Architecture" target="_blank" rel="noopener">Architecture</a> · 整体架构与模块划分',
            'about.protocol': '<a class="inline" href="https://github.com/LisseldeE/LANSyncBox/wiki/Protocol" target="_blank" rel="noopener">Protocol</a> · 通信协议与报文',
            'about.synclogic': '<a class="inline" href="https://github.com/LisseldeE/LANSyncBox/wiki/Sync-Logic" target="_blank" rel="noopener">Sync-Logic</a> · 版本向量、冲突仲裁与续传',
            'about.stack': '<a class="inline" href="https://github.com/LisseldeE/LANSyncBox/wiki/Tech-Stack" target="_blank" rel="noopener">Tech-Stack</a> · 技术选型',

            // ---------- 页脚 / 搜索 ----------
            'footer.note': '文档以当前版本为准；界面与文案可能随版本调整。',
            'footer.back': '← 返回官网',
            'search.empty': '没有找到「{q}」。试试「无法连接」「防火墙」「投递」「手机」这类关键词，或直接看左侧目录。'
        },

        'en': {
            // ---------- meta ----------
            'meta.title': 'Documentation · LANSyncBox',
            'meta.description': 'LANSyncBox documentation: installation, rooms, sync folders and cache location, delivery and clipboard, mobile access, and troubleshooting.',

            // ---------- header / sidebar ----------
            'brand.tag': 'Docs',
            'search.placeholder': 'Search: connect, firewall, paste…',
            'search.aria': 'Search documentation',
            'lang.aria': 'Language / 语言',
            'nav.site': 'Website',
            'side.toggle': 'Contents',
            'side.lang': 'Language',
            'side.group.start': 'Start',
            'side.group.use': 'Usage',
            'side.group.help': 'Help',
            'side.install': 'Install',
            'side.room': 'Rooms',
            'side.sync': 'Sync',
            'side.delivery': 'Delivery',
            'side.webui': 'Mobile access',
            'side.trouble': 'Troubleshooting',
            'side.about': 'Feedback',

            // ---------- page head ----------
            'doc.kicker': 'DOCS',
            'doc.title': 'User Guide',
            'doc.lead': 'For everyday use: installing, joining a room, where files live, and what to check first when something breaks. Implementation details are linked at the end.',

            // ---------- install ----------
            'install.title': 'Installation',
            'install.lead': 'Windows (x64), Linux (x64), and macOS (ARM64, macOS 11 or later). It runs with normal user privileges and has no auto-start.',
            'install.win.title': 'Windows',
            'install.win.body': 'Run <code>LANSyncBox_Setup.exe</code>, or search for <b>LANSyncBox</b> in the Microsoft Store. If a firewall prompt appears on first run, choose Allow; otherwise other devices in the room may not find this machine.',
            'install.linux.title': 'Linux',
            'install.linux.body': 'Download the <code>.deb</code> package and run:',
            'install.macos.title': 'macOS',
            'install.macos.body': 'Download <code>LANSyncBox_arm64.dmg</code> and drag <code>LANSyncBox.app</code> into Applications. The app is not signed or notarized by Apple, so the first launch is blocked: right-click the app and choose Open, or go to System Settings → Privacy & Security and click Open Anyway. After allowing it once, it launches normally.',
            'install.note': 'All installers are published on GitHub Releases; the download buttons on the website point to the right file for your platform.',

            // ---------- rooms ----------
            'room.title': 'Rooms',
            'room.create.title': 'Create a room',
            'room.create.body': 'Click Create Room on any device to generate a room number and share it with the other devices. The creator becomes the room host and handles room management and member onboarding.',
            'room.join.title': 'Join a room',
            'room.join.body': 'On another device, click Join Room, enter the room number, and wait for the connection. Rooms you have joined stay in the history list for quick access.',
            'room.join.body2': 'If the host goes offline, connected devices enter silent standby and probe it every 10 seconds. They keep the permission level issued by the host, and direct sync between already-connected devices continues.',
            'room.password.title': 'Room password',
            'room.password.body': 'The password is optional. Set it when creating the room; others must enter it to join. It belongs to the room, not the host — even the host must verify it when returning to its own room.',
            'room.password.note': 'The password only authenticates the join request; it is <b>not used for data encryption</b>. Since R1.2.2.0, all transfer traffic is encrypted with TLS 1.2 or above.',
            'room.version.title': 'Version mismatch',
            'room.version.body': 'A grey bar marked "Not joinable" in the room list means the other side uses a different sync-logic version. Upgrade all devices to the same version to join.',

            // ---------- sync ----------
            'sync.title': 'Sync',
            'sync.folder.title': 'Where are the sync folders',
            'sync.folder.lead': 'The sync folder lives under your <b>cache location</b> as <code>SyncFolder/&lt;room-number&gt;</code> and is created automatically when you create or join a room; no manual selection is needed. By default the cache location is in your home directory:',
            'sync.table.os': 'OS',
            'sync.table.path': 'Default path',
            'sync.path.win': '<code>C:\\Users\\&lt;username&gt;\\LANSyncBox\\SyncFolder\\&lt;room-number&gt;</code>',
            'sync.path.unix': '<code>~/LANSyncBox/SyncFolder/&lt;room-number&gt;</code>',
            'sync.folder.note': "Synced files, per-room state databases (<code>db</code>), the update cache, and the web upload cache all live under the cache location. Settings → Cache shows the current cache location and each folder's usage, lets you clear folders one by one, and can open the <code>SyncFolder</code> root directly.",
            'sync.cache.title': 'Changing the cache location',
            'sync.cache.body1': 'On first launch (including the first launch after upgrading to R1.2.7.0) a "Cache Location" wizard appears: choose Default to keep the current location, or Custom to put the cache on a larger disk — the app then creates <code>LANSyncBox_Files</code> under the folder you pick.',
            'sync.cache.body2': 'To change it later: open Settings → Cache, click "Cache location" at the top right, and choose Default or Custom again. Existing cache is migrated automatically after you confirm; keep the app open during migration.',
            'sync.cache.body3': 'The target folder must be empty or not exist yet, and cannot be the current data folder (or current cache folder) or a subfolder of either. If space is insufficient or the target is not writable the migration does not start, and a failure midway rolls back and keeps the original data.',
            'sync.cache.note': 'The wizard appears only once after the upgrade; keep Default and continue — existing cache stays where it is and is neither moved nor transferred again.',
            'sync.start.title': 'Start syncing',
            'sync.start.body': 'Drag files into the sync list, or drop them onto the top toolbar for quick adding. The first sync compares everything; afterwards only changes are transferred.',
            'sync.resume.title': 'Interrupted transfer',
            'sync.resume.body': 'Transfers resume automatically after an interruption, with up to 3 attempts and no restart from scratch. There is no file-size limit; practical limits depend on disk space and LAN bandwidth.',
            'sync.delete.title': 'Deletion and concurrent edits',
            'sync.delete.body': 'Deleting a file on one device deletes the matching file on the other devices in the room. Please confirm before deleting.',
            'sync.delete.body2': 'When several devices edit the same file at once, layered arbitration uses version vectors, logical clocks, timestamps, and device IDs. All devices converge to the same state with nothing lost or duplicated.',
            'sync.security.title': 'Transfer security',
            'sync.security.body': 'Every TCP link (room control, peer-to-peer, file transfer, and private chat) uses TLS 1.2 or above. A failed handshake is dropped and never falls back to plaintext. Devices use self-signed certificates pinned by TOFU fingerprint, and every connection also verifies a private-key signature.',

            // ---------- delivery ----------
            'delivery.title': 'Delivery and clipboard',
            'delivery.lead': 'Delivery needs two things: the receiving device must be in the same room and online. Nothing is delivered while it is offline.',
            'delivery.text.title': 'Text',
            'delivery.text.body': 'Copy text on one device and it is written to the system clipboard on the others. Paste anywhere on the target device (<kbd>Ctrl+V</kbd> on Windows / Linux, <kbd>Cmd+V</kbd> on macOS).',
            'delivery.file.title': 'Images and files',
            'delivery.file.lead': 'Images and files are delivered through the capsule bar:',
            'delivery.file.li1': 'Windows: press <kbd>Ctrl+V</kbd> where you want to receive them;',
            'delivery.file.li2': 'Linux / macOS: click Receive in the capsule bar and choose a save location.',
            'delivery.file.note': '"Cancelled" means the receiver cancelled on purpose. That is normal, not a network failure.',
            'delivery.chat.title': 'Private chat',
            'delivery.chat.body': 'Private chat is a one-to-one direct link for text and files; it never relays through the host.',
            'delivery.collect.title': 'Collection mode and permissions',
            'delivery.collect.body': 'Collection mode is for one-way submissions from many people: connected devices submit files to the host without broadcasting them back to everyone. The host can grant read-write or read-only access per device in Permission Management.',
            'delivery.collect.body2': "Devices appear by nickname, derived deterministically from the device ID, so the same device shows the same name everywhere. In the host's permission panel, hover a nickname to see its IP.",

            // ---------- mobile ----------
            'webui.title': 'Mobile access',
            'webui.lead': 'No mobile app needed — manage room files from any browser.',
            'webui.step1': 'Make sure the phone and computer are on the same Wi-Fi, not a guest network.',
            'webui.step2': "Open the room's mobile-access entry on the computer; a QR code appears.",
            'webui.step3': "Scan the code with the phone to open the room's file list.",
            'webui.body': 'From there you can download, upload, create, move, rename, and delete files; changes sync to the other devices in real time.',
            'webui.note': 'If it will not open, first check that both devices are on the same subnet, then check whether the router has AP isolation enabled.',

            // ---------- troubleshooting ----------
            'trouble.title': 'Troubleshooting',
            'trouble.lead': 'Look up by symptom → possible cause → fix. Start with the quick table, then find the matching detailed steps below.',
            'trouble.quick.title': 'Quick troubleshooting',
            'trouble.table.symptom': 'Symptom',
            'trouble.table.check': 'Check first',
            'trouble.table.action': 'Details',
            'trouble.row1': '<td>Cannot find the room / cannot connect / device not found</td><td>Same LAN, at least one endpoint online in the room, firewall allows the app, AP isolation</td><td><a href="#trouble-discover">Details</a></td>',
            'trouble.row2': '<td>Join rejected</td><td>Version mismatch, or wrong password (case-sensitive)</td><td><a href="#trouble-reject">Details</a></td>',
            'trouble.row3': '<td>Files not syncing / sync not updating</td><td>File in the sync list, same room and version, peer online</td><td><a href="#trouble-sync">Details</a></td>',
            'trouble.row4': '<td>Pasting does nothing / delivery fails</td><td>Receiver online, same room, delivery finished</td><td><a href="#trouble-paste">Details</a></td>',
            'trouble.row5': '<td>Files missing after clearing the cache</td><td>The cache is the sync folder; clearing is irreversible</td><td><a href="#trouble-cache">Details</a></td>',
            'trouble.row6': '<td>Leftover empty folders / failed renames</td><td>The file is in use by another program, or the version is old</td><td><a href="#trouble-readonly">Details</a></td>',
            'trouble.row7': '<td>macOS says the app cannot be opened</td><td>The app is unsigned; right-click Open or click Open Anyway</td><td><a href="#trouble-macos">Details</a></td>',
            'trouble.row8': '<td>Changing the cache location fails / migration stuck</td><td>Target folder empty and writable, enough free space, keep the app open</td><td><a href="#trouble-migrate">Details</a></td>',
            'trouble.steps': 'Steps',

            'trouble.discover.title': 'Two devices cannot find each other / connect',
            'trouble.discover.cause': '<span class="tag">Possible cause</span>Not on the same LAN; no device in the room is online (once every endpoint has quit, the room cannot be scanned); multi-level routers or AP isolation (the device cannot be scanned or found); firewall blocking; wrong manual IP; version mismatch.',
            'trouble.discover.s1': 'Confirm both devices are on the same router / LAN and can <code>ping</code> each other;',
            'trouble.discover.s2': 'Confirm at least one device in the room is online: rooms are discovered by online members answering, and a room with every device closed cannot be scanned;',
            'trouble.discover.s3': 'Check that the firewall allows the app (choose Allow if prompted on first run);',
            'trouble.discover.s4': "If it still fails, join by entering the peer's IP manually; once it succeeds, that IP is kept with the room in the history list;",
            'trouble.discover.s5': 'Finally, confirm both ends run the same version: a grey "Not joinable" room means a version mismatch.',

            'trouble.reject.title': 'Join rejected',
            'trouble.reject.cause': '<span class="tag">Possible cause</span>Sync-logic version mismatch, or a wrong room password (case-sensitive).',
            'trouble.reject.s1': 'Upgrade every device to the same latest version, verify the password, and retry.',

            'trouble.sync.title': 'Sync is not updating',
            'trouble.sync.cause': '<span class="tag">Possible cause</span>The file is not in the sync list; devices are not in the same room or on the same version; the peer in the room is offline; the change has not propagated yet.',
            'trouble.sync.s1': 'Confirm the file is in the sync list;',
            'trouble.sync.s2': 'Confirm the devices are in the same room and on the same version;',
            'trouble.sync.s3': 'Confirm the peer in the room is online;',
            'trouble.sync.s4': 'Wait a moment and check again — the app uses real-time events plus periodic reconciliation, so files stay in sync eventually.',

            'trouble.paste.title': 'Pasting does nothing',
            'trouble.paste.cause': '<span class="tag">Possible cause</span>The receiver is offline; not in the same room; delivery has not finished; the receiver cancelled.',
            'trouble.paste.s1': 'Check in order: the receiver is online, in the sender\'s room, and the delivery has finished. If the capsule bar says "Cancelled", the receiver cancelled this delivery.',

            'trouble.cache.title': 'Files are missing after clearing the cache',
            'trouble.cache.cause': '<span class="tag">Possible cause</span>The cache is each room\'s sync folder; clearing deletes the folder and its files, irreversibly. If the cache location was changed to a custom folder, the files live there.',
            'trouble.cache.s1': 'Bring another device in the same room online to trigger a re-sync;',
            'trouble.cache.s2': 'Keep separate backups of important files rather than relying on a single node.',
            'trouble.cache.s3': 'Check "Current cache location" in Settings → Cache to see where the files are actually stored.',

            'trouble.migrate.title': 'Changing the cache location fails or migration gets stuck',
            'trouble.migrate.cause': '<span class="tag">Possible cause</span>The target folder is not empty; the target folder is read-only or not writable; the target disk lacks free space; the app was closed during migration; the current data folder (or current cache folder) or one of its subfolders was selected.',
            'trouble.migrate.s1': 'The target folder must be empty or not exist yet; the app creates <code>LANSyncBox_Files</code> under the folder you pick;',
            'trouble.migrate.s2': 'Make sure the target disk has at least as much free space as the current cache size (shown at the bottom of the main window and in Settings);',
            'trouble.migrate.s3': 'Do not close the app during migration; closing the main window is blocked;',
            'trouble.migrate.s4': 'A failed migration rolls back automatically and keeps the original data in the old location — choose again after fixing the cause;',
            'trouble.migrate.s5': 'When done, confirm in Settings → Cache that "Current cache location" points to the new folder, and check the sizes of the room folders and the web upload cache listed below.',

            'trouble.readonly.title': 'Leftover empty folders or failed renames after deletion',
            'trouble.readonly.cause': '<span class="tag">Possible cause</span>The file or folder is in use by another program (editor, cloud sync, antivirus scan), so the system refuses to delete or rename it; older versions may also fail when the read-only attribute is not fully handled.',
            'trouble.readonly.s1': 'Close the program that may be using the file, then retry;',
            'trouble.readonly.s2': 'Upgrade to the latest version: deletes and renames clear the read-only attribute and retry automatically.',

            'trouble.macos.title': 'macOS says the app cannot be opened because the developer cannot be verified',
            'trouble.macos.cause': '<span class="tag">Possible cause</span>The app is not signed or notarized by Apple, so Gatekeeper blocks the first launch. This is expected.',
            'trouble.macos.s1': 'Right-click (or Control-click) the app in Applications, choose Open, then click Open in the dialog;',
            'trouble.macos.s2': 'If it was already blocked, go to System Settings → Privacy & Security and click Open Anyway in the Security section;',
            'trouble.macos.s3': 'After allowing it once, it launches normally.',

            // ---------- feedback ----------
            'about.title': 'Feedback and open source',
            'about.lead': 'The project is open source under GNU GPL v3.0 — free, ad-free, with no in-app purchases and no accounts. Data travels peer-to-peer on your LAN and never passes through any server.',
            'about.issues': 'Issues and suggestions: <a class="inline" href="https://github.com/LisseldeE/LANSyncBox/issues" target="_blank" rel="noopener">GitHub Issues</a>',
            'about.qq': 'Community: QQ group <b>1074184946</b>',
            'about.email': 'Email: <a class="inline" href="mailto:hello@lansyncbox.com">hello@lansyncbox.com</a>',
            'about.deep.title': 'Advanced documentation',
            'about.deep.lead': 'This page covers usage only. Protocol, architecture, and sync algorithms live in the GitHub Wiki:',
            'about.arch': '<a class="inline" href="https://github.com/LisseldeE/LANSyncBox/wiki/Architecture" target="_blank" rel="noopener">Architecture</a> · system architecture and modules',
            'about.protocol': '<a class="inline" href="https://github.com/LisseldeE/LANSyncBox/wiki/Protocol" target="_blank" rel="noopener">Protocol</a> · protocol and messages',
            'about.synclogic': '<a class="inline" href="https://github.com/LisseldeE/LANSyncBox/wiki/Sync-Logic" target="_blank" rel="noopener">Sync-Logic</a> · version vectors, conflict arbitration, and resumption',
            'about.stack': '<a class="inline" href="https://github.com/LisseldeE/LANSyncBox/wiki/Tech-Stack" target="_blank" rel="noopener">Tech-Stack</a> · technology choices',

            // ---------- footer / search ----------
            'footer.note': 'This documentation matches the current version; UI and wording may change over time.',
            'footer.back': '← Back to website',
            'search.empty': 'No results for "{q}". Try keywords like "cannot connect", "firewall", "delivery", or "mobile", or browse the contents on the left.'
        }
    };

    var LANGS = ['zh-cn', 'en'];
    var LANG_KEY = 'site-lang';

    window.getUrlLang = function () {
        var m = (window.location.search || '').match(/[?&]lang=(zh-cn|en)(?:&|$)/i);
        return m ? m[1].toLowerCase() : '';
    };

    window.getCurrentLang = function () {
        var byUrl = window.getUrlLang();
        if (byUrl) return byUrl;

        var saved = null;
        try { saved = localStorage.getItem(LANG_KEY); } catch (e) { }
        if (saved && window.I18N[saved]) return saved;

        var nav = (navigator.language || navigator.userLanguage || '').toLowerCase();
        return nav.indexOf('zh') === 0 ? 'zh-cn' : 'en';
    };

    // 仅按当前语言查字典；未命中原样返回 null，调用方保留 HTML 兜底文案
    window.t = function (key) {
        if (!key) return null;
        var dict = window.I18N[window.getCurrentLang()];
        if (!dict) return null;
        var val = dict[key];
        return (typeof val === 'string' && val !== '') ? val : null;
    };

    window.applyI18n = function () {
        var lang = window.getCurrentLang();
        document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';

        function apply(selector, kind) {
            document.querySelectorAll(selector).forEach(function (el) {
                var key = el.getAttribute(selector.slice(1, -1));
                var val = window.t(key);
                if (val === null) return;
                if (kind === 'text') el.textContent = val;
                else if (kind === 'html') el.innerHTML = val;
                else el.setAttribute(kind, val);
            });
        }
        apply('[data-i18n]', 'text');
        apply('[data-i18n-html]', 'html');
        apply('[data-i18n-placeholder]', 'placeholder');
        apply('[data-i18n-aria-label]', 'aria-label');
        apply('[data-i18n-title]', 'title');
        apply('[data-i18n-alt]', 'alt');

        var title = window.t('meta.title');
        if (title !== null) document.title = title;
        var desc = window.t('meta.description');
        var metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc && desc !== null) metaDesc.setAttribute('content', desc);

        // 语言切换器状态
        var active = lang === 'en' ? 'en' : 'zh-cn';
        var langBox = document.querySelector('.lang');
        if (langBox) langBox.setAttribute('data-active', active);
        document.querySelectorAll('.lang-option').forEach(function (btn) {
            var on = btn.getAttribute('data-lang') === active;
            btn.classList.toggle('active', on);
            btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        });

        document.documentElement.classList.remove('i18n-pending');
        window.dispatchEvent(new Event('i18n-applied'));
    };

    window.switchLang = function (lang) {
        if (LANGS.indexOf(lang) === -1) lang = 'zh-cn';
        if (lang === window.getCurrentLang()) return;

        try { localStorage.setItem(LANG_KEY, lang); } catch (e) { }

        // 中文保持裸地址，英文加 ?lang=en；保留其余参数与锚点
        try {
            var params = new URLSearchParams(window.location.search || '');
            params.delete('lang');
            if (lang === 'en') params.set('lang', 'en');
            var q = params.toString();
            window.history.replaceState(null, '', window.location.pathname +
                (q ? '?' + q : '') + (window.location.hash || ''));
        } catch (e) { }

        var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce) { window.applyI18n(); return; }

        document.body.classList.add('i18n-switching');
        window.setTimeout(function () {
            window.applyI18n();
            window.requestAnimationFrame(function () {
                document.body.classList.remove('i18n-switching');
            });
        }, 150);
    };

    function boot() { window.applyI18n(); }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
