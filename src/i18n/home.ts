// 首页品牌文案（2026-12 重写）：理念 · 原创 · 工作台 · 引擎 · 标准 · 智能 · 下载规格 · 出处
// 口径：营销语气，不作功效承诺；风险集中写入 specs。五语以 HomeCopy 类型强制键齐。
import type { Locale } from './index'

export interface Pillar {
  eyebrow: string
  title: string
  body: string
  tags: string[]
}

export interface HomeCopy {
  hero: { eyebrow: string; title: string; motto: string; sub: string; primary: string; secondary: string; github: string; meta: string }
  philosophy: Pillar
  craft: Pillar
  workspace: { eyebrow: string; title: string; sub: string }
  engines: { eyebrow: string; title: string; sub: string; items: { name: string; kind: string; fit: string }[] }
  standards: Pillar
  intelligence: Pillar
  details: { eyebrow: string; title: string; sub: string; items: { title: string; desc: string }[] }
  download: {
    eyebrow: string; title: string; sub: string
    current: string; core: string; coreNote: string; full: string; fullNote: string
    previousTitle: string; previousBtn: string
    firstOpen: string; verify: string; help: string
  }
  specs: { title: string; rows: { k: string; v: string }[] }
  origin: { eyebrow: string; title: string; body: string }
  closing: { title: string; sub: string; button: string }
}

const VERSION = 'v0.99.20261203'
const PREV = 'v0.99.20260925'

export const HOME: Record<Locale, HomeCopy> = {
  sc: {
    hero: {
      eyebrow: 'AcouScope · 音析',
      title: '以科学之尺，度世界之声。',
      motto: '测度其所鸣，留证其所存。',
      sub: '为音乐而生的声学测量工作站。从音乐学、声学，到表演、教育、乐器与声音档案，为每一项研究提供可溯源、可复验的测量。',
      primary: '开始使用',
      secondary: '了解音析',
      github: '在 GitHub 查看源代码',
      meta: `${VERSION} · macOS Apple 芯片 · GPL-3.0 开源`,
    },
    philosophy: {
      eyebrow: 'PHILOSOPHY · 理念',
      title: '美，在毫厘之间。',
      body: '一个滑音，一次吟猱，常在半音之内。音析以连续音高记录声音，不以平均律为界。律制由研究者定义，不由软件预设。',
      tags: ['连续音高', '自定义律制', 'Hz · 音分 · MIDI'],
    },
    craft: {
      eyebrow: 'CRAFT · 原创',
      title: '自研内核。',
      body: '频谱、语谱、经典音高与共振峰算法，自底层写起；神经网络引擎以公开模型接入。代码开源，过程透明，结果可复验。',
      tags: ['自主实现', '代码开源', '同参数可复算'],
    },
    workspace: {
      eyebrow: 'WORKSPACE · 工作台',
      title: '一个窗口，一条研究链。',
      sub: '从录音、测量、比较，到出版级图像。所见，即所得。',
    },
    engines: {
      eyebrow: 'PITCH · 音高',
      title: '三种音高引擎，各有所长。',
      sub: '经典算法与神经网络并置，依录音而选。',
      items: [
        { name: 'pYIN', kind: '经典概率算法', fit: '实时分析与流式预览' },
        { name: 'SwiftF0', kind: '轻量神经网络', fit: '独奏与单声部录音' },
        { name: 'RMVPE', kind: '复音人声模型', fit: '有伴奏的演唱录音' },
      ],
    },
    standards: {
      eyebrow: 'ARCHIVE · 标准',
      title: '兼顾东西，合乎档案之道。',
      body: '元数据字段参考国际档案标准 IASA-TC 04、IMDI，与中国国家标准 GB/T 31219.4、DA/T 63。映射可按研究需要调整。',
      tags: ['IASA-TC 04', 'IMDI', 'GB/T 31219.4', 'DA/T 63'],
    },
    intelligence: {
      eyebrow: 'INTELLIGENCE · 智能',
      title: '智能为辅，判断在人。',
      body: 'AI 释图为图像写下第一份解读，结论仍由研究者确认。可完全在本机运行，数据不出设备；选用云端模型时，图与数值将发送至所选服务商。AcouScope 亦可经 MCP 接入外部 AI 客户端。',
      tags: ['本机 llama.cpp · Ollama', '云端可选', 'MCP'],
    },
    details: {
      eyebrow: 'DETAILS · 细节',
      title: '为日常研究而设的细节。',
      sub: '播放、批量测量、律制网格、报告导出，皆在同一工作台中。',
      items: [
        { title: '变速播放', desc: '播放速度可调，细处可以慢听。' },
        { title: '批量测量', desc: '多个文件一次测量，结果逐行导出为 CSV，并可读回。' },
        { title: '律制网格', desc: '按律制模板绘制音级网格，模板可自行建立。' },
        { title: '出版级出图', desc: 'SVG、PDF、PNG，分辨率可调；论文图预设为 300 dpi 位图与矢量 PDF。' },
        { title: '分析报告', desc: '分析结果可导出为 PDF 或 HTML 报告。' },
        { title: '界面与配色', desc: '九套配色；简体中文、繁體中文、English 三种界面语言。' },
      ],
    },
    download: {
      eyebrow: 'DOWNLOAD',
      title: '获取 AcouScope',
      sub: `当前版本 ${VERSION}，适用于 macOS Apple 芯片。`,
      current: 'macOS · Apple 芯片',
      core: 'core 版',
      coreNote: '约 98 MB · 基础分析',
      full: 'full 版',
      fullNote: '约 645 MB · 含 FFmpeg 与本机 AI',
      previousTitle: `其他平台 · 上一版 ${PREV}`,
      previousBtn: '下载上一版',
      firstOpen: '首次打开时，请在应用图标上右键选择“打开”，此后双击即可。',
      verify: '每个安装包均附 SHA-256 校验值，见 GitHub Release 页。',
      help: '安装与常见问题',
    },
    specs: {
      title: '技术规格',
      rows: [
        { k: '版本', v: `${VERSION} · Beta` },
        { k: '平台', v: `macOS 12 及以上 · Apple 芯片；Intel Mac、Windows、Linux 提供上一版 ${PREV}` },
        { k: '安装包', v: 'core 约 98 MB；full 约 645 MB，含 FFmpeg 与本机 AI 引擎' },
        { k: '音频', v: 'WAV、FLAC 等可直接读取；MP3、M4A 需 FFmpeg（full 版自带，或在应用内下载）' },
        { k: '音高引擎', v: 'pYIN · SwiftF0 · RMVPE（后两者的模型首次使用时下载）' },
        { k: '导出', v: '图像 SVG · PDF · PNG；元数据 JSON · XML · CSV' },
        { k: '界面语言', v: '简体中文 · 繁體中文 · English' },
        { k: 'AI 接入', v: 'MCP（stdio）：AcouScope --mcp-server' },
        { k: '联网', v: '检查更新、模型下载、云端 AI（可选）' },
        { k: '测试', v: '4457 项自动化测试：4450 通过，7 跳过（2026 年 12 月）' },
        { k: '许可', v: 'GPL-3.0-only' },
      ],
    },
    origin: {
      eyebrow: 'ORIGIN · 出处',
      title: '出自西南大学音乐声学实验室。',
      body: '缙云声智是西南大学音乐声学实验室的应用成果品牌，研究横跨音乐声学、音乐科技与数字人文。音析是我们为音乐与声音研究写下的工具，愿它走进更多录音，走近更多传统。',
    },
    closing: { title: '开始测量。', sub: '测度其所鸣，留证其所存。', button: '获取 AcouScope' },
  },

  tc: {
    hero: {
      eyebrow: 'AcouScope · 音析',
      title: '以科學之尺，度世界之聲。',
      motto: '測度其所鳴，留證其所存。',
      sub: '為音樂而生的聲學測量工作站。從音樂學、聲學，到表演、教育、樂器與聲音檔案，為每一項研究提供可溯源、可複驗的測量。',
      primary: '開始使用',
      secondary: '了解音析',
      github: '在 GitHub 檢視原始碼',
      meta: `${VERSION} · macOS Apple 晶片 · GPL-3.0 開源`,
    },
    philosophy: {
      eyebrow: 'PHILOSOPHY · 理念',
      title: '美，在毫釐之間。',
      body: '一個滑音，一次吟猱，常在半音之內。音析以連續音高記錄聲音，不以平均律為界。律制由研究者定義，不由軟體預設。',
      tags: ['連續音高', '自訂律制', 'Hz · 音分 · MIDI'],
    },
    craft: {
      eyebrow: 'CRAFT · 原創',
      title: '自研核心。',
      body: '頻譜、語譜、經典音高與共振峰演算法，自底層寫起；神經網路引擎以公開模型接入。程式碼開源，過程透明，結果可複驗。',
      tags: ['自主實作', '程式碼開源', '同參數可複算'],
    },
    workspace: {
      eyebrow: 'WORKSPACE · 工作台',
      title: '一個視窗，一條研究鏈。',
      sub: '從錄音、測量、比較，到出版級圖像。所見，即所得。',
    },
    engines: {
      eyebrow: 'PITCH · 音高',
      title: '三種音高引擎，各有所長。',
      sub: '經典演算法與神經網路並置，依錄音而選。',
      items: [
        { name: 'pYIN', kind: '經典機率演算法', fit: '即時分析與串流預覽' },
        { name: 'SwiftF0', kind: '輕量神經網路', fit: '獨奏與單聲部錄音' },
        { name: 'RMVPE', kind: '複音人聲模型', fit: '有伴奏的演唱錄音' },
      ],
    },
    standards: {
      eyebrow: 'ARCHIVE · 標準',
      title: '兼顧東西，合乎檔案之道。',
      body: '元資料欄位參考國際檔案標準 IASA-TC 04、IMDI，與中國國家標準 GB/T 31219.4、DA/T 63。對應可依研究需要調整。',
      tags: ['IASA-TC 04', 'IMDI', 'GB/T 31219.4', 'DA/T 63'],
    },
    intelligence: {
      eyebrow: 'INTELLIGENCE · 智能',
      title: '智能為輔，判斷在人。',
      body: 'AI 釋圖為圖像寫下第一份解讀，結論仍由研究者確認。可完全在本機執行，資料不出裝置；選用雲端模型時，圖與數值將傳送至所選服務商。AcouScope 亦可經 MCP 接入外部 AI 用戶端。',
      tags: ['本機 llama.cpp · Ollama', '雲端可選', 'MCP'],
    },
    details: {
      eyebrow: 'DETAILS · 細節',
      title: '為日常研究而設的細節。',
      sub: '播放、批次測量、律制網格、報告匯出，皆在同一工作台中。',
      items: [
        { title: '變速播放', desc: '播放速度可調，細處可以慢聽。' },
        { title: '批次測量', desc: '多個檔案一次測量，結果逐列匯出為 CSV，並可讀回。' },
        { title: '律制網格', desc: '依律制模板繪製音級網格，模板可自行建立。' },
        { title: '出版級出圖', desc: 'SVG、PDF、PNG，解析度可調；論文圖預設為 300 dpi 點陣圖與向量 PDF。' },
        { title: '分析報告', desc: '分析結果可匯出為 PDF 或 HTML 報告。' },
        { title: '介面與配色', desc: '九套配色；简体中文、繁體中文、English 三種介面語言。' },
      ],
    },
    download: {
      eyebrow: 'DOWNLOAD',
      title: '取得 AcouScope',
      sub: `目前版本 ${VERSION}，適用於 macOS Apple 晶片。`,
      current: 'macOS · Apple 晶片',
      core: 'core 版',
      coreNote: '約 98 MB · 基礎分析',
      full: 'full 版',
      fullNote: '約 645 MB · 含 FFmpeg 與本機 AI',
      previousTitle: `其他平台 · 上一版 ${PREV}`,
      previousBtn: '下載上一版',
      firstOpen: '首次開啟時，請在應用程式圖示上按右鍵選擇「開啟」，此後雙擊即可。',
      verify: '每個安裝檔均附 SHA-256 校驗值，見 GitHub Release 頁。',
      help: '安裝與常見問題',
    },
    specs: {
      title: '技術規格',
      rows: [
        { k: '版本', v: `${VERSION} · Beta` },
        { k: '平台', v: `macOS 12 以上 · Apple 晶片；Intel Mac、Windows、Linux 提供上一版 ${PREV}` },
        { k: '安裝檔', v: 'core 約 98 MB；full 約 645 MB，含 FFmpeg 與本機 AI 引擎' },
        { k: '音訊', v: 'WAV、FLAC 等可直接讀取；MP3、M4A 需 FFmpeg（full 版內建，或於應用程式內下載）' },
        { k: '音高引擎', v: 'pYIN · SwiftF0 · RMVPE（後兩者的模型首次使用時下載）' },
        { k: '匯出', v: '圖像 SVG · PDF · PNG；元資料 JSON · XML · CSV' },
        { k: '介面語言', v: '简体中文 · 繁體中文 · English' },
        { k: 'AI 接入', v: 'MCP（stdio）：AcouScope --mcp-server' },
        { k: '連網', v: '檢查更新、模型下載、雲端 AI（可選）' },
        { k: '測試', v: '4457 項自動化測試：4450 通過，7 略過（2026 年 12 月）' },
        { k: '授權', v: 'GPL-3.0-only' },
      ],
    },
    origin: {
      eyebrow: 'ORIGIN · 出處',
      title: '出自西南大學音樂聲學實驗室。',
      body: '縉雲聲智是西南大學音樂聲學實驗室的應用成果品牌，研究橫跨音樂聲學、音樂科技與數位人文。音析是我們為音樂與聲音研究寫下的工具，願它走進更多錄音，走近更多傳統。',
    },
    closing: { title: '開始測量。', sub: '測度其所鳴，留證其所存。', button: '取得 AcouScope' },
  },

  en: {
    hero: {
      eyebrow: 'AcouScope',
      title: 'The measure of every sound.',
      motto: 'Measure why it sounds, preserve why it endures.',
      sub: 'An acoustic measurement workstation built for music. From musicology and acoustics to performance, education, instrument making and sound archives, it delivers measurements that can be traced and reproduced.',
      primary: 'Get AcouScope',
      secondary: 'Discover AcouScope',
      github: 'View the source on GitHub',
      meta: `${VERSION} · macOS on Apple silicon · open source, GPL-3.0`,
    },
    philosophy: {
      eyebrow: 'PHILOSOPHY',
      title: 'Beauty lives between the semitones.',
      body: 'A glide or an ornament often moves within a single semitone. AcouScope records pitch as a continuous curve, never snapped to equal temperament. The tuning system is yours to define, not ours to assume.',
      tags: ['Continuous pitch', 'Custom tuning systems', 'Hz · cents · MIDI'],
    },
    craft: {
      eyebrow: 'CRAFT',
      title: 'Built from first principles.',
      body: 'Spectrum, spectrogram, classical pitch tracking and formant analysis are written from the ground up; the neural pitch engines run on openly published models. Open in source, transparent in method, reproducible in result.',
      tags: ['Written in-house', 'Open source', 'Same settings, same result'],
    },
    workspace: {
      eyebrow: 'WORKSPACE',
      title: 'One window. One line of research.',
      sub: 'From recording to measurement, comparison and publication-quality figures. What you see is what you export.',
    },
    engines: {
      eyebrow: 'PITCH',
      title: 'Three pitch engines, each with its strengths.',
      sub: 'Classical and neural methods, side by side. Choose by the recording.',
      items: [
        { name: 'pYIN', kind: 'Classical probabilistic', fit: 'Real-time analysis and streaming preview' },
        { name: 'SwiftF0', kind: 'Lightweight neural', fit: 'Solo and single-line recordings' },
        { name: 'RMVPE', kind: 'Polyphonic vocal model', fit: 'Singing with accompaniment' },
      ],
    },
    standards: {
      eyebrow: 'ARCHIVE',
      title: 'East and West, one archive.',
      body: 'Metadata fields reference the international standards IASA-TC 04 and IMDI alongside the Chinese national standards GB/T 31219.4 and DA/T 63, with a mapping you can adjust to your project.',
      tags: ['IASA-TC 04', 'IMDI', 'GB/T 31219.4', 'DA/T 63'],
    },
    intelligence: {
      eyebrow: 'INTELLIGENCE',
      title: 'AI assists. You decide.',
      body: 'AI interpretation drafts a first reading of a figure; the conclusion remains the researcher’s. It can run entirely on your own machine. If you choose a cloud model, the figure and its values are sent to that provider. AcouScope can also be connected to external AI clients over MCP.',
      tags: ['Local llama.cpp · Ollama', 'Cloud optional', 'MCP'],
    },
    details: {
      eyebrow: 'DETAILS',
      title: 'Details for everyday research.',
      sub: 'Playback, batch measurement, tuning grids and report export, all in the same workspace.',
      items: [
        { title: 'Variable-speed playback', desc: 'Slow a passage down and listen closely.' },
        { title: 'Batch measurement', desc: 'Measure many files at once; one CSV row per file, readable back in.' },
        { title: 'Tuning grids', desc: 'Draw a scale-degree grid from a tuning template you can build yourself.' },
        { title: 'Publication figures', desc: 'SVG, PDF and PNG at adjustable resolution; paper presets at 300 dpi plus vector PDF.' },
        { title: 'Analysis reports', desc: 'Export results as a PDF or HTML report.' },
        { title: 'Interface and themes', desc: 'Nine colour themes; Simplified Chinese, Traditional Chinese and English.' },
      ],
    },
    download: {
      eyebrow: 'DOWNLOAD',
      title: 'Get AcouScope',
      sub: `Current version ${VERSION}, for macOS on Apple silicon.`,
      current: 'macOS · Apple silicon',
      core: 'core',
      coreNote: 'about 98 MB · essential analysis',
      full: 'full',
      fullNote: 'about 645 MB · with FFmpeg and local AI',
      previousTitle: `Other platforms · previous version ${PREV}`,
      previousBtn: 'Download previous version',
      firstOpen: 'On first launch, right-click the app icon and choose Open; after that it opens normally.',
      verify: 'Every installer ships with a SHA-256 checksum on the GitHub Release page.',
      help: 'Installation and FAQ',
    },
    specs: {
      title: 'Technical specifications',
      rows: [
        { k: 'Version', v: `${VERSION} · Beta` },
        { k: 'Platform', v: `macOS 12 or later on Apple silicon; Intel Mac, Windows and Linux get the previous version, ${PREV}` },
        { k: 'Installers', v: 'core about 98 MB; full about 645 MB, with FFmpeg and the local AI engine' },
        { k: 'Audio', v: 'WAV, FLAC and similar open directly; MP3 and M4A need FFmpeg (bundled in full, or downloadable in the app)' },
        { k: 'Pitch engines', v: 'pYIN · SwiftF0 · RMVPE (the last two download their models on first use)' },
        { k: 'Export', v: 'Figures SVG · PDF · PNG; metadata JSON · XML · CSV' },
        { k: 'Interface', v: 'Simplified Chinese · Traditional Chinese · English' },
        { k: 'AI integration', v: 'MCP (stdio): AcouScope --mcp-server' },
        { k: 'Network', v: 'Update check, model downloads, cloud AI (optional)' },
        { k: 'Testing', v: '4457 automated tests: 4450 passed, 7 skipped (December 2026)' },
        { k: 'License', v: 'GPL-3.0-only' },
      ],
    },
    origin: {
      eyebrow: 'ORIGIN',
      title: 'From the Music Acoustics Laboratory, Southwest University.',
      body: 'Jinyun SonicAI is the applied-research brand of the Music Acoustics Laboratory at Southwest University, working across musical acoustics, music technology and the digital humanities. AcouScope is the instrument we built for the study of music and sound. We hope it reaches many more recordings, and many more traditions.',
    },
    closing: { title: 'Begin measuring.', sub: 'Measure why it sounds, preserve why it endures.', button: 'Get AcouScope' },
  },

  ko: {
    hero: {
      eyebrow: 'AcouScope',
      title: '과학의 잣대로, 세계의 소리를 잰다.',
      motto: '울림을 재고, 증거를 남긴다.',
      sub: '음악을 위해 태어난 음향 측정 워크스테이션. 음악학과 음향학에서 연주, 교육, 악기 제작, 음향 아카이브까지, 추적하고 재현할 수 있는 측정을 제공합니다.',
      primary: '시작하기',
      secondary: 'AcouScope 알아보기',
      github: 'GitHub에서 소스 보기',
      meta: `${VERSION} · macOS Apple 실리콘 · GPL-3.0 오픈소스`,
    },
    philosophy: {
      eyebrow: 'PHILOSOPHY · 철학',
      title: '아름다움은 반음 사이에 있다.',
      body: '하나의 글리산도, 하나의 꾸밈음은 흔히 반음 안에서 움직입니다. AcouScope는 음높이를 연속 곡선으로 기록하며 평균율에 가두지 않습니다. 음률 체계는 연구자가 정의하고, 소프트웨어가 미리 정하지 않습니다.',
      tags: ['연속 피치', '사용자 정의 음률', 'Hz · 센트 · MIDI'],
    },
    craft: {
      eyebrow: 'CRAFT · 독자 개발',
      title: '처음부터 직접 만든 핵심.',
      body: '스펙트럼, 스펙트로그램, 고전적 피치 추적과 포먼트 분석은 바닥부터 직접 작성했습니다. 신경망 피치 엔진은 공개 모델을 사용합니다. 코드는 공개되어 있고, 방법은 투명하며, 결과는 재현할 수 있습니다.',
      tags: ['독자 구현', '오픈소스', '같은 설정, 같은 결과'],
    },
    workspace: {
      eyebrow: 'WORKSPACE · 워크스페이스',
      title: '하나의 창, 하나의 연구 흐름.',
      sub: '녹음에서 측정, 비교, 출판 수준의 그림까지. 보이는 그대로 내보냅니다.',
    },
    engines: {
      eyebrow: 'PITCH · 피치',
      title: '세 가지 피치 엔진, 저마다의 강점.',
      sub: '고전 알고리즘과 신경망을 나란히. 녹음에 맞게 고르십시오.',
      items: [
        { name: 'pYIN', kind: '고전 확률 알고리즘', fit: '실시간 분석과 스트리밍 미리보기' },
        { name: 'SwiftF0', kind: '경량 신경망', fit: '독주와 단선율 녹음' },
        { name: 'RMVPE', kind: '다성 보컬 모델', fit: '반주가 있는 노래 녹음' },
      ],
    },
    standards: {
      eyebrow: 'ARCHIVE · 표준',
      title: '동과 서를 아우르는 아카이브.',
      body: '메타데이터 필드는 국제 아카이브 표준 IASA-TC 04, IMDI와 중국 국가 표준 GB/T 31219.4, DA/T 63을 참조하며, 매핑은 연구에 맞게 조정할 수 있습니다.',
      tags: ['IASA-TC 04', 'IMDI', 'GB/T 31219.4', 'DA/T 63'],
    },
    intelligence: {
      eyebrow: 'INTELLIGENCE · 지능',
      title: 'AI는 돕고, 판단은 사람이 한다.',
      body: 'AI 해석은 그림에 대한 첫 번째 해석 초안을 씁니다. 결론은 여전히 연구자의 몫입니다. 완전히 로컬에서 실행할 수 있으며, 클라우드 모델을 고르면 그림과 수치가 해당 서비스로 전송됩니다. AcouScope는 MCP로 외부 AI 클라이언트와 연결할 수도 있습니다.',
      tags: ['로컬 llama.cpp · Ollama', '클라우드 선택 가능', 'MCP'],
    },
    details: {
      eyebrow: 'DETAILS · 세부',
      title: '일상의 연구를 위한 세부.',
      sub: '재생, 일괄 측정, 음률 격자, 보고서 내보내기가 모두 같은 워크스페이스 안에 있습니다.',
      items: [
        { title: '속도 조절 재생', desc: '재생 속도를 바꿔 세밀한 부분을 천천히 들을 수 있습니다.' },
        { title: '일괄 측정', desc: '여러 파일을 한 번에 측정하고, 파일마다 한 행씩 CSV로 내보내고 다시 읽습니다.' },
        { title: '음률 격자', desc: '음률 템플릿으로 음계 격자를 그리며, 템플릿은 직접 만들 수 있습니다.' },
        { title: '출판용 그림', desc: 'SVG, PDF, PNG와 해상도 조절. 논문용 프리셋은 300 dpi 비트맵과 벡터 PDF입니다.' },
        { title: '분석 보고서', desc: '분석 결과를 PDF 또는 HTML 보고서로 내보냅니다.' },
        { title: '인터페이스와 테마', desc: '색상 테마 9종, 중국어 간체·번체와 영어 인터페이스.' },
      ],
    },
    download: {
      eyebrow: 'DOWNLOAD',
      title: 'AcouScope 받기',
      sub: `현재 버전 ${VERSION}, macOS Apple 실리콘용.`,
      current: 'macOS · Apple 실리콘',
      core: 'core',
      coreNote: '약 98 MB · 기본 분석',
      full: 'full',
      fullNote: '약 645 MB · FFmpeg와 로컬 AI 포함',
      previousTitle: `기타 플랫폼 · 이전 버전 ${PREV}`,
      previousBtn: '이전 버전 받기',
      firstOpen: '처음 실행할 때 앱 아이콘을 오른쪽 클릭해 "열기"를 선택하면, 이후에는 정상적으로 열립니다.',
      verify: '모든 설치 파일의 SHA-256 체크섬은 GitHub Release 페이지에 있습니다.',
      help: '설치 및 자주 묻는 질문',
    },
    specs: {
      title: '기술 사양',
      rows: [
        { k: '버전', v: `${VERSION} · Beta` },
        { k: '플랫폼', v: `macOS 12 이상 · Apple 실리콘. Intel Mac, Windows, Linux는 이전 버전 ${PREV} 제공` },
        { k: '설치 파일', v: 'core 약 98 MB, full 약 645 MB(FFmpeg와 로컬 AI 엔진 포함)' },
        { k: '오디오', v: 'WAV, FLAC 등은 바로 읽음. MP3, M4A는 FFmpeg 필요(full에 포함, 또는 앱 안에서 다운로드)' },
        { k: '피치 엔진', v: 'pYIN · SwiftF0 · RMVPE(뒤의 두 모델은 처음 사용할 때 다운로드)' },
        { k: '내보내기', v: '그림 SVG · PDF · PNG, 메타데이터 JSON · XML · CSV' },
        { k: '인터페이스', v: '중국어 간체 · 중국어 번체 · 영어(한국어 인터페이스는 준비 중)' },
        { k: 'AI 연동', v: 'MCP(stdio): AcouScope --mcp-server' },
        { k: '네트워크', v: '업데이트 확인, 모델 다운로드, 클라우드 AI(선택)' },
        { k: '테스트', v: '자동화 테스트 4457개: 4450개 통과, 7개 건너뜀(2026년 12월)' },
        { k: '라이선스', v: 'GPL-3.0-only' },
      ],
    },
    origin: {
      eyebrow: 'ORIGIN · 출처',
      title: '서남대학교 음악음향연구실에서.',
      body: 'Jinyun SonicAI는 서남대학교 음악음향연구실의 응용 연구 브랜드로, 음악 음향학, 음악 기술, 디지털 인문학을 넘나듭니다. AcouScope는 음악과 소리 연구를 위해 우리가 만든 도구입니다. 더 많은 녹음, 더 많은 전통에 닿기를 바랍니다.',
    },
    closing: { title: '측정을 시작하십시오.', sub: '울림을 재고, 증거를 남긴다.', button: 'AcouScope 받기' },
  },

  ja: {
    hero: {
      eyebrow: 'AcouScope',
      title: '科学の尺度で、世界の音を測る。',
      motto: '鳴るものを測り、残すものを証す。',
      sub: '音楽のために生まれた音響測定ワークステーション。音楽学・音響学から、演奏、教育、楽器製作、音声アーカイブまで。たどることができ、再現できる測定を。',
      primary: 'はじめる',
      secondary: 'AcouScope を知る',
      github: 'GitHub でソースを見る',
      meta: `${VERSION} · macOS Apple シリコン · GPL-3.0 オープンソース`,
    },
    philosophy: {
      eyebrow: 'PHILOSOPHY · 理念',
      title: '美は、半音のあいだに宿る。',
      body: 'ひとつのグリッサンド、ひとつの装飾音は、しばしば半音の内側で動きます。AcouScope は音高を連続した曲線として記録し、平均律に押し込めません。音律はソフトウェアが決めるのではなく、研究者が定義します。',
      tags: ['連続ピッチ', '音律テンプレートを自作', 'Hz · セント · MIDI'],
    },
    craft: {
      eyebrow: 'CRAFT · 独自開発',
      title: '一から書き上げた中核。',
      body: 'スペクトル、スペクトログラム、古典的なピッチ推定とフォルマント分析は、基礎から自ら実装しました。ニューラルピッチエンジンは公開モデルを用います。コードは公開、手法は透明、結果は再現できます。',
      tags: ['独自実装', 'オープンソース', '同じ設定、同じ結果'],
    },
    workspace: {
      eyebrow: 'WORKSPACE · ワークスペース',
      title: 'ひとつの窓に、ひとつの研究の流れ。',
      sub: '録音から測定、比較、出版品質の図まで。見たままを書き出します。',
    },
    engines: {
      eyebrow: 'PITCH · ピッチ',
      title: '三つのピッチエンジン、それぞれの得意分野。',
      sub: '古典アルゴリズムとニューラルネットワークを並べて。録音に合わせて選べます。',
      items: [
        { name: 'pYIN', kind: '古典的確率アルゴリズム', fit: 'リアルタイム分析とストリーミングプレビュー' },
        { name: 'SwiftF0', kind: '軽量ニューラルネット', fit: '独奏・単旋律の録音' },
        { name: 'RMVPE', kind: '多声ボーカルモデル', fit: '伴奏つきの歌唱録音' },
      ],
    },
    standards: {
      eyebrow: 'ARCHIVE · 標準',
      title: '東と西を、ひとつのアーカイブに。',
      body: 'メタデータ項目は、国際アーカイブ標準 IASA-TC 04・IMDI と、中国国家標準 GB/T 31219.4・DA/T 63 を参照しています。マッピングは研究に合わせて調整できます。',
      tags: ['IASA-TC 04', 'IMDI', 'GB/T 31219.4', 'DA/T 63'],
    },
    intelligence: {
      eyebrow: 'INTELLIGENCE · 知能',
      title: 'AI は支え、判断は人が下す。',
      body: 'AI 解説は図に対する最初の読みを下書きします。結論は研究者が確かめます。完全にローカルで動かせ、データは端末から出ません。クラウドモデルを選ぶと、図と数値はそのサービスに送られます。AcouScope は MCP 経由で外部の AI クライアントとも連携できます。',
      tags: ['ローカル llama.cpp · Ollama', 'クラウドは任意', 'MCP'],
    },
    details: {
      eyebrow: 'DETAILS · ディテール',
      title: '日々の研究のためのディテール。',
      sub: '再生、一括測定、音律グリッド、レポート書き出しまで、同じワークスペースの中に。',
      items: [
        { title: '速度可変の再生', desc: '再生速度を変え、細部をゆっくり聴けます。' },
        { title: '一括測定', desc: '複数のファイルをまとめて測定し、1ファイル1行の CSV として書き出し、読み戻せます。' },
        { title: '音律グリッド', desc: '音律テンプレートから音階のグリッドを描きます。テンプレートは自作できます。' },
        { title: '出版品質の図', desc: 'SVG・PDF・PNG、解像度は調整可能。論文用プリセットは 300 dpi のビットマップとベクター PDF。' },
        { title: '分析レポート', desc: '分析結果を PDF または HTML のレポートとして書き出せます。' },
        { title: 'インターフェースとテーマ', desc: '9 種類の配色。中国語簡体字・繁体字と英語のインターフェース。' },
      ],
    },
    download: {
      eyebrow: 'DOWNLOAD',
      title: 'AcouScope を入手',
      sub: `現行バージョン ${VERSION}、macOS Apple シリコン向け。`,
      current: 'macOS · Apple シリコン',
      core: 'core',
      coreNote: '約 98 MB · 基本の分析',
      full: 'full',
      fullNote: '約 645 MB · FFmpeg とローカル AI を同梱',
      previousTitle: `その他のプラットフォーム · 前バージョン ${PREV}`,
      previousBtn: '前バージョンを入手',
      firstOpen: '初回はアプリのアイコンを右クリックして「開く」を選んでください。以後は通常どおり開けます。',
      verify: 'すべてのインストーラの SHA-256 チェックサムは GitHub Release ページに掲載しています。',
      help: 'インストールとよくある質問',
    },
    specs: {
      title: '技術仕様',
      rows: [
        { k: 'バージョン', v: `${VERSION} · Beta` },
        { k: 'プラットフォーム', v: `macOS 12 以降 · Apple シリコン。Intel Mac・Windows・Linux は前バージョン ${PREV} を提供` },
        { k: 'インストーラ', v: 'core 約 98 MB、full 約 645 MB（FFmpeg とローカル AI エンジンを同梱）' },
        { k: 'オーディオ', v: 'WAV・FLAC などはそのまま読み込み。MP3・M4A は FFmpeg が必要（full に同梱、またはアプリ内でダウンロード）' },
        { k: 'ピッチエンジン', v: 'pYIN · SwiftF0 · RMVPE（後の二つは初回使用時にモデルをダウンロード）' },
        { k: '書き出し', v: '図 SVG · PDF · PNG、メタデータ JSON · XML · CSV' },
        { k: 'インターフェース', v: '中国語簡体字 · 中国語繁体字 · 英語（日本語インターフェースは準備中）' },
        { k: 'AI 連携', v: 'MCP（stdio）：AcouScope --mcp-server' },
        { k: 'ネットワーク', v: '更新確認、モデルのダウンロード、クラウド AI（任意）' },
        { k: 'テスト', v: '自動テスト 4457 件：4450 件合格、7 件スキップ（2026 年 12 月）' },
        { k: 'ライセンス', v: 'GPL-3.0-only' },
      ],
    },
    origin: {
      eyebrow: 'ORIGIN · 由来',
      title: '西南大学 音楽音響研究室から。',
      body: 'Jinyun SonicAI は西南大学音楽音響研究室の応用研究ブランドで、音楽音響学、音楽テクノロジー、デジタル人文学を横断しています。AcouScope は、音楽と音の研究のために私たちが作った道具です。より多くの録音へ、より多くの伝統へ届くことを願っています。',
    },
    closing: { title: '測定を、はじめよう。', sub: '鳴るものを測り、残すものを証す。', button: 'AcouScope を入手' },
  },
}

