export const drawingGallery = [
  {
    src: '/media/art/drawings/1.jpg',
    title: { en: 'Cologne Church Study', zh: '科隆教堂习作', de: 'Studie einer Kölner Kirche' },
    caption: {
      en: 'A black-and-white acrylic architectural drawing inspired by Cologne’s historic church forms.',
      zh: '受科隆历史教堂建筑形态启发的黑白丙烯建筑绘画。',
      de: 'Eine schwarz-weiße Acryl-Architekturzeichnung, inspiriert von historischen Kirchenformen in Köln.',
    },
  },
  {
    src: '/media/art/drawings/2.jpg',
    title: { en: 'Bus Station Memory', zh: '车站记忆', de: 'Erinnerung an die Bushaltestelle' },
    caption: {
      en: 'A soft watercolor memory of the view near my high school in Germany.',
      zh: '一幅温柔的水彩记忆，记录德国高中附近车站外的风景。',
      de: 'Eine sanfte Aquarellerinnerung an den Blick nahe meiner Schule in Deutschland.',
    },
  },
  {
    src: '/media/art/drawings/3.jpg',
    title: { en: 'Aachen Cathedral Sketch', zh: '亚琛大教堂速写', de: 'Skizze des Aachener Doms' },
    caption: {
      en: 'A classroom sketch capturing Gothic architecture and the weight of historical space.',
      zh: '课堂速写，捕捉哥特式建筑与历史空间的重量感。',
      de: 'Eine Unterrichtsskizze, die gotische Architektur und die Schwere historischer Räume einfängt.',
    },
  },
  {
    src: '/media/art/drawings/4.jpg',
    title: { en: 'Shadow Drawing on Glass', zh: '玻璃光影线稿', de: 'Schattenzeichnung auf Glas' },
    caption: {
      en: 'A glass drawing whose shadow becomes a second, delicate drawing on the wall.',
      zh: '在玻璃上的线稿，影子在墙面形成第二幅细腻的作品。',
      de: 'Eine Glaszeichnung, deren Schatten zu einer zweiten, zarten Zeichnung an der Wand wird.',
    },
  },
  {
    src: '/media/art/drawings/5.jpg',
    title: { en: 'Hand Drawing', zh: '手上绘画', de: 'Zeichnung auf der Hand' },
    caption: {
      en: 'A playful, temporary piece about the body as a small living canvas.',
      zh: '一件俏皮而短暂的作品，把身体当作小小的流动画布。',
      de: 'Ein spielerisches, vergängliches Werk über den Körper als kleine lebendige Leinwand.',
    },
  },
  {
    src: '/media/art/drawings/6.jpg',
    title: { en: 'Cologne Cathedral Oil Study', zh: '科隆大教堂油画习作', de: 'Ölstudie des Kölner Doms' },
    caption: {
      en: 'An oil painting study of Cologne Cathedral with rich color, light, and architectural detail.',
      zh: '科隆大教堂油画习作，强调色彩、光影与建筑细节。',
      de: 'Eine Ölstudie des Kölner Doms mit kräftiger Farbe, Licht und architektonischem Detail.',
    },
  },
  {
    src: '/media/art/drawings/7.jpg',
    title: { en: 'Modern Architecture Ink Study', zh: '现代建筑钢笔习作', de: 'Tusche-Studie moderner Architektur' },
    caption: {
      en: 'An ink drawing exploring clean lines, modern structures, and urban observation.',
      zh: '一幅钢笔画，探索简洁线条、现代结构与城市观察。',
      de: 'Eine Tuschezeichnung über klare Linien, moderne Strukturen und urbane Beobachtung.',
    },
  },
  {
    src: '/media/art/drawings/8.jpg',
    title: { en: 'Jiangnan Watercolor', zh: '江南水彩', de: 'Jiangnan-Aquarell' },
    caption: {
      en: 'A Chinese-style watercolor inspired by the softness and atmosphere of Jiangnan.',
      zh: '受江南柔和气质与水乡氛围启发的中国风水彩。',
      de: 'Ein Aquarell im chinesischen Stil, inspiriert von der Sanftheit und Atmosphäre Jiangnans.',
    },
  },
  {
    src: '/media/art/drawings/9.jpg',
    title: { en: 'Offenburg Café Sketch', zh: '奥芬堡咖啡馆速写', de: 'Café-Skizze aus Offenburg' },
    caption: {
      en: 'A small urban sketch of a cozy café in Offenburg, Germany.',
      zh: '一幅德国奥芬堡温暖咖啡馆的小型城市速写。',
      de: 'Eine kleine urbane Skizze eines gemütlichen Cafés in Offenburg.',
    },
  },
] as const;

export const aiArtGallery = Array.from({ length: 12 }, (_, index) => ({
  src: `/media/art/ai/${index + 1}.png`,
  title: {
    en: `AI Art Study ${index + 1}`,
    zh: `AI 艺术习作 ${index + 1}`,
    de: `KI-Kunststudie ${index + 1}`,
  },
  caption: {
    en: 'A visual experiment exploring how machine imagination can extend human artistic direction.',
    zh: '一个视觉实验，探索机器想象力如何延展人的艺术方向。',
    de: 'Ein visuelles Experiment darüber, wie maschinelle Vorstellungskraft menschliche künstlerische Richtung erweitern kann.',
  },
}));

export const musicPerformances = [1, 2, 3, 4, 5, 6].map((number) => ({
  src: `/media/music/performances/piano-performance-${String(number).padStart(2, '0')}.mp4`,
  title: {
    en: `Piano Performance ${number}`,
    zh: `钢琴演奏 ${number}`,
    de: `Klavierperformance ${number}`,
  },
  caption: {
    en: number <= 2 ? 'Featured piano archive performance.' : 'Additional piano performance from the personal archive.',
    zh: number <= 2 ? '精选钢琴演奏档案。' : '个人档案中的更多钢琴演奏。',
    de: number <= 2 ? 'Ausgewählte Klavierperformance aus dem Archiv.' : 'Weitere Klavierperformance aus dem persönlichen Archiv.',
  },
}));

export const puppyImages = [1, 2, 3, 4, 5, 6, 7].map((number) => ({
  src: `/media/personal/owen/${number}.JPG`,
  alt: {
    en: `Owen photo ${number}`,
    zh: `Owen 照片 ${number}`,
    de: `Owen Foto ${number}`,
  },
}));

export const supportOptions = [
  { id: 'wechat', image: '/media/support/wechat-pay.jpg', title: 'WeChat Pay' },
  { id: 'alipay', image: '/media/support/alipay.jpg', title: 'Alipay' },
  { id: 'paypal', image: '/media/support/paypal.jpg', title: 'PayPal' },
] as const;
