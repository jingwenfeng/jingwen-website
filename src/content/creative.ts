export const creative = [
  {
    id: 'artwork',
    href: '/artwork',
    title: { en: 'Artwork', zh: '艺术作品', de: 'Kunstwerke' },
    caption: {
      en: 'A curated entry point for drawings, painting studies, architecture sketches, and AI-art experiments.',
      zh: '精选展示手绘、绘画练习、建筑速写与 AI 艺术实验。',
      de: 'Ein kuratierter Einstieg in Zeichnungen, Malstudien, Architekturskizzen und KI-Kunstexperimente.',
    },
    image: '/media/art/drawings/6.jpg',
  },
  {
    id: 'music',
    href: '/music',
    title: { en: 'Music', zh: '音乐', de: 'Musik' },
    caption: {
      en: 'Piano performances kept as a warm creative archive, separate from the research project library.',
      zh: '钢琴演奏作为温暖的创作档案保存，与研究项目页清晰分开。',
      de: 'Klavierperformances als warmes kreatives Archiv, klar getrennt von der Forschungsprojektbibliothek.',
    },
    image: '/media/music/piano-music-placeholder.jpg',
  },
  {
    id: 'personal',
    href: '/personal',
    title: { en: 'Personal', zh: '个人空间', de: 'Persönliches' },
    caption: {
      en: 'A gentle page for life context, international background, and Owen’s story — professional but human.',
      zh: '一个温柔的生活页面：国际经历、个人背景与 Owen 的故事，专业但有人情味。',
      de: 'Eine sanfte Seite für Lebenskontext, internationale Prägung und Owens Geschichte — professionell, aber menschlich.',
    },
    image: '/media/personal/owen/1.JPG',
  },
] as const;
