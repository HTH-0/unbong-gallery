/* 전시실 구역. 작품의 sec 값이 여기 id 와 같으면 그 구역에 걸립니다. 순서대로 보여 줍니다. */
var SECTIONS = [
  { id: "ink",   no: "第一室", title: "수묵",       sub: "먹으로 그린 일곱 폭" },
  { id: "color", no: "第二室", title: "채색 사군자", sub: "매란국죽 네 폭" },
  { id: "flower",no: "第三室", title: "꽃",         sub: "모란과 장미" },
  { id: "hangul",no: "第四室", title: "글씨",       sub: "한글 붓글씨 두 점" }
];

/* 작품. 여기 글만 고치면 화면에 바로 반영됩니다. 비워 둔 칸("")은 화면에 나오지 않습니다.
   sym 은 한두 문장의 간단한 해설입니다.
   wide: true 는 가로로 긴 그림입니다. */
var WORKS = [
  {
    src:     "images/plum.jpg",
    no:      "一",
    name:    "매화",
    hanja:   "一枝梅動已催春",
    eum:     "일지매동이최춘",
    mean:    "매화 한 가지 피어나니 이미 봄을 재촉한다",
    sym:     "추위 속에서 가장 먼저 꽃을 피워, 예부터 고결함을 뜻합니다.",
    yr:      "丙申年",
    ce:      "2016년",
    season:  "이른 봄",
    setnote: "",
    sec:     "ink"
  },
  {
    src:     "images/peony.jpg",
    no:      "二",
    name:    "모란",
    hanja:   "綠葉紅朵錦繡成",
    eum:     "녹엽홍타금수성",
    mean:    "푸른 잎에 붉은 꽃송이, 비단에 수를 놓은 듯하다",
    sym:     "꽃 가운데 왕이라 불리며, 부귀를 뜻합니다.",
    yr:      "丙申年",
    ce:      "2016년",
    season:  "봄",
    setnote: "모란·연꽃·포도·소나무 네 폭이 사계(四季)를 이룹니다.",
    sec:     "ink"
  },
  {
    src:     "images/lotus.jpg",
    no:      "三",
    name:    "연꽃",
    hanja:   "一朵荷花滿院香",
    eum:     "일타하화만원향",
    mean:    "한 송이 연꽃이 뜰 가득 향기롭다",
    sym:     "진흙에서 자라도 더럽혀지지 않아, 맑고 깨끗함을 뜻합니다.",
    yr:      "丙申年",
    ce:      "2016년",
    season:  "여름",
    setnote: "모란·연꽃·포도·소나무 네 폭이 사계(四季)를 이룹니다.",
    sec:     "ink"
  },
  {
    src:     "images/grape.jpg",
    no:      "四",
    name:    "포도",
    hanja:   "草龍爭珠",
    eum:     "초룡쟁주",
    mean:    "풀 용이 구슬을 다툰다",
    sym:     "열매가 알알이 많이 달려 자손 번성을 뜻합니다. 화제는 덩굴을 용에, 열매를 구슬에 빗댄 말입니다.",
    yr:      "丙申年",
    ce:      "2016년",
    season:  "가을",
    setnote: "모란·연꽃·포도·소나무 네 폭이 사계(四季)를 이룹니다.",
    sec:     "ink"
  },
  {
    src:     "images/pine.jpg",
    no:      "五",
    name:    "소나무",
    hanja:   "松壽千年",
    eum:     "송수천년",
    mean:    "소나무의 수명은 천 년",
    sym:     "사철 푸르고 오래 살아, 장수를 뜻합니다.",
    yr:      "丙申年",
    ce:      "2016년",
    season:  "겨울",
    setnote: "모란·연꽃·포도·소나무 네 폭이 사계(四季)를 이룹니다.",
    sec:     "ink"
  },
  {
    src:     "images/bamboo1.jpg",
    no:      "六",
    name:    "대나무",
    hanja:   "淸風滿竹林",
    eum:     "청풍만죽림",
    mean:    "맑은 바람이 대숲에 가득하다",
    sym:     "곧게 자라고 사철 푸르러, 절개를 뜻합니다.",
    yr:      "乙未年",
    ce:      "2015년",
    season:  "사철",
    setnote: "",
    sec:     "ink"
  },
  {
    src:     "images/bamboo2.jpg",
    no:      "七",
    name:    "대나무",
    hanja:   "穿之雲山中 不改四時榮",
    eum:     "천지운산중 불개사시영",
    mean:    "구름 낀 산속을 뚫고 솟아, 사철 그 무성함을 바꾸지 않는다",
    sym:     "곧게 자라고 사철 푸르러, 절개를 뜻합니다.",
    yr:      "丙申年",
    ce:      "2016년",
    season:  "사철",
    setnote: "",
    sec:     "ink"
  },
  {
    src:     "images/color-plum.jpg",
    no:      "八",
    name:    "홍매",
    hanja:   "梅花一枝江畔橫",
    eum:     "매화일지강반횡",
    mean:    "매화 한 가지가 강가에 비껴 있다",
    sym:     "추위 속에서 가장 먼저 꽃을 피워, 예부터 고결함을 뜻합니다.",
    yr:      "丙申年",
    ce:      "2016년",
    season:  "이른 봄",
    setnote: "매화·난초·국화·대나무, 채색 사군자 네 폭입니다.",
    sec:     "color"
  },
  {
    src:     "images/color-orchid.jpg",
    no:      "九",
    name:    "난초",
    hanja:   "一朶已生歷千秋",
    eum:     "일타이생역천추",
    mean:    "한 송이 피어나 천 년의 세월을 지난다",
    sym:     "깊은 골짜기에서도 은은한 향을 내어, 군자의 덕을 뜻합니다.",
    yr:      "丙申年",
    ce:      "2016년",
    season:  "봄",
    setnote: "매화·난초·국화·대나무, 채색 사군자 네 폭입니다.",
    sec:     "color"
  },
  {
    src:     "images/color-chrysanthemum.jpg",
    no:      "十",
    name:    "국화",
    hanja:   "小園黃白九秋來",
    eum:     "소원황백구추래",
    mean:    "작은 뜰에 노랗고 흰 국화 피니 깊은 가을이 왔다",
    sym:     "서리 내린 늦가을에 피어, 꿋꿋함을 뜻합니다.",
    yr:      "丙申年",
    ce:      "2016년",
    season:  "가을",
    setnote: "매화·난초·국화·대나무, 채색 사군자 네 폭입니다.",
    sec:     "color"
  },
  {
    src:     "images/color-bamboo.jpg",
    no:      "十一",
    name:    "대나무",
    hanja:   "穿之雲山中 不改四時榮",
    eum:     "천지운산중 불개사시영",
    mean:    "구름 낀 산속을 뚫고 솟아, 사철 그 무성함을 바꾸지 않는다",
    sym:     "곧게 자라고 사철 푸르러, 절개를 뜻합니다.",
    yr:      "丙申年",
    ce:      "2016년",
    season:  "사철",
    setnote: "매화·난초·국화·대나무, 채색 사군자 네 폭입니다.",
    sec:     "color"
  },
  {
    src:     "images/color-peony-frame.jpg",
    no:      "十二",
    name:    "모란",
    hanja:   "春來",
    eum:     "춘래",
    mean:    "봄이 왔다",
    sym:     "꽃 가운데 왕이라 불리며, 부귀를 뜻합니다.",
    yr:      "",
    ce:      "",
    season:  "봄",
    setnote: "",
    sec:     "flower"
  },
  {
    src:     "images/color-rose.jpg",
    no:      "十三",
    name:    "장미",
    hanja:   "",
    eum:     "",
    mean:    "",
    sym:     "꽃이 핀 덩굴장미 줄기를 가로로 길게 담은 채색화입니다.",
    yr:      "",
    ce:      "",
    season:  "",
    setnote: "",
    sec:     "flower",
    wide:    true
  },
  {
    src:     "images/hangul-spring.jpg",
    no:      "十四",
    name:    "봄이 그리워",
    hanja:   "",
    eum:     "",
    mean:    "하루 종일 봄을 찾아다녀도 찾지 못하고 돌아오니, 매화 가지 위에 봄이 이미 와 있었다.",
    sym:     "옛 한시 「심춘(尋春)」을 우리말로 옮겨 붓으로 쓴 글씨입니다.",
    yr:      "",
    ce:      "",
    season:  "",
    setnote: "",
    sec:     "hangul"
  },
  {
    src:     "images/hangul-nageune.jpg",
    no:      "十五",
    name:    "나그네",
    hanja:   "",
    eum:     "",
    mean:    "",
    sym:     "박목월의 시 「나그네」를 붓으로 옮겨 쓴 글씨입니다.",
    yr:      "",
    ce:      "",
    season:  "",
    setnote: "",
    sec:     "hangul"
  }
];

/* 자동으로 넘겨 보기의 마지막 장면. 가족이 드리는 말로 고쳐 쓰세요. */
var ENDING = {
  title: "구순을 진심으로 축하드립니다",
  msg:   ["늘 곁에서 지켜봐 주셔서 감사합니다.", "오래오래 건강하게 붓을 잡아 주세요."],
  from:  "자녀 · 손주 일동"
};
