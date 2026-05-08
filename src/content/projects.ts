export type LocalizedString = { en: string; zh: string; de: string };
export type LocalizedList = { en: string[]; zh: string[]; de: string[] };

export type ProjectCategory =
  | 'featured'
  | 'publications'
  | 'music-ai'
  | 'current'
  | 'applied-ml'
  | 'math-archive'
  | 'cs-archive';

export type Project = {
  slug: string;
  category: ProjectCategory;
  date: string;
  featured?: boolean;
  badge: LocalizedString;
  title: LocalizedString;
  role: LocalizedString;
  summary: LocalizedString;
  question: LocalizedString;
  methods: LocalizedList;
  results: LocalizedList;
  contribution: LocalizedString;
  limitations: LocalizedList;
  image: string;
  tags: string[];
  metrics?: { label: LocalizedString; value: string }[];
  links: { labelKey: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: 'geometry-routed-beethoven-motifs',
    category: 'featured',
    featured: true,
    date: 'Spring 2026',
    badge: {
      en: 'Featured · Spring 2026 · Course final manuscript',
      zh: '重点项目 · 2026 春季 · 课程期末研究手稿',
      de: 'Featured · Frühjahr 2026 · Kursabschluss-Manuskript',
    },
    title: {
      en: 'Geometry-Routed Convex Realization of Beethoven 4-Note Motifs',
      zh: '贝多芬四音动机的几何路由凸实现',
      de: 'Geometry-Routed Convex Realization of Beethoven 4-Note Motifs',
    },
    role: {
      en: 'Independent research project · Music AI + convex geometry',
      zh: '独立研究项目 · 音乐 AI + 凸几何',
      de: 'Eigenständiges Forschungsprojekt · Musik-KI + konvexe Geometrie',
    },
    summary: {
      en: 'A geometric model of Beethoven 4-note motifs that maps sentences into a D5 simplex, discovers motif classes, studies global convex structure, and routes local motif realization through prototype, fiber, and barycentric models.',
      zh: '一个贝多芬四音动机的几何模型：将短句映射到 D5 单纯形，发现动机类别，研究全局凸结构，并通过原型、纤维和重心模型进行局部实现路由。',
      de: 'Ein geometrisches Modell von Beethovens Vier-Noten-Motiven: Sätze werden in einen D5-Simplex abgebildet, Motivklassen entdeckt, globale konvexe Struktur analysiert und lokale Realisierung über Prototyp-, Faser- und baryzentrische Modelle geroutet.',
    },
    question: {
      en: 'How can a short Beethoven motif keep its identity while changing in local pitch-rhythm form?',
      zh: '一个短小的贝多芬动机如何在局部音高与节奏变化中仍保持身份？',
      de: 'Wie kann ein kurzes Beethoven-Motiv seine Identität behalten, während sich lokale Tonhöhen- und Rhythmusformen verändern?',
    },
    methods: {
      en: [
        'Extracted melody paths from 66 polyphonic Beethoven MIDI pieces and movements.',
        'Filtered overlapping 4-note windows and mapped pitch/rhythm-gap differences into a positive D5 simplex representation.',
        'Built motif classes with robust blockwise DTW, sparse affinity graphs, spectral clustering, and medoid-core finalization.',
        'Modeled sentence-level realization with routed prototype, PCA-fiber, and barycentric convex rules.',
      ],
      zh: [
        '从 66 首/乐章贝多芬复调 MIDI 中提取旋律路径。',
        '筛选重叠四音窗口，并将音高差与节奏间隔差映射为正的 D5 单纯形表示。',
        '结合鲁棒分块 DTW、稀疏亲和图、谱聚类与 medoid-core 规则构建动机类别。',
        '用原型、PCA 纤维与重心凸组合三种局部规则对短句实现进行路由建模。',
      ],
      de: [
        'Extrahierte Melodiepfade aus 66 polyphonen Beethoven-MIDI-Stücken und -Sätzen.',
        'Filterte überlappende Vier-Noten-Fenster und bildete Tonhöhen-/Rhythmusabstandsdifferenzen in eine positive D5-Simplex-Darstellung ab.',
        'Erstellte Motivklassen mit robustem blockweisem DTW, sparsamen Affinitätsgraphen, Spectral Clustering und Medoid-Core-Finalisierung.',
        'Modellierte die satznahe Realisierung mit gerouteten Prototyp-, PCA-Faser- und baryzentrisch-konvexen Regeln.',
      ],
    },
    results: {
      en: [
        '82,316 accepted 4-note sentences from 90,477 candidates.',
        '386 final motif classes with 97.06% assigned ratio and silhouette score 0.7039.',
        'Global motif medoids span affine rank 4 and contain 53 convex-hull extreme motifs.',
        'Routed sentence models separate collapsed, low-rank, and structured convex motif regimes.',
      ],
      zh: [
        '从 90,477 个候选窗口中得到 82,316 个有效四音短句。',
        '最终得到 386 个动机类别，分配率 97.06%，轮廓系数 0.7039。',
        '全局动机 medoid 达到仿射秩 4，并包含 53 个凸包极点动机。',
        '路由短句模型区分塌缩、低秩和结构化凸三类局部动机形态。',
      ],
      de: [
        '82.316 akzeptierte Vier-Noten-Sätze aus 90.477 Kandidaten.',
        '386 finale Motivklassen mit 97,06 % Zuordnungsrate und Silhouette-Wert 0,7039.',
        'Globale Motiv-Medoide spannen affinen Rang 4 auf und enthalten 53 Extremmotive der konvexen Hülle.',
        'Geroutete Satzmodelle trennen kollabierte, niedrigdimensionale und strukturiert-konvexe Motivregime.',
      ],
    },
    contribution: {
      en: 'The project turns motif labels into geometric objects, making musical identity interpretable through simplex geometry, convex hulls, anchor models, and local routing.',
      zh: '该项目把动机标签转化为几何对象，用单纯形几何、凸包、锚点模型与局部路由来解释音乐身份。',
      de: 'Das Projekt verwandelt Motivlabels in geometrische Objekte und macht musikalische Identität durch Simplexgeometrie, konvexe Hüllen, Ankermodelle und lokales Routing interpretierbar.',
    },
    limitations: {
      en: [
        'The model focuses on short local 4-note units, not full long-range musical form.',
        'The current decoder maps generated D5 points back to nearest real Beethoven sentences, which preserves validity but limits novelty.',
      ],
      zh: [
        '模型聚焦短小的局部四音单元，而不是完整的长程曲式结构。',
        '当前解码器将生成的 D5 点映射回最接近的真实贝多芬短句，保证有效性但限制新颖性。',
      ],
      de: [
        'Das Modell konzentriert sich auf kurze lokale Vier-Noten-Einheiten, nicht auf vollständige langfristige musikalische Form.',
        'Der aktuelle Decoder bildet generierte D5-Punkte auf die nächsten realen Beethoven-Sätze ab; das bewahrt Gültigkeit, begrenzt aber Neuheit.',
      ],
    },
    image: '/media/projects/beethoven-d5-simplex.png',
    tags: ['Music AI', 'D5 Simplex', 'Convex Geometry', 'Spectral Clustering', 'PCA', 'Barycentric Models'],
    metrics: [
      { value: '66', label: { en: 'MIDI pieces', zh: 'MIDI 乐曲/乐章', de: 'MIDI-Stücke/-Sätze' } },
      { value: '82,316', label: { en: '4-note sentences', zh: '四音短句', de: 'Vier-Noten-Sätze' } },
      { value: '386', label: { en: 'motifs', zh: '动机类别', de: 'Motive' } },
      { value: '97.06%', label: { en: 'assigned ratio', zh: '分配率', de: 'Zuordnungsrate' } },
      { value: '0.7039', label: { en: 'silhouette', zh: '轮廓系数', de: 'Silhouette' } },
    ],
    links: [
      { labelKey: 'button.paper', href: '/papers/geometry-routed-convex-realization-beethoven.pdf' },
    ],
  },
  {
    slug: 'human-robot-creative-collaboration',
    category: 'publications',
    featured: true,
    date: '2024',
    badge: {
      en: 'Publication · ICSR + AI 2024 · Oct 24, 2024',
      zh: '论文发表 · ICSR + AI 2024 · 2024年10月24日',
      de: 'Publikation · ICSR + AI 2024 · 24. Okt. 2024',
    },
    title: {
      en: 'Towards Human-Robot Co-Creative Collaboration Through Interactive Task Dialogue',
      zh: '通过交互式任务对话实现人机共创协作',
      de: 'Towards Human-Robot Co-Creative Collaboration Through Interactive Task Dialogue',
    },
    role: {
      en: 'Coauthor · HRI, LLMs, neuro-symbolic AI',
      zh: '合作者 · 人机交互、LLM、神经符号 AI',
      de: 'Koautorin · HRI, LLMs, neuro-symbolische KI',
    },
    summary: {
      en: 'A mixed-initiative human-robot collaboration study where a robot arm supports a creative cake-decoration task through interactive dialogue, suggestion modes, and task-specific reasoning.',
      zh: '一个混合主动的人机协作研究：机器人手臂通过交互对话、建议模式与任务推理支持创意蛋糕装饰任务。',
      de: 'Eine Mixed-Initiative-Studie, in der ein Roboterarm eine kreative Kuchendekorationsaufgabe durch Dialog, Vorschlagsmodi und aufgabenspezifische Begründungen unterstützt.',
    },
    question: {
      en: 'Can interactive task dialogue make a robot feel more useful as a creative collaborator in a physical design task?',
      zh: '在物理创意任务中，交互式任务对话是否能让机器人更像一个有帮助的共创伙伴？',
      de: 'Kann interaktiver Aufgabendialog einen Roboter in einer physischen Designaufgabe als hilfreicheren kreativen Partner erscheinen lassen?',
    },
    methods: {
      en: [
        'Integrated GPT-style language understanding with a symbolic constraint satisfaction layer and the DIARC robot architecture.',
        'Compared command-following, random suggestion, and preference-aware reasonable suggestion modes.',
        'Collected survey and behavioral measures around task experience, robot perception, suggestion acceptance, and creative self-efficacy.',
      ],
      zh: [
        '将 GPT 风格语言理解、符号约束求解层与 DIARC 机器人架构结合。',
        '比较命令执行、随机建议与偏好感知的合理建议三种模式。',
        '收集任务体验、机器人感知、建议接受行为与创意自我效能相关的问卷和行为指标。',
      ],
      de: [
        'Verknüpfte GPT-ähnliches Sprachverstehen mit symbolischer Constraint-Satisfaction und der DIARC-Roboterarchitektur.',
        'Verglich Befehlsausführung, zufällige Vorschläge und präferenzbewusste begründete Vorschläge.',
        'Erfasste Fragebogen- und Verhaltensmaße zu Aufgabenerlebnis, Roboterwahrnehmung, Vorschlagsannahme und kreativer Selbstwirksamkeit.',
      ],
    },
    results: {
      en: [
        'Pilot/user-study setting with Tufts participants and a robot-assisted cake-decoration task.',
        'Perceived agent creativity was an important factor for engagement.',
        'The page states the result carefully: the study did not show a significant overall effect on all satisfaction or creative self-efficacy measures.',
      ],
      zh: [
        '在 Tufts 参与者中进行机器人辅助蛋糕装饰任务的试点/用户研究。',
        '被感知的智能体创造性是影响参与度的重要因素。',
        '页面谨慎表述结果：研究并未在所有满意度或创意自我效能指标上得到显著整体效应。',
      ],
      de: [
        'Pilot-/User-Study mit Teilnehmenden aus Tufts und einer roboterunterstützten Kuchendekorationsaufgabe.',
        'Die wahrgenommene Kreativität des Agenten war ein wichtiger Faktor für Engagement.',
        'Die Seite formuliert vorsichtig: Die Studie zeigte keinen signifikanten Gesamteffekt auf alle Zufriedenheits- oder Kreativitäts-Selbstwirksamkeitsmaße.',
      ],
    },
    contribution: {
      en: 'This work positions Jingwen’s HRI research at the boundary between language, symbolic reasoning, physical robotics, and creative collaboration.',
      zh: '该工作将靖雯的人机交互研究定位在语言、符号推理、物理机器人与创意协作的交界处。',
      de: 'Diese Arbeit positioniert Jingwens HRI-Forschung an der Schnittstelle von Sprache, symbolischem Schließen, physischer Robotik und kreativer Zusammenarbeit.',
    },
    limitations: {
      en: ['Pilot scale and convenience participant population.', 'The robot was not always perceived as a creative agent, limiting creative engagement.'],
      zh: ['试点规模较小，参与者群体为便利抽样。', '机器人并不总是被视为创意主体，从而限制了共创参与。'],
      de: ['Pilotmaßstab und Convenience-Stichprobe.', 'Der Roboter wurde nicht immer als kreativer Agent wahrgenommen, was kreatives Engagement begrenzte.'],
    },
    image: '/media/projects/hri-robot-task-dialogue.jpg',
    tags: ['HRI', 'LLMs', 'DIARC', 'User Study', 'Mixed-Initiative Co-Creation'],
    links: [
      { labelKey: 'button.paper', href: '/papers/towards-human-robot-creative-collaboration.pdf' },
      { labelKey: 'button.official', href: 'https://doi.org/10.1007/978-981-96-3519-1_14' },
    ],
  },
  {
    slug: 'beethoven-next-note-prediction',
    category: 'music-ai',
    featured: true,
    date: 'Fall 2025',
    badge: {
      en: 'Fall 2025 · Music generation prototype',
      zh: '2025 秋季 · 音乐生成原型',
      de: 'Herbst 2025 · Musikgenerierungsprototyp',
    },
    title: {
      en: 'Beethoven-Style Music Generation via Motif Modeling and Transformers',
      zh: '基于动机建模与 Transformer 的贝多芬风格音乐生成',
      de: 'Beethoven-Style Music Generation via Motif Modeling and Transformers',
    },
    role: {
      en: 'Music AI project · Polynomial motifs + Transformers',
      zh: '音乐 AI 项目 · 多项式动机 + Transformer',
      de: 'Musik-KI-Projekt · Polynom-Motive + Transformer',
    },
    summary: {
      en: 'A motif-based generative system that represents Beethoven fragments as polynomial melodic curves, clusters motifs, and trains motif-specific pitch, duration, and transition models.',
      zh: '一个基于动机的生成系统：将贝多芬片段表示为多项式旋律曲线，聚类动机，并训练动机专属的音高、时值和转移模型。',
      de: 'Ein motivbasiertes generatives System, das Beethoven-Fragmente als polynomiale Melodiekurven darstellt, Motive clustert und motivspezifische Modelle für Tonhöhe, Dauer und Übergänge trainiert.',
    },
    question: {
      en: 'Can a model generate longer Beethoven-like phrases by first choosing motif structure and then generating notes inside each motif?',
      zh: '模型能否先选择动机结构，再在动机内部生成音符，从而生成更接近贝多芬风格的长片段？',
      de: 'Kann ein Modell längere beethovenähnliche Phrasen erzeugen, indem es zuerst die Motivstruktur wählt und dann Noten innerhalb jedes Motivs generiert?',
    },
    methods: {
      en: [
        'Converted Beethoven MIDI into note-event CSV data and selected a monophonic melody line.',
        'Represented fragments with time-normalized, pitch-shift-normalized polynomial curves and L2 inner-product similarity.',
        'Trained motif-specific Transformer models for next pitch and duration, plus a motif transition model for phrase continuation.',
      ],
      zh: [
        '将贝多芬 MIDI 转换为音符事件 CSV，并选择单声部旋律线。',
        '用时间归一化、音高平移归一化的多项式曲线和 L2 内积相似度表示片段。',
        '训练动机专属的下一音高、时值 Transformer 模型，并训练动机转移模型用于乐句延续。',
      ],
      de: [
        'Konvertierte Beethoven-MIDI in Note-Event-CSV-Daten und wählte eine monophone Melodielinie.',
        'Repräsentierte Fragmente durch zeitnormalisierte, transpositionsinvariante Polynomkurven und L2-Innenproduktsähnlichkeit.',
        'Trainierte motivspezifische Transformer für nächste Tonhöhe und Dauer sowie ein Motivübergangsmodell für Phrasenfortsetzung.',
      ],
    },
    results: {
      en: [
        '0.95 motif assignment validation accuracy, 0.81 next-pitch accuracy, 0.89 next-motif transition accuracy, and 0.14 beat duration MAE.',
        'A small human evaluation rated one generated piece 6.67/10 for Beethoven similarity.',
        'The project honestly records that the polynomial version was not stable enough and motivated the later geometry-routed work.',
      ],
      zh: [
        '动机分配验证准确率 0.95，下一音高准确率 0.81，下一动机转移准确率 0.89，时值 MAE 为 0.14 拍。',
        '小规模人工评估中，其中一段生成作品的贝多芬相似度评分为 6.67/10。',
        '项目诚实记录了多项式版本稳定性不足，并由此推动后续的几何路由研究。',
      ],
      de: [
        '0,95 Validierungsgenauigkeit für Motivzuweisung, 0,81 für nächste Tonhöhe, 0,89 für nächste Motivübergänge und 0,14 Beat-Dauer-MAE.',
        'Eine kleine menschliche Bewertung gab einem generierten Stück 6,67/10 für Beethoven-Ähnlichkeit.',
        'Das Projekt hält ehrlich fest, dass die Polynomversion nicht stabil genug war und die spätere geometry-routed Arbeit motivierte.',
      ],
    },
    contribution: {
      en: 'This prototype became the bridge from music generation to interpretable geometric motif modeling.',
      zh: '这个原型成为从音乐生成走向可解释几何动机建模的桥梁。',
      de: 'Dieser Prototyp wurde zur Brücke von Musikgenerierung zu interpretierbarer geometrischer Motivmodellierung.',
    },
    limitations: {
      en: ['Generation quality was inconsistent.', 'Some motif classes were too rare for stable note-level learning.', 'The monophonic representation loses harmony, dynamics, and texture.'],
      zh: ['生成质量不稳定。', '部分动机类别样本太少，难以稳定学习音符级模型。', '单声部表示会丢失和声、力度与织体。'],
      de: ['Die Generierungsqualität war inkonsistent.', 'Einige Motivklassen waren zu selten für stabiles Notenlernen.', 'Die monophone Darstellung verliert Harmonie, Dynamik und Textur.'],
    },
    image: '/media/projects/next-note-generated-score.png',
    tags: ['Music AI', 'Transformers', 'Polynomial Motifs', 'PyTorch', 'MIDI'],
    metrics: [
      { value: '0.95', label: { en: 'motif assignment', zh: '动机分配', de: 'Motivzuweisung' } },
      { value: '0.81', label: { en: 'next-pitch accuracy', zh: '下一音高准确率', de: 'Nächste-Tonhöhe-Genauigkeit' } },
      { value: '0.89', label: { en: 'next-motif accuracy', zh: '下一动机准确率', de: 'Nächstes-Motiv-Genauigkeit' } },
      { value: '0.14', label: { en: 'duration MAE', zh: '时值 MAE', de: 'Dauer-MAE' } },
    ],
    links: [{ labelKey: 'button.paper', href: '/papers/next-note-prediction-beethoven-style.pdf' }],
  },
  {
    slug: 'humanitarian-early-warning-graph-diffusion',
    category: 'current',
    date: '2026 · Ongoing',
    badge: { en: 'Ongoing · Humanitarian AI', zh: '进行中 · 人道主义 AI', de: 'Laufend · Humanitäre KI' },
    title: { en: 'Humanitarian Early Warning via Spectral Graph Diffusion', zh: '基于谱图扩散的人道主义早期预警', de: 'Humanitarian Early Warning via Spectral Graph Diffusion' },
    role: { en: 'Ongoing project · Spectral graph theory + calibrated risk forecasting', zh: '进行中项目 · 谱图理论 + 校准风险预测', de: 'Laufendes Projekt · Spektrale Graphentheorie + kalibrierte Risikoprognose' },
    summary: { en: 'A mathematically grounded spatiotemporal early-warning system for humanitarian civilian-impact forecasting using graph diffusion and sparse convex inverse problems.', zh: '一个具有数学基础的时空早期预警系统，用图扩散与稀疏凸逆问题预测人道主义平民影响风险。', de: 'Ein mathematisch fundiertes raumzeitliches Frühwarnsystem für zivile humanitäre Auswirkungen mit Graphdiffusion und sparsamen konvexen inversen Problemen.' },
    question: { en: 'How can city-level incident risk be modeled with spatial smoothness, time lag, and calibrated uncertainty?', zh: '如何用空间平滑、时间滞后与校准不确定性来建模城市级事件风险？', de: 'Wie lässt sich städtisches Ereignisrisiko mit räumlicher Glätte, Zeitverzug und kalibrierter Unsicherheit modellieren?' },
    methods: { en: ['Model city-level risk on a graph with Laplacian regularization.', 'Use time-lag features to capture temporal dynamics.', 'Evaluate with calibrated probabilistic metrics rather than only accuracy.'], zh: ['用带拉普拉斯正则的图模型建模城市级风险。', '使用时间滞后特征捕捉动态变化。', '用校准概率指标评估，而不仅是准确率。'], de: ['Modelliert städtisches Risiko auf einem Graphen mit Laplace-Regularisierung.', 'Nutzt Zeitverzugsfeatures zur Erfassung zeitlicher Dynamik.', 'Bewertet mit kalibrierten probabilistischen Metriken statt nur Accuracy.'] },
    results: { en: ['Currently framed as an ongoing research direction.', 'Designed to connect mathematical ML with socially meaningful forecasting.'], zh: ['目前定位为进行中的研究方向。', '旨在连接数学化机器学习与具有社会意义的预测任务。'], de: ['Derzeit als laufende Forschungsrichtung angelegt.', 'Zielt darauf, mathematisches ML mit gesellschaftlich sinnvoller Prognose zu verbinden.'] },
    contribution: { en: 'This project broadens the portfolio from music and HRI to graph-based ML for high-impact forecasting.', zh: '该项目将作品集从音乐与 HRI 扩展到面向高影响预测的图机器学习。', de: 'Dieses Projekt erweitert das Portfolio von Musik und HRI zu graphbasiertem ML für wirkungsvolle Prognosen.' },
    limitations: { en: ['Ongoing: results should be updated only after evaluation is complete.'], zh: ['进行中：应在评估完成后再更新结果。'], de: ['Laufend: Ergebnisse sollten erst nach abgeschlossener Evaluation aktualisiert werden.'] },
    image: '/media/projects/humanitarian-graph-diffusion.png',
    tags: ['Graph Theory', 'Convex Optimization', 'PyTorch', 'Risk Forecasting', 'Calibration'],
    links: [],
  },
  {
    slug: 'heart-disease-prediction-system',
    category: 'applied-ml',
    date: '2024',
    badge: { en: 'Applied ML · Clinical dataset', zh: '应用机器学习 · 临床数据集', de: 'Angewandtes ML · Klinischer Datensatz' },
    title: { en: 'Heart Disease Prediction System', zh: '心脏病预测系统', de: 'Heart Disease Prediction System' },
    role: { en: 'Applied ML project · Model comparison and evaluation', zh: '应用 ML 项目 · 模型比较与评估', de: 'Angewandtes ML-Projekt · Modellvergleich und Evaluation' },
    summary: { en: 'A supervised learning pipeline comparing KNN, SVM, Logistic Regression, and Random Forest on a heart-disease dataset.', zh: '一个监督学习流程：在心脏病数据集上比较 KNN、SVM、逻辑回归与随机森林。', de: 'Eine überwachte Lernpipeline, die KNN, SVM, logistische Regression und Random Forest auf einem Herzkrankheitsdatensatz vergleicht.' },
    question: { en: 'Which classical ML methods best capture nonlinear clinical feature relationships for heart disease prediction?', zh: '哪些经典机器学习方法能更好捕捉心脏病预测中的非线性临床特征关系？', de: 'Welche klassischen ML-Methoden erfassen nichtlineare klinische Feature-Beziehungen für Herzkrankheitsvorhersage am besten?' },
    methods: { en: ['Built a complete preprocessing and evaluation pipeline with standardization, train-test split, cross-validation, and metrics.', 'Compared KNN, SVM, Logistic Regression, and Random Forest.', 'Used PCA for dimensionality analysis and evaluated Accuracy, Precision, Recall, F1-score, and ROC behavior.'], zh: ['构建完整预处理与评估流程，包括标准化、训练测试划分、交叉验证与指标评估。', '比较 KNN、SVM、逻辑回归与随机森林。', '使用 PCA 做维度分析，并评估 Accuracy、Precision、Recall、F1-score 与 ROC 表现。'], de: ['Erstellte eine vollständige Preprocessing- und Evaluationspipeline mit Standardisierung, Train-Test-Split, Cross-Validation und Metriken.', 'Verglich KNN, SVM, logistische Regression und Random Forest.', 'Nutzte PCA für Dimensionsanalyse und bewertete Accuracy, Precision, Recall, F1-Score und ROC-Verhalten.'] },
    results: { en: ['KNN reached 98.5% accuracy; Logistic Regression reached 83.9% accuracy.', 'SVM and Random Forest reached 100% accuracy in the reported experiment and captured nonlinear relationships well.'], zh: ['KNN 达到 98.5% 准确率；逻辑回归达到 83.9% 准确率。', 'SVM 与随机森林在报告实验中达到 100% 准确率，并较好捕捉非线性关系。'], de: ['KNN erreichte 98,5 % Genauigkeit; logistische Regression erreichte 83,9 %.', 'SVM und Random Forest erreichten im berichteten Experiment 100 % und erfassten nichtlineare Beziehungen gut.'] },
    contribution: { en: 'This project shows applied ML pipeline discipline: preprocessing, model selection, tuning, and transparent metric reporting.', zh: '该项目展示了应用 ML 流程能力：预处理、模型选择、调参和透明指标汇报。', de: 'Dieses Projekt zeigt saubere angewandte ML-Pipeline-Arbeit: Preprocessing, Modellauswahl, Tuning und transparente Metrikberichterstattung.' },
    limitations: { en: ['High accuracy should be interpreted cautiously because clinical prediction requires external validation and careful data leakage checks.'], zh: ['高准确率需谨慎解读，因为临床预测需要外部验证，并严格检查数据泄漏。'], de: ['Hohe Genauigkeit sollte vorsichtig interpretiert werden, da klinische Vorhersage externe Validierung und sorgfältige Leakage-Prüfung erfordert.'] },
    image: '/media/projects/heart-disease-model-card.png',
    tags: ['Scikit-Learn', 'KNN', 'SVM', 'Logistic Regression', 'Random Forest', 'PCA'],
    links: [{ labelKey: 'button.github', href: 'https://github.com/jingwenfeng/heart_disease_model' }],
  },
  {
    slug: 'pancake-sorting-ai-search',
    category: 'cs-archive',
    date: 'Legacy project',
    badge: { en: 'Archive · AI search', zh: '旧项目 · AI 搜索', de: 'Archiv · KI-Suche' },
    title: { en: 'Pancake Sorting Algorithm', zh: '煎饼排序算法', de: 'Pancake Sorting Algorithm' },
    role: { en: 'AI coursework archive · A* and Uniform Cost Search', zh: 'AI 课程旧项目 · A* 与一致代价搜索', de: 'KI-Kursarchiv · A* und Uniform-Cost Search' },
    summary: { en: 'A web-based pancake sorting simulation where search algorithms compute sorting steps for a stack of pancakes.', zh: '一个基于网页的煎饼排序模拟：搜索算法为一叠煎饼计算排序步骤。', de: 'Eine webbasierte Pancake-Sorting-Simulation, in der Suchalgorithmen Sortierschritte für einen Pfannkuchenstapel berechnen.' },
    question: { en: 'How can classical AI search strategies solve a constrained sorting problem?', zh: '经典 AI 搜索策略如何解决受约束的排序问题？', de: 'Wie können klassische KI-Suchstrategien ein eingeschränktes Sortierproblem lösen?' },
    methods: { en: ['Implemented A* search and Uniform Cost Search.', 'Built a small Flask interface for input, description, and results pages.', 'Kept as an archive project to show earlier algorithmic foundations.'], zh: ['实现 A* 搜索与一致代价搜索。', '构建小型 Flask 界面，用于输入、说明与结果页面。', '作为旧项目保留，用来展示早期算法基础。'], de: ['Implementierte A*-Suche und Uniform-Cost Search.', 'Erstellte eine kleine Flask-Oberfläche für Eingabe, Beschreibung und Ergebnisse.', 'Als Archivprojekt behalten, um frühere algorithmische Grundlagen zu zeigen.'] },
    results: { en: ['Original source code is included in the site archive as a downloadable ZIP.'], zh: ['原始源代码已作为可下载 ZIP 保存在网站归档中。'], de: ['Der ursprüngliche Quellcode ist als herunterladbares ZIP im Seitenarchiv enthalten.'] },
    contribution: { en: 'This project belongs on the Projects page as an archive item, not on the homepage.', zh: '该项目适合作为旧项目放在 Projects 页面，而不是主页。', de: 'Dieses Projekt gehört als Archivpunkt auf die Projects-Seite, nicht auf die Homepage.' },
    limitations: { en: ['Legacy coursework project; not positioned as current research.'], zh: ['旧课程项目；不作为当前研究展示。'], de: ['Legacy-Kursprojekt; nicht als aktuelle Forschung positioniert.'] },
    image: '/media/projects/humanitarian-graph-diffusion.png',
    tags: ['Python', 'Flask', 'A* Search', 'Uniform Cost Search'],
    links: [{ labelKey: 'button.sourceZip', href: '/archive/code/pancake-algorithm-source.zip' }, { labelKey: 'button.legacyDemo', href: 'http://jingwencutee.pythonanywhere.com' }],
  },
  {
    slug: 'rsa-encryption-java', category: 'cs-archive', date: 'Legacy project',
    badge: { en: 'Archive · Computer science', zh: '旧项目 · 计算机科学', de: 'Archiv · Informatik' },
    title: { en: 'RSA Encryption System', zh: 'RSA 加密系统', de: 'RSA-Verschlüsselungssystem' },
    role: { en: 'Java implementation · public-key cryptography', zh: 'Java 实现 · 公钥密码学', de: 'Java-Implementierung · Public-Key-Kryptografie' },
    summary: { en: 'A Java implementation of RSA key generation, encryption, and decryption using modular exponentiation.', zh: '一个 Java RSA 实现，包含密钥生成、加密、解密与模幂运算。', de: 'Eine Java-Implementierung von RSA-Schlüsselerzeugung, Verschlüsselung und Entschlüsselung mit modularer Exponentiation.' },
    question: { en: 'How does modular arithmetic support public-key encryption?', zh: '模运算如何支撑公钥加密？', de: 'Wie unterstützt modulare Arithmetik Public-Key-Verschlüsselung?' },
    methods: { en: ['Prompted for prime numbers, generated key components, encoded messages numerically, and applied modular exponentiation.'], zh: ['输入素数，生成密钥组成部分，将消息数值编码，并应用模幂运算。'], de: ['Fragte Primzahlen ab, erzeugte Schlüsselkomponenten, kodierte Nachrichten numerisch und nutzte modulare Exponentiation.'] },
    results: { en: ['Downloadable original Java file is included for archive completeness.'], zh: ['原始 Java 文件已提供下载，便于完整归档。'], de: ['Die ursprüngliche Java-Datei ist zur Archivvollständigkeit herunterladbar.'] },
    contribution: { en: 'Shows early foundations in algorithms, number theory, and implementation.', zh: '展示算法、数论与实现方面的早期基础。', de: 'Zeigt frühe Grundlagen in Algorithmen, Zahlentheorie und Implementierung.' },
    limitations: { en: ['Educational implementation only; not production cryptography.'], zh: ['仅为教学实现，不用于生产级密码系统。'], de: ['Nur pädagogische Implementierung; keine produktive Kryptografie.'] },
    image: '/media/projects/heart-disease-model-card.png', tags: ['Java', 'RSA', 'Number Theory', 'Cryptography'], links: [{ labelKey: 'button.downloadJava', href: '/archive/code/RSA.java' }]
  },
  {
    slug: 'continued-fraction-approximation-java', category: 'math-archive', date: 'Legacy project',
    badge: { en: 'Archive · Mathematics', zh: '旧项目 · 数学', de: 'Archiv · Mathematik' },
    title: { en: 'Approximation by Continued Fractions', zh: '连分数近似', de: 'Approximation durch Kettenbrüche' },
    role: { en: 'Java mathematics utility', zh: 'Java 数学工具', de: 'Java-Mathematikwerkzeug' },
    summary: { en: 'A Java program that approximates irrational numbers using continued fraction expansion.', zh: '一个用连分数展开近似无理数的 Java 程序。', de: 'Ein Java-Programm, das irrationale Zahlen mit Kettenbruchentwicklung approximiert.' },
    question: { en: 'How can continued fractions produce increasingly accurate rational approximations?', zh: '连分数如何生成越来越精确的有理近似？', de: 'Wie erzeugen Kettenbrüche zunehmend genaue rationale Approximationen?' },
    methods: { en: ['Constructed continued fraction terms until a target tolerance was reached, then returned a numerator/denominator form.'], zh: ['不断构造连分数项直到达到目标误差，并返回分子/分母形式。'], de: ['Konstruierte Kettenbruchterme bis zu einer Zieltoleranz und gab Zähler/Nenner-Form zurück.'] },
    results: { en: ['Original Java file preserved as an archive download.'], zh: ['原始 Java 文件作为归档下载保存。'], de: ['Ursprüngliche Java-Datei als Archivdownload erhalten.'] },
    contribution: { en: 'Connects numerical approximation with number-theoretic representation.', zh: '连接数值近似与数论表示。', de: 'Verbindet numerische Approximation mit zahlentheoretischer Darstellung.' },
    limitations: { en: ['Legacy educational implementation.'], zh: ['旧教学实现。'], de: ['Pädagogische Legacy-Implementierung.'] },
    image: '/media/projects/beethoven-routed-errors.png', tags: ['Java', 'Number Theory', 'Approximation'], links: [{ labelKey: 'button.downloadJava', href: '/archive/code/Approx.java' }]
  },
  {
    slug: 'diophantine-equation-solver-java', category: 'math-archive', date: 'Legacy project',
    badge: { en: 'Archive · Mathematics', zh: '旧项目 · 数学', de: 'Archiv · Mathematik' },
    title: { en: 'Diophantine Equation Solver', zh: '丢番图方程求解器', de: 'Solver für diophantische Gleichungen' },
    role: { en: 'Java implementation · extended Euclidean algorithm', zh: 'Java 实现 · 扩展欧几里得算法', de: 'Java-Implementierung · Erweiterter euklidischer Algorithmus' },
    summary: { en: 'A Java solver for equations of the form ax + by = c using the extended Euclidean algorithm and Bézout coefficients.', zh: '一个 Java 程序，用扩展欧几里得算法与 Bézout 系数求解 ax + by = c 形式的方程。', de: 'Ein Java-Solver für Gleichungen der Form ax + by = c mit erweitertem euklidischem Algorithmus und Bézout-Koeffizienten.' },
    question: { en: 'When does a linear Diophantine equation have integer solutions?', zh: '线性丢番图方程何时存在整数解？', de: 'Wann besitzt eine lineare diophantische Gleichung ganzzahlige Lösungen?' },
    methods: { en: ['Computed gcd(a,b), checked divisibility of c, and returned solution coefficients when possible.'], zh: ['计算 gcd(a,b)，检查 c 的整除条件，并在可解时返回解系数。'], de: ['Berechnete gcd(a,b), prüfte Teilbarkeit von c und gab bei Lösbarkeit Koeffizienten zurück.'] },
    results: { en: ['Original Java source is available in the archive.'], zh: ['原始 Java 源码已放入归档。'], de: ['Der ursprüngliche Java-Quellcode ist im Archiv verfügbar.'] },
    contribution: { en: 'A compact number-theory implementation from earlier coursework.', zh: '一个来自早期课程的简洁数论实现。', de: 'Eine kompakte zahlentheoretische Implementierung aus früheren Kursen.' },
    limitations: { en: ['Educational archive project.'], zh: ['教学归档项目。'], de: ['Pädagogisches Archivprojekt.'] },
    image: '/media/projects/beethoven-routed-errors.png', tags: ['Java', 'Number Theory', 'Euclidean Algorithm'], links: [{ labelKey: 'button.downloadJava', href: '/archive/code/Diophantine.java' }]
  },
  {
    slug: 'modular-arithmetic-calculator-java', category: 'math-archive', date: 'Legacy project',
    badge: { en: 'Archive · Mathematics', zh: '旧项目 · 数学', de: 'Archiv · Mathematik' },
    title: { en: 'Modular Arithmetic Calculator', zh: '模运算计算器', de: 'Rechner für modulare Arithmetik' },
    role: { en: 'Java calculator · modular arithmetic', zh: 'Java 计算器 · 模运算', de: 'Java-Rechner · Modulare Arithmetik' },
    summary: { en: 'A Java calculator for arithmetic operations under a given modulus.', zh: '一个在给定模数下进行算术运算的 Java 计算器。', de: 'Ein Java-Rechner für arithmetische Operationen modulo einer gegebenen Zahl.' },
    question: { en: 'How can arithmetic operations be performed consistently under a modulus?', zh: '如何在模数下稳定执行算术运算？', de: 'Wie lassen sich arithmetische Operationen konsistent modulo einer Zahl ausführen?' },
    methods: { en: ['Prompted for two numbers, a modulus, and an operation; returned the modular result.'], zh: ['输入两个数、一个模数和一种运算，并返回模运算结果。'], de: ['Fragte zwei Zahlen, einen Modulus und eine Operation ab und gab das modulare Ergebnis zurück.'] },
    results: { en: ['Original Java source is available in the archive.'], zh: ['原始 Java 源码已放入归档。'], de: ['Der ursprüngliche Java-Quellcode ist im Archiv verfügbar.'] },
    contribution: { en: 'Shows early practice connecting number theory with small command-line utilities.', zh: '展示将数论与小型命令行工具结合的早期练习。', de: 'Zeigt frühe Praxis, Zahlentheorie mit kleinen Kommandozeilenwerkzeugen zu verbinden.' },
    limitations: { en: ['Educational archive project.'], zh: ['教学归档项目。'], de: ['Pädagogisches Archivprojekt.'] },
    image: '/media/projects/beethoven-routed-errors.png', tags: ['Java', 'Modular Arithmetic', 'Number Theory'], links: [{ labelKey: 'button.downloadJava', href: '/archive/code/Mods.java' }]
  },
  {
    slug: 'congruence-calculator-java', category: 'math-archive', date: 'Legacy project',
    badge: { en: 'Archive · Mathematics', zh: '旧项目 · 数学', de: 'Archiv · Mathematik' },
    title: { en: 'Congruence Calculator', zh: '同余计算器', de: 'Kongruenzrechner' },
    role: { en: 'Java utility · congruence modulo n', zh: 'Java 工具 · 模 n 同余', de: 'Java-Werkzeug · Kongruenz modulo n' },
    summary: { en: 'A simple Java program for computing the congruence of a number modulo a chosen modulus.', zh: '一个简单 Java 程序，用于计算给定数在指定模数下的同余结果。', de: 'Ein einfaches Java-Programm zur Berechnung der Kongruenz einer Zahl modulo eines gewählten Modulus.' },
    question: { en: 'How does the modulus operator express congruence classes?', zh: '模运算符如何表示同余类？', de: 'Wie beschreibt der Modulo-Operator Kongruenzklassen?' },
    methods: { en: ['Read a number and modulus from user input and returned the modular remainder.'], zh: ['从用户输入读取一个数和模数，并返回模余数。'], de: ['Las Zahl und Modulus aus Nutzereingabe und gab den modularen Rest zurück.'] },
    results: { en: ['Original Java source is available in the archive.'], zh: ['原始 Java 源码已放入归档。'], de: ['Der ursprüngliche Java-Quellcode ist im Archiv verfügbar.'] },
    contribution: { en: 'A small archive item showing foundational number theory in code.', zh: '一个展示基础数论代码化的小型归档项目。', de: 'Ein kleiner Archivpunkt, der grundlegende Zahlentheorie in Code zeigt.' },
    limitations: { en: ['Educational archive project.'], zh: ['教学归档项目。'], de: ['Pädagogisches Archivprojekt.'] },
    image: '/media/projects/beethoven-routed-errors.png', tags: ['Java', 'Congruence', 'Number Theory'], links: [{ labelKey: 'button.downloadJava', href: '/archive/code/Congruence.java' }]
  },
  {
    slug: 'abstract-algebra-notes', category: 'math-archive', date: 'Legacy notes',
    badge: { en: 'Archive · Math notes', zh: '旧资料 · 数学笔记', de: 'Archiv · Mathematiknotizen' },
    title: { en: 'Abstract Algebra Notes', zh: '抽象代数笔记', de: 'Notizen zur abstrakten Algebra' },
    role: { en: 'Personal course notes', zh: '个人课程笔记', de: 'Persönliche Kursnotizen' },
    summary: { en: 'A personal notes PDF covering foundational abstract algebra topics such as groups, rings, fields, ideals, homomorphisms, quotient structures, field extensions, and Galois theory.', zh: '一份个人笔记 PDF，涵盖群、环、域、理想、同态、商结构、域扩张与伽罗瓦理论等抽象代数基础主题。', de: 'Ein persönliches Notizen-PDF zu Grundlagen der abstrakten Algebra: Gruppen, Ringe, Körper, Ideale, Homomorphismen, Quotientenstrukturen, Körpererweiterungen und Galois-Theorie.' },
    question: { en: 'How can core algebraic structures be summarized clearly for future study?', zh: '如何清晰整理核心代数结构，方便后续学习？', de: 'Wie lassen sich zentrale algebraische Strukturen klar für späteres Lernen zusammenfassen?' },
    methods: { en: ['Compiled personal class notes into a structured PDF reference.'], zh: ['将课程个人笔记整理成结构化 PDF 参考资料。'], de: ['Fasste persönliche Kursnotizen zu einer strukturierten PDF-Referenz zusammen.'] },
    results: { en: ['The PDF is included in the site archive for completeness.'], zh: ['PDF 已作为完整归档包含在网站中。'], de: ['Das PDF ist zur Vollständigkeit im Seitenarchiv enthalten.'] },
    contribution: { en: 'Shows mathematical breadth beyond ML implementation.', zh: '展示机器学习实现之外的数学广度。', de: 'Zeigt mathematische Breite über ML-Implementierung hinaus.' },
    limitations: { en: ['Course notes, not a formal publication.'], zh: ['课程笔记，不是正式出版物。'], de: ['Kursnotizen, keine formale Publikation.'] },
    image: '/media/projects/beethoven-routed-errors.png', tags: ['Abstract Algebra', 'Groups', 'Rings', 'Fields'], links: [{ labelKey: 'button.downloadPdf', href: '/archive/papers/Abstract_Algebra.pdf' }]
  },
];

export const projectCategoryOrder: ProjectCategory[] = [
  'featured',
  'publications',
  'music-ai',
  'current',
  'applied-ml',
  'math-archive',
  'cs-archive',
];

export const projectCategoryLabels: Record<ProjectCategory, LocalizedString> = {
  featured: { en: 'Featured research', zh: '重点研究', de: 'Featured Research' },
  publications: { en: 'Publications', zh: '论文发表', de: 'Publikationen' },
  'music-ai': { en: 'Music AI', zh: '音乐 AI', de: 'Musik-KI' },
  current: { en: 'Current / ongoing', zh: '当前 / 进行中', de: 'Aktuell / laufend' },
  'applied-ml': { en: 'Applied ML', zh: '应用机器学习', de: 'Angewandtes ML' },
  'math-archive': { en: 'Mathematics archive', zh: '数学旧项目', de: 'Mathematik-Archiv' },
  'cs-archive': { en: 'Computer science archive', zh: '计算机科学旧项目', de: 'Informatik-Archiv' },
};
