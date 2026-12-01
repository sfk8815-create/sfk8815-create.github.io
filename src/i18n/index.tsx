import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type CoreLocale = 'sc' | 'tc' | 'en'
export type Locale = CoreLocale | 'ko' | 'ja'

export const LOCALES: { code: Locale; label: string; lang: string }[] = [
  { code: 'sc', label: '简体中文', lang: 'zh-CN' },
  { code: 'tc', label: '繁體中文', lang: 'zh-TW' },
  { code: 'en', label: 'English', lang: 'en' },
  { code: 'ko', label: '한국어', lang: 'ko' },
  { code: 'ja', label: '日本語', lang: 'ja' },
]

const dict = {
  sc: {
    meta: {
      title: 'AcouScope · 音析 —— 测度其所鸣，留证其所存 | 缙云声智',
      desc: 'AcouScope（音析）：面向音乐学、声学和数字人文研究的桌面声学分析软件。三个音高引擎，三栏工作台，论文用图导出，AI 释图，元数据导出。开源，当前提供 macOS（Apple 芯片）版。',
    },
    brand: { name: '缙云声智', en: 'Jinyun SonicAI' },
    nav: { product: '产品', features: '特性', vision: '愿景', download: '下载', changelog: '开发日志', help: '帮助' },
    hero: {
      badge: '声音研究 · 可存档 · 可溯源',
      slogan: '测度其所鸣，留证其所存。',
      subtitle:
        'AcouScope（音析）是做音乐学、声学和数字人文研究用的桌面软件。导入一段录音，看波形、频谱、语谱图和音高曲线，在选区上读数，再导出能放进论文的图。FFT、STFT、音高追踪、共振峰和音色特征这些核心算法用 NumPy 自行实现，没有借助 librosa 或 scipy，可以逐行检查。元数据导出的字段参考 IASA-TC 04、IMDI、GB/T 31219.4 和 DA/T 63（四标准字段级对照已完成），可以自定义映射。',
      cta1: '下载',
      cta2: '看三个音高引擎',
      github: '在 GitHub 上查看',
      version: 'v0.99.20261202',
      chip: '三个音高引擎 · 三栏工作台 · AI 释图',
    },
    product: {
      label: '音乐学 · 声学 · 数字人文',
      title: '认识 AcouScope · 音析',
      body: 'AcouScope 把一段录音的测量、分析和出图放在同一个窗口里：导入音频，查看波形、FFT 频谱、语谱图、3D 频谱、音高、共振峰和音色特征，在选区上读数，再导出 SVG、PDF 或 PNG 图。音高检测有 pYIN、SwiftF0、RMVPE 三个引擎可选，只用 CPU 就能运行。音高以连续的 Hz 值输出，滑音和微分音不会被量化掉。元数据可导出为 JSON、XML 或 CSV，字段参考 IASA-TC 04、IMDI、GB/T 31219.4 和 DA/T 63，可自定义映射。界面有 9 套配色，支持简体中文、繁體中文和 English。',
      spectrum: '三栏工作台 · 三个音高引擎',
      quick: [
        { n: '3', l: '个音高引擎' },
        { n: '9.2×', l: 'SwiftF0 实时倍数' },
        { n: '<140MB', l: '峰值内存' },
        { n: '196s', l: '处理 30 分钟录音' },
      ],
    },
    pitch: {
      eyebrow: 'PITCH · 音高引擎',
      title: '三个音高引擎，按录音选用',
      subtitle: '三个引擎都在 CPU 上运行，不需要显卡。SwiftF0 和 RMVPE 的模型文件在首次使用时下载。',
      common: 'ONNX · CPU 推理 · SwiftF0 处理 30 分钟录音约 196 秒，峰值内存约 140MB（开发机实测）',
      engines: [
        { name: 'pYIN', role: '经典算法 · 概率 YIN', acc: '20 音分网格 · HMM 平滑', use: '流式预览、实时分析' },
        { name: 'SwiftF0', role: '神经网络 · 单音音高', acc: '9.5 万参数 · 30 分钟录音约 196 秒（9.2 倍实时，开发机实测）', use: '模型小，适合配置较低的电脑' },
        { name: 'RMVPE', role: '神经网络 · 复音人声', acc: '为复音音乐里的人声设计', use: '有伴奏或多声部的录音；模型约 345 MB，首次使用时下载' },
      ],
    },
    features: {
      eyebrow: 'FEATURES · 功能',
      title: '软件里有的功能',
      desc: '下面每一项，在当前版本里都能找到。',
      items: [
        { title: '三个音高引擎', desc: 'pYIN 适合流式和实时，SwiftF0 模型小，RMVPE 针对复音人声。三个都在 CPU 上运行，SwiftF0 和 RMVPE 的模型首次使用时下载。', tag: 'pYIN · SwiftF0 · RMVPE' },
        { title: '三栏工作台', desc: '左栏选分析视图，中间是画布，右栏的检查器显示当前选区、分析窗和播放位置的读数。栏宽、折叠状态和上次打开的视图，下次启动时恢复。', tag: 'Workspace' },
        { title: '播放和多文件测量', desc: '播放条可以调速。可以一次选多个音频文件同时测量，每个文件一行结果，能导出 CSV，也能读回。', tag: 'Playback · Batch' },
        { title: '连续音高和律制', desc: '音高输出连续的 Hz 值，不量化到半音。纵轴可在 Hz、MIDI、音分、Mel 之间切换；可按律制模板显示音级网格，律制模板可以自己建。', tag: 'Microtone' },
        { title: 'AI 释图', desc: '选中图后点「AI 释图」，图和采样率、基频等数值会交给模型，生成一段学术口吻的解读，可以追问。模型可以用本机的 llama.cpp 或 Ollama，数据不离开电脑；也可以选云端服务商，此时图和数值会发给所选的服务商。', tag: 'AI' },
        { title: '元数据导出', desc: '导出字段参考 IASA-TC 04、IMDI、GB/T 31219.4、DA/T 63 的元数据要素（四标准字段级对照已完成），可自定义映射，格式为 JSON、XML、CSV。闭集词表和标准全文是否一致，我们不作声明。', tag: '元数据 · 自定义映射' },
        { title: '出图和报告', desc: '导出的图和屏幕上看到的一致，格式有 SVG、PDF、PNG，分辨率可调。论文图预设固定为 300 dpi PNG 加矢量 PDF。也可以导出 PDF 或 HTML 报告。图注由作者自己写，软件不替你写结论。', tag: 'Export' },
      ],
    },
    screenshots: {
      eyebrow: 'INTERFACE · 界面一览',
      title: '一个窗口，三栏',
      subtitle: '频谱、语谱图和 3D 视图在同一块画布上叠放，切走再回来，状态不丢。',
      zoom: '放大查看',
      close: '关闭',
      prev: '上一张',
      next: '下一张',
      panes: [
        { label: '分析导航', desc: '选择要看的分析视图，已分析的带勾' },
        { label: '画布', desc: '频谱、语谱图、3D 视图叠放，切走再回来，状态还在' },
        { label: '检查器', desc: '显示当前选区、分析窗、播放位置和音频参数' },
      ],
      shots: [
        { alt: 'FFT 频谱与曲谱标注界面（三栏工作台）', label: 'FFT · 频谱与曲谱' },
        { alt: '实时特征四窗口界面', label: '实时特征 · 四窗口监测' },
        { alt: '3D 频谱图界面', label: '3D 频谱图 · 瀑布式' },
      ],
    },
    charts: {
      eyebrow: 'DATA · 数据',
      title: '几个能核对的数字',
      desc: '数字来自代码仓库和开发记录。',
      c1t: '九个分析模块，分四类',
      c1s: '每条线一个分析模块 · 气泡大小 = 该类模块数 · 时域 / 频域·频谱 / 音高·嗓音 / 空间·实时',
      c2t: '三个系统的构建，当前发布 macOS',
      c2s: 'macOS · Windows · Linux · 实心 = 已有构建',
      c3t: '4453 项自动化测试（12 月统计）',
      c3s: '算法 · 音频读写 · 界面 · 之后仍在增加',
      c4t: '两项常用功能：出图和 AI 释图',
      c4s: 'SVG / PDF / PNG 导出 · 本机或云端模型释图',
      c5t: '算法可检查，代码开源',
      c5s: '核心算法用 NumPy 自行实现 · GPL-3.0-only · 可以逐行审阅',
      fam_label: '气泡大小 = 分析模块数　·　金 = 分析最多的能力族',
      fam: ['时域', '频域·频谱', '音高·嗓音', '空间·实时'],
      engines: ['波形分析', 'FFT 频谱', '语谱图', '3D 频谱图', '音高分析', '共振峰分析', '音色分析', '实时特征', '房间模态分析'],
      cap: ['波形', 'FFT', '语谱', '音高·共振峰', '3D 频谱', '实时'],
      omarchy: '率先支持 Omarchy',
      mods: ['波形', 'FFT', '语谱', '音高', '共振峰', '音色', '3D', '实时', 'AI'],
      testsLabel: '项自动化测试 · pytest',
      trust: [
        { n: '9', label: '个分析模块', tag: 'Analysis Modules' },
        { n: '9', label: '套配色主题', tag: 'Themes' },
        { n: '3', label: '种完整界面语言', tag: 'EN / 简体 / 繁體（한국어、日本語 部分翻译，补齐中）' },
        { n: '4453', label: '项自动化测试', tag: 'Automated Tests' },
        { n: '2', label: '种安装包（core / full）', tag: 'Packages' },
      ],
      flag: [
        { badge: '功能 01', title: '出图', hook: '导出的图，和屏幕上看到的一致。', points: ['导出内容跟随当前的坐标轴单位、缩放范围和标记', '格式：SVG、PDF 矢量图，PNG 位图，分辨率可调', '论文图预设 paper_A / B / C，固定 300 dpi PNG 加矢量 PDF', '图注由你自己写，软件不生成图注和结论'], stats: [
          { n: '3', l: '常用导出格式' },
          { n: '300', l: 'dpi（论文图预设）' },
        ] },
        { badge: '功能 02', title: 'AI 释图', hook: '把图和读数交给模型，得到一段可以改写的解读草稿。', points: ['描述谱峰、泛音序列和共振峰结构，口吻偏学术', '解读只是草稿，结论需要你自己核对', '本机：llama.cpp、Ollama；云端：DeepSeek、通义千问、OpenAI、智谱 GLM，或任意 OpenAI 兼容接口', '用云端模型时，图和数值会发给所选服务商'], stats: [
          { n: '2', l: '种本机引擎' },
          { n: '4', l: '家预置云端服务商' },
        ] },
      ],
      rowPrec: '要点',
      rowUse: '适用场景',
      stdArchive: '参考的元数据要素',
      stdArchiveNote: '四标准字段级对照已完成；闭集词表与标准全文一致性不作宣称',
      pitchEng: '音高引擎',
    },
    vision: {
      eyebrow: '关于工作室',
      title: '关于缙云声智',
      quote: '“声音里有一个民族的审美，也有一个时代的记忆。我们想做的，是让这些声音能被测量、被引用、被保存。”',
      bodyTop:
        '缙云声智（Jinyun SonicAI）是西南大学音乐声学实验室的应用成果品牌之一，做音乐声学、音乐科技、数字人文和 AI 应用的交叉研究。',
      bodyBottom:
        'AcouScope（音析）是我们为音乐与声音研究写的分析软件，目标是让一项研究从田野录音到论文配图，能在同一个软件里完成。',
      badges: ['西南大学', '音乐声学 · 数字人文', '开源可审计 · GPL-3.0-only'],
    },
    stats: {
      engines: '个音高引擎',
      tests: '项自动化测试',
      realtime: '倍实时（SwiftF0）',
      themes: '套配色主题',
    },
    download: {
      eyebrow: 'DOWNLOAD',
      title: '下载 AcouScope',
      subtitle: '当前版本 v0.99.20261202，只发布 macOS（Apple 芯片）。Intel Mac、Windows 和 Linux 的新版本在计划中，这三个平台的下载链接暂时指向上一版 v0.99.20260925。',
      heroBtn: '下载',
      recommend: '为您推荐',
      allTitle: '全部平台与版本',
      coming: '尚未发布',
      note: 'GPL-3.0-only · 开源可审计 · 按需赞助',
      releaseHint: '下载后可对照 Release 页的 sha256 校验包体完整性。',
      faqHint: '首次打开被拦？见帮助页「遇到问题怎么办」。',
    },
    faq: {
      title: '遇到问题怎么办',
      items: [
        '首次打开被系统拦截（macOS）：提示"无法打开"或"无法验证开发者"时，在应用图标上右键（或按住 Control 点击）▸ 打开，弹窗里再点一次"打开"。只需这一次，之后双击即可正常打开。Windows 如遇 SmartScreen 蓝色提示，点"更多信息"▸"仍要运行"。',
        '若右键打开仍不行：本机终端里运行一条命令，仅移除 AcouScope 自身的"隔离"标记：xattr -d com.apple.quarantine "/Applications/AcouScope.app"。背景：本版有意未做 Apple 付费 notarization（公证），系统会把所有网上下载、未经公证的 App 默认标为"未验证"；这条命令只针对本应用自身放行，不更改任何系统安全设置，也不影响其他应用。',
        '想确认下载件完整未被篡改：发布页会给出每个安装包文件的 sha256 校验值。下载后在本机核对：macOS 终端运行 shasum -a 256 加文件名；Windows PowerShell 运行 Get-FileHash 文件名。两串完全一致再安装。',
        'mp3 / m4a 打不开，或 AI 释图用不了：多半装的是 core 包。core 不带 FFmpeg 和本地 AI 引擎，播放一般不受影响，受影响的是这类格式的分析解码。到「设置 ▸ 组件与模型」下载，或改装 full 包。',
        '下载慢、下载失败或遇到别的问题：换个网络再试。仍不行请发邮件到 sfklc@hotmail.com，或加官方微信群（应用内工具栏有「加入官方微信群」二维码）。反馈时请写清做到哪一步、预期看到什么、实际看到什么，最好附一张截图。',
      ],
    },
    cta: {
      title: '打开一段录音，量一量。',
      subtitle: '用于音乐学、声学和数字人文研究。',
      button: '查看下载方式',
    },
    footer: {
      tagline: '测度其所鸣，留证其所存。',
      contact: '联系方式',
      license: '许可',
      rights: '© 2026 缙云声智（Jinyun SonicAI）\n西南大学艺术人类学研究所 · 西南大学中国音乐心理健康研究所',
      special: '谨以此软件，特别鸣谢并献予音乐声学领军学者、国务院特殊津贴专家：韩宝强 教授。',
      version: 'v0.99.20261202',
      licenseValue: '开源可审计 · GPL-3.0-only',
    },
    changelog: {
      eyebrow: 'CHANGELOG · 开发日志',
      headline: 'v0.98 → v0.99，九类更新',
      legend: '★ 为本版重点。每条一行，数字与站点其他页面一致。',
    },
    help: {
      eyebrow: 'HELP · 帮助',
      headline: '快速入门：十四步上手',
      legend: '内容与应用内「帮助 → 快速入门」一致，共 14 条。',
      shortcutsTitle: '快捷键说明',
      shortcutsNote: 'macOS 上 Ctrl 对应 Cmd；其中「重做」在 macOS 为 Cmd+Shift+Z。',
    },
  },
  tc: {
    meta: {
      title: 'AcouScope · 音析 —— 測度其所鳴，留證其所存 | 縉雲聲智',
      desc: 'AcouScope（音析）：面向音樂學、聲學和數位人文研究的桌面聲學分析軟體。三個音高引擎，三欄工作台，論文用圖匯出，AI 釋圖，元資料匯出。開源，目前提供 macOS（Apple 晶片）版。',
    },
    brand: { name: '縉雲聲智', en: 'Jinyun SonicAI' },
    nav: { product: '產品', features: '特性', vision: '願景', download: '下載', changelog: '開發日誌', help: '幫助' },
    hero: {
      badge: '聲音研究 · 可儲存 · 可溯源',
      slogan: '測度其所鳴，留證其所存。',
      subtitle:
        'AcouScope（音析）是做音樂學、聲學和數位人文研究用的桌面軟體。匯入一段錄音，看波形、頻譜、語譜圖和音高曲線，在選區上讀數，再匯出能放進論文的圖。FFT、STFT、音高追蹤、共振峰和音色特徵這些核心演算法用 NumPy 自行實作，沒有借助 librosa 或 scipy，可以逐行檢查。元資料匯出的欄位參考 IASA-TC 04、IMDI、GB/T 31219.4 和 DA/T 63（四標準欄位級對照已完成），可以自訂對應。',
      cta1: '下載',
      cta2: '看三個音高引擎',
      github: '在 GitHub 上檢視',
      version: 'v0.99.20261202',
      chip: '三個音高引擎 · 三欄工作台 · AI 釋圖',
    },
    product: {
      label: '音樂學 · 聲學 · 數位人文',
      title: '認識 AcouScope · 音析',
      body: 'AcouScope 把一段錄音的測量、分析和出圖放在同一個視窗裡：匯入音訊，查看波形、FFT 頻譜、語譜圖、3D 頻譜、音高、共振峰和音色特徵，在選區上讀數，再匯出 SVG、PDF 或 PNG 圖。音高偵測有 pYIN、SwiftF0、RMVPE 三個引擎可選，只用 CPU 就能執行。音高以連續的 Hz 值輸出，滑音和微分音不會被量化掉。元資料可匯出為 JSON、XML 或 CSV，欄位參考 IASA-TC 04、IMDI、GB/T 31219.4 和 DA/T 63，可自訂對應。介面有 9 套配色，支援簡體中文、繁體中文和 English。',
      spectrum: '三欄工作台 · 三個音高引擎',
      quick: [
        { n: '3', l: '個音高引擎' },
        { n: '9.2×', l: 'SwiftF0 即時倍數' },
        { n: '<140MB', l: '峰值記憶體' },
        { n: '196s', l: '處理 30 分鐘錄音' },
      ],
    },
    pitch: {
      eyebrow: 'PITCH · 音高引擎',
      title: '三個音高引擎，依錄音選用',
      subtitle: '三個引擎都在 CPU 上執行，不需要顯示卡。SwiftF0 和 RMVPE 的模型檔在首次使用時下載。',
      common: 'ONNX · CPU 推論 · SwiftF0 處理 30 分鐘錄音約 196 秒，峰值記憶體約 140MB（開發機實測）',
      engines: [
        { name: 'pYIN', role: '經典演算法 · 機率 YIN', acc: '20 音分網格 · HMM 平滑', use: '串流預覽、即時分析' },
        { name: 'SwiftF0', role: '神經網路 · 單音音高', acc: '9.5 萬參數 · 30 分鐘錄音約 196 秒（9.2 倍即時，開發機實測）', use: '模型小，適合配置較低的電腦' },
        { name: 'RMVPE', role: '神經網路 · 複音人聲', acc: '為複音音樂裡的人聲設計', use: '有伴奏或多聲部的錄音；模型約 345 MB，首次使用時下載' },
      ],
    },
    features: {
      eyebrow: 'FEATURES · 功能',
      title: '軟體裡有的功能',
      desc: '下面每一項，在目前版本裡都找得到。',
      items: [
        { title: '三個音高引擎', desc: 'pYIN 適合串流和即時，SwiftF0 模型小，RMVPE 針對複音人聲。三個都在 CPU 上執行，SwiftF0 和 RMVPE 的模型首次使用時下載。', tag: 'pYIN · SwiftF0 · RMVPE' },
        { title: '三欄工作台', desc: '左欄選分析視圖，中間是畫布，右欄的檢查器顯示目前選區、分析窗和播放位置的讀數。欄寬、摺疊狀態和上次開啟的視圖，下次啟動時還原。', tag: 'Workspace' },
        { title: '播放和多檔測量', desc: '播放列可以調速。可以一次選多個音訊檔同時測量，每個檔案一列結果，能匯出 CSV，也能讀回。', tag: 'Playback · Batch' },
        { title: '連續音高和律制', desc: '音高輸出連續的 Hz 值，不量化到半音。縱軸可在 Hz、MIDI、音分、Mel 之間切換；可依律制模板顯示音級網格，律制模板可以自己建。', tag: 'Microtone' },
        { title: 'AI 釋圖', desc: '選中圖後按「AI 釋圖」，圖和取樣率、基頻等數值會交給模型，產生一段學術口吻的解讀，可以追問。模型可以用本機的 llama.cpp 或 Ollama，資料不離開電腦；也可以選雲端服務商，此時圖和數值會送給所選的服務商。', tag: 'AI' },
        { title: '元資料匯出', desc: '匯出欄位參考 IASA-TC 04、IMDI、GB/T 31219.4、DA/T 63 的元資料要素（四標準欄位級對照已完成），可自訂對應，格式為 JSON、XML、CSV。閉集詞表和標準全文是否一致，我們不作聲明。', tag: '元資料 · 自訂對應' },
        { title: '出圖和報告', desc: '匯出的圖和螢幕上看到的一致，格式有 SVG、PDF、PNG，解析度可調。論文圖預設固定為 300 dpi PNG 加向量 PDF。也可以匯出 PDF 或 HTML 報告。圖說由作者自己寫，軟體不替你寫結論。', tag: 'Export' },
      ],
    },
    screenshots: {
      eyebrow: 'INTERFACE · 介面一覽',
      title: '一個視窗，三欄',
      subtitle: '頻譜、語譜圖和 3D 視圖在同一塊畫布上疊放，切走再回來，狀態不丟。',
      zoom: '放大查看',
      close: '關閉',
      prev: '上一張',
      next: '下一張',
      panes: [
        { label: '分析導航', desc: '選擇要看的分析視圖，已分析的帶勾' },
        { label: '畫布', desc: '頻譜、語譜圖、3D 視圖疊放，切走再回來，狀態還在' },
        { label: '檢查器', desc: '顯示目前選區、分析窗、播放位置和音訊參數' },
      ],
      shots: [ {alt:'FFT 頻譜與曲譜標註介面（三欄工作台）',label:'FFT · 頻譜與曲譜'}, {alt:'實時特徵四視窗介面',label:'實時特徵 · 四視窗監測'}, {alt:'3D 頻譜圖介面',label:'3D 頻譜圖 · 瀑布式'} ],
    },
    charts: {
      eyebrow: 'DATA · 數據',
      title: '幾個能核對的數字',
      desc: '數字來自程式碼倉庫和開發紀錄。',
      c1t: '九個分析模組，分四類',
      c1s: '每條線一個分析模組 · 氣泡大小 = 該類模組數 · 時域 / 頻域·頻譜 / 音高·嗓音 / 空間·即時',
      c2t: '三個系統的建置，目前發布 macOS',
      c2s: 'macOS · Windows · Linux · 實心 = 已有建置',
      c3t: '4453 項自動化測試（12 月統計）',
      c3s: '演算法 · 音訊讀寫 · 介面 · 之後仍在增加',
      c4t: '兩項常用功能：出圖和 AI 釋圖',
      c4s: 'SVG / PDF / PNG 匯出 · 本機或雲端模型釋圖',
      c5t: '演算法可檢查，程式碼開源',
      c5s: '核心演算法用 NumPy 自行實作 · GPL-3.0-only · 可以逐行審閱',
      fam_label: '氣泡大小 = 分析模組數　·　金 = 分析最多的能力族',
      fam: ['時域', '頻域·頻譜', '音高·嗓音', '空間·實時'],
      engines: ['波形分析', 'FFT 頻譜', '語譜圖', '3D 頻譜圖', '音高分析', '共振峰分析', '音色分析', '實時特徵', '房間模態分析'],
      cap: ['波形', 'FFT', '語譜', '音高·共振峰', '3D 頻譜', '實時'],
      omarchy: '率先支援 Omarchy',
      mods: ['波形', 'FFT', '語譜', '音高', '共振峰', '音色', '3D', '實時', 'AI'],
      testsLabel: '項自動化測試 · pytest',
      trust: [
        { n: '9', label: '個分析模組', tag: 'Analysis Modules' },
        { n: '9', label: '套配色主題', tag: 'Themes' },
        { n: '3', label: '種完整介面語言', tag: 'EN / 簡體 / 繁體（한국어、日本語 部分翻譯，補齊中）' },
        { n: '4453', label: '項自動化測試', tag: 'Automated Tests' },
        { n: '2', label: '種安裝包（core / full）', tag: 'Packages' },
      ],
      flag: [
        { badge: '功能 01', title: '出圖', hook: '匯出的圖，和螢幕上看到的一致。', points: ['匯出內容跟隨目前的座標軸單位、縮放範圍和標記', '格式：SVG、PDF 向量圖，PNG 點陣圖，解析度可調', '論文圖預設 paper_A / B / C，固定 300 dpi PNG 加向量 PDF', '圖說由你自己寫，軟體不產生圖說和結論'], stats: [
          { n: '3', l: '常用匯出格式' },
          { n: '300', l: 'dpi（論文圖預設）' },
        ] },
        { badge: '功能 02', title: 'AI 釋圖', hook: '把圖和讀數交給模型，得到一段可以改寫的解讀草稿。', points: ['描述譜峰、泛音序列和共振峰結構，口吻偏學術', '解讀只是草稿，結論需要你自己核對', '本機：llama.cpp、Ollama；雲端：DeepSeek、通義千問、OpenAI、智譜 GLM，或任意 OpenAI 相容介面', '使用雲端模型時，圖和數值會送給所選服務商'], stats: [
          { n: '2', l: '種本機引擎' },
          { n: '4', l: '家預置雲端服務商' },
        ] },
      ],
      rowPrec: '要點',
      rowUse: '適用場景',
      stdArchive: '參考的元資料要素',
      stdArchiveNote: '四標準欄位級對照已完成；閉集詞表與標準全文的一致性不作宣稱',
      pitchEng: '音高引擎',
    },
    vision: {
      eyebrow: '關於工作室',
      title: '關於縉雲聲智',
      quote: '「聲音裡有一個民族的審美，也有一個時代的記憶。我們想做的，是讓這些聲音能被測量、被引用、被保存。」',
      bodyTop: '縉雲聲智（Jinyun SonicAI）是西南大學音樂聲學實驗室的應用成果品牌之一，做音樂聲學、音樂科技、數位人文和 AI 應用的交叉研究。',
      bodyBottom: 'AcouScope（音析）是我們為音樂與聲音研究寫的分析軟體，目標是讓一項研究從田野錄音到論文配圖，能在同一個軟體裡完成。',
      badges: ['西南大學', '音樂聲學 · 數位人文', '開源可審計 · GPL-3.0-only'],
    },
    stats: {
      engines: '個音高引擎',
      tests: '項自動化測試',
      realtime: '倍即時（SwiftF0）',
      themes: '套配色主題',
    },
    download: {
      eyebrow: 'DOWNLOAD',
      title: '下載 AcouScope',
      subtitle: '目前版本 v0.99.20261202，只發布 macOS（Apple 晶片）。Intel Mac、Windows 和 Linux 的新版本在規劃中，這三個平台的下載連結暫時指向上一版 v0.99.20260925。',
      heroBtn: '下載',
      recommend: '為您推薦',
      allTitle: '全部平台與版本',
      coming: '尚未發布',
      note: 'GPL-3.0-only · 開源可審計 · 按需贊助',
      releaseHint: '下載後可對照 Release 頁的 sha256 校驗包體完整性。',
      faqHint: '首次開啟被攔？見說明頁「遇到問題怎麼辦」。',
    },
    faq: {
      title: '遇到問題怎麼辦',
      items: [
        '首次開啟被系統攔截（macOS）：提示「無法開啟」或「無法驗證開發者」時，在應用圖示上右鍵（或按住 Control 點擊）▸ 開啟，彈窗裡再點一次「開啟」。只需這一次，之後雙擊即可正常開啟。Windows 如遇 SmartScreen 藍色提示，點「更多資訊」▸「執行」。',
        '若右鍵開啟仍無效：在本機終端執行一條命令，僅移除 AcouScope 自身的「隔離」標記：xattr -d com.apple.quarantine "/Applications/AcouScope.app"。背景：本版有意未做 Apple 付費公證，系統會把所有網路下載、未經公證的 App 預設標為「未驗證」；這條命令只針對本應用自身放行，不更改任何系統安全設定，也不影響其他應用。',
        '想確認下載檔完整未被竄改：發布頁會給出每個安裝檔的 sha256 校驗值。下載後在本機核對：macOS 終端執行 shasum -a 256 加檔名；Windows PowerShell 執行 Get-FileHash 檔名。兩串完全一致再安裝。',
        'mp3 / m4a 打不開，或 AI 釋圖用不了：多半裝的是 core 包。core 不帶 FFmpeg 和本機 AI 引擎，播放一般不受影響，受影響的是這類格式的分析解碼。到「設定 ▸ 元件與模型」下載，或改裝 full 包。',
        '下載慢、下載失敗或遇到別的問題：換個網路再試。仍不行請寄信到 sfklc@hotmail.com，或加官方微信群（應用內工具列有「加入官方微信群」QR 碼）。回報時請寫清楚做到哪一步、預期看到什麼、實際看到什麼，最好附一張截圖。',
      ],
    },
    cta: {
      title: '打開一段錄音，量一量。',
      subtitle: '用於音樂學、聲學和數位人文研究。',
      button: '查看下載方式',
    },
    footer: {
      tagline: '測度其所鳴，留證其所存。',
      contact: '聯絡方式',
      license: '授權',
      rights: '© 2026 縉雲聲智（Jinyun SonicAI）\n西南大學藝術人類學研究所 · 西南大學中國音樂心理健康研究所',
      special: '謹以此軟體，特別鳴謝並獻予音樂聲學領軍學者、國務院特殊津貼專家：韓寶強 教授。',
      version: 'v0.99.20261202',
      licenseValue: '開源可審計 · GPL-3.0-only',
    },
    changelog: {
      eyebrow: 'CHANGELOG · 開發日誌',
      headline: 'v0.98 → v0.99，九類更新',
      legend: '★ 為本版重點。每條一行，數字與站點其他頁面一致。',
    },
    help: {
      eyebrow: 'HELP · 幫助',
      headline: '快速入門：十四步上手',
      legend: '內容與應用內「幫助 → 快速入門」一致，共 14 條。',
      shortcutsTitle: '快速鍵說明',
      shortcutsNote: 'macOS 上 Ctrl 對應 Cmd；其中「重做」在 macOS 為 Cmd+Shift+Z。',
    },
  },
  en: {
    meta: {
      title: 'AcouScope — Measure why it sounds, preserve why it endures | Jinyun SonicAI',
      desc: 'AcouScope: desktop acoustic analysis software for research in musicology, acoustics and the digital humanities. Three pitch engines, a three-pane workspace, figure export for papers, AI chart interpretation and metadata export. Open source. The current release is for macOS (Apple silicon).',
    },
    brand: { name: 'Jinyun SonicAI', en: 'Jinyun SonicAI' },
    nav: { product: 'Product', features: 'Features', vision: 'Vision', download: 'Download', changelog: 'Changelog', help: 'Help' },
    hero: {
      badge: 'Sound research · archivable · traceable',
      slogan: 'Measure why it sounds, preserve why it endures.',
      subtitle:
        'AcouScope is desktop software for research in musicology, acoustics and the digital humanities. Open a recording, look at the waveform, spectrum, spectrogram and pitch curve, read values off a selection, and export figures for a paper. The core algorithms (FFT, STFT, pitch tracking, formants, timbre features) are written in NumPy, without librosa or scipy, so the whole chain can be read line by line. Exported metadata fields reference IASA-TC 04, IMDI, GB/T 31219.4 and DA/T 63 (field-by-field mapping complete), and the mapping can be customised.',
      cta1: 'Download',
      cta2: 'See the three pitch engines',
      github: 'View on GitHub',
      version: 'v0.99.20261202',
      chip: 'Three pitch engines · three-pane workspace · AI interpretation',
    },
    product: {
      label: 'Musicology · acoustics · digital humanities',
      title: 'Meet AcouScope',
      body: 'AcouScope puts measuring, analysing and plotting a recording in one window. Import audio, look at the waveform, FFT spectrum, spectrogram, 3D spectrum, pitch, formants and timbre features, read values off a selection, then export SVG, PDF or PNG figures. Pitch detection has three engines to choose from: pYIN, SwiftF0 and RMVPE, all running on the CPU. Pitch comes out as continuous Hz values, so glides and microtones are not snapped to a grid. Metadata exports as JSON, XML or CSV, with fields referencing IASA-TC 04, IMDI, GB/T 31219.4 and DA/T 63 and a mapping you can customise. The interface has 9 colour themes and is available in Simplified Chinese, Traditional Chinese and English.',
      spectrum: 'Three-pane workspace · three pitch engines',
      quick: [
        { n: '3', l: 'pitch engines' },
        { n: '9.2×', l: 'realtime, SwiftF0' },
        { n: '<140MB', l: 'peak memory' },
        { n: '196s', l: 'for 30 min of audio' },
      ],
    },
    pitch: {
      eyebrow: 'PITCH · ENGINES',
      title: 'Three pitch engines, picked per recording',
      subtitle: 'All three run on the CPU, no GPU needed. The SwiftF0 and RMVPE model files download on first use.',
      common: 'ONNX on CPU · SwiftF0 processes 30 minutes of audio in about 196 s, peak memory about 140 MB (measured on the development machine)',
      engines: [
        { name: 'pYIN', role: 'Classic algorithm · probabilistic YIN', acc: '20-cent grid · HMM smoothing', use: 'Streaming preview, real-time analysis' },
        { name: 'SwiftF0', role: 'Neural network · monophonic pitch', acc: '95k parameters · 30 min in about 196 s (9.2× realtime, development machine)', use: 'Small model, suits low-spec computers' },
        { name: 'RMVPE', role: 'Neural network · polyphonic vocals', acc: 'Designed for vocals in polyphonic music', use: 'Recordings with accompaniment or several voices; about 345 MB, downloaded on first use' },
      ],
    },
    features: {
      eyebrow: 'FEATURES',
      title: 'What the software does',
      desc: 'Every item below is in the current version.',
      items: [
        { title: 'Three pitch engines', desc: 'pYIN suits streaming and real-time use, SwiftF0 is a small model, and RMVPE targets polyphonic vocals. All three run on the CPU. The SwiftF0 and RMVPE models download on first use.', tag: 'pYIN · SwiftF0 · RMVPE' },
        { title: 'Three-pane workspace', desc: 'Pick an analysis view on the left, work on the canvas in the middle, and read the selection, analysis window and playback position in the inspector on the right. Pane widths, collapsed state and the last open view are restored on the next launch.', tag: 'Workspace' },
        { title: 'Playback and multi-file measurement', desc: 'The playback bar has a speed control. Select several audio files and measure them together: one result row per file, exportable to CSV and readable back in.', tag: 'Playback · Batch' },
        { title: 'Continuous pitch and tunings', desc: 'Pitch is output as continuous Hz, not snapped to semitones. The vertical axis switches between Hz, MIDI, cents and Mel. A tuning template can draw a scale-degree grid, and you can build your own templates.', tag: 'Microtone' },
        { title: 'AI chart interpretation', desc: 'Select a chart and click "AI Interpret". The chart and values such as sample rate and F0 go to a model, which writes an academic-style reading you can follow up on. With a local llama.cpp or Ollama model, the data stays on your computer. If you choose a cloud provider, the chart and values are sent to that provider.', tag: 'AI' },
        { title: 'Metadata export', desc: 'Exported fields reference metadata elements from IASA-TC 04, IMDI, GB/T 31219.4 and DA/T 63 (field-by-field mapping complete), with custom mapping, as JSON, XML or CSV. We make no claim about closed vocabularies or agreement with the full text of the standards.', tag: 'Metadata · custom mapping' },
        { title: 'Figures and reports', desc: 'Exported figures match what is on screen, as SVG, PDF or PNG at an adjustable resolution. The paper-figure presets are fixed at 300 dpi PNG plus vector PDF. PDF and HTML reports are also available. You write the captions; the software does not write conclusions for you.', tag: 'Export' },
      ],
    },
    screenshots: {
      eyebrow: 'INTERFACE · AT A GLANCE',
      title: 'One window, three panes',
      subtitle: 'Spectrum, spectrogram and 3D view are stacked on one canvas. Switch away and back, and the state is still there.',
      zoom: 'Zoom in',
      close: 'Close',
      prev: 'Previous',
      next: 'Next',
      panes: [
        { label: 'Analysis navigation', desc: 'Choose the analysis view; analysed ones are ticked' },
        { label: 'Canvas', desc: 'Spectrum, spectrogram and 3D view stacked; switch away and back, nothing is lost' },
        { label: 'Inspector', desc: 'Shows the selection, analysis window, playback position and audio parameters' },
      ],
      shots: [ {alt:'FFT spectrum and note annotation interface (three-pane workspace)',label:'FFT · Spectrum & Notation'}, {alt:'Realtime features four-pane interface',label:'Realtime · Four-pane monitor'}, {alt:'3D spectrogram interface',label:'3D Spectrogram · Waterfall'} ],
    },
    charts: {
      eyebrow: 'DATA',
      title: 'A few numbers you can check',
      desc: 'The numbers come from the code repository and development records.',
      c1t: 'Nine analysis modules in four groups',
      c1s: 'One line per module · bubble size = modules in the group · time domain / frequency·spectrum / pitch·voice / space·real-time',
      c2t: 'Builds for three systems; macOS is the current release',
      c2s: 'macOS · Windows · Linux · filled = a build exists',
      c3t: '4453 automated tests (counted in December)',
      c3s: 'algorithms · audio I/O · UI · still growing',
      c4t: 'Two everyday features: figures and AI interpretation',
      c4s: 'SVG / PDF / PNG export · local or cloud models for interpretation',
      c5t: 'Algorithms you can inspect, open source code',
      c5s: 'Core algorithms written in NumPy · GPL-3.0-only · readable line by line',
      fam_label: 'Bubble size = number of analysis modules · gold = family with most modules',
      fam: ['Time-domain', 'Frequency·Spectrum', 'Pitch·Voice', 'Space·Realtime'],
      engines: ['Waveform', 'FFT Spectrum', 'Spectrogram', '3D Spectrogram', 'Pitch', 'Formant', 'Timbre', 'Realtime', 'Room Mode'],
      cap: ['Waveform', 'FFT', 'Spectrogram', 'Pitch·Formant', '3D', 'Realtime'],
      omarchy: 'First to support Omarchy',
      mods: ['Wave', 'FFT', 'Spec', 'Pitch', 'Formant', 'Timbre', '3D', 'Live', 'AI'],
      testsLabel: 'automated tests · pytest',
      trust: [
        { n: '9', label: 'analysis modules', tag: 'Analysis Modules' },
        { n: '9', label: 'colour themes', tag: 'Themes' },
        { n: '3', label: 'fully translated UI languages', tag: 'EN / Simplified / Traditional (Korean and Japanese partly translated, in progress)' },
        { n: '4453', label: 'automated tests', tag: 'Automated Tests' },
        { n: '2', label: 'installer types (core / full)', tag: 'Packages' },
      ],
      flag: [
        { badge: 'Feature 01', title: 'Figures', hook: 'The exported figure matches what you see on screen.', points: ['Export follows the current axis units, zoom range and markers', 'Formats: SVG and PDF vector, PNG raster, adjustable resolution', 'Paper presets paper_A / B / C: fixed 300 dpi PNG plus vector PDF', 'You write the captions; the software writes no captions or conclusions'], stats: [
          { n: '3', l: 'common export formats' },
          { n: '300', l: 'dpi (paper presets)' },
        ] },
        { badge: 'Feature 02', title: 'AI interpretation', hook: 'Give the chart and readings to a model and get a draft reading you can rewrite.', points: ['Describes spectral peaks, harmonic series and formant structure in an academic tone', 'The reading is a draft; check the conclusions yourself', 'Local: llama.cpp, Ollama. Cloud: DeepSeek, Qwen, OpenAI, Zhipu GLM, or any OpenAI-compatible API', 'With a cloud model, the chart and values are sent to the provider you chose'], stats: [
          { n: '2', l: 'local engines' },
          { n: '4', l: 'preset cloud providers' },
        ] },
      ],
      rowPrec: 'Notes',
      rowUse: 'Use case',
      stdArchive: 'Referenced metadata elements',
      stdArchiveNote: 'Field-by-field mapping complete (no conformance claim on vocabularies or full text)',
      pitchEng: 'Pitch engines',
    },
    vision: {
      eyebrow: 'ABOUT THE STUDIO',
      title: 'About Jinyun SonicAI',
      quote: '“A people’s sense of beauty and an era’s memory are both held in sound. We want those sounds to be measurable, citable and preservable.”',
      bodyTop: 'Jinyun SonicAI is one of the applied-research brands of the Music Acoustics Laboratory at Southwest University. We work across musical acoustics, music technology, the digital humanities and AI applications.',
      bodyBottom: 'AcouScope is the analysis software we wrote for music and sound research. The aim is that one study can go from field recording to paper figures inside a single program.',
      badges: ['Southwest University', 'Musical Acoustics · Digital Humanities', 'Open-source & auditable · GPL-3.0-only'],
    },
    stats: {
      engines: 'pitch engines',
      tests: 'automated tests',
      realtime: '× realtime (SwiftF0)',
      themes: 'colour themes',
    },
    download: {
      eyebrow: 'DOWNLOAD',
      title: 'Download AcouScope',
      subtitle: 'The current version is v0.99.20261202, released for macOS (Apple silicon) only. New builds for Intel Mac, Windows and Linux are planned; until then those links point to the previous version, v0.99.20260925.',
      heroBtn: 'Download',
      recommend: 'Recommended for you',
      allTitle: 'All platforms & builds',
      coming: 'Not released yet',
      note: 'GPL-3.0-only · open-source & auditable · optional sponsorship',
      releaseHint: 'After downloading, verify the file against the sha256 listed on the Release page.',
      faqHint: 'Blocked on first launch? See "What to do if something goes wrong" in Help.',
    },
    faq: {
      title: 'What to do if something goes wrong',
      items: [
        'Blocked on first launch (macOS): if you see "cannot be opened" or "cannot verify the developer", right-click (or Control-click) the app icon and choose Open, then click Open in the dialog. This is needed only once; afterwards it opens normally. On Windows, if SmartScreen appears, click "More info" then "Run anyway".',
        'If Open-still-fails: run one command in Terminal to remove the quarantine attribute from AcouScope itself: xattr -d com.apple.quarantine "/Applications/AcouScope.app". Why: this release intentionally ships without Apple notarization, so macOS marks every downloaded, un-notarized app as unverified by default. The command affects only this one app — it changes no system security settings and no other apps.',
        'Want to verify your download is intact? Each release page lists the sha256 of every installer. Check locally: on macOS run shasum -a 256 <file>; on Windows PowerShell run Get-FileHash <file>. Install only if the two strings match exactly.',
        'mp3 / m4a will not open, or AI interpretation is unavailable: you most likely installed the core package. Core does not include FFmpeg or the local AI engine. Playback is usually unaffected; analysis decoding of these formats is. Download them under Settings › Components & Models, or install the full package.',
        'Slow or failed download, or any other problem: try another network. If that does not help, email sfklc@hotmail.com or join the official WeChat group (the in-app toolbar has a "Join the official WeChat group" QR code). Please say which step you were on, what you expected and what you saw, and attach a screenshot if you can.',
      ],
    },
    cta: {
      title: 'Open a recording and measure it.',
      subtitle: 'For research in musicology, acoustics and the digital humanities.',
      button: 'See download options',
    },
    footer: {
      tagline: 'Measure why it sounds, preserve why it endures.',
      contact: 'Contact',
      license: 'License',
      rights: '© 2026 Jinyun SonicAI\nSouthwest University Art Anthropology Institute · Southwest University China Music Mental Health Institute',
      special: 'Dedicated with gratitude to the leading scholar in musical acoustics and expert of the State Council Special Allowance: Prof. Han Baoqiang.',
      version: 'v0.99.20261202',
      licenseValue: 'Open-source & auditable · GPL-3.0-only',
    },
    changelog: {
      eyebrow: 'CHANGELOG',
      headline: 'v0.98 → v0.99, nine categories of updates',
      legend: '★ marks the main items of this version. One line per item; numbers match the rest of the site.',
    },
    help: {
      eyebrow: 'HELP',
      headline: 'Quick start: fourteen steps to get going',
      legend: 'Content matches "Help → Quick start" inside the app: 14 items.',
      shortcutsTitle: 'Keyboard shortcuts',
      shortcutsNote: 'On macOS, Ctrl corresponds to Cmd; “Redo” is Cmd+Shift+Z on macOS.',
    },
  },
  ko: {
    meta: {
      title: 'AcouScope — 소리의 측정을 기록하고, 증거를 보존하다 | Jinyun SonicAI',
      desc: 'AcouScope: 음악학·음향학·디지털 인문학 연구를 위한 데스크톱 음향 분석 소프트웨어. 피치 엔진 3종, 3패널 워크스페이스, 논문용 그림 내보내기, AI 차트 해석, 메타데이터 내보내기. 오픈소스이며 현재는 macOS(Apple 실리콘) 버전만 배포합니다.',
    },
    brand: { name: 'Jinyun SonicAI', en: 'Jinyun SonicAI' },
    nav: { product: '제품', features: '기능', vision: '비전', download: '다운로드', changelog: '개발 로그', help: '도움말' },
    hero: {
      badge: '소리 연구 · 보관 가능 · 출처 추적 가능',
      slogan: '소리의 측정을 기록하고, 증거를 보존하다.',
      subtitle: 'AcouScope는 음악학, 음향학, 디지털 인문학 연구에 쓰는 데스크톱 소프트웨어입니다. 녹음을 불러와 파형, 스펙트럼, 스펙트로그램, 피치 곡선을 보고, 선택 구간에서 값을 읽고, 논문에 넣을 그림을 내보냅니다. FFT, STFT, 피치 추적, 포먼트, 음색 특징 같은 핵심 알고리즘은 librosa나 scipy 없이 NumPy로 직접 구현해서 한 줄씩 확인할 수 있습니다. 내보내는 메타데이터 필드는 IASA-TC 04, IMDI, GB/T 31219.4, DA/T 63을 참조하며(필드별 대조 완료), 매핑은 직접 바꿀 수 있습니다.',
      cta1: '다운로드',
      cta2: '피치 엔진 3종 보기',
      github: 'GitHub에서 보기',
      version: 'v0.99.20261202',
      chip: '피치 엔진 3종 · 3패널 워크스페이스 · AI 해석',
    },
    product: {
      label: '음악학 · 음향학 · 디지털 인문학',
      title: 'AcouScope를 만나다',
      body: 'AcouScope는 녹음 한 개의 측정, 분석, 그림 만들기를 한 창에서 처리합니다. 오디오를 불러와 파형, FFT 스펙트럼, 스펙트로그램, 3D 스펙트럼, 피치, 포먼트, 음색 특징을 보고, 선택 구간에서 값을 읽은 뒤 SVG, PDF, PNG 그림으로 내보냅니다. 피치 검출은 pYIN, SwiftF0, RMVPE 중에서 고를 수 있고, 모두 CPU만으로 동작합니다. 피치는 연속적인 Hz 값으로 나오므로 글리산도와 미분음이 격자에 맞춰 깎이지 않습니다. 메타데이터는 JSON, XML, CSV로 내보내며, 필드는 IASA-TC 04, IMDI, GB/T 31219.4, DA/T 63을 참조하고 매핑을 직접 정할 수 있습니다. 화면 테마는 9종이고, 인터페이스는 중국어 간체, 중국어 번체, English를 지원합니다.',
      spectrum: '3패널 워크스페이스 · 피치 엔진 3종',
      quick: [
        { n: '3', l: '피치 엔진' },
        { n: '9.2×', l: 'SwiftF0 실시간 배수' },
        { n: '<140MB', l: '최대 메모리' },
        { n: '196s', l: '30분 녹음 처리' },
      ],
    },
    pitch: {
      eyebrow: 'PITCH · 피치 엔진',
      title: '피치 엔진 3종, 녹음에 맞게 선택',
      subtitle: '세 엔진 모두 CPU에서 동작하며 GPU가 필요 없습니다. SwiftF0와 RMVPE의 모델 파일은 처음 사용할 때 내려받습니다.',
      common: 'ONNX · CPU 추론 · SwiftF0는 30분 녹음을 약 196초에 처리하고 최대 메모리는 약 140MB입니다(개발용 컴퓨터에서 측정).',
      engines: [
        { name: 'pYIN', role: '고전 알고리즘 · 확률적 YIN', acc: '20센트 격자 · HMM 평활화', use: '스트리밍 미리보기, 실시간 분석' },
        { name: 'SwiftF0', role: '신경망 · 단음 피치', acc: '파라미터 9.5만 개 · 30분 녹음 약 196초(실시간의 9.2배, 개발용 컴퓨터)', use: '모델이 작아 사양이 낮은 컴퓨터에 알맞음' },
        { name: 'RMVPE', role: '신경망 · 다성음악 속 보컬', acc: '다성음악 속 보컬을 위해 설계', use: '반주가 있거나 여러 성부가 있는 녹음. 모델은 약 345MB이며 처음 사용할 때 내려받음' },
      ],
    },
    features: {
      eyebrow: 'FEATURES · 기능',
      title: '소프트웨어에 들어 있는 기능',
      desc: '아래 항목은 모두 현재 버전에서 쓸 수 있습니다.',
      items: [
        { title: '피치 엔진 3종', desc: 'pYIN은 스트리밍과 실시간에, SwiftF0는 작은 모델이 필요할 때, RMVPE는 다성음악 속 보컬에 맞습니다. 셋 다 CPU에서 동작하고, SwiftF0와 RMVPE 모델은 처음 사용할 때 내려받습니다.', tag: 'pYIN · SwiftF0 · RMVPE 3종' },
        { title: '3패널 워크스페이스', desc: '왼쪽에서 분석 뷰를 고르고, 가운데 캔버스에서 작업하고, 오른쪽 인스펙터에서 현재 선택 구간, 분석 창, 재생 위치의 값을 읽습니다. 패널 너비, 접힘 상태, 마지막으로 연 뷰는 다음 실행 때 복원됩니다.', tag: 'Workspace' },
        { title: '재생과 다중 파일 측정', desc: '재생 막대에서 속도를 조절할 수 있습니다. 오디오 파일 여러 개를 한 번에 측정하면 파일마다 결과가 한 행씩 나오고, CSV로 내보내거나 다시 읽을 수 있습니다.', tag: 'Playback · Batch' },
        { title: '연속 피치와 율제', desc: '피치는 반음으로 맞추지 않고 연속적인 Hz로 출력합니다. 세로축은 Hz, MIDI, 센트, Mel로 바꿀 수 있습니다. 율제 템플릿으로 음계 격자를 그릴 수 있고, 템플릿은 직접 만들 수 있습니다.', tag: 'Microtone' },
        { title: 'AI 차트 해석', desc: '차트를 선택하고 "AI 해석"을 누르면 차트와 샘플링 레이트, 기본 주파수 같은 값이 모델에 전달되어 학술적인 어조의 해석이 만들어지고, 이어서 질문할 수 있습니다. 내 컴퓨터의 llama.cpp나 Ollama 모델을 쓰면 데이터는 컴퓨터 밖으로 나가지 않습니다. 클라우드 서비스를 고르면 차트와 값이 해당 서비스로 전송됩니다.', tag: 'AI' },
        { title: '메타데이터 내보내기', desc: '내보내는 필드는 IASA-TC 04, IMDI, GB/T 31219.4, DA/T 63의 메타데이터 요소를 참조하며(필드별 대조 완료) 매핑을 직접 정할 수 있고, 형식은 JSON, XML, CSV입니다. 폐쇄형 어휘와 표준 전문과의 일치 여부는 선언하지 않습니다.', tag: '메타데이터 · 사용자 매핑' },
        { title: '그림과 보고서', desc: '내보낸 그림은 화면에 보이는 모습과 같고, SVG, PDF, PNG를 해상도 조절과 함께 지원합니다. 논문용 프리셋은 300 dpi PNG와 벡터 PDF로 고정되어 있습니다. PDF나 HTML 보고서도 내보낼 수 있습니다. 그림 설명은 작성자가 직접 쓰며, 소프트웨어가 결론을 대신 써 주지 않습니다.', tag: 'Export' },
      ],
    },
    screenshots: {
      eyebrow: 'INTERFACE · 인터페이스 한눈에',
      title: '한 창, 세 패널',
      subtitle: '스펙트럼, 스펙트로그램, 3D 뷰가 한 캔버스에 겹쳐 있어서, 다른 뷰로 갔다가 돌아와도 상태가 그대로입니다.',
      zoom: '확대 보기',
      close: '닫기',
      prev: '이전',
      next: '다음',
      panes: [
        { label: '분석 내비게이션', desc: '볼 분석 뷰를 고릅니다. 분석이 끝난 뷰에는 체크가 표시됩니다' },
        { label: '캔버스', desc: '스펙트럼, 스펙트로그램, 3D 뷰가 겹쳐 있고 갔다 돌아와도 상태가 남아 있습니다' },
        { label: '인스펙터', desc: '현재 선택 구간, 분석 창, 재생 위치, 오디오 파라미터를 보여 줍니다' },
      ],
      shots: [ {alt:'FFT 스펙트럼과 악보 주석 인터페이스（3패널 워크스페이스）',label:'FFT · 스펙트럼과 악보'}, {alt:'실시간 특징 4창 인터페이스',label:'실시간 특징 · 4창 모니터링'}, {alt:'3D 스펙트로그램 인터페이스',label:'3D 스펙트로그램 · 워터폴'} ],
    },
    charts: {
      eyebrow: 'DATA · 데이터',
      title: '확인할 수 있는 숫자 몇 가지',
      desc: '숫자는 코드 저장소와 개발 기록에서 가져왔습니다.',
      c1t: '분석 모듈 9개, 4개 그룹',
      c1s: '선 하나가 모듈 하나 · 버블 크기 = 그룹의 모듈 수 · 시간 영역 / 주파수 영역·스펙트럼 / 피치·음성 / 공간·실시간',
      c2t: '세 운영체제용 빌드, 현재 배포는 macOS',
      c2s: 'macOS · Windows · Linux · 채움 = 빌드 있음',
      c3t: '자동화 테스트 4453개(12월 집계)',
      c3s: '알고리즘 · 오디오 입출력 · UI · 계속 늘어나는 중',
      c4t: '자주 쓰는 기능 두 가지: 그림 내보내기와 AI 해석',
      c4s: 'SVG / PDF / PNG 내보내기 · 로컬 또는 클라우드 모델로 해석',
      c5t: '알고리즘은 직접 확인할 수 있고, 코드는 공개되어 있습니다',
      c5s: '핵심 알고리즘을 NumPy로 직접 구현 · GPL-3.0-only · 한 줄씩 읽을 수 있음',
      fam_label: '버블 크기 = 분석 모듈 수　·　금색 = 분석이 가장 많은 능력 패밀리',
      fam: ['시영역', '주파수영역·스펙트럼', '피치·목소리', '공간·실시간'],
      engines: ['웨이브폼 분석', 'FFT 스펙트럼', '스펙트로그램', '3D 스펙트로그램', '피치 분석', '포먼트 분석', '음색 분석', '실시간 특징', '룸 모드 분석'],
      cap: ['웨이브폼', 'FFT', '스펙트로그램', '피치·포먼트', '3D 스펙트럼', '실시간'],
      omarchy: 'Omarchy 최초 지원',
      mods: ['웨이브', 'FFT', '스펙트', '피치', '포먼트', '음색', '3D', '라이브', 'AI'],
      testsLabel: '개 자동화 테스트 · pytest',
      trust: [
        { n: '9', label: '분석 모듈', tag: 'Analysis Modules' },
        { n: '9', label: '색상 테마', tag: 'Themes' },
        { n: '3', label: '완전히 번역된 인터페이스 언어', tag: 'EN / 간체 / 번체 (한국어·日本語는 일부 번역, 보완 중)' },
        { n: '4453', label: '자동화 테스트', tag: 'Automated Tests' },
        { n: '2', label: '설치 패키지 종류(core / full)', tag: 'Packages' },
      ],
      flag: [
        { badge: '기능 01', title: '그림 내보내기', hook: '내보낸 그림은 화면에서 본 것과 같습니다.', points: ['현재 축 단위, 확대 범위, 마커를 그대로 반영해 내보냅니다', '형식: SVG와 PDF 벡터, PNG 비트맵, 해상도 조절 가능', '논문 프리셋 paper_A / B / C: 300 dpi PNG와 벡터 PDF로 고정', '그림 설명은 직접 쓰며, 소프트웨어는 설명이나 결론을 쓰지 않습니다'], stats: [
          { n: '3', l: '주로 쓰는 내보내기 형식' },
          { n: '300', l: 'dpi(논문 프리셋)' },
        ] },
        { badge: '기능 02', title: 'AI 해석', hook: '차트와 측정값을 모델에 넘기면 고쳐 쓸 수 있는 해석 초안이 나옵니다.', points: ['스펙트럼 피크, 배음 계열, 포먼트 구조를 학술적인 어조로 설명합니다', '해석은 초안이며, 결론은 직접 확인해야 합니다', '로컬: llama.cpp, Ollama. 클라우드: DeepSeek, Qwen, OpenAI, Zhipu GLM 또는 OpenAI 호환 API', '클라우드 모델을 쓰면 차트와 값이 선택한 서비스로 전송됩니다'], stats: [
          { n: '2', l: '로컬 엔진' },
          { n: '4', l: '기본 제공 클라우드 서비스' },
        ] },
      ],
      rowPrec: '특징',
      rowUse: '적용 시나리오',
      stdArchive: '참조한 메타데이터 요소',
      stdArchiveNote: '필드별 대조 완료(폐쇄 어휘·표준 전문에 대한 선언은 하지 않음)',
      pitchEng: '피치 엔진',
    },
    vision: {
      eyebrow: '스튜디오 소개',
      title: 'Jinyun SonicAI 소개',
      quote: '“소리에는 한 민족의 미감과 한 시대의 기억이 담겨 있습니다. 우리는 그 소리를 측정하고, 인용하고, 보존할 수 있게 만들고자 합니다.”',
      bodyTop: 'Jinyun SonicAI는 서남대학교 음악음향학 실험실의 응용 성과 브랜드 중 하나로, 음악음향학, 음악 기술, 디지털 인문학, AI 응용이 만나는 영역을 연구합니다.',
      bodyBottom: 'AcouScope는 음악과 소리 연구를 위해 만든 분석 소프트웨어입니다. 현장 녹음에서 논문 그림까지 하나의 프로그램에서 끝낼 수 있게 하는 것이 목표입니다.',
      badges: ['서남대학교', '음악음향학 · 디지털 휴머니티스', '오픈소스 감사 가능 · GPL-3.0-only'],
    },
    stats: {
      engines: '피치 엔진',
      tests: '자동화 테스트',
      realtime: '배 실시간(SwiftF0)',
      themes: '색상 테마',
    },
    download: {
      eyebrow: 'DOWNLOAD',
      title: 'AcouScope 다운로드',
      subtitle: '현재 버전은 v0.99.20261202이며, macOS(Apple 실리콘)용만 배포합니다. Intel Mac, Windows, Linux용 새 빌드는 계획 중이고, 그 플랫폼의 다운로드 링크는 당분간 이전 버전 v0.99.20260925를 가리킵니다.',
      heroBtn: '다운로드',
      recommend: '추천',
      allTitle: '전체 플랫폼과 버전',
      coming: '아직 배포 전',
      note: 'GPL-3.0-only · 오픈소스 감사 가능 · 필요에 따른 후원',
      releaseHint: '다운로드 후 Release 페이지에 기재된 sha256과 대조하여 파일 무결성을 검증할 수 있습니다.',
      faqHint: '첫 실행에서 차단되었나요? 도움말의 "문제 발생 시 해결 방법"을 보세요.',
    },
    faq: {
      title: '문제 발생 시 해결 방법',
      items: [
        '첫 실행 시 차단됨(macOS): "열 수 없음" 또는 "개발자 확인 불가" 메시지가 뜨면 앱 아이콘을 우클릭(또는 Control+클릭) ▸ "열기"를 선택하고, 대화상자에서 다시 "열기"를 누르세요. 처음 한 번만 그러면 이후에는 정상 실행됩니다. Windows에서 SmartScreen이 나타나면 "추가 정보" ▸ "실행"을 선택하세요.',
        '그래도 열리지 않으면: 터미널에서 한 명령어로 AcouScope 자체의 격리 속성만 제거하세요: xattr -d com.apple.quarantine "/Applications/AcouScope.app". 배경: 이 릴리스는 의도적으로 Apple 공증을 생략했기에, macOS는 공증되지 않은 모든 다운로드 앱을 기본으로 미확인 상태로 표시합니다. 이 명령은 이 앱에만 적용되며 시스템 보안 설정이나 다른 앱에는 영향을 주지 않습니다.',
        '다운로드 파일의 무결성을 확인하려면: 각 배포 페이지에 설치 파일별 sha256 값이 게시됩니다. 로컬에서 확인하세요 — macOS: shasum -a 256 <파일>, Windows PowerShell: Get-FileHash <파일>. 두 값이 완전히 일치할 때만 설치하세요.',
        'mp3 / m4a가 열리지 않거나 AI 해석을 쓸 수 없다면 core 패키지를 설치했을 가능성이 큽니다. core에는 FFmpeg와 로컬 AI 엔진이 들어 있지 않습니다. 재생은 보통 영향이 없고, 이런 형식의 분석용 디코딩이 영향을 받습니다. 「설정 › 구성 요소」에서 내려받거나 full 패키지를 설치하세요.',
        '다운로드가 느리거나 실패하거나 다른 문제가 생기면 다른 네트워크에서 다시 시도해 보세요. 그래도 안 되면 sfklc@hotmail.com 으로 메일을 보내거나 공식 WeChat 그룹에 참여해 주세요(앱 툴바의 "공식 WeChat 그룹 가입"에 QR 코드가 있습니다). 어느 단계에서, 무엇을 기대했고 실제로 무엇이 보였는지 적어 주시고, 가능하면 스크린샷도 첨부해 주세요.',
      ],
    },
    cta: {
      title: '녹음을 열고 측정해 보세요.',
      subtitle: '음악학, 음향학, 디지털 인문학 연구를 위한 소프트웨어입니다.',
      button: '다운로드 방법 보기',
    },
    footer: {
      tagline: '소리의 측정을 기록하고, 증거를 보존하다.',
      contact: '연락처',
      license: '라이선스',
      rights: '© 2026 Jinyun SonicAI\n서남대학교 예술인류학 연구소 · 서남대학교 중국음악심리건강 연구소',
      special: '이 소프트웨어로, 음악음향학의 선구적 학자이자 국무원 특별 보조금 전문가 한보강(韩宝强) 교수께 감사와 헌사를 전합니다.',
      version: 'v0.99.20261202',
      licenseValue: '오픈소스·감사 가능 · GPL-3.0-only',
    },
    changelog: {
      eyebrow: 'CHANGELOG · 개발 로그',
      headline: 'v0.98 → v0.99, 9개 카테고리 업데이트',
      legend: '★는 이번 버전의 주요 항목입니다. 항목마다 한 줄이며 숫자는 사이트 다른 페이지와 같습니다.',
    },
    help: {
      eyebrow: 'HELP · 도움말',
      headline: '빠른 시작: 14단계로 익히기',
      legend: '내용은 앱 안의 「도움말 → 빠른 시작」과 같으며 14개 항목입니다.',
      shortcutsTitle: '단축키 설명',
      shortcutsNote: 'macOS에서는 Ctrl이 Cmd에 해당합니다; 이 중「다시 실행(Redo)」은 macOS에서 Cmd+Shift+Z입니다.',
    },
  },
  ja: {
    meta: {
      title: 'AcouScope — 音の測定を記録し、証拠を保存する | Jinyun SonicAI',
      desc: 'AcouScope：音楽学・音響学・デジタル人文学の研究に使うデスクトップ音響分析ソフト。ピッチエンジン3種、3ペインのワークスペース、論文用の図の書き出し、AIによる図の解釈、メタデータの書き出し。オープンソースで、現在配布しているのは macOS（Apple シリコン）版のみです。',
    },
    brand: { name: 'Jinyun SonicAI', en: 'Jinyun SonicAI' },
    nav: { product: '製品', features: '機能', vision: 'ビジョン', download: 'ダウンロード', changelog: '開発ログ', help: 'ヘルプ' },
    hero: {
      badge: '音の研究 · 保存できる · 出所をたどれる',
      slogan: '音の測定を記録し、証拠を保存する。',
      subtitle: 'AcouScope は音楽学・音響学・デジタル人文学の研究に使うデスクトップソフトです。録音を開いて波形、スペクトル、スペクトログラム、ピッチ曲線を見て、選択範囲の値を読み取り、論文に載せる図を書き出せます。FFT、STFT、ピッチ追跡、フォルマント、音色特徴といった中核のアルゴリズムは librosa や scipy を使わず NumPy で自作しているので、1行ずつ確認できます。書き出すメタデータのフィールドは IASA-TC 04、IMDI、GB/T 31219.4、DA/T 63 を参照しており（フィールド単位の対照は完了）、対応づけは自分で変更できます。',
      cta1: 'ダウンロード',
      cta2: '3つのピッチエンジンを見る',
      github: 'GitHub で見る',
      version: 'v0.99.20261202',
      chip: 'ピッチエンジン3種 · 3ペインのワークスペース · AI解釈',
    },
    product: {
      label: '音楽学 · 音響学 · デジタル人文学',
      title: 'AcouScope を知る',
      body: 'AcouScope は、1つの録音の測定・分析・作図を1つのウィンドウで行います。音声を読み込み、波形、FFTスペクトル、スペクトログラム、3Dスペクトル、ピッチ、フォルマント、音色特徴を見て、選択範囲の値を読み、SVG・PDF・PNG の図として書き出します。ピッチ検出は pYIN、SwiftF0、RMVPE から選べ、いずれも CPU だけで動きます。ピッチは連続した Hz の値で出力されるので、グリッサンドや微分音が格子に丸められることはありません。メタデータは JSON・XML・CSV で書き出せ、フィールドは IASA-TC 04、IMDI、GB/T 31219.4、DA/T 63 を参照し、対応づけは自分で決められます。配色テーマは9種類で、画面は簡体字中国語・繁体字中国語・English に対応しています。',
      spectrum: '3ペインのワークスペース · ピッチエンジン3種',
      quick: [
        { n: '3', l: 'ピッチエンジン' },
        { n: '9.2×', l: 'SwiftF0 のリアルタイム倍率' },
        { n: '<140MB', l: 'ピークメモリ' },
        { n: '196s', l: '30分の録音の処理時間' },
      ],
    },
    pitch: {
      eyebrow: 'PITCH · ピッチエンジン',
      title: 'ピッチエンジン3種、録音に合わせて選ぶ',
      subtitle: '3つとも CPU で動き、GPU は要りません。SwiftF0 と RMVPE のモデルファイルは初回の利用時にダウンロードされます。',
      common: 'ONNX · CPU 推論 · SwiftF0 は30分の録音を約196秒で処理し、ピークメモリは約140MB（開発用マシンでの実測）',
      engines: [
        { name: 'pYIN', role: '古典的アルゴリズム · 確率的 YIN', acc: '20セントの格子 · HMM による平滑化', use: 'ストリーミングのプレビュー、リアルタイム分析' },
        { name: 'SwiftF0', role: 'ニューラルネット · 単音のピッチ', acc: 'パラメータ9.5万 · 30分の録音を約196秒（リアルタイムの9.2倍、開発用マシン）', use: 'モデルが小さく、スペックの低いパソコン向き' },
        { name: 'RMVPE', role: 'ニューラルネット · 多声音楽の歌声', acc: '多声音楽の中の歌声向けに設計', use: '伴奏や複数声部のある録音。モデルは約345MBで、初回の利用時にダウンロード' },
      ],
    },
    features: {
      eyebrow: 'FEATURES · 機能',
      title: 'ソフトに入っている機能',
      desc: '以下はすべて現在のバージョンで使えます。',
      items: [
        { title: 'ピッチエンジン3種', desc: 'pYIN はストリーミングとリアルタイム向き、SwiftF0 は小さなモデル、RMVPE は多声音楽の歌声向けです。3つとも CPU で動き、SwiftF0 と RMVPE のモデルは初回の利用時にダウンロードされます。', tag: 'pYIN · SwiftF0 · RMVPE の3種' },
        { title: '3ペインのワークスペース', desc: '左で分析ビューを選び、中央のキャンバスで作業し、右のインスペクタで選択範囲・分析ウィンドウ・再生位置の値を読みます。ペインの幅、折りたたみ状態、最後に開いていたビューは、次回の起動時に復元されます。', tag: 'Workspace' },
        { title: '再生と複数ファイルの測定', desc: '再生バーで速度を変えられます。音声ファイルを複数選んで同時に測定すると、ファイルごとに結果が1行ずつ出て、CSV に書き出すことも読み戻すこともできます。', tag: 'Playback · Batch' },
        { title: '連続ピッチと音律', desc: 'ピッチは半音に丸めず、連続した Hz で出力します。縦軸は Hz、MIDI、セント、Mel に切り替えられます。音律テンプレートで音階の格子を表示でき、テンプレートは自作できます。', tag: 'Microtone' },
        { title: 'AIによる図の解釈', desc: '図を選んで「AI 解釈」を押すと、図とサンプリング周波数・基本周波数などの値がモデルに渡され、学術的な文体の解釈が作られます。続けて質問もできます。自分のパソコン上の llama.cpp か Ollama のモデルを使えば、データはパソコンの外に出ません。クラウドのサービスを選んだ場合は、図と値がそのサービスに送信されます。', tag: 'AI' },
        { title: 'メタデータの書き出し', desc: '書き出すフィールドは IASA-TC 04、IMDI、GB/T 31219.4、DA/T 63 のメタデータ要素を参照しており（フィールド単位の対照は完了）、対応づけを自分で決めて JSON・XML・CSV で出力できます。閉じた語彙や標準の全文との一致については、何も表明していません。', tag: 'メタデータ · 独自の対応づけ' },
        { title: '図とレポート', desc: '書き出した図は画面で見ているものと同じで、SVG・PDF・PNG を解像度を変えて出力できます。論文用のプリセットは 300 dpi の PNG とベクター PDF に固定されています。PDF や HTML のレポートも書き出せます。図のキャプションは書き手が自分で書き、ソフトが結論を代わりに書くことはありません。', tag: 'Export' },
      ],
    },
    screenshots: {
      eyebrow: 'INTERFACE · インターフェース一覧',
      title: '1つのウィンドウに3ペイン',
      subtitle: 'スペクトル、スペクトログラム、3D ビューが1つのキャンバスに重なっていて、別のビューに移って戻っても状態はそのままです。',
      zoom: '拡大して見る',
      close: '閉じる',
      prev: '前へ',
      next: '次へ',
      panes: [
        { label: '分析ナビゲーション', desc: '見たい分析ビューを選びます。分析済みのものにはチェックが付きます' },
        { label: 'キャンバス', desc: 'スペクトル、スペクトログラム、3D ビューが重なり、移って戻っても状態が残ります' },
        { label: 'インスペクタ', desc: '選択範囲、分析ウィンドウ、再生位置、音声パラメータを表示します' },
      ],
      shots: [ {alt:'FFTスペクトルと楽譜注釈インターフェース（3ペインワークスペース）',label:'FFT · スペクトルと楽譜'}, {alt:'リアルタイム特徴4ペインインターフェース',label:'リアルタイム特徴 · 4ペイン監視'}, {alt:'3Dスペクトログラムインターフェース',label:'3Dスペクトログラム · ウォーターフォール'} ],
    },
    charts: {
      eyebrow: 'DATA · 数値',
      title: '確認できる数字をいくつか',
      desc: '数字はコードリポジトリと開発記録から取っています。',
      c1t: '分析モジュール9つ、4グループ',
      c1s: '線1本がモジュール1つ · 円の大きさ = グループ内のモジュール数 · 時間領域 / 周波数領域·スペクトル / ピッチ·音声 / 空間·リアルタイム',
      c2t: '3つの OS 向けビルド、現在の配布は macOS',
      c2s: 'macOS · Windows · Linux · 塗りつぶし = ビルドあり',
      c3t: '自動テスト4453件（12月時点）',
      c3s: 'アルゴリズム · 音声入出力 · UI · 現在も増えています',
      c4t: 'よく使う機能が2つ：作図とAI解釈',
      c4s: 'SVG / PDF / PNG の書き出し · ローカルまたはクラウドのモデルで解釈',
      c5t: 'アルゴリズムは確認でき、コードは公開されています',
      c5s: '中核のアルゴリズムを NumPy で自作 · GPL-3.0-only · 1行ずつ読めます',
      fam_label: 'バブルの大きさ = 分析モジュール数　·　金 = 分析が最も多い能力ファミリー',
      fam: ['時間領域', '周波数領域・スペクトル', 'ピッチ・声質', '空間・リアルタイム'],
      engines: ['波形分析', 'FFTスペクトル', 'スペクトログラム', '3Dスペクトログラム', 'ピッチ分析', 'フォーマント分析', 'ティンバー分析', 'リアルタイム特徴', 'ルームモード分析'],
      cap: ['波形', 'FFT', 'スペクトログラム', 'ピッチ・フォーマント', '3Dスペクトル', 'リアルタイム'],
      omarchy: 'Omarchyを最初にサポート',
      mods: ['ウェーブ', 'FFT', 'スペクト', 'ピッチ', 'フォーマント', 'ティンバー', '3D', 'ライブ', 'AI'],
      testsLabel: '件の自動化テスト · pytest',
      trust: [
        { n: '9', label: '分析モジュール', tag: 'Analysis Modules' },
        { n: '9', label: '配色テーマ', tag: 'Themes' },
        { n: '3', label: '完全に翻訳済みの画面言語', tag: 'EN / 簡体字 / 繁体字（한국어·日本語は一部のみ翻訳済み、対応中）' },
        { n: '4453', label: '件の自動テスト', tag: 'Automated Tests' },
        { n: '2', label: '種類のインストーラ（core / full）', tag: 'Packages' },
      ],
      flag: [
        { badge: '機能 01', title: '作図', hook: '書き出した図は、画面で見ていたものと同じです。', points: ['現在の軸の単位、拡大範囲、マーカーをそのまま反映して書き出します', '形式：SVG と PDF（ベクター）、PNG（ビットマップ）、解像度は変更可', '論文用プリセット paper_A / B / C：300 dpi の PNG とベクター PDF に固定', 'キャプションは自分で書きます。ソフトがキャプションや結論を書くことはありません'], stats: [
          { n: '3', l: 'よく使う書き出し形式' },
          { n: '300', l: 'dpi（論文用プリセット）' },
        ] },
        { badge: '機能 02', title: 'AI解釈', hook: '図と測定値をモデルに渡すと、書き直せる解釈の下書きが返ってきます。', points: ['スペクトルのピーク、倍音列、フォルマント構造を学術的な文体で説明します', '解釈は下書きです。結論は自分で確かめてください', 'ローカル：llama.cpp、Ollama。クラウド：DeepSeek、Qwen、OpenAI、Zhipu GLM、または OpenAI 互換の API', 'クラウドのモデルを使うと、図と値が選んだサービスに送信されます'], stats: [
          { n: '2', l: 'ローカルエンジン' },
          { n: '4', l: '標準搭載のクラウドサービス' },
        ] },
      ],
      rowPrec: '特徴',
      rowUse: '適用シーン',
      stdArchive: '参考にしたメタデータ要素',
      stdArchiveNote: 'フィールド対照は完了済み（閉鎖語彙・標準全文の適合性を宣言しません）',
      pitchEng: 'ピッチエンジン',
    },
    vision: {
      eyebrow: 'スタジオについて',
      title: 'Jinyun SonicAI について',
      quote: '「音の中には、ある民族の美意識も、ある時代の記憶も入っています。私たちは、その音を測れて、引用できて、残せるものにしたいと考えています。」',
      bodyTop: 'Jinyun SonicAI は西南大学の音楽音響学実験室の応用成果ブランドの一つで、音楽音響学、音楽テクノロジー、デジタル人文学、AI 応用が重なる分野を研究しています。',
      bodyBottom: 'AcouScope は、音楽と音の研究のために作った分析ソフトです。フィールド録音から論文の図まで、一つのプログラムで済ませられることを目指しています。',
      badges: ['西南大学', '音楽音響学 · デジタル・ヒューマニティーズ', 'オープンソースで監査可能 · GPL-3.0-only'],
    },
    stats: {
      engines: 'ピッチエンジン',
      tests: '件の自動テスト',
      realtime: '倍リアルタイム（SwiftF0）',
      themes: '配色テーマ',
    },
    download: {
      eyebrow: 'DOWNLOAD',
      title: 'AcouScope をダウンロード',
      subtitle: '現在のバージョンは v0.99.20261202 で、配布しているのは macOS（Apple シリコン）版のみです。Intel Mac、Windows、Linux の新しいビルドは準備中で、それらのダウンロードリンクは当面、前のバージョン v0.99.20260925 を指します。',
      heroBtn: 'ダウンロード',
      recommend: 'おすすめ',
      allTitle: '全プラットフォームとバージョン',
      coming: '未公開',
      note: 'GPL-3.0-only · オープンソースで監査可能 · 任意のスポンサー',
      releaseHint: 'ダウンロード後、Release ページに記載の sha256 と照合してファイルの整合性を確認できます。',
      faqHint: '初回起動で止まる場合は、ヘルプページの「問題が起きたときの対処法」をご覧ください。',
    },
    faq: {
      title: '問題が起きたときの対処法',
      items: [
        '初回起動でブロックされる（macOS）：「開けません」「開発元を確認できません」と表示されたら、アプリアイコンを右クリック（または Control+クリック）▸「開く」を選び、ダイアログでもう一度「開く」を押してください。この操作は初回の一度だけで、以降はダブルクリックで正常に開けます。Windows で SmartScreen が出たら「詳細情報」▸「実行」を選んでください。',
        'それでも開けない場合：ターミナルで1つのコマンドを実行し、AcouScope 自身の隔離属性だけを解除してください：xattr -d com.apple.quarantine "/Applications/AcouScope.app"。背景：本バージョンは意図的に Apple の公証を行っていません。macOS は公証されていないダウンロードアプリを既定で「未確認」として扱います。このコマンドはこのアプリにのみ作用し、システムのセキュリティ設定や他のアプリには影響しません。',
        'ダウンロードファイルの完全性を確認したい場合：各配布ページにインストールファイルの sha256 値を掲載します。手元で確認してください — macOS: shasum -a 256 <ファイル>、Windows PowerShell: Get-FileHash <ファイル>。両者が完全一致した場合のみインストールしてください。',
        'mp3 / m4a が開けない、または AI 解釈が使えない場合は、core パッケージを入れている可能性が高いです。core には FFmpeg とローカル AI エンジンが入っていません。再生は通常そのまま使え、影響があるのはこれらの形式の分析用デコードです。「設定 › コンポーネント」からダウンロードするか、full パッケージを入れてください。',
        'ダウンロードが遅い、失敗する、またはその他の問題が起きたときは、別のネットワークで試してください。それでも解決しない場合は sfklc@hotmail.com にメールするか、公式 WeChat グループに参加してください（アプリのツールバーの「公式 WeChat グループに参加」に QR コードがあります）。どの手順で、何を期待し、実際に何が表示されたかを書いていただき、できればスクリーンショットも添えてください。',
      ],
    },
    cta: {
      title: '録音を開いて、測ってみてください。',
      subtitle: '音楽学・音響学・デジタル人文学の研究のためのソフトです。',
      button: 'ダウンロード方法を見る',
    },
    footer: {
      tagline: '音の測定を記録し、証拠を保存する。',
      contact: '連絡先',
      license: 'ライセンス',
      rights: '© 2026 Jinyun SonicAI\n西南大学芸術人類学研究所 · 西南大学中国音楽メンタルヘルス研究所',
      special: 'このソフトウェアをもって、音楽音響学の先駆的学者であり国務院特別手当の専門家である 韓宝強（ハン・バオチャン）教授に、感謝と献辞を捧げます。',
      version: 'v0.99.20261202',
      licenseValue: 'オープンソース・監査可能 · GPL-3.0-only',
    },
    changelog: {
      eyebrow: 'CHANGELOG · 開発ログ',
      headline: 'v0.98 → v0.99、9カテゴリの更新',
      legend: '★ はこのバージョンの主な項目です。1項目1行で、数字はサイトの他のページと同じです。',
    },
    help: {
      eyebrow: 'HELP · ヘルプ',
      headline: 'クイックスタート：14ステップで始める',
      legend: '内容はアプリ内の「ヘルプ → クイックスタート」と同じで、14項目です。',
      shortcutsTitle: 'ショートカットキー説明',
      shortcutsNote: 'macOS では Ctrl が Cmd に対応します；そのうち「やり直し（Redo）」は macOS で Cmd+Shift+Z です。',
    },
  },
}

export type Dict = typeof dict.sc

interface I18nCtx {
  locale: Locale
  setLocale: (l: Locale) => void
  t: Dict
}

const Ctx = createContext<I18nCtx | null>(null)

// 依据浏览器语言/区域嗅探初始语言：中文（简/繁）、英文、韩文、日文；其它语言回退英文
function detectLocale(): Locale {
  if (typeof navigator === 'undefined') return 'sc'
  const lan = (navigator.language || 'en').toLowerCase()
  const region = (navigator.languages?.[0] || lan)
  if (/zh-(hant|hk|mo|tw)/.test(region) || /zh_/i.test(region)) {
    if (/hant|hk|mo|tw/.test(region)) return 'tc'
    return 'sc'
  }
  if (/^zh/.test(lan)) {
    return /hant|hk|mo|tw/.test(region) ? 'tc' : 'sc'
  }
  if (/^ko/.test(lan)) return 'ko'
  if (/^ja/.test(lan)) return 'ja'
  return 'en'
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(detectLocale)
  const global = dict[locale]

  useEffect(() => {
    document.title = global.meta.title
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', global.meta.desc)
  }, [global])

  const value: I18nCtx = { locale, setLocale, t: global }

  return (
    <Ctx.Provider value={value}>
      <div data-locale={locale} lang={LOCALES.find((l) => l.code === locale)?.lang}>
        {children}
      </div>
    </Ctx.Provider>
  )
}

export function useI18n(): I18nCtx {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useI18n must be used within I18nProvider')
  return ctx
}
