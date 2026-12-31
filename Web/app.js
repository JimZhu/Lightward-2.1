function commonsImage(file, width = 900) {
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${width}`;
}

const spots = [
  {
    id: "yosemite-tunnel-view",
    name: "Tunnel View",
    region: "Yosemite, California",
    country: "United States",
    lat: 37.7159,
    lng: -119.6775,
    category: "landscape",
    status: "开放",
    updated: "2026-05-08",
    photoDate: "2026-04-28",
    bestTime: "日落前 45 分钟",
    difficulty: "轻松",
    crowd: "高",
    lens: "24-70mm",
    image: commonsImage("Tunnel View 5, Yosemite Valley, Yosemite NP - Diliff.jpg"),
    imageSource: "https://commons.wikimedia.org/wiki/File:Tunnel_View_5,_Yosemite_Valley,_Yosemite_NP_-_Diliff.jpg",
    imageCredit: "Diliff / Wikimedia Commons",
    video: "https://www.youtube.com/results?search_query=Yosemite+Tunnel+View+photography",
    summary: "经典山谷构图位，停车区旁即可取景。雨后云雾更有层次，长焦可以压缩 El Capitan 与 Half Dome 的关系。",
    tags: ["山谷", "日落", "停车近"],
    comments: [
      { user: "Mika", date: "2026-04-28", text: "傍晚车位紧张，建议提前 60 分钟到。广角容易拍到护栏，35mm 更稳。" },
      { user: "Noah", date: "2026-04-12", text: "雪线还在，云层移动很快，ND 不一定需要。" },
    ],
  },
  {
    id: "big-sur-bixby",
    name: "Bixby Creek Bridge",
    region: "Big Sur, California",
    country: "United States",
    lat: 36.3715,
    lng: -121.9018,
    category: "coast",
    status: "开放",
    updated: "2026-05-05",
    photoDate: "2026-05-02",
    bestTime: "清晨雾散前",
    difficulty: "轻松",
    crowd: "中",
    lens: "35mm / 70mm",
    image: commonsImage("Bixby Creek Bridge May 2011 panorama.jpg"),
    imageSource: "https://commons.wikimedia.org/wiki/File:Bixby_Creek_Bridge_May_2011_panorama.jpg",
    imageCredit: "King of Hearts / Wikimedia Commons",
    video: "https://www.youtube.com/results?search_query=Bixby+Creek+Bridge+photography",
    summary: "桥身、海岸线和雾气都能成为主体。路肩空间有限，适合快速堪景，不适合长时间架机。",
    tags: ["海岸", "桥", "晨雾"],
    comments: [
      { user: "Iris", date: "2026-05-02", text: "上午 8 点左右雾刚好卡在山脊，逆光不重。" },
      { user: "Ken", date: "2026-04-19", text: "周末车多，三脚架不要摆到路边。" },
    ],
  },
  {
    id: "dumbo-manhattan-bridge",
    name: "DUMBO Bridge Frame",
    region: "Brooklyn, New York",
    country: "United States",
    lat: 40.7033,
    lng: -73.9896,
    category: "urban",
    status: "开放",
    updated: "2026-05-11",
    photoDate: "2024-11-23",
    bestTime: "日出后 30 分钟",
    difficulty: "轻松",
    crowd: "高",
    lens: "50mm / 85mm",
    image: commonsImage("Manhatten Bridge - taken from Washington Street.jpg"),
    imageSource: "https://commons.wikimedia.org/wiki/File:Manhatten_Bridge_-_taken_from_Washington_Street.jpg",
    imageCredit: "David Kernan / Wikimedia Commons",
    video: "https://www.youtube.com/results?search_query=DUMBO+Manhattan+Bridge+photo+spot",
    summary: "曼哈顿桥被街道框住的标准城市机位。人流很早就上来，低角度可以避开部分游客。",
    tags: ["城市", "街拍", "桥洞"],
    comments: [
      { user: "Alex", date: "2026-05-10", text: "早上 7 点后游客明显增多，建议 6:30 前完成主构图。" },
      { user: "June", date: "2026-04-30", text: "85mm 可以把帝国大厦压进桥洞里。" },
    ],
  },
  {
    id: "monument-valley-forrest",
    name: "Forrest Gump Point",
    region: "Monument Valley, Utah",
    country: "United States",
    lat: 37.1014,
    lng: -109.9905,
    category: "desert",
    status: "开放",
    updated: "2026-05-01",
    photoDate: "2023-04-30",
    bestTime: "日出",
    difficulty: "中等",
    crowd: "中",
    lens: "70-200mm",
    image: commonsImage("Forrest Gump Highway Monument Valley.jpg"),
    imageSource: "https://commons.wikimedia.org/wiki/File:Forrest_Gump_Highway_Monument_Valley.jpg",
    imageCredit: "Awinda / Wikimedia Commons",
    video: "https://www.youtube.com/results?search_query=Forrest+Gump+Point+photography",
    summary: "公路纵深和远处孤丘适合长焦压缩。拍摄时需要留意车辆，机位应保持在安全路肩。",
    tags: ["公路", "荒漠", "长焦"],
    comments: [
      { user: "Tao", date: "2026-04-20", text: "空气通透度不错，200mm 可以把山体压得很近。" },
      { user: "Lena", date: "2026-04-03", text: "风很大，轻三脚架会晃。" },
    ],
  },
  {
    id: "moraine-lake-rockpile",
    name: "Moraine Lake Rockpile",
    region: "Banff, Alberta",
    country: "Canada",
    lat: 51.3217,
    lng: -116.186,
    category: "landscape",
    status: "季节开放",
    updated: "2026-05-12",
    photoDate: "2009-08-18",
    bestTime: "日出蓝调",
    difficulty: "中等",
    crowd: "高",
    lens: "16-35mm",
    image: commonsImage("Moraine Lake.jpg"),
    imageSource: "https://commons.wikimedia.org/wiki/File:Moraine_Lake.jpg",
    imageCredit: "Mike Boehmer / Wikimedia Commons",
    video: "https://www.youtube.com/results?search_query=Moraine+Lake+Rockpile+photography",
    summary: "湖面颜色和十峰倒影是主角。道路季节性限制较多，出发前要确认接驳车和开放时间。",
    tags: ["湖泊", "雪山", "季节"],
    comments: [
      { user: "Evan", date: "2025-09-21", text: "湖水颜色非常好，日出后 20 分钟山尖开始吃光。" },
      { user: "Sora", date: "2025-09-18", text: "接驳车最早班很抢手，建议提前预订。" },
    ],
  },
  {
    id: "vancouver-gastown-clock",
    name: "Gastown Steam Clock",
    region: "Vancouver, British Columbia",
    country: "Canada",
    lat: 49.2844,
    lng: -123.1089,
    category: "urban",
    status: "开放",
    updated: "2026-05-14",
    photoDate: "2012-03-17",
    bestTime: "雨后夜景",
    difficulty: "轻松",
    crowd: "中",
    lens: "35mm",
    image: commonsImage("Gastown Steam Clock.jpg"),
    imageSource: "https://commons.wikimedia.org/wiki/File:Gastown_Steam_Clock.jpg",
    imageCredit: "Abhinaba Basu / Wikimedia Commons",
    video: "https://www.youtube.com/results?search_query=Gastown+Steam+Clock+photography",
    summary: "蒸汽钟、湿润街面和暖色橱窗适合做城市夜景。雨后反光比晴天更有画面。",
    tags: ["夜景", "街拍", "雨后"],
    comments: [
      { user: "Nina", date: "2026-05-13", text: "晚上 9 点后人少很多，蒸汽大约每 15 分钟一次。" },
      { user: "Theo", date: "2026-05-02", text: "路灯偏暖，白平衡可以锁在 4300K 左右。" },
    ],
  },
  {
    id: "toronto-polson-pier",
    name: "Polson Pier Skyline",
    region: "Toronto, Ontario",
    country: "Canada",
    lat: 43.6414,
    lng: -79.3546,
    category: "urban",
    status: "开放",
    updated: "2026-05-09",
    photoDate: "2011-02-19",
    bestTime: "蓝调时刻",
    difficulty: "轻松",
    crowd: "低",
    lens: "70-200mm",
    image: commonsImage("Toronto Skyline from Polson Pier (5461949752).jpg"),
    imageSource: "https://commons.wikimedia.org/wiki/File:Toronto_Skyline_from_Polson_Pier_(5461949752).jpg",
    imageCredit: "Allen McGregor / Wikimedia Commons",
    video: "https://www.youtube.com/results?search_query=Polson+Pier+Toronto+skyline+photography",
    summary: "隔水拍城市天际线，长焦能让 CN Tower 和楼群更紧凑。风大时水面倒影会明显变碎。",
    tags: ["天际线", "蓝调", "长焦"],
    comments: [
      { user: "Chris", date: "2026-05-07", text: "蓝调持续大约 25 分钟，湖边风很冷。" },
      { user: "Mei", date: "2026-04-29", text: "70mm 已经够用，200mm 适合切局部楼群。" },
    ],
  },
  {
    id: "biblioteca-vasconcelos",
    name: "Biblioteca Vasconcelos",
    region: "Mexico City",
    country: "Mexico",
    lat: 19.4473,
    lng: -99.1505,
    category: "urban",
    status: "开放",
    updated: "2026-05-15",
    photoDate: "2014-04-15",
    bestTime: "工作日上午",
    difficulty: "轻松",
    crowd: "中",
    lens: "16-35mm",
    image: commonsImage("Estantería de la Biblioteca Vasconcelos.jpg"),
    imageSource: "https://commons.wikimedia.org/wiki/File:Estanter%C3%ADa_de_la_Biblioteca_Vasconcelos.jpg",
    imageCredit: "Jorge Mendoza / Wikimedia Commons",
    video: "https://www.youtube.com/results?search_query=Biblioteca+Vasconcelos+photography",
    summary: "书架结构线条非常强，适合广角和中轴构图。室内光比不大，但要注意不要影响读者。",
    tags: ["建筑", "室内", "线条"],
    comments: [
      { user: "Ana", date: "2026-05-11", text: "上午人少，三层中间平台构图最稳。" },
      { user: "Luis", date: "2026-04-26", text: "安保允许手持拍摄，商拍需要提前沟通。" },
    ],
  },
  {
    id: "hierve-el-agua",
    name: "Hierve el Agua",
    region: "Oaxaca",
    country: "Mexico",
    lat: 16.8655,
    lng: -96.2773,
    category: "landscape",
    status: "开放",
    updated: "2026-05-06",
    photoDate: "2019-06-19",
    bestTime: "日出后 1 小时",
    difficulty: "中等",
    crowd: "中",
    lens: "24-70mm",
    image: commonsImage("Hierve el Agua.jpg"),
    imageSource: "https://commons.wikimedia.org/wiki/File:Hierve_el_Agua.jpg",
    imageCredit: "Fvaldezrom / Wikimedia Commons",
    video: "https://www.youtube.com/results?search_query=Hierve+el+Agua+photography",
    summary: "钙化瀑布和山谷层次很适合旅行人像。强光来得快，上午更容易保住岩壁细节。",
    tags: ["山谷", "纹理", "旅行人像"],
    comments: [
      { user: "Rafa", date: "2026-04-24", text: "上午 9 点后反差变硬，建议早点下到侧面步道。" },
      { user: "Vera", date: "2026-04-18", text: "路面有碎石，轻便鞋不太够。" },
    ],
  },
  {
    id: "tulum-ruins-coast",
    name: "Tulum Ruins Coast",
    region: "Quintana Roo",
    country: "Mexico",
    lat: 20.2148,
    lng: -87.4291,
    category: "coast",
    status: "开放",
    updated: "2026-05-04",
    photoDate: "2011-02-19",
    bestTime: "开门后 1 小时内",
    difficulty: "轻松",
    crowd: "高",
    lens: "24mm / 50mm",
    image: commonsImage("Tulum-ruins.jpg"),
    imageSource: "https://commons.wikimedia.org/wiki/File:Tulum-ruins.jpg",
    imageCredit: "Julies-gallery-photography / Wikimedia Commons",
    video: "https://www.youtube.com/results?search_query=Tulum+ruins+coast+photography",
    summary: "海岸线、遗址和植被能形成三层画面。游客动线明显，早到更容易拍到干净前景。",
    tags: ["海岸", "遗址", "晨光"],
    comments: [
      { user: "Mara", date: "2026-04-27", text: "开门后第一小时光线柔和，人也少。" },
      { user: "Diego", date: "2026-04-15", text: "海风有盐雾，换镜头要小心。" },
    ],
  },
];

const importedCsvSpots = [
  {
    id: "csv-ipanema-beach",
    name: "Ipanema Beach",
    region: "Rio de Janeiro",
    country: "Brazil",
    lat: -22.9872,
    lng: -43.2075,
    category: "coast",
    savedDate: "2026-06-19",
    googleUrl: "http://maps.google.com/?q=Ipanema+Beach,+%E9%87%8C%E7%BA%A6%E7%83%AD%E5%86%85%E5%8D%A2%E5%B7%9E%E5%B7%B4%E8%A5%BF&ftid=0x9bd50124462bc9:0x297084a82551b8e4",
    tags: ["海滩", "城市海岸", "日落"],
    shootingTypes: ["海岸风景", "旅行人像", "街头生活"],
  },
  {
    id: "csv-copacabana-beach",
    name: "Copacabana Beach",
    region: "Rio de Janeiro",
    country: "Brazil",
    lat: -22.9712,
    lng: -43.1822,
    category: "coast",
    savedDate: "2026-06-19",
    googleUrl: "http://maps.google.com/?q=Copacabana+Beach,+%E9%87%8C%E7%BA%A6%E7%83%AD%E5%86%85%E5%8D%A2+-+%E9%87%8C%E7%BA%A6%E7%83%AD%E5%86%85%E5%8D%A2%E5%B7%9E%E5%B7%B4%E8%A5%BF&ftid=0x9bd54579a5956b:0xa102deeaffcb3e3",
    tags: ["海滩", "城市弧线", "人文"],
    shootingTypes: ["城市海岸", "旅行纪实", "清晨散步"],
  },
  {
    id: "csv-tung-wan-beach",
    name: "Tung Wan Beach",
    region: "Cheung Chau, Hong Kong",
    country: "China",
    lat: 22.208,
    lng: 114.031,
    category: "coast",
    savedDate: "2026-02-02",
    googleUrl: "http://maps.google.com/?q=%E9%A6%99%E6%B8%AF%E4%B8%9C%E6%B9%BE%E6%B5%B7%E6%BB%A9&ftid=0x3401568dd1fd365f:0x506256f26127926e",
    tags: ["离岛", "海滩", "香港"],
    shootingTypes: ["海岸小景", "旅行人像", "慢生活"],
  },
  {
    id: "csv-nungwi-beach",
    name: "Nungwi Beach",
    region: "Zanzibar",
    country: "Tanzania",
    lat: -5.7264,
    lng: 39.2987,
    category: "coast",
    savedDate: "2026-01-10",
    googleUrl: "http://maps.google.com/?q=Nungwi+Beach,+%E5%9D%A6%E6%A1%91%E5%B0%BC%E4%BA%9A&ftid=0x18431e46bb9b6b77:0x2b750adc915e195f",
    tags: ["印度洋", "海滩", "日落"],
    shootingTypes: ["海岛风景", "旅行人像", "日落剪影"],
  },
  {
    id: "csv-carpinteria-city-beach",
    name: "Carpinteria City Beach",
    region: "Carpinteria, California",
    country: "United States",
    lat: 34.3929,
    lng: -119.5226,
    category: "coast",
    savedDate: "2025-08-17",
    googleUrl: "http://maps.google.com/?q=Carpinteria+City+Beach,+%E5%8D%A1%E5%B9%B3%E7%89%B9%E9%87%8C%E4%BA%9A%E5%8A%A0%E5%88%A9%E7%A6%8F%E5%B0%BC%E4%BA%9A+93013%E7%BE%8E%E5%9B%BD&ftid=0x80e90ed94644cef9:0x24758aad29501c07",
    tags: ["加州海岸", "沙滩", "家庭旅行"],
    shootingTypes: ["海岸风景", "日落", "生活方式"],
  },
  {
    id: "csv-repulse-bay-beach",
    name: "Repulse Bay Beach",
    region: "Hong Kong Island",
    country: "China",
    lat: 22.2383,
    lng: 114.1973,
    category: "coast",
    savedDate: "2025-08-09",
    googleUrl: "http://maps.google.com/?q=%E6%B5%85%E6%B0%B4%E6%B9%BE%E6%B3%B3%E6%BB%A9&ftid=0x3406aa7f41254aef:0xba196f57b7f74b88",
    tags: ["海湾", "香港", "城市海滩"],
    shootingTypes: ["海湾风景", "旅行人像", "城市海岸"],
  },
  {
    id: "csv-factory-butte",
    name: "Factory Butte",
    region: "Hanksville, Utah",
    country: "United States",
    lat: 38.4349,
    lng: -110.8916,
    category: "desert",
    savedDate: "2025-01-11",
    googleUrl: "http://maps.google.com/?q=Factory+Butte,+%E7%8A%B9%E4%BB%96%E5%B7%9E+84775%E7%BE%8E%E5%9B%BD&ftid=0x87498d82dd485453:0x11c147e7310cef82",
    tags: ["荒漠", "地貌", "长焦"],
    shootingTypes: ["荒漠风光", "无人感大片", "日出日落"],
  },
  {
    id: "csv-matanuska-glacier",
    name: "Matanuska Glacier",
    region: "Alaska",
    country: "United States",
    lat: 61.7896,
    lng: -147.745,
    category: "landscape",
    savedDate: "2024-12-24",
    googleUrl: "http://maps.google.com/?q=Matanuska+Glacier,+Alaska,+USA&ftid=0x56c995194c250291:0xdc683d977b34deb",
    tags: ["冰川", "阿拉斯加", "蓝冰"],
    shootingTypes: ["冰川风景", "探险记录", "广角纹理"],
  },
  {
    id: "csv-murphy-dome",
    name: "Murphy Dome",
    region: "Fairbanks, Alaska",
    country: "United States",
    lat: 64.9527,
    lng: -148.3525,
    category: "landscape",
    savedDate: "2024-12-24",
    googleUrl: "http://maps.google.com/?q=Murphy+Dome,+Alaska+99709,+United+States&ftid=0x513265a093577f5d:0x9e93dc4682f03389",
    tags: ["极光", "雪景", "高点"],
    shootingTypes: ["极光摄影", "冬季风景", "长曝光"],
  },
  {
    id: "csv-knik-glacier",
    name: "Knik Glacier",
    region: "Alaska",
    country: "United States",
    lat: 61.458,
    lng: -148.802,
    category: "landscape",
    savedDate: "2024-12-18",
    googleUrl: "http://maps.google.com/?q=Knik+Glacier,+%E9%98%BF%E6%8B%89%E6%96%AF%E5%8A%A0%E5%B7%9E+99686%E7%BE%8E%E5%9B%BD&ftid=0x56c84d2f9f3f06b1:0x8a642010a3f1463f",
    tags: ["冰川", "航拍感", "阿拉斯加"],
    shootingTypes: ["冰川风光", "远景", "探险视频"],
  },
  {
    id: "csv-laguna-beach",
    name: "Laguna Beach",
    region: "California",
    country: "United States",
    lat: 33.5427,
    lng: -117.7854,
    category: "coast",
    savedDate: "2024-11-18",
    googleUrl: "http://maps.google.com/?q=%E7%BE%8E%E5%9B%BD%E5%8A%A0%E5%88%A9%E7%A6%8F%E5%B0%BC%E4%BA%9A%E6%8B%89%E5%8F%A4%E7%BA%B3%E6%B5%B7%E6%BB%A9&ftid=0x80dce0c88f5b24c1:0xde7b435a879daf6",
    tags: ["加州海岸", "岩石海滩", "日落"],
    shootingTypes: ["海岸风光", "旅行人像", "日落"],
  },
  {
    id: "csv-my-khe-beach",
    name: "My Khe Beach",
    region: "Da Nang",
    country: "Vietnam",
    lat: 16.059,
    lng: 108.247,
    category: "coast",
    savedDate: "2024-07-02",
    googleUrl: "http://maps.google.com/?q=%E8%B6%8A%E5%8D%97%E5%B2%98%E6%B8%AF%E5%B1%B1%E8%8C%B6+M%E1%BB%B9+An,+Ph%C6%B0%E1%BB%9Bc+M%E1%BB%B9,+%E7%BE%8E%E6%BA%AA%E6%B5%B7%E6%BB%A9%E9%82%AE%E6%94%BF%E7%BC%96%E7%A0%81:+550000&ftid=0x3142177a66590321:0xf36c13917474b9d",
    tags: ["越南", "海滩", "清晨"],
    shootingTypes: ["海岸风景", "晨光", "旅行视频"],
  },
  {
    id: "csv-boccadasse-beach",
    name: "Boccadasse Beach",
    region: "Genoa",
    country: "Italy",
    lat: 44.3902,
    lng: 8.9729,
    category: "coast",
    savedDate: "2023-07-17",
    googleUrl: "http://maps.google.com/?q=Boccadasse+Beach,+16146+%E7%83%AD%E9%82%A3%E4%BA%9A%E7%86%B1%E9%82%A3%E4%BA%9E%E7%9C%81%E6%84%8F%E5%A4%A7%E5%88%A9&ftid=0x12d343040721c0a7:0x84cc9def701c45c8",
    tags: ["意大利", "渔村", "彩色房屋"],
    shootingTypes: ["海边街区", "建筑色彩", "旅行纪实"],
  },
  {
    id: "csv-le-morne-public-beach",
    name: "Le Morne Public Beach",
    region: "Le Morne Brabant",
    country: "Mauritius",
    lat: -20.455,
    lng: 57.316,
    category: "coast",
    savedDate: "2023-05-30",
    googleUrl: "http://maps.google.com/?q=Le+Morne+Public+Beach,+Brabant,+Le+Morne+Brabant,+Mauritius&ftid=0x217c6ce461119b95:0xffaaf94d20ec1ab",
    tags: ["毛里求斯", "海滩", "山海"],
    shootingTypes: ["海岛风光", "旅行人像", "山海关系"],
  },
  {
    id: "csv-blue-bay-mauritius",
    name: "Blue Bay",
    region: "Mauritius",
    country: "Mauritius",
    lat: -20.4437,
    lng: 57.7153,
    category: "coast",
    savedDate: "2023-05-30",
    googleUrl: "http://maps.google.com/?q=Blue+Bay,+Mauritius&ftid=0x217c8b6be8a7d307:0x90cc48c65e89678",
    tags: ["蓝湾", "海岛", "浅海"],
    shootingTypes: ["海岛风光", "水色", "旅行视频"],
  },
  {
    id: "csv-flic-en-flac",
    name: "Flic En Flac Beach",
    region: "Mauritius",
    country: "Mauritius",
    lat: -20.2791,
    lng: 57.3652,
    category: "coast",
    savedDate: "2023-05-30",
    googleUrl: "http://maps.google.com/?q=Flic+En+Flac+Beach,+Mauritius&ftid=0x217c417c1f2a3627:0x9e26e29445b62355",
    tags: ["海滩", "日落", "毛里求斯"],
    shootingTypes: ["海岛日落", "旅行人像", "慢门海面"],
  },
  {
    id: "csv-trona-pinnacles",
    name: "Trona Pinnacles",
    region: "California",
    country: "United States",
    lat: 35.6159,
    lng: -117.3726,
    category: "desert",
    savedDate: "2022-02-16",
    googleUrl: "http://maps.google.com/?q=Trona+Pinnacles,+California&ftid=0x80c145f0b0d18109:0xa3fdb5c8562aba3f",
    tags: ["荒漠", "石林", "科幻感"],
    shootingTypes: ["荒漠风光", "车拍", "星空"],
  },
  {
    id: "csv-mammoth-lakes",
    name: "Mammoth Lakes",
    region: "California",
    country: "United States",
    lat: 37.6485,
    lng: -118.9721,
    category: "landscape",
    savedDate: "2021-11-30",
    googleUrl: "http://maps.google.com/?q=Mammoth+Lakes,+CA+93546&ftid=0x80960c5f79b3179f:0xf114d9d70fee8d6d",
    tags: ["湖区", "雪山", "加州"],
    shootingTypes: ["山地风光", "湖泊", "秋冬景色"],
  },
  {
    id: "csv-convict-lake",
    name: "Convict Lake",
    region: "California",
    country: "United States",
    lat: 37.5938,
    lng: -118.8597,
    category: "landscape",
    savedDate: "2021-11-30",
    googleUrl: "http://maps.google.com/?q=Convict+Lake,+California+93546&ftid=0x809607d63826728f:0x349f696b8a9dfae3",
    tags: ["湖泊", "雪山", "倒影"],
    shootingTypes: ["湖泊风景", "倒影", "日出"],
  },
  {
    id: "csv-bodega-bay",
    name: "Bodega Bay",
    region: "California",
    country: "United States",
    lat: 38.3332,
    lng: -123.0481,
    category: "coast",
    savedDate: "2021-04-26",
    googleUrl: "http://maps.google.com/?q=Bodega+Bay,+%E5%8A%A0%E5%88%A9%E7%A6%8F%E5%B0%BC%E4%BA%9A+94923&ftid=0x8084274dbab23c5d:0xe4ea395a17784908",
    tags: ["加州海岸", "海湾", "雾气"],
    shootingTypes: ["海湾风景", "公路旅行", "鸟类/长焦"],
  },
  {
    id: "csv-glass-beach",
    name: "Glass Beach",
    region: "Fort Bragg, California",
    country: "United States",
    lat: 39.4526,
    lng: -123.8133,
    category: "coast",
    savedDate: "2021-04-16",
    googleUrl: "http://maps.google.com/?q=Glass+Beach,+%E5%B8%83%E6%8B%89%E6%A0%BC%E5%A0%A1%E5%8A%A0%E5%88%A9%E7%A6%8F%E5%B0%BC%E4%BA%9A+95437&ftid=0x8080353c794b7fd1:0x88d3934aef840d2c",
    tags: ["海岸", "纹理", "玻璃海滩"],
    shootingTypes: ["海岸细节", "纹理", "旅行记录"],
  },
  {
    id: "csv-big-bear-lake",
    name: "Big Bear Lake",
    region: "California",
    country: "United States",
    lat: 34.2439,
    lng: -116.9114,
    category: "landscape",
    savedDate: "2020-02-17",
    googleUrl: "http://maps.google.com/?q=%E5%8A%A0%E5%88%A9%E7%A6%8F%E5%B0%BC%E4%BA%9A%E5%B7%9E%E5%A4%A7%E7%86%8A%E6%B9%96&ftid=0x80c4b38902708765:0xf46d45765fbb53bf",
    tags: ["湖泊", "山地", "冬季"],
    shootingTypes: ["湖泊风景", "雪景", "家庭旅行"],
  },
  {
    id: "csv-yosemite-valley",
    name: "Yosemite Valley",
    region: "California",
    country: "United States",
    lat: 37.7456,
    lng: -119.5936,
    category: "landscape",
    savedDate: "2018-12-22",
    googleUrl: "http://maps.google.com/?q=Yosemite+Valley,+%E5%8A%A0%E5%88%A9%E7%A6%8F%E5%B0%BC%E4%BA%9A%E5%B7%9E+95389&ftid=0x8096f1fe38f263af:0x19213f2e54c9e26e",
    tags: ["国家公园", "山谷", "瀑布"],
    shootingTypes: ["风光大片", "长焦山体", "旅行记录"],
  },
  {
    id: "csv-big-sky-mountain-village",
    name: "Big Sky Mountain Village",
    region: "Montana",
    country: "United States",
    lat: 45.285,
    lng: -111.401,
    category: "landscape",
    savedDate: "2017-08-11",
    googleUrl: "http://maps.google.com/?q=Big+Sky+Mountain+Village,+Big+Sky,+%E8%92%99%E5%A4%A7%E7%BA%B3+59730&ftid=0x53500c2b12b40bc3:0x127b08c6be0a4466",
    tags: ["山地", "滑雪村", "蒙大拿"],
    shootingTypes: ["山地风景", "冬季运动", "旅行记录"],
  },
  {
    id: "csv-martins-beach",
    name: "Martin's Beach",
    region: "Half Moon Bay, California",
    country: "United States",
    lat: 37.3542,
    lng: -122.4002,
    category: "coast",
    savedDate: "2016-09-02",
    googleUrl: "http://maps.google.com/?q=Martin's+Beach+Rd,+Half+Moon+Bay,+CA+94019&ftid=0x808f0974e962f633:0xfb06bdaf2340374c",
    tags: ["加州海岸", "海蚀崖", "日落"],
    shootingTypes: ["海岸风景", "日落", "旅行记录"],
  },
  {
    id: "csv-huntington-chinese-garden",
    name: "The Huntington Chinese Garden",
    region: "San Marino, California",
    country: "United States",
    lat: 34.1285,
    lng: -118.1132,
    category: "urban",
    savedDate: "2026-06-19",
    sourceFile: "拍照.csv",
    googleUrl: "https://www.google.com/maps/place/The+Huntington+Chinese+Garden+-+Garden+of+Flowing+Fragrance/data=!4m2!3m1!1s0x80c2c4b39c7860ff:0x31636dc8cd14a433",
    tags: ["园林", "汉服", "建筑"],
    shootingTypes: ["汉服人像", "园林空间", "建筑细节"],
  },
  {
    id: "csv-matsumoto-castle",
    name: "松本城",
    region: "Matsumoto, Nagano",
    country: "Japan",
    lat: 36.2386,
    lng: 137.9689,
    category: "urban",
    savedDate: "2026-06-19",
    sourceFile: "默认列表(1).csv",
    googleUrl: "https://www.google.com/maps/place/%E6%9D%BE%E6%9C%AC%E5%9F%8E/data=!4m2!3m1!1s0x601d0e850a9a5999:0x902d0e20fabcf654",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Matsumoto_Castle_Keep_Tower.jpg/3840px-Matsumoto_Castle_Keep_Tower.jpg",
    imageSource: "https://en.wikipedia.org/wiki/Matsumoto_Castle",
    imageCredit: "Wikimedia Commons / Wikipedia",
    imageStatus: "已审核",
    tags: ["城堡", "日本", "历史建筑"],
    shootingTypes: ["历史建筑", "旅行人像", "季节风景"],
  },
  {
    id: "csv-san-blas-view-point",
    name: "San Blas View Point",
    region: "Cusco",
    country: "Peru",
    lat: -13.5123,
    lng: -71.977,
    category: "urban",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/San+Blas+View+Point/data=!4m2!3m1!1s0x916dd60d18f1b9bb:0x709c725d2dee60fa",
    tags: ["城市高点", "古城", "日落"],
    shootingTypes: ["城市全景", "旅行纪实", "日落延时"],
  },
  {
    id: "csv-shwedagon-pagoda",
    name: "大金塔",
    region: "Yangon",
    country: "Myanmar",
    lat: 16.7983,
    lng: 96.1496,
    category: "urban",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/%E5%A4%A7%E9%87%91%E5%A1%94/data=!4m2!3m1!1s0x30c1eb5e3fffe455:0xb7d3ad319654cf6e",
    tags: ["佛塔", "金色建筑", "蓝调"],
    shootingTypes: ["建筑夜景", "宗教建筑", "旅行人像"],
  },
  {
    id: "csv-vermilion-lakes",
    name: "Vermilion Lakes",
    region: "Banff, Alberta",
    country: "Canada",
    lat: 51.1819,
    lng: -115.5946,
    category: "landscape",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/Vermilion+Lakes/data=!4m2!3m1!1s0x5370ca67158c025d:0x882e16a2c75c9857",
    tags: ["湖泊", "雪山", "倒影"],
    shootingTypes: ["湖泊风景", "日出", "野生动物长焦"],
  },
  {
    id: "csv-miles-canyon",
    name: "Miles Canyon",
    region: "Whitehorse, Yukon",
    country: "Canada",
    lat: 60.6656,
    lng: -135.0197,
    category: "landscape",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/Miles+Canyon/data=!4m2!3m1!1s0x515468511ab10867:0x5507a372351d376c",
    tags: ["峡谷", "育空", "河流"],
    shootingTypes: ["峡谷风景", "航拍感构图", "户外纪录"],
  },
  {
    id: "csv-twelve-apostles-viewpoint",
    name: "Twelve Apostles Viewpoint",
    region: "Victoria",
    country: "Australia",
    lat: -38.6629,
    lng: 143.1055,
    category: "coast",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/Twelve+Apostles+Viewpoint/data=!4m2!3m1!1s0xaa829f3681f6416b:0x110e3d95773b458d",
    tags: ["海蚀柱", "澳洲海岸", "日落"],
    shootingTypes: ["海岸风光", "长焦海蚀柱", "日落延时"],
  },
  {
    id: "csv-marshall-point-lighthouse",
    name: "Marshall Point Lighthouse & Museum",
    region: "Port Clyde, Maine",
    country: "United States",
    lat: 43.9171,
    lng: -69.2616,
    category: "coast",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/Marshall+Point+Lighthouse+%26+Museum/data=!4m2!3m1!1s0x4cadb6d95f0eea8f:0x44944a1ac7e4ef18",
    tags: ["灯塔", "新英格兰", "海岸"],
    shootingTypes: ["灯塔风景", "蓝调夜景", "海岸人像"],
  },
  {
    id: "csv-hawaii-volcanoes",
    name: "Hawaii Volcanoes National Park",
    region: "Hawaii Island",
    country: "United States",
    lat: 19.4194,
    lng: -155.2885,
    category: "landscape",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/Hawaii+Volcanoes+National+Park/data=!4m2!3m1!1s0x7953d6adb4207fc3:0xbdefd717795aec2",
    tags: ["火山", "熔岩地貌", "国家公园"],
    shootingTypes: ["火山地貌", "星空", "旅行纪录"],
  },
  {
    id: "csv-tokyo-tower",
    name: "东京铁塔",
    region: "Tokyo",
    country: "Japan",
    lat: 35.6586,
    lng: 139.7454,
    category: "urban",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/%E4%B8%9C%E4%BA%AC%E9%93%81%E5%A1%94/data=!4m2!3m1!1s0x60188bbd9009ec09:0x481a93f0d2a409dd",
    tags: ["东京", "城市地标", "夜景"],
    shootingTypes: ["城市夜景", "街拍", "长焦压缩"],
  },
  {
    id: "csv-diablo-lake-vista-point",
    name: "Diablo Lake Vista Point",
    region: "North Cascades, Washington",
    country: "United States",
    lat: 48.7152,
    lng: -121.0992,
    category: "landscape",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/Diablo+Lake+Vista+Point/data=!4m2!3m1!1s0x54849624b579ef99:0x95d82e7d9e03a96d",
    tags: ["湖泊", "北喀斯喀特", "观景台"],
    shootingTypes: ["湖泊风景", "公路旅行", "长焦山景"],
  },
  {
    id: "csv-steptoe-butte",
    name: "Steptoe Butte",
    region: "Palouse, Washington",
    country: "United States",
    lat: 47.0327,
    lng: -117.2963,
    category: "landscape",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/Steptoe+Butte/data=!4m2!3m1!1s0x549fbdb21ff016ed:0xcbaedba31e2d9c82",
    tags: ["丘陵", "农田纹理", "长焦"],
    shootingTypes: ["长焦风景", "日出日落", "纹理构图"],
  },
  {
    id: "csv-cannon-beach",
    name: "Cannon Beach",
    region: "Oregon Coast",
    country: "United States",
    lat: 45.8918,
    lng: -123.9615,
    category: "coast",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/Cannon+Beach/data=!4m2!3m1!1s0x5494a525d2152165:0x81038eff29c34de7",
    tags: ["海蚀岩", "俄勒冈", "潮汐"],
    shootingTypes: ["海岸风景", "慢门", "家庭旅行"],
  },
  {
    id: "csv-victoria-beach",
    name: "Victoria Beach",
    region: "Laguna Beach, California",
    country: "United States",
    lat: 33.5205,
    lng: -117.764,
    category: "coast",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/Victoria+Beach/data=!4m2!3m1!1s0x80dce512b187be13:0xe8c40be86d39d733",
    tags: ["海滩", "潮池", "加州"],
    shootingTypes: ["海岸人像", "日落", "潮池细节"],
  },
  {
    id: "csv-krka-national-park",
    name: "Krka National Park",
    region: "Sibenik-Knin",
    country: "Croatia",
    lat: 43.8667,
    lng: 15.972,
    category: "landscape",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/Krka+National+Park/data=!4m2!3m1!1s0x13352dceeb0b369d:0x12e1d4d5d0103938",
    tags: ["瀑布", "步道", "克罗地亚"],
    shootingTypes: ["瀑布慢门", "森林步道", "旅行记录"],
  },
  {
    id: "csv-sognsvann-lake",
    name: "Sognsvann lake",
    region: "Oslo",
    country: "Norway",
    lat: 59.9724,
    lng: 10.7331,
    category: "landscape",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/Sognsvann+lake/data=!4m2!3m1!1s0x4641720fb89e29ed:0x95fb71e2dc80c4ab",
    tags: ["湖泊", "北欧", "森林"],
    shootingTypes: ["湖泊倒影", "冬季风景", "生活方式"],
  },
  {
    id: "csv-glenorchy-wharf",
    name: "Glenorchy Wharf & Viewpoint",
    region: "Otago",
    country: "New Zealand",
    lat: -44.8504,
    lng: 168.3883,
    category: "landscape",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/Glenorchy+Wharf+%26+Viewpoint/data=!4m2!3m1!1s0xa9d5a5fa178063ff:0x2a0cc8f8c5708dc5",
    tags: ["湖泊", "码头", "新西兰"],
    shootingTypes: ["山湖风光", "日出", "旅行人像"],
  },
  {
    id: "csv-namib-naukluft-national-park",
    name: "Namib-Naukluft National Park",
    region: "Namib Desert",
    country: "Namibia",
    lat: -24.75,
    lng: 15.3,
    category: "desert",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/Namib-Naukluft+National+Park/data=!4m2!3m1!1s0x1c726d8038cc6655:0xf6db45f529a1120e",
    tags: ["沙丘", "荒漠", "非洲"],
    shootingTypes: ["荒漠风光", "航拍感", "星空"],
  },
  {
    id: "csv-corfe-castle",
    name: "Corfe Castle",
    region: "Dorset",
    country: "United Kingdom",
    lat: 50.6395,
    lng: -2.0566,
    category: "urban",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/Corfe+Castle/data=!4m2!3m1!1s0x487307dd24112b51:0x46673cd24c74bdb",
    tags: ["城堡遗址", "英国", "雾气"],
    shootingTypes: ["历史建筑", "长焦山坡", "氛围人像"],
  },
  {
    id: "csv-mount-rainier-national-park",
    name: "瑞尼尔山国家公园",
    region: "Washington",
    country: "United States",
    lat: 46.8797,
    lng: -121.7269,
    category: "landscape",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/%E7%91%9E%E5%B0%BC%E5%B0%94%E5%B1%B1%E5%9B%BD%E5%AE%B6%E5%85%AC%E5%9B%AD/data=!4m2!3m1!1s0x5490cde6eec94b87:0x5cf4a1fb4f91a418",
    tags: ["雪山", "国家公园", "野花"],
    shootingTypes: ["雪山风景", "日出", "季节花海"],
  },
  {
    id: "csv-forth-bridges-viewpoint",
    name: "Forth Bridges Viewpoint",
    region: "South Queensferry",
    country: "United Kingdom",
    lat: 55.991,
    lng: -3.388,
    category: "urban",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/Forth+Bridges+Viewpoint/data=!4m2!3m1!1s0x4887cfb9a46e1d5d:0x60d6283c92b86ca0",
    tags: ["桥梁", "海湾", "工业结构"],
    shootingTypes: ["桥梁建筑", "蓝调夜景", "长焦压缩"],
  },
  {
    id: "csv-lugard-road-viewpoint",
    name: "卢吉道观景台",
    region: "Hong Kong Island",
    country: "China",
    lat: 22.2782,
    lng: 114.145,
    category: "urban",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/%E5%8D%A2%E5%90%89%E9%81%93%E8%A7%82%E6%99%AF%E5%8F%B0/data=!4m2!3m1!1s0x34040077137a6ba3:0xd1e3fe700560fd9d",
    tags: ["香港", "天际线", "山顶"],
    shootingTypes: ["城市全景", "蓝调", "长焦夜景"],
  },
  {
    id: "csv-kowloon-peak-viewing-point",
    name: "Kowloon Peak Viewing Point",
    region: "Kowloon",
    country: "China",
    lat: 22.3414,
    lng: 114.2219,
    category: "landscape",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/Kowloon+Peak+Viewing+Point/data=!4m2!3m1!1s0x340406915e4f7a93:0x44f96e4c0315294b",
    tags: ["香港", "山顶", "城市高点"],
    shootingTypes: ["城市远景", "登山机位", "夜景"],
  },
  {
    id: "csv-arashiyama",
    name: "岚山",
    region: "Kyoto",
    country: "Japan",
    lat: 35.0094,
    lng: 135.6668,
    category: "landscape",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/%E5%B2%9A%E5%B1%B1/data=!4m2!3m1!1s0x6001075451efd3e3:0xabaad64f597b014c",
    tags: ["京都", "竹林", "秋色"],
    shootingTypes: ["旅行人像", "季节风景", "街区纪实"],
  },
  {
    id: "csv-burj-khalifa",
    name: "哈利法塔",
    region: "Dubai",
    country: "United Arab Emirates",
    lat: 25.1972,
    lng: 55.2744,
    category: "urban",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/%E5%93%88%E5%88%A9%E6%B3%95%E5%A1%94/data=!4m2!3m1!1s0x3e5f43348a67e24b:0xff45e502e1ceb7e2",
    tags: ["超高层", "迪拜", "夜景"],
    shootingTypes: ["城市地标", "建筑仰拍", "蓝调夜景"],
  },
  {
    id: "csv-big-bend-national-park",
    name: "大弯曲国家公园",
    region: "Texas",
    country: "United States",
    lat: 29.1275,
    lng: -103.2425,
    category: "desert",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/%E5%A4%A7%E5%BC%AF%E6%9B%B2%E5%9B%BD%E5%AE%B6%E5%85%AC%E5%9B%AD/data=!4m2!3m1!1s0x86f217704be5ef2b:0x64467dbc2783850f",
    tags: ["荒漠", "峡谷", "星空"],
    shootingTypes: ["荒漠风景", "星空", "公路旅行"],
  },
  {
    id: "csv-antelope-island-state-park",
    name: "羚羊岛州立公园",
    region: "Great Salt Lake, Utah",
    country: "United States",
    lat: 40.9582,
    lng: -112.2146,
    category: "landscape",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/%E7%BE%9A%E7%BE%8A%E5%B2%9B%E5%B7%9E%E7%AB%8B%E5%85%AC%E5%9B%AD/data=!4m2!3m1!1s0x87531b946239b4e9:0x46718e5be9a00d0b",
    tags: ["盐湖", "野生动物", "山湖"],
    shootingTypes: ["湖岸风景", "长焦动物", "日落"],
  },
  {
    id: "csv-cleary-summit-aurora",
    name: "Cleary Summit Aurora Viewing Area",
    region: "Fairbanks, Alaska",
    country: "United States",
    lat: 65.046,
    lng: -147.4078,
    category: "landscape",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/Cleary+Summit+Aurora+Viewing+Area/data=!4m2!3m1!1s0x5132393c84990bdb:0x9fb5f72aa3fddf72",
    tags: ["极光", "阿拉斯加", "夜景"],
    shootingTypes: ["极光摄影", "星空", "冬季纪录"],
  },
  {
    id: "csv-kenai-fjords-national-park",
    name: "Kenai Fjords National Park",
    region: "Alaska",
    country: "United States",
    lat: 59.8487,
    lng: -149.6503,
    category: "coast",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/Kenai+Fjords+National+Park/data=!4m2!3m1!1s0x56c79c630608aa09:0x12143ced272edc64",
    tags: ["峡湾", "冰川", "阿拉斯加"],
    shootingTypes: ["冰川海岸", "船拍", "野生动物"],
  },
  {
    id: "csv-oshino-hakkai",
    name: "忍野八海",
    region: "Yamanashi",
    country: "Japan",
    lat: 35.4601,
    lng: 138.8328,
    category: "landscape",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/%E5%BF%8D%E9%87%8E%E5%85%AB%E6%B5%B7/data=!4m2!3m1!1s0x601966859f99842b:0x163aa46bb0af9f71",
    tags: ["富士山", "村落", "清泉"],
    shootingTypes: ["富士山前景", "旅行人像", "季节风景"],
  },
  {
    id: "csv-mont-saint-michel-abbey",
    name: "Abbaye du Mont-Saint-Michel",
    region: "Normandy",
    country: "France",
    lat: 48.6361,
    lng: -1.5115,
    category: "urban",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/Abbaye+du+Mont-Saint-Michel/data=!4m2!3m1!1s0x480ea92183c4dc1d:0x3516b3d42512c1e1",
    tags: ["修道院", "潮汐", "法国"],
    shootingTypes: ["建筑远景", "潮汐风景", "蓝调夜景"],
  },
  {
    id: "csv-valley-of-fire-state-park",
    name: "Valley of Fire State Park",
    region: "Nevada",
    country: "United States",
    lat: 36.485,
    lng: -114.5353,
    category: "desert",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/Valley+of+Fire+State+Park/data=!4m2!3m1!1s0x80c96b2bca0cabf5:0x4c5d735aaf7cb075",
    tags: ["红岩", "荒漠", "内华达"],
    shootingTypes: ["荒漠风光", "人像", "日出日落"],
  },
  {
    id: "csv-antelope-canyon",
    name: "Antelope Canyon",
    region: "Page, Arizona",
    country: "United States",
    lat: 36.8619,
    lng: -111.3743,
    category: "desert",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/Antelope+Canyon/data=!4m2!3m1!1s0x873411f49ba00e0b:0x98361608ad6aa79b",
    tags: ["峡谷", "光束", "红岩"],
    shootingTypes: ["峡谷光线", "纹理", "旅行人像"],
  },
  {
    id: "csv-crowley-lake-stone-columns",
    name: "Crowley Lake Stone Columns",
    region: "Mono County, California",
    country: "United States",
    lat: 37.5908,
    lng: -118.7354,
    category: "landscape",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/Crowley+Lake+Stone+Columns/data=!4m2!3m1!1s0x80bdf9403e5e8f7f:0xecae57df81ccf0d9",
    tags: ["石柱", "湖岸", "地貌"],
    shootingTypes: ["地貌风景", "纹理构图", "探险记录"],
  },
  {
    id: "csv-niagara-falls-state-park",
    name: "尼亚加拉瀑布州立公园",
    region: "New York",
    country: "United States",
    lat: 43.0832,
    lng: -79.0647,
    category: "landscape",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/%E5%B0%BC%E4%BA%9A%E5%8A%A0%E6%8B%89%E7%80%91%E5%B8%83%E5%B7%9E%E7%AB%8B%E5%85%AC%E5%9B%AD/data=!4m2!3m1!1s0x89d342e2ed27a75d:0xd556b548abcc0817",
    tags: ["瀑布", "雾气", "跨境景观"],
    shootingTypes: ["瀑布慢门", "夜景灯光", "旅行记录"],
  },
  {
    id: "csv-fern-canyon",
    name: "Fern Canyon",
    region: "Redwood National and State Parks, California",
    country: "United States",
    lat: 41.4002,
    lng: -124.0656,
    category: "landscape",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/Fern+Canyon/data=!4m2!3m1!1s0x54d10175fe7e5521:0x72ff3bae1b0a4ab9",
    tags: ["峡谷", "蕨类", "森林"],
    shootingTypes: ["森林人像", "峡谷步道", "自然纪录"],
  },
  {
    id: "csv-hearst-castle",
    name: "赫斯特城堡",
    region: "San Simeon, California",
    country: "United States",
    lat: 35.6852,
    lng: -121.168,
    category: "urban",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/%E8%B5%AB%E6%96%AF%E7%89%B9%E5%9F%8E%E5%A0%A1/data=!4m2!3m1!1s0x8092cc9dce68ea8b:0xc07bc62555ca2e20",
    tags: ["城堡", "加州海岸", "室内建筑"],
    shootingTypes: ["建筑细节", "旅行人像", "室内光线"],
  },
  {
    id: "csv-everglades-national-park",
    name: "大沼泽地国家公园",
    region: "Florida",
    country: "United States",
    lat: 25.2866,
    lng: -80.8987,
    category: "landscape",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/%E5%A4%A7%E6%B2%BC%E6%B3%BD%E5%9C%B0%E5%9B%BD%E5%AE%B6%E5%85%AC%E5%9B%AD/data=!4m2!3m1!1s0x88d0a8307a6c05db:0xfe03e56762f3197",
    tags: ["湿地", "野生动物", "佛罗里达"],
    shootingTypes: ["湿地风景", "长焦动物", "日落"],
  },
  {
    id: "csv-bombay-beach",
    name: "Bombay Beach",
    region: "Salton Sea, California",
    country: "United States",
    lat: 33.3508,
    lng: -115.7297,
    category: "desert",
    savedDate: "2026-06-19",
    sourceFile: "胶片.csv",
    googleUrl: "https://www.google.com/maps/place/%E5%AD%9F%E4%B9%B0%E6%B5%B7%E6%BB%A9/data=!4m2!3m1!1s0x80da096a8a2a2f31:0xf3bcadf15c810817",
    image: "https://upload.wikimedia.org/wikipedia/commons/d/de/Bombay_beach_sign.jpg",
    imageSource: "https://en.wikipedia.org/wiki/Bombay_Beach%2C_California",
    imageCredit: "Wikimedia Commons / Wikipedia",
    imageStatus: "已审核",
    tags: ["盐湖", "荒漠", "胶片感"],
    shootingTypes: ["荒漠纪实", "装置感街景", "日落"],
  },
  {
    id: "csv-bushkill-falls",
    name: "Bushkill Falls",
    region: "Pocono Mountains, Pennsylvania",
    country: "United States",
    lat: 41.1174,
    lng: -75.01,
    category: "landscape",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/Bushkill+Falls/data=!4m2!3m1!1s0x89c49d1e500bcb21:0xf60ae8e85f8c9037",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Bushkill_Falls_-_Main_Fall_20200620_132512.jpg/1920px-Bushkill_Falls_-_Main_Fall_20200620_132512.jpg",
    imageSource: "https://en.wikipedia.org/wiki/Bushkill_Falls",
    imageCredit: "Wikimedia Commons / Wikipedia",
    imageStatus: "已审核",
    tags: ["瀑布", "森林", "步道"],
    shootingTypes: ["瀑布慢门", "森林人像", "自然纪录"],
  },
  {
    id: "csv-washington-national-cathedral",
    name: "Washington National Cathedral",
    region: "Washington, D.C.",
    country: "United States",
    lat: 38.9306,
    lng: -77.0708,
    category: "urban",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/Washington+National+Cathedral/data=!4m2!3m1!1s0x89b7b62764ce4687:0x9a075d72958e3fd0",
    image: "https://upload.wikimedia.org/wikipedia/commons/7/75/WashNatCathedralx1.jpg",
    imageSource: "https://en.wikipedia.org/wiki/Washington_National_Cathedral",
    imageCredit: "Wikimedia Commons / Wikipedia",
    imageStatus: "已审核",
    tags: ["教堂", "哥特建筑", "华盛顿"],
    shootingTypes: ["建筑外观", "室内光线", "长焦细节"],
  },
  {
    id: "csv-west-quoddy-head-lighthouse",
    name: "West Quoddy Head Lighthouse",
    region: "Lubec, Maine",
    country: "United States",
    lat: 44.8151,
    lng: -66.9505,
    category: "coast",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/West+Quoddy+Head+Lighthouse/data=!4m2!3m1!1s0x4ca895c70fd9230d:0xb812c5046bb0c370",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/West_Quoddy_Head_Light_in_2026.jpg/3840px-West_Quoddy_Head_Light_in_2026.jpg",
    imageSource: "https://en.wikipedia.org/wiki/West_Quoddy_Head_Light",
    imageCredit: "Wikimedia Commons / Wikipedia",
    imageStatus: "已审核",
    tags: ["灯塔", "缅因海岸", "红白条纹"],
    shootingTypes: ["灯塔风景", "海岸人像", "蓝调"],
  },
  {
    id: "csv-cape-leeuwin-lighthouse",
    name: "Cape Leeuwin Lighthouse",
    region: "Augusta, Western Australia",
    country: "Australia",
    lat: -34.3742,
    lng: 115.1358,
    category: "coast",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/Cape+Leeuwin+Lighthouse/data=!4m2!3m1!1s0x2a2f90fc705a0aa3:0xb149df4b00591cfc",
    image: "https://upload.wikimedia.org/wikipedia/commons/5/53/CapeLeeuwinLighthouse2_gobeirne.jpg",
    imageSource: "https://en.wikipedia.org/wiki/Cape_Leeuwin_Lighthouse",
    imageCredit: "Wikimedia Commons / Wikipedia",
    imageStatus: "已审核",
    tags: ["灯塔", "海岬", "澳洲西南"],
    shootingTypes: ["海岸风景", "灯塔构图", "强风氛围"],
  },
  {
    id: "csv-kalbarri-national-park",
    name: "Kalbarri National Park",
    region: "Western Australia",
    country: "Australia",
    lat: -27.7847,
    lng: 114.2458,
    category: "landscape",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/Kalbarri+National+Park/data=!4m2!3m1!1s0x2bdc1107e62153c5:0xf00f639078b0b10",
    image: "https://upload.wikimedia.org/wikipedia/commons/9/90/Kalbarri_NP_Coastal.jpg",
    imageSource: "https://en.wikipedia.org/wiki/Kalbarri_National_Park",
    imageCredit: "Wikimedia Commons / Wikipedia",
    imageStatus: "已审核",
    tags: ["峡谷", "海岸", "国家公园"],
    shootingTypes: ["红岩风景", "海岸悬崖", "日落"],
  },
  {
    id: "csv-pinnacles-desert-wa",
    name: "The Pinnacles Desert",
    region: "Nambung National Park, Western Australia",
    country: "Australia",
    lat: -30.6058,
    lng: 115.1575,
    category: "desert",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/The+Pinnacles+Desert/data=!4m2!3m1!1s0x2bd2269320615255:0x20c4746587fa2218",
    image: "https://upload.wikimedia.org/wikipedia/commons/8/80/Pinnacles_pano_2005-08-26.jpg",
    imageSource: "https://en.wikipedia.org/wiki/The_Pinnacles_(Western_Australia)",
    imageCredit: "Wikimedia Commons / Wikipedia",
    imageStatus: "已审核",
    tags: ["石灰岩地貌", "荒漠", "西澳"],
    shootingTypes: ["荒漠风光", "星空", "低角度纹理"],
  },
  {
    id: "csv-lancelin-sand-dunes",
    name: "Lancelin Sand Dunes",
    region: "Lancelin, Western Australia",
    country: "Australia",
    lat: -31.014,
    lng: 115.33,
    category: "desert",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/Lancelin+Sand+Dunes/data=!4m2!3m1!1s0x2bd2664714fec2d1:0xf9ffd04c9f598085",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Indian_Ocean_at_Lancelin.JPG/3840px-Indian_Ocean_at_Lancelin.JPG",
    imageSource: "https://en.wikipedia.org/wiki/Lancelin%2C_Western_Australia",
    imageCredit: "Wikimedia Commons / Wikipedia",
    imageStatus: "已审核",
    tags: ["沙丘", "海边小镇", "西澳"],
    shootingTypes: ["沙丘人像", "风纹细节", "越野视频"],
  },
  {
    id: "csv-rottnest-island",
    name: "Rottnest Island",
    region: "Western Australia",
    country: "Australia",
    lat: -32.005,
    lng: 115.515,
    category: "coast",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/%E7%BD%97%E7%89%B9%E5%86%85%E6%96%AF%E7%89%B9%E5%B2%9B/data=!4m2!3m1!1s0x2a2d5750a566b7fd:0x504f0b535df5020",
    image: "https://upload.wikimedia.org/wikipedia/commons/2/27/Rottnest_Island.jpg",
    imageSource: "https://en.wikipedia.org/wiki/Rottnest_Island",
    imageCredit: "Wikimedia Commons / Wikipedia",
    imageStatus: "已审核",
    tags: ["海岛", "浅海", "西澳"],
    shootingTypes: ["海岛风景", "旅行人像", "野生动物"],
  },
  {
    id: "csv-uluru",
    name: "Uluru / Ayers Rock",
    region: "Northern Territory",
    country: "Australia",
    lat: -25.345,
    lng: 131.0361,
    category: "desert",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/%E8%89%BE%E5%B0%94%E6%96%AF%E5%B1%B1/data=!4m2!3m1!1s0x2b236c2b6d625223:0x43a8cd4d9bc55f21",
    image: "https://upload.wikimedia.org/wikipedia/commons/a/a8/ULURU.jpg",
    imageSource: "https://en.wikipedia.org/wiki/Uluru",
    imageCredit: "Wikimedia Commons / Wikipedia",
    imageStatus: "已审核",
    tags: ["红岩", "荒漠", "澳洲内陆"],
    shootingTypes: ["荒漠风光", "日出日落", "长焦轮廓"],
  },
  {
    id: "csv-heceta-head-lighthouse",
    name: "Heceta Head Lighthouse",
    region: "Oregon Coast",
    country: "United States",
    lat: 44.1374,
    lng: -124.1278,
    category: "coast",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/Heceta+Head+Lighthouse/data=!4m2!3m1!1s0x54c18f638d78ea8b:0xf8d4f33d4bfe56ba",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Evening_Light_At_Heceta_Head_%2827770099658%29.jpg/3840px-Evening_Light_At_Heceta_Head_%2827770099658%29.jpg",
    imageSource: "https://en.wikipedia.org/wiki/Heceta_Head_Light",
    imageCredit: "Wikimedia Commons / Wikipedia",
    imageStatus: "已审核",
    tags: ["灯塔", "俄勒冈海岸", "悬崖"],
    shootingTypes: ["灯塔风景", "海岸长焦", "黄昏"],
  },
  {
    id: "csv-yaquina-head-lighthouse",
    name: "Yaquina Head Lighthouse",
    region: "Newport, Oregon",
    country: "United States",
    lat: 44.6768,
    lng: -124.0794,
    category: "coast",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/Yaquina+Head+Lighthouse/data=!4m2!3m1!1s0x54c1d7cada340249:0x810e71d8862a4028",
    image: "https://upload.wikimedia.org/wikipedia/commons/c/c9/Yaquina_Head_Lighthouse_Oregon_2010.jpg",
    imageSource: "https://en.wikipedia.org/wiki/Yaquina_Head_Light",
    imageCredit: "Wikimedia Commons / Wikipedia",
    imageStatus: "已审核",
    tags: ["灯塔", "海岬", "俄勒冈"],
    shootingTypes: ["灯塔竖构图", "海岸细节", "风暴天气"],
  },
  {
    id: "csv-ecola-point-viewpoint",
    name: "Ecola Point Viewpoint",
    region: "Cannon Beach, Oregon",
    country: "United States",
    lat: 45.9183,
    lng: -123.98,
    category: "coast",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/Ecola+Point+Viewpoint/data=!4m2!3m1!1s0x5494a573c9545ef5:0x8334bdd20e98c68c",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Ecola_State_Park_Haystack_Rock.JPG/3840px-Ecola_State_Park_Haystack_Rock.JPG",
    imageSource: "https://en.wikipedia.org/wiki/Ecola_State_Park",
    imageCredit: "Wikimedia Commons / Wikipedia",
    imageStatus: "已审核",
    tags: ["观景台", "海蚀岩", "俄勒冈"],
    shootingTypes: ["海岸全景", "长焦海蚀岩", "云雾"],
  },
  {
    id: "csv-white-cliffs-of-dover",
    name: "White Cliffs of Dover",
    region: "Kent",
    country: "United Kingdom",
    lat: 51.1078,
    lng: 1.2786,
    category: "coast",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/White+Cliffs+of+Dover/data=!4m2!3m1!1s0x47dea50725545d09:0x98d1ee72403e4a72",
    image: "https://upload.wikimedia.org/wikipedia/commons/7/74/White_Cliffs_of_Dover_02.JPG",
    imageSource: "https://en.wikipedia.org/wiki/White_Cliffs_of_Dover",
    imageCredit: "Wikimedia Commons / Wikipedia",
    imageStatus: "已审核",
    tags: ["白崖", "海岸", "英国"],
    shootingTypes: ["海岸风景", "航拍替代构图", "阴天层次"],
  },
  {
    id: "csv-glenfinnan-viaduct-viewpoint",
    name: "Glenfinnan Viaduct Viewpoint",
    region: "Scottish Highlands",
    country: "United Kingdom",
    lat: 56.8763,
    lng: -5.4319,
    category: "landscape",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/Glenfinnan+Viaduct+Viewpoint+(East)/data=!4m2!3m1!1s0x488eb3221bd6e521:0xf55cabd5fb5e5bcb",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/10/Glenfinnan_Viaduct_-_2022.jpg",
    imageSource: "https://en.wikipedia.org/wiki/Glenfinnan_Viaduct",
    imageCredit: "Wikimedia Commons / Wikipedia",
    imageStatus: "已审核",
    tags: ["高架桥", "苏格兰", "山谷"],
    shootingTypes: ["铁路风景", "长焦列车", "电影感"],
  },
  {
    id: "csv-nijo-castle",
    name: "Nijō Castle",
    region: "Kyoto",
    country: "Japan",
    lat: 35.0142,
    lng: 135.7475,
    category: "urban",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/Nij%C5%8D+Castle/data=!4m2!3m1!1s0x600107d40a2b9b0b:0x106b8759906a2f2f",
    image: "https://upload.wikimedia.org/wikipedia/commons/d/dd/NinomaruPalace.jpg",
    imageSource: "https://en.wikipedia.org/wiki/Nij%C5%8D_Castle",
    imageCredit: "Wikimedia Commons / Wikipedia",
    imageStatus: "已审核",
    tags: ["城堡", "京都", "庭园"],
    shootingTypes: ["历史建筑", "庭园构图", "旅行纪实"],
  },
  {
    id: "csv-belem-tower",
    name: "Belém Tower",
    region: "Lisbon",
    country: "Portugal",
    lat: 38.6917,
    lng: -9.2161,
    category: "urban",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/%E8%B4%9D%E4%BC%A6%E5%A1%94/data=!4m2!3m1!1s0xd1ecb42c3c29c4b:0x3002dcadcf52513f",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Torre_Bel%C3%A9m_April_2009-4a.jpg/3840px-Torre_Bel%C3%A9m_April_2009-4a.jpg",
    imageSource: "https://en.wikipedia.org/wiki/Bel%C3%A9m_Tower",
    imageCredit: "Wikimedia Commons / Wikipedia",
    imageStatus: "已审核",
    tags: ["塔楼", "里斯本", "河岸"],
    shootingTypes: ["建筑外观", "蓝调夜景", "水岸构图"],
  },
  {
    id: "csv-heian-shrine",
    name: "Heian Shrine",
    region: "Kyoto",
    country: "Japan",
    lat: 35.0167,
    lng: 135.7822,
    category: "urban",
    savedDate: "2026-06-19",
    sourceFile: "想去的地点.csv",
    googleUrl: "https://www.google.com/maps/place/%E5%B9%B3%E5%AE%89%E7%A5%9E%E5%AE%AB/data=!4m2!3m1!1s0x600108e5187cc88d:0x75bed992d897454f",
    image: "https://upload.wikimedia.org/wikipedia/commons/5/5f/Heian-jing%C5%AB_daigokuden.jpg",
    imageSource: "https://en.wikipedia.org/wiki/Heian_Shrine",
    imageCredit: "Wikimedia Commons / Wikipedia",
    imageStatus: "已审核",
    tags: ["神社", "京都", "朱红建筑"],
    shootingTypes: ["神社建筑", "和服人像", "对称构图"],
  },
];

function reviewedImage(file, source, credit = "Wikimedia Commons / Wikipedia") {
  return {
    image: commonsImage(file),
    imageSource: source,
    imageCredit: credit,
    imageStatus: "已审核",
  };
}

const importedImageOverrides = {
  "csv-ipanema-beach": reviewedImage("Ipanema_rio.jpg", "https://en.wikipedia.org/wiki/Ipanema"),
  "csv-copacabana-beach": reviewedImage("Praia_de_Copacabana_-_Rio_de_Janeiro,_Brasil.jpg", "https://en.wikipedia.org/wiki/Copacabana,_Rio_de_Janeiro"),
  "csv-tung-wan-beach": reviewedImage("Blick über Cheung Chau.JPG", "https://en.wikipedia.org/wiki/Cheung_Chau"),
  "csv-nungwi-beach": reviewedImage("Original_4b713299-08fb-4d32-9299-6844e8a97a78_IMG_20211201_154556.jpg", "https://en.wikipedia.org/wiki/Nungwi"),
  "csv-carpinteria-city-beach": reviewedImage("Carpinteria_State_Beach.jpg", "https://en.wikipedia.org/wiki/Carpinteria_State_Beach"),
  "csv-repulse-bay-beach": reviewedImage("View_of_Repulse_Bay_from_Sir_Cecil's_Ride.jpg", "https://en.wikipedia.org/wiki/Repulse_Bay"),
  "csv-factory-butte": reviewedImage("Factory_Butte,_Wayne_County,_Utah.jpg", "https://commons.wikimedia.org/wiki/File:Factory_Butte,_Wayne_County,_Utah.jpg", "Wikimedia Commons"),
  "csv-matanuska-glacier": reviewedImage("Matanuska_Glacier_8859s.JPG", "https://en.wikipedia.org/wiki/Matanuska_Glacier"),
  "csv-murphy-dome": reviewedImage("Murphy_Dome_AFS_Alaska.jpg", "https://commons.wikimedia.org/wiki/File:Murphy_Dome_AFS_Alaska.jpg", "Wikimedia Commons"),
  "csv-knik-glacier": reviewedImage("Knikglacier.JPG", "https://en.wikipedia.org/wiki/Knik_Glacier"),
  "csv-laguna-beach": reviewedImage("Laguna_Beach_photo_montage.jpg", "https://en.wikipedia.org/wiki/Laguna_Beach,_California"),
  "csv-my-khe-beach": reviewedImage("My_Khe_Beach,_Da_Nang,_Vietnam.jpg", "https://commons.wikimedia.org/wiki/File:My_Khe_Beach,_Da_Nang,_Vietnam.jpg", "Wikimedia Commons"),
  "csv-boccadasse-beach": reviewedImage("Boccadasse_e_Portofino_all'Alba.jpg", "https://en.wikipedia.org/wiki/Boccadasse"),
  "csv-le-morne-public-beach": reviewedImage("Le_Morne_Peninsula_in_Mauritius_(53697779236).jpg", "https://en.wikipedia.org/wiki/Le_Morne_Brabant"),
  "csv-blue-bay-mauritius": reviewedImage("Blue_Bay_Mauritius_(23456132492).jpg", "https://en.wikipedia.org/wiki/Blue_Bay_Marine_Park"),
  "csv-flic-en-flac": reviewedImage("Mauritius_flic_en_flac_beach.jpg", "https://en.wikipedia.org/wiki/Flic-en-Flac"),
  "csv-trona-pinnacles": reviewedImage("BLM_Winter_Bucket_List_-7-_Trona_Pinnacles,_California,_for_Out_of_This_World_Rock_Formations_(15515503494).jpg", "https://en.wikipedia.org/wiki/Trona_Pinnacles"),
  "csv-mammoth-lakes": reviewedImage("Mammoth_Lakes_Village.jpg", "https://en.wikipedia.org/wiki/Mammoth_Lakes,_California"),
  "csv-convict-lake": reviewedImage("Convict_Lake,_Sierra_Nevada_Range,_CA_9-16a_(In_Explore)_(30501371946).jpg", "https://en.wikipedia.org/wiki/Convict_Lake"),
  "csv-bodega-bay": reviewedImage("View_from_Bodega_Head_-_March_2011_-_Sarah_Stierch.jpg", "https://commons.wikimedia.org/wiki/File:View_from_Bodega_Head_-_March_2011_-_Sarah_Stierch.jpg", "Wikimedia Commons"),
  "csv-glass-beach": reviewedImage("Glass_Beach_Fort_Bragg.jpg", "https://en.wikipedia.org/wiki/Glass_Beach_(Fort_Bragg,_California)"),
  "csv-big-bear-lake": reviewedImage("BBV_Summer_2019_-33.jpg", "https://en.wikipedia.org/wiki/Big_Bear_Lake,_California"),
  "csv-yosemite-valley": reviewedImage("Tunnel_View,_Yosemite_Valley,_Yosemite_NP_-_Diliff.jpg", "https://en.wikipedia.org/wiki/Yosemite_Valley"),
  "csv-big-sky-mountain-village": reviewedImage("Lone_Mountain_Sunset_(32727260230).jpg", "https://en.wikipedia.org/wiki/Big_Sky,_Montana"),
  "csv-martins-beach": reviewedImage("Martin's_Beach_(44942914911).jpg", "https://commons.wikimedia.org/wiki/File:Martin%27s_Beach_(44942914911).jpg", "Wikimedia Commons"),
  "csv-huntington-chinese-garden": reviewedImage("Huntington_Library_Chinese_garden.jpg", "https://commons.wikimedia.org/wiki/File:Huntington_Library_Chinese_garden.jpg", "Wikimedia Commons"),
  "csv-san-blas-view-point": reviewedImage("Plaza_de_San_Blas,_Cusco,_Perú.jpg", "https://commons.wikimedia.org/wiki/File:Plaza_de_San_Blas,_Cusco,_Per%C3%BA.jpg", "Wikimedia Commons"),
  "csv-shwedagon-pagoda": reviewedImage("Shwedagon_Pagoda_2017.jpg", "https://en.wikipedia.org/wiki/Shwedagon_Pagoda"),
  "csv-vermilion-lakes": reviewedImage("Vermillion_Lakes,_Banff.jpg", "https://en.wikipedia.org/wiki/Vermilion_Lakes"),
  "csv-miles-canyon": reviewedImage("Miles_Canyon_Rapids.jpg", "https://commons.wikimedia.org/wiki/File:Miles_Canyon_Rapids.jpg", "Wikimedia Commons"),
  "csv-twelve-apostles-viewpoint": reviewedImage("The_Twelve_Apostles_2011.jpg", "https://en.wikipedia.org/wiki/The_Twelve_Apostles_(Victoria)"),
  "csv-marshall-point-lighthouse": reviewedImage("Marshall_Point_Lighthouse_Lighthouse.JPG", "https://en.wikipedia.org/wiki/Marshall_Point_Light"),
  "csv-hawaii-volcanoes": reviewedImage("Pāhoehoe_and_Aa_flows_at_Hawaii.jpg", "https://en.wikipedia.org/wiki/Hawai%CA%BBi_Volcanoes_National_Park"),
  "csv-tokyo-tower": reviewedImage("Tokyo_Tower_2023.jpg", "https://en.wikipedia.org/wiki/Tokyo_Tower"),
  "csv-diablo-lake-vista-point": reviewedImage("Diablo_Lake_(Washington_State).jpg", "https://en.wikipedia.org/wiki/Diablo_Lake"),
  "csv-steptoe-butte": reviewedImage("Steptoe_butte.jpg", "https://en.wikipedia.org/wiki/Steptoe_Butte"),
  "csv-cannon-beach": reviewedImage("Haystack_Rock,_Oregon_(drone_photograph).jpg", "https://en.wikipedia.org/wiki/Cannon_Beach,_Oregon"),
  "csv-victoria-beach": reviewedImage("Victoria_Beach_Pirate_Tower_Nov_2019.jpg", "https://commons.wikimedia.org/wiki/File:Victoria_Beach_Pirate_Tower_Nov_2019.jpg", "Wikimedia Commons"),
  "csv-krka-national-park": reviewedImage("Krkawatervallen.jpg", "https://en.wikipedia.org/wiki/Krka_National_Park"),
  "csv-sognsvann-lake": reviewedImage("Sognsvann_Oslo.JPG", "https://en.wikipedia.org/wiki/Sognsvann"),
  "csv-glenorchy-wharf": reviewedImage("Glenorchy_wharf_and_red_shed_at_Lake_Wakatipu.jpg", "https://en.wikipedia.org/wiki/Glenorchy,_New_Zealand"),
  "csv-namib-naukluft-national-park": reviewedImage("Namib-Naukluft_Sand_Dunes_(2011).jpg", "https://en.wikipedia.org/wiki/Namib-Naukluft_National_Park"),
  "csv-corfe-castle": reviewedImage("Corfe_Castle,_Dorset.jpg", "https://en.wikipedia.org/wiki/Corfe_Castle"),
  "csv-mount-rainier-national-park": reviewedImage("Mount_Rainier_from_above_Myrtle_Falls_in_August.JPG", "https://en.wikipedia.org/wiki/Mount_Rainier_National_Park"),
  "csv-forth-bridges-viewpoint": reviewedImage("Forth_Bridge_2022.jpg", "https://en.wikipedia.org/wiki/Forth_Bridge"),
  "csv-lugard-road-viewpoint": reviewedImage("Lugard_road.jpg", "https://en.wikipedia.org/wiki/Lugard_Road"),
  "csv-kowloon-peak-viewing-point": reviewedImage("Kowloon_Peak_2.jpg", "https://en.wikipedia.org/wiki/Kowloon_Peak"),
  "csv-arashiyama": reviewedImage("Arashiyama_013.jpg", "https://en.wikipedia.org/wiki/Arashiyama"),
  "csv-burj-khalifa": reviewedImage("Burj_Khalifa_(worlds_tallest_building)_and_the_Dubai_skyline_(25781049892).jpg", "https://en.wikipedia.org/wiki/Burj_Khalifa"),
  "csv-big-bend-national-park": reviewedImage("Canyon,_Rio_Grande,_Texas.jpeg", "https://en.wikipedia.org/wiki/Big_Bend_National_Park"),
  "csv-antelope-island-state-park": reviewedImage("Antelope_Island_Cove_2005.jpg", "https://en.wikipedia.org/wiki/Antelope_Island"),
  "csv-cleary-summit-aurora": reviewedImage("Aurora_-_Fairbanks_-_29592590465.jpg", "https://commons.wikimedia.org/wiki/File:Aurora_-_Fairbanks_-_29592590465.jpg", "Wikimedia Commons"),
  "csv-kenai-fjords-national-park": reviewedImage("Kenai_Fjords_coast.jpg", "https://en.wikipedia.org/wiki/Kenai_Fjords_National_Park"),
  "csv-oshino-hakkai": reviewedImage("Oshino-Hakkai-Nakaike.jpg", "https://commons.wikimedia.org/wiki/File:Oshino-Hakkai-Nakaike.jpg", "Wikimedia Commons"),
  "csv-mont-saint-michel-abbey": reviewedImage("FranceNormandieLeMontSaintMichelAbbaye.jpg", "https://en.wikipedia.org/wiki/Mont-Saint-Michel_Abbey"),
  "csv-valley-of-fire-state-park": reviewedImage("Valley_of_fire_State_Park.jpg", "https://en.wikipedia.org/wiki/Valley_of_Fire_State_Park"),
  "csv-antelope-canyon": reviewedImage("USA_Antelope-Canyon.jpg", "https://en.wikipedia.org/wiki/Antelope_Canyon"),
  "csv-crowley-lake-stone-columns": reviewedImage("Columns_at_Crowley_Lake_California.jpg", "https://commons.wikimedia.org/wiki/File:Columns_at_Crowley_Lake_California.jpg", "Wikimedia Commons"),
  "csv-niagara-falls-state-park": reviewedImage("Niagara_Falls_2009.jpg", "https://en.wikipedia.org/wiki/Niagara_Falls_State_Park"),
  "csv-fern-canyon": reviewedImage("Fern_Canyon_in_Redwood_National_Park,_California_with_tree_upside_down..jpg", "https://en.wikipedia.org/wiki/Fern_Canyon"),
  "csv-hearst-castle": reviewedImage("Hearst_Castle_Casa_Grande_September_2012_panorama_2.jpg", "https://en.wikipedia.org/wiki/Hearst_Castle"),
  "csv-everglades-national-park": reviewedImage("Sunset_over_the_River_of_Grass,_NPSphoto,_G.Gardner_(9255157507).jpg", "https://en.wikipedia.org/wiki/Everglades_National_Park"),
};

function makeImportedSpot(item) {
  const importedDate = item.savedDate || "2026-06-19";
  const sourceLabel = item.sourceFile ? `从 ${item.sourceFile} ` : "从";
  const imageOverride = importedImageOverrides[item.id] || {};

  return {
    id: item.id,
    name: item.name,
    region: item.region,
    country: item.country,
    lat: item.lat,
    lng: item.lng,
    category: item.category,
    status: "CSV 导入",
    updated: item.updated || importedDate,
    photoDate: item.photoDate || importedDate,
    bestTime: item.bestTime || (item.category === "coast" ? "清晨或日落" : "日出或日落"),
    difficulty: item.difficulty || "待确认",
    crowd: item.crowd || "待确认",
    lens: item.lens || (item.category === "desert" ? "24-70mm / 70-200mm" : "24-70mm"),
    image: item.image || imageOverride.image || "assets/imported-placeholder.svg",
    imageSource: item.imageSource || imageOverride.imageSource,
    imageCredit: item.imageCredit || imageOverride.imageCredit,
    imageStatus: item.imageStatus || imageOverride.imageStatus || "待补图",
    video: item.video || `https://www.youtube.com/results?search_query=${encodeURIComponent(`${item.name} photography location`)}`,
    summary: item.summary || "从 Google Maps 收藏 CSV 精选导入，已保留原始地图链接；现场状态、限制、交通、停车和许可信息等待后续补充。",
    address: item.address || `${item.name}, ${item.region}, ${item.country}`,
    tags: ["CSV导入", ...item.tags],
    shootingTypes: item.shootingTypes,
    sourceLinks: [{ label: "Google Maps 原收藏", url: item.googleUrl }],
    comments: [
      { user: "CSV Import", date: importedDate, kind: "来源", text: `${sourceLabel}CSV 中筛选导入。坐标为公开常用位置近似值，建议后续逐点校正。` },
    ],
  };
}

spots.push(...importedCsvSpots.map(makeImportedSpot));

const mediaStormCreator = {
  name: "影视飓风",
  logo: "assets/ysjf-logo.png",
  url: "https://space.bilibili.com/946974",
  label: "影视飓风内容出现地点",
};

const mediaStormSpots = [
  {
    id: "ysjf-avenue-of-baobabs",
    name: "猴面包树大道",
    region: "Morondava, Menabe",
    country: "Madagascar",
    lat: -20.2508,
    lng: 44.4197,
    category: "landscape",
    status: "内容已核对",
    updated: "2026-08-06",
    photoDate: "2026-05-27",
    bestTime: "日出或日落",
    difficulty: "中等",
    crowd: "中",
    lens: "24-70mm / 70-200mm",
    image: "https://i1.hdslb.com/bfs/archive/513c7e25f396510721554edbe1702a456bfcf54c.jpg@1280w_720h",
    imageSource: "https://www.bilibili.com/video/BV1EZGy6xEoM/",
    imageCredit: "影视飓风 / bilibili",
    imageStatus: "视频来源",
    video: "https://www.bilibili.com/video/BV1EZGy6xEoM/",
    summary: "《第一次去非洲拍样片日记…》中的马达加斯加代表性自然点位。道路与成排猴面包树形成极强纵深，适合日出、日落和长焦压缩。",
    address: "Avenue of the Baobabs, RN8, Morondava, Madagascar",
    tags: ["影视飓风", "猴面包树", "自然", "日落"],
    shootingTypes: ["自然风光", "旅行纪录", "日出日落", "长焦压缩"],
    creator: mediaStormCreator,
    locationConfidence: "高",
    videos: [{ label: "第一次去非洲拍样片日记…", url: "https://www.bilibili.com/video/BV1EZGy6xEoM/" }],
    sourceLinks: [
      { label: "影视飓风视频", url: "https://www.bilibili.com/video/BV1EZGy6xEoM/" },
      { label: "飓风素材库", url: "https://www.ysjf.com/material" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-06", kind: "核对", text: "视频公开说明确认拍摄地为马达加斯加；该地标具有明确画面特征。具体机位仍建议结合现场道路开放情况复核。" }],
  },
  {
    id: "ysjf-geneva-lakefront",
    name: "日内瓦湖畔 · 大喷泉",
    region: "Geneva",
    country: "Switzerland",
    lat: 46.2074,
    lng: 6.1559,
    category: "urban",
    status: "城市已确认",
    updated: "2026-08-06",
    photoDate: "2026-05-22",
    bestTime: "清晨或蓝调时刻",
    difficulty: "轻松",
    crowd: "中",
    lens: "24-70mm / 微距",
    image: "https://i1.hdslb.com/bfs/archive/5b0c10c80ad8bf4789b41860cadc70e8c144245b.jpg@1280w_720h",
    imageSource: "https://www.bilibili.com/video/BV1vkVB6NEuR/",
    imageCredit: "影视飓风 / bilibili",
    imageStatus: "视频来源",
    video: "https://www.bilibili.com/video/BV1vkVB6NEuR/",
    summary: "《“超微距”下的瑞士长什么样？》公开说明确认拍摄城市为日内瓦。湖畔以大喷泉为清晰锚点，适合城市环境、湖面反光和微距细节组合。",
    address: "Jet d'Eau, Quai Gustave-Ador, Geneva, Switzerland",
    tags: ["影视飓风", "日内瓦", "湖畔", "城市"],
    shootingTypes: ["城市风景", "湖畔人像", "微距细节", "蓝调夜景"],
    creator: mediaStormCreator,
    locationConfidence: "中",
    videos: [{ label: "“超微距”下的瑞士长什么样？", url: "https://www.bilibili.com/video/BV1vkVB6NEuR/" }],
    sourceLinks: [
      { label: "影视飓风视频", url: "https://www.bilibili.com/video/BV1vkVB6NEuR/" },
      { label: "飓风素材库", url: "https://www.ysjf.com/material" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-06", kind: "核对", text: "城市由视频公开说明确认；当前以日内瓦湖畔代表性机位落点，尚未视为视频逐帧确认的精确机位。" }],
  },
  {
    id: "ysjf-tengger-desert-restoration",
    name: "腾格里沙漠治沙区域",
    region: "Zhongwei, Ningxia",
    country: "China",
    lat: 37.559,
    lng: 105.012,
    category: "desert",
    status: "区域点",
    updated: "2026-08-06",
    photoDate: "2026-05-28",
    bestTime: "清晨或傍晚",
    difficulty: "中等",
    crowd: "低",
    lens: "24-70mm / 70-200mm",
    image: "https://i1.hdslb.com/bfs/archive/af434541e40f0402ac850fc6783faa3ed5bfdda9.jpg@1280w_720h",
    imageSource: "https://www.bilibili.com/video/BV1TR766zEvE/",
    imageCredit: "影视飓风 / bilibili",
    imageStatus: "视频来源",
    video: "https://www.bilibili.com/video/BV1TR766zEvE/",
    summary: "《在沙漠里种了1800万棵树，然后呢？》公开说明确认拍摄发生在腾格里沙漠边缘治沙区域。当前落点用于表示中卫段区域，不代表单一树场入口。",
    address: "腾格里沙漠东南缘治沙区域（中卫段，区域点）",
    tags: ["影视飓风", "腾格里沙漠", "治沙", "区域点"],
    shootingTypes: ["荒漠风光", "生态纪录", "人物采访", "长焦纹理"],
    creator: mediaStormCreator,
    locationConfidence: "区域级",
    videos: [{ label: "在沙漠里种了1800万棵树，然后呢？", url: "https://www.bilibili.com/video/BV1TR766zEvE/" }],
    sourceLinks: [
      { label: "影视飓风视频", url: "https://www.bilibili.com/video/BV1TR766zEvE/" },
      { label: "飓风素材库", url: "https://www.ysjf.com/material" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-06", kind: "精度", text: "视频只公开到腾格里沙漠边缘及治沙项目，当前坐标为中卫段区域锚点，后续需根据素材或团队补充校正具体入口。" }],
  },
  {
    id: "ysjf-sangke-grassland",
    name: "桑科草原",
    region: "Gannan, Gansu",
    country: "China",
    lat: 35.117,
    lng: 102.435,
    category: "landscape",
    status: "区域待复核",
    updated: "2026-08-06",
    photoDate: "2026-07-18",
    bestTime: "清晨或傍晚",
    difficulty: "中等",
    crowd: "中",
    lens: "24-70mm / 70-200mm",
    image: "https://i2.hdslb.com/bfs/archive/3ea2d3f65e612f3021873bffa8abd6dcbbf3e7c0.jpg@1280w_720h",
    imageSource: "https://www.bilibili.com/video/BV13PKV6zEUB/",
    imageCredit: "影视飓风 / bilibili",
    imageStatus: "视频来源",
    video: "https://www.bilibili.com/video/BV13PKV6zEUB/",
    summary: "《探访草原深处，我们拍到了……》公开说明确认目的地为甘南草原腹地。当前以桑科草原作为第一版区域锚点，适合高原风光、牧区人文与长焦层次。",
    address: "桑科草原，夏河县，甘南藏族自治州（区域待复核）",
    tags: ["影视飓风", "甘南", "草原", "区域待复核"],
    shootingTypes: ["高原风光", "人文纪录", "旅行人像", "长焦山体"],
    creator: mediaStormCreator,
    locationConfidence: "区域级",
    videos: [{ label: "探访草原深处，我们拍到了……", url: "https://www.bilibili.com/video/BV13PKV6zEUB/" }],
    sourceLinks: [
      { label: "影视飓风视频", url: "https://www.bilibili.com/video/BV13PKV6zEUB/" },
      { label: "飓风素材库", url: "https://www.ysjf.com/material" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-06", kind: "精度", text: "视频确认到甘南地区，但公开说明未给出全部机位；桑科草原为第一版区域锚点，需继续结合正片画面核对。" }],
  },
  {
    id: "ysjf-chaozhou-paifang-street",
    name: "潮州牌坊街",
    region: "Chaozhou, Guangdong",
    country: "China",
    lat: 23.6664,
    lng: 116.6476,
    category: "urban",
    status: "画面待复核",
    updated: "2026-08-06",
    photoDate: "2026-07-03",
    bestTime: "清晨或夜间亮灯后",
    difficulty: "轻松",
    crowd: "高",
    lens: "24-70mm / 50mm",
    image: "https://i2.hdslb.com/bfs/archive/95d0b8d119f59ac9fee6a9488d98fbe61222013b.jpg@1280w_720h",
    imageSource: "https://www.bilibili.com/video/BV1st7G6WEYR/",
    imageCredit: "影视飓风 / bilibili",
    imageStatus: "视频来源",
    video: "https://www.bilibili.com/video/BV1st7G6WEYR/",
    summary: "《去了一趟潮汕。》围绕潮汕食物、建筑和人文展开。牌坊街作为潮州古城代表性步行街，适合建筑轴线、夜景、人流和小吃纪实；精确镜头仍待逐帧复核。",
    address: "太平路牌坊街，湘桥区，潮州市，广东省",
    tags: ["影视飓风", "潮汕", "古城", "人文"],
    shootingTypes: ["街头纪实", "建筑细节", "夜景", "美食人文"],
    creator: mediaStormCreator,
    locationConfidence: "中低",
    videos: [{ label: "去了一趟潮汕。", url: "https://www.bilibili.com/video/BV1st7G6WEYR/" }],
    sourceLinks: [
      { label: "影视飓风视频", url: "https://www.bilibili.com/video/BV1st7G6WEYR/" },
      { label: "飓风素材库", url: "https://www.ysjf.com/material" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-06", kind: "核对", text: "潮汕地区由视频公开说明确认；牌坊街为画面特征明显的候选点，当前保留待复核标记。" }],
  },
  {
    id: "ysjf-fort-worth-stockyards",
    name: "沃思堡牲畜交易区",
    region: "Fort Worth, Texas",
    country: "United States",
    lat: 32.788,
    lng: -97.3484,
    category: "urban",
    status: "画面待复核",
    updated: "2026-08-06",
    photoDate: "2026-07-10",
    bestTime: "上午赶牛活动前后或傍晚",
    difficulty: "轻松",
    crowd: "中高",
    lens: "24-70mm / 70-200mm",
    image: "https://i0.hdslb.com/bfs/archive/3d9b6aadf15eecf72ba94ca45cb05c245fe824c9.jpg@1280w_720h",
    imageSource: "https://www.bilibili.com/video/BV1LoN76dEmF/",
    imageCredit: "影视飓风 / bilibili",
    imageStatus: "视频来源",
    video: "https://www.bilibili.com/video/BV1LoN76dEmF/",
    summary: "《去了一趟得克萨斯州。》围绕得州烧烤与牛仔文化展开。沃思堡牲畜交易区保留砖石街区、畜栏和赶牛活动，是本期内容的高辨识度候选点。",
    address: "Fort Worth Stockyards, 131 E Exchange Ave, Fort Worth, TX 76164",
    tags: ["影视飓风", "得克萨斯", "牛仔文化", "候选机位"],
    shootingTypes: ["旅行纪录", "西部人文", "街头纪实", "长焦动作"],
    creator: mediaStormCreator,
    locationConfidence: "中",
    videos: [{ label: "去了一趟得克萨斯州。", url: "https://www.bilibili.com/video/BV1LoN76dEmF/" }],
    sourceLinks: [
      { label: "影视飓风视频", url: "https://www.bilibili.com/video/BV1LoN76dEmF/" },
      { label: "飓风素材库", url: "https://www.ysjf.com/material" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-06", kind: "精度", text: "得克萨斯州及牛仔文化由视频公开说明确认；当前点位结合公开行程线索选为代表性候选机位，仍需对照正片画面复核。" }],
  },
  {
    id: "ysjf-manchester-castlefield",
    name: "曼彻斯特 Castlefield 工业遗产区",
    region: "Manchester, England",
    country: "United Kingdom",
    lat: 53.4744,
    lng: -2.254,
    category: "urban",
    status: "城市已确认",
    updated: "2026-08-06",
    photoDate: "2026-03-31",
    bestTime: "傍晚至蓝调时刻",
    difficulty: "轻松",
    crowd: "中",
    lens: "24-70mm / 35mm",
    image: "https://i0.hdslb.com/bfs/archive/366feb6fb62237f3fc2b767d13c6409da856656c.jpg@1280w_720h",
    imageSource: "https://www.bilibili.com/video/BV1hFX6BFECi/",
    imageCredit: "影视飓风 / bilibili",
    imageStatus: "视频来源",
    video: "https://www.bilibili.com/video/BV1hFX6BFECi/",
    summary: "《去了一趟英国-李四维篇》公开说明确认拍摄城市为曼彻斯特。Castlefield 的运河、高架铁路与红砖工业建筑适合呈现当地工业城市气质，当前作为区域锚点。",
    address: "Castlefield, Manchester, United Kingdom（区域点）",
    tags: ["影视飓风", "曼彻斯特", "工业遗产", "城市已确认"],
    shootingTypes: ["城市风景", "建筑摄影", "旅行纪录", "蓝调夜景"],
    creator: mediaStormCreator,
    locationConfidence: "中",
    videos: [{ label: "去了一趟英国-李四维篇", url: "https://www.bilibili.com/video/BV1hFX6BFECi/" }],
    sourceLinks: [
      { label: "影视飓风视频", url: "https://www.bilibili.com/video/BV1hFX6BFECi/" },
      { label: "飓风素材库", url: "https://www.ysjf.com/material" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-06", kind: "精度", text: "视频公开说明确认到曼彻斯特；Castlefield 为工业城市主题的区域锚点，尚未视为逐帧确认的唯一机位。" }],
  },
  {
    id: "ysjf-san-francisco-california-street",
    name: "旧金山 California Street 街拍区",
    region: "San Francisco, California",
    country: "United States",
    lat: 37.7925,
    lng: -122.407,
    category: "urban",
    status: "街拍区域待复核",
    updated: "2026-08-06",
    photoDate: "2026-03-07",
    bestTime: "日落后至夜间",
    difficulty: "轻松",
    crowd: "中高",
    lens: "35mm / 50mm / 70-200mm",
    image: "https://i1.hdslb.com/bfs/archive/227c454fbfbe11222c60021a1f8d787902008daf.jpg@1280w_720h",
    imageSource: "https://www.bilibili.com/video/BV1okNwzFEHt/",
    imageCredit: "影视飓风 / bilibili",
    imageStatus: "视频来源",
    video: "https://www.bilibili.com/video/BV1okNwzFEHt/",
    summary: "《跟着夜景摄影师拍旧金山，我悟了…》确认在旧金山进行夜间街拍。California Street 一带具有坡道、缆车、车流和城市灯光层次，当前作为街拍区域锚点。",
    address: "California Street near Chinatown and Nob Hill, San Francisco（区域点）",
    tags: ["影视飓风", "旧金山", "夜景", "街拍区域"],
    shootingTypes: ["夜间街拍", "城市风景", "长焦压缩", "旅行纪录"],
    creator: mediaStormCreator,
    locationConfidence: "区域级",
    videos: [{ label: "跟着夜景摄影师拍旧金山，我悟了…", url: "https://www.bilibili.com/video/BV1okNwzFEHt/" }],
    sourceLinks: [
      { label: "影视飓风视频", url: "https://www.bilibili.com/video/BV1okNwzFEHt/" },
      { label: "飓风素材库", url: "https://www.ysjf.com/material" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-06", kind: "精度", text: "旧金山夜间街拍由视频公开说明确认；当前落点为典型街拍区域，具体街段和镜头方向仍待正片复核。" }],
  },
  {
    id: "ysjf-beihai-silver-beach",
    name: "北海银滩 · 广西滨海拍摄区域",
    region: "Beihai, Guangxi",
    country: "China",
    lat: 21.4054,
    lng: 109.1314,
    category: "landscape",
    status: "区域待复核",
    updated: "2026-08-06",
    photoDate: "2026-03-19",
    bestTime: "退潮前后或日落",
    difficulty: "轻松",
    crowd: "中高",
    lens: "16-35mm / 24-70mm",
    image: "https://i2.hdslb.com/bfs/archive/a664e21b4dfe7122a452d3950929197dd5e2922e.jpg@1280w_720h",
    imageSource: "https://www.bilibili.com/video/BV1uNwCzdEqF/",
    imageCredit: "影视飓风 / bilibili",
    imageStatus: "视频来源",
    video: "https://www.bilibili.com/video/BV1uNwCzdEqF/",
    summary: "《去了一趟广西。》包含赶海、传统民俗与当地饮食内容。当前以北海银滩作为广西滨海内容的第一版区域锚点，便于记录潮位、海滩光线和海边人文。",
    address: "北海银滩旅游度假区，银海区，北海市，广西（区域待复核）",
    tags: ["影视飓风", "广西", "海滩", "区域待复核"],
    shootingTypes: ["滨海风光", "赶海纪实", "旅行人像", "日落"],
    creator: mediaStormCreator,
    locationConfidence: "区域级",
    videos: [{ label: "去了一趟广西。", url: "https://www.bilibili.com/video/BV1uNwCzdEqF/" }],
    sourceLinks: [
      { label: "影视飓风视频", url: "https://www.bilibili.com/video/BV1uNwCzdEqF/" },
      { label: "飓风素材库", url: "https://www.ysjf.com/material" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-06", kind: "精度", text: "广西与滨海赶海内容由视频公开说明确认；北海银滩为区域候选点，不代表全部海边镜头均在此拍摄。" }],
  },
  {
    id: "ysjf-ulan-butong-storm",
    name: "乌兰布统草原 · 赤峰风暴拍摄区域",
    region: "Chifeng, Inner Mongolia",
    country: "China",
    lat: 42.505,
    lng: 117.238,
    category: "landscape",
    status: "区域点",
    updated: "2026-08-06",
    photoDate: "2025-09-22",
    bestTime: "雷暴过境前后（以安全为先）",
    difficulty: "高",
    crowd: "低",
    lens: "16-35mm / 24-70mm / 70-200mm",
    image: "https://i2.hdslb.com/bfs/archive/f145fb1b3bd72519a44ef4f39544813dc0f577cd.jpg@1280w_720h",
    imageSource: "https://www.bilibili.com/video/BV1yUnFzGEwP/",
    imageCredit: "影视飓风 / bilibili",
    imageStatus: "视频来源",
    video: "https://www.bilibili.com/video/BV1yUnFzGEwP/",
    summary: "《追着风暴拍样片，能拍到什么？》公开说明确认团队在内蒙古赤峰追拍风暴。乌兰布统草原地形开阔，当前作为赤峰风暴拍摄区域锚点。",
    address: "乌兰布统草原，克什克腾旗，赤峰市，内蒙古（区域点）",
    tags: ["影视飓风", "赤峰", "风暴", "区域点"],
    shootingTypes: ["风暴摄影", "草原风光", "延时摄影", "长焦天气"],
    creator: mediaStormCreator,
    locationConfidence: "区域级",
    videos: [{ label: "追着风暴拍样片，能拍到什么？", url: "https://www.bilibili.com/video/BV1yUnFzGEwP/" }],
    sourceLinks: [
      { label: "影视飓风视频", url: "https://www.bilibili.com/video/BV1yUnFzGEwP/" },
      { label: "飓风素材库", url: "https://www.ysjf.com/material" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-06", kind: "安全", text: "赤峰由视频公开说明确认，当前坐标为区域锚点。风暴拍摄存在雷击、冰雹和强风风险，应以预警、撤离路线和远距离观察为先。" }],
  },
  {
    id: "ysjf-brazil-christ-redeemer",
    name: "Christ the Redeemer",
    region: "Rio de Janeiro, Rio de Janeiro",
    country: "Brazil",
    lat: -22.9519,
    lng: -43.2105,
    category: "landscape",
    status: "画面已确认",
    updated: "2026-08-07",
    photoDate: "1985-01-21",
    bestTime: "日出后或日落前",
    difficulty: "中等",
    crowd: "高",
    lens: "16-35mm / 24-70mm / 航拍视角",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Corcovado_foto_a%C3%A9rea.jpg/1280px-Corcovado_foto_a%C3%A9rea.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Corcovado_foto_a%C3%A9rea.jpg",
    imageCredit: "Sergio Valle Duarte / Wikimedia Commons",
    imageStatus: "实景资料",
    video: "https://www.youtube.com/results?search_query=Christ+the+Redeemer+Rio+photography",
    summary: "《在巴西能拍到什么？》00:49-01:20 样片段落中的明确地标。约 00:57 可见基督像与里约城市、海湾和山体关系，适合广角环境、长焦城市层次及日落方向的风光镜头。",
    address: "Parque Nacional da Tijuca, Alto da Boa Vista, Rio de Janeiro, Brazil",
    tags: ["影视飓风", "巴西样片日记", "里约热内卢", "地标", "画面已确认"],
    shootingTypes: ["城市风光", "航拍", "旅行纪录", "日出日落"],
    creator: mediaStormCreator,
    locationConfidence: "高",
    videos: [{ label: "Christ the Redeemer 摄影参考", url: "https://www.youtube.com/results?search_query=Christ+the+Redeemer+Rio+photography" }],
    sourceLinks: [
      { label: "影视飓风视频", url: "https://www.bilibili.com/video/BV1AwTu6EEpB/" },
      { label: "飓风素材库", url: "https://www.ysjf.com/material" },
      { label: "实景图片来源", url: "https://commons.wikimedia.org/wiki/File:Corcovado_foto_a%C3%A9rea.jpg" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-07", kind: "逐帧核对", text: "视频 00:49-01:20 为用户提示的样片段落；约 00:57 的雕像轮廓、山顶位置和城市背景可高置信匹配 Christ the Redeemer。" }],
  },
  {
    id: "ysjf-brazil-domingos-cardoso-atelier",
    name: "Atelie Domingos Cardoso",
    region: "Santa Teresa, Rio de Janeiro",
    country: "Brazil",
    lat: -22.9213,
    lng: -43.1873,
    category: "urban",
    status: "地址已确认",
    updated: "2026-08-07",
    photoDate: "2024-08-11",
    bestTime: "上午或傍晚",
    difficulty: "轻松",
    crowd: "中",
    lens: "24-70mm / 35mm / 50mm",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Street_Art_in_Favela_Santa_Teresa._Rio_de_Janeiro.jpg/1280px-Street_Art_in_Favela_Santa_Teresa._Rio_de_Janeiro.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Street_Art_in_Favela_Santa_Teresa._Rio_de_Janeiro.jpg",
    imageCredit: "AlvarezC.Jtha / Wikimedia Commons",
    imageStatus: "街区实景资料",
    video: "https://www.youtube.com/results?search_query=Santa+Teresa+Rio+street+photography",
    summary: "视频约 07:58-08:31 的样片与工作室段落可读到 Atelie Domingos Cardoso 招牌。里约市旅游局公布的地址位于 Santa Teresa；当前坐标按门牌落在街道级，适合街头人文、壁画、工作室环境与山城街巷拍摄。",
    address: "R. Alm. Alexandrino, 342 Loja A, Santa Teresa, Rio de Janeiro, Brazil",
    tags: ["影视飓风", "巴西样片日记", "Santa Teresa", "街头艺术", "地址已确认"],
    shootingTypes: ["街头纪实", "艺术空间", "建筑细节", "旅行人像"],
    creator: mediaStormCreator,
    locationConfidence: "街道级",
    videos: [{ label: "Santa Teresa 街头摄影参考", url: "https://www.youtube.com/results?search_query=Santa+Teresa+Rio+street+photography" }],
    sourceLinks: [
      { label: "影视飓风视频", url: "https://www.bilibili.com/video/BV1AwTu6EEpB/" },
      { label: "里约市旅游局地点页", url: "https://riotur.rio/que_fazer/atelie-domingos-cardoso/" },
      { label: "飓风素材库", url: "https://www.ysjf.com/material" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-07", kind: "核对", text: "画面招牌与 Atelie Domingos Cardoso 一致；官方地址为 R. Alm. Alexandrino 342-A。当前使用街道级坐标，实际入口仍应以现场门牌为准。" }],
  },
  {
    id: "ysjf-brazil-meeting-of-waters",
    name: "Meeting of Waters",
    region: "Manaus, Amazonas",
    country: "Brazil",
    lat: -3.1367,
    lng: -59.9047,
    category: "landscape",
    status: "画面已确认",
    updated: "2026-08-07",
    photoDate: "2018-02-10",
    bestTime: "上午或晴天侧光",
    difficulty: "中等",
    crowd: "中",
    lens: "24-70mm / 70-200mm / 航拍视角",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Meeting_of_Waters_%28Manaus%29.jpg/1280px-Meeting_of_Waters_%28Manaus%29.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Meeting_of_Waters_(Manaus).jpg",
    imageCredit: "Ana Claudia Jatahy - MTUR / Wikimedia Commons",
    imageStatus: "实景资料",
    video: "https://www.youtube.com/results?search_query=Meeting+of+Waters+Manaus+aerial",
    summary: "视频约 13:58-14:59 可见深色 Rio Negro 与泥沙色 Solimoes River 并行汇合的强烈色带，能明确匹配 Manaus 东南侧的 Meeting of Waters。常规到达方式为乘船，航拍需单独核查当地空域与保护规定。",
    address: "Confluence of the Rio Negro and Solimoes River, Manaus, Amazonas, Brazil",
    tags: ["影视飓风", "巴西样片日记", "亚马逊", "河流交汇", "画面已确认"],
    shootingTypes: ["自然风光", "航拍", "旅行纪录", "长焦纹理"],
    creator: mediaStormCreator,
    locationConfidence: "高",
    videos: [{ label: "Meeting of Waters 航拍参考", url: "https://www.youtube.com/results?search_query=Meeting+of+Waters+Manaus+aerial" }],
    sourceLinks: [
      { label: "影视飓风视频", url: "https://www.bilibili.com/video/BV1AwTu6EEpB/" },
      { label: "飓风素材库", url: "https://www.ysjf.com/material" },
      { label: "地点坐标资料", url: "https://www.wikidata.org/wiki/Q656597" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-07", kind: "逐帧核对", text: "约 13:58-14:59 的黑色与棕黄色水体边界是该地点的独特视觉特征。坐标采用公开资料中的河流汇合中心，不代表游船固定停靠点。" }],
  },
  {
    id: "ysjf-brazil-rio-negro-rds",
    name: "Rio Negro Sustainable Development Reserve",
    region: "Iranduba / Novo Airao, Amazonas",
    country: "Brazil",
    lat: -2.9889,
    lng: -60.7016,
    category: "landscape",
    status: "区域待复核",
    updated: "2026-08-07",
    photoDate: "2018-10-19",
    bestTime: "白天并提前预约",
    difficulty: "高",
    crowd: "低",
    lens: "24-70mm / 50mm",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Tribo_Indigena_Tatuyos_-Reserva_de_Desenvolvimento_Sustentavel_do_Rio_Negro.jpg/1280px-Tribo_Indigena_Tatuyos_-Reserva_de_Desenvolvimento_Sustentavel_do_Rio_Negro.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Tribo_Indigena_Tatuyos_-Reserva_de_Desenvolvimento_Sustentavel_do_Rio_Negro.jpg",
    imageCredit: "AnaChina / Wikimedia Commons",
    imageStatus: "区域实景资料",
    video: "https://www.youtube.com/results?search_query=Rio+Negro+Sustainable+Development+Reserve+Brazil",
    summary: "视频约 15:58-18:58 出现亚马逊森林、河岸与原住民文化展示画面。服饰和表演形式与 Manaus 周边 Tatuyo 文化访问项目相似，但视频未公开村落名称，因此只落到 Rio Negro 保护区的区域中心，不提供社区或私人区域精确坐标。",
    address: "Rio Negro Sustainable Development Reserve, Amazonas, Brazil (regional point)",
    tags: ["影视飓风", "巴西样片日记", "Rio Negro", "文化纪录", "区域待复核"],
    shootingTypes: ["人文纪录", "自然风光", "河岸环境", "旅行纪录"],
    creator: mediaStormCreator,
    locationConfidence: "区域级",
    videos: [{ label: "Rio Negro 保护区影像参考", url: "https://www.youtube.com/results?search_query=Rio+Negro+Sustainable+Development+Reserve+Brazil" }],
    sourceLinks: [
      { label: "影视飓风视频", url: "https://www.bilibili.com/video/BV1AwTu6EEpB/" },
      { label: "Rio Negro 保护区资料", url: "https://uc.socioambiental.org/pt-br/arp/5036" },
      { label: "飓风素材库", url: "https://www.ysjf.com/material" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-07", kind: "精度与礼仪", text: "该点仅表示视频中亚马逊文化段落的候选区域。拍摄社区成员、仪式或生活空间前应取得明确许可，并遵守当地向导、保护区和社区规则。" }],
  },
  {
    id: "ysjf-brazil-janauari-ecological-park",
    name: "Janauari Ecological Park",
    region: "Iranduba / Manaus, Amazonas",
    country: "Brazil",
    lat: -3.225,
    lng: -59.9976,
    category: "landscape",
    status: "湖区级匹配",
    updated: "2026-08-07",
    photoDate: "2012-07-28",
    bestTime: "上午至午后，按水位与天气调整",
    difficulty: "中等",
    crowd: "中",
    lens: "24-70mm / 70-200mm",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Vit%C3%B3rias_R%C3%A9gias_Rio_Solim%C3%B5es_Amazonas.JPG/1280px-Vit%C3%B3rias_R%C3%A9gias_Rio_Solim%C3%B5es_Amazonas.JPG",
    imageSource: "https://commons.wikimedia.org/wiki/File:Vit%C3%B3rias_R%C3%A9gias_Rio_Solim%C3%B5es_Amazonas.JPG",
    imageCredit: "Francisco Lusivaldo Marques / Wikimedia Commons",
    imageStatus: "湖区实景资料",
    video: "https://www.youtube.com/results?search_query=Janauari+Ecological+Park+Manaus",
    summary: "视频约 14:30 后进入 Manaus 水路与雨林行程，随后出现河岸聚落、湿地森林和野生动物样片。该组合与 Meeting of Waters 常见船游线路中的 Janauari 湖区高度一致；当前坐标采用公开实景图片的拍摄位置，属于湖区级锚点，不代表固定码头或动物拍摄点。",
    address: "Lago Janauari, Iranduba, Amazonas, Brazil (lake-area point; access by boat)",
    tags: ["影视飓风", "巴西样片日记", "Janauari", "湿地", "湖区级匹配"],
    shootingTypes: ["湿地风光", "野生动物", "河岸纪录", "长焦生态"],
    creator: mediaStormCreator,
    locationConfidence: "湖区级",
    videos: [{ label: "Janauari Ecological Park 影像参考", url: "https://www.youtube.com/results?search_query=Janauari+Ecological+Park+Manaus" }],
    sourceLinks: [
      { label: "影视飓风视频", url: "https://www.bilibili.com/video/BV1AwTu6EEpB/" },
      { label: "Janauari 实景与坐标资料", url: "https://commons.wikimedia.org/wiki/File:Vit%C3%B3rias_R%C3%A9gias_Rio_Solim%C3%B5es_Amazonas.JPG" },
      { label: "飓风素材库", url: "https://www.ysjf.com/material" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-07", kind: "生态与精度", text: "视频没有显示园区名称，因此按行程、湿地环境和动物段落做湖区级匹配。优先选择远距离观察与长焦拍摄，不投喂、不触摸，也不要参加以圈养野生动物合影为卖点的项目。" }],
  },
  {
    id: "ysjf-brazil-tatuyo-community",
    name: "Tatuyo Indigenous Community Cultural Visit",
    region: "Lower Rio Negro, Manaus, Amazonas",
    country: "Brazil",
    lat: -2.94,
    lng: -60.34,
    category: "urban",
    status: "区域级匹配",
    updated: "2026-08-07",
    photoDate: "2018-10-19",
    bestTime: "仅限社区开放时段并提前预约",
    difficulty: "高",
    crowd: "预约制",
    lens: "35mm / 50mm / 70-200mm",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Tribo_Indigena_Tatuyos_-Reserva_de_Desenvolvimento_Sustentavel_do_Rio_Negro.jpg/1280px-Tribo_Indigena_Tatuyos_-Reserva_de_Desenvolvimento_Sustentavel_do_Rio_Negro.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Tribo_Indigena_Tatuyos_-Reserva_de_Desenvolvimento_Sustentavel_do_Rio_Negro.jpg",
    imageCredit: "AnaChina / Wikimedia Commons",
    imageStatus: "区域文化实景资料",
    video: "https://www.youtube.com/results?search_query=Tatuyo+Indigenous+Community+Manaus",
    summary: "视频约 17:58-18:20 的样片清楚记录羽饰、面部纹样、传统管乐与集体表演。画面特征与 Manaus 官方资料中的 Tatuyo 社区文化访问项目高度相似，但视频没有给出社区名称；为保护社区空间，本点只标示 Lower Rio Negro 的区域位置，不公开住宅或仪式空间坐标。",
    address: "Lower Rio Negro, Manaus, Amazonas, Brazil (regional point; boat access from Marina do Davi)",
    tags: ["影视飓风", "巴西样片日记", "Tatuyo", "文化纪录", "区域级匹配"],
    shootingTypes: ["人文纪录", "传统音乐", "环境人像", "文化活动"],
    creator: mediaStormCreator,
    locationConfidence: "区域级",
    videos: [{ label: "Tatuyo 社区文化影像参考", url: "https://www.youtube.com/results?search_query=Tatuyo+Indigenous+Community+Manaus" }],
    sourceLinks: [
      { label: "影视飓风视频", url: "https://www.bilibili.com/video/BV1AwTu6EEpB/" },
      { label: "Manaus 市政府社区资料", url: "https://www.manaus.am.gov.br/noticia/concultura/comunidade-tatuyo/" },
      { label: "巴西官方负责任文化旅行介绍", url: "https://feel.visitbrasil.com/imersao-indigena-no-rio-negro/" },
      { label: "实景图片来源", url: "https://commons.wikimedia.org/wiki/File:Tribo_Indigena_Tatuyos_-Reserva_de_Desenvolvimento_Sustentavel_do_Rio_Negro.jpg" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-07", kind: "社区礼仪", text: "该点是视频画面与公开文化项目的区域级匹配，不等于确认具体拍摄村落。到访和拍摄应通过社区认可的渠道预约；人物、仪式、儿童、住宅与录音均需分别取得明确许可。" }],
  },
  {
    id: "ysjf-south-africa-boulders-penguins",
    name: "Boulders Penguin Colony",
    region: "Simon's Town, Western Cape",
    country: "South Africa",
    lat: -34.1972,
    lng: 18.4512,
    category: "coast",
    status: "画面已确认",
    updated: "2026-08-07",
    photoDate: "2006-02-16",
    bestTime: "开园后清晨或傍晚柔光",
    difficulty: "轻松",
    crowd: "中高",
    lens: "70-200mm / 100-400mm",
    image: "assets/ysjf-location-sa-boulders.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Penguins_on_boulders_beach.jpg",
    imageCredit: "Daemonic Kangaroo / Wikimedia Commons",
    imageStatus: "点位实景资料",
    video: "https://www.youtube.com/results?search_query=Boulders+Beach+penguins+photography",
    summary: "《我们拍到了水下风暴》约 01:00-05:30 的企鹅段落可见花岗岩海岸、沙丘植被、非洲企鹅及繁殖区环境，与 Simon's Town 的 Boulders Penguin Colony 高度一致。观景步道适合长焦生态与环境镜头，拍摄时需与企鹅保持距离。",
    address: "Kleintuin Road, Simon's Town, Cape Town, South Africa",
    tags: ["影视飓风", "南非样片日记", "非洲企鹅", "海岸", "画面已确认"],
    shootingTypes: ["野生动物", "滨海风光", "生态纪录", "长焦特写"],
    creator: mediaStormCreator,
    locationConfidence: "高",
    videos: [{ label: "Boulders Penguin Colony 影像参考", url: "https://www.youtube.com/results?search_query=Boulders+Beach+penguins+photography" }],
    sourceLinks: [
      { label: "影视飓风视频", url: "https://www.bilibili.com/video/BV1c7GA6kEqN/" },
      { label: "SANParks 官方地点页", url: "https://www.sanparks.org/parks/table-mountain/what-to-do/attractions/boulders-penguin-colony" },
      { label: "实景图片来源", url: "https://commons.wikimedia.org/wiki/File:Penguins_on_boulders_beach.jpg" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-07", kind: "逐帧核对", text: "视频企鹅段的沙滩、低矮植被和繁殖区画面与 Boulders 高度吻合。请始终停留在开放步道和观景区，不触摸、不追逐、不投喂企鹅。" }],
  },
  {
    id: "ysjf-south-africa-hout-bay-harbour",
    name: "Hout Bay Harbour",
    region: "Hout Bay, Cape Town",
    country: "South Africa",
    lat: -34.049,
    lng: 18.3458,
    category: "coast",
    status: "画面匹配",
    updated: "2026-08-07",
    photoDate: "2004-10-27",
    bestTime: "上午工作时段或傍晚",
    difficulty: "轻松",
    crowd: "中高",
    lens: "24-70mm / 70-200mm",
    image: "assets/ysjf-location-sa-hout-bay.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Hout_bay_harbor.jpg",
    imageCredit: "Johnny24 / Wikimedia Commons",
    imageStatus: "点位实景资料",
    video: "https://www.youtube.com/results?search_query=Hout+Bay+Harbour+Cape+Town+seals",
    summary: "视频约 03:00-03:20 出现游艇桅杆、工作港区与在人群附近活动的海豹。环境布局与 Hout Bay Harbour 的工作渔港、游艇区和游客步行区域相符；当前按港区级落点记录，不把海豹出现位置视为固定机位。",
    address: "Harbour Road, Hout Bay, Cape Town, South Africa",
    tags: ["影视飓风", "南非样片日记", "渔港", "海豹", "港区级匹配"],
    shootingTypes: ["港口纪实", "野生动物", "旅行纪录", "长焦环境"],
    creator: mediaStormCreator,
    locationConfidence: "中高",
    videos: [{ label: "Hout Bay Harbour 影像参考", url: "https://www.youtube.com/results?search_query=Hout+Bay+Harbour+Cape+Town+seals" }],
    sourceLinks: [
      { label: "影视飓风视频", url: "https://www.bilibili.com/video/BV1c7GA6kEqN/" },
      { label: "Cape Town Tourism 港区市场页", url: "https://www.capetown.travel/listing/bay-harbour-market/" },
      { label: "实景图片来源", url: "https://commons.wikimedia.org/wiki/File:Hout_bay_harbor.jpg" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-07", kind: "安全与精度", text: "画面可匹配到 Hout Bay 港区，但海豹会移动，不能把单次出现位置当作固定点。不要投喂、触摸或付费诱导野生海豹表演。" }],
  },
  {
    id: "ysjf-south-africa-rocky-bay-resorts",
    name: "Rocky Bay Resorts",
    region: "Park Rynie, KwaZulu-Natal",
    country: "South Africa",
    lat: -30.3357,
    lng: 30.7342,
    category: "coast",
    status: "运营地已确认",
    updated: "2026-08-07",
    photoDate: "2015-10-22",
    bestTime: "清晨出海前或傍晚海岸光线",
    difficulty: "中等",
    crowd: "低至中",
    lens: "16-35mm / 24-70mm",
    image: "assets/ysjf-location-sa-rocky-bay.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Rocky_Bay_Resorts,_Park_Rynie,_South_Africa_(Unsplash).jpg",
    imageCredit: "Darrel Collins / Wikimedia Commons",
    imageStatus: "点位实景资料",
    video: "https://www.youtube.com/results?search_query=Rocky+Bay+Park+Rynie+South+Africa",
    summary: "视频约 06:20-07:10 的潜水准备段可见 Mokarran Dive Charters 标识和海滨度假村环境。该运营方公开地址位于 Rocky Bay Resorts，且从这里的受控下水点出海；此点适合作为团队潜水行程的岸上基地与海岸环境机位。",
    address: "1 Old Main Road, Park Rynie, 4182, South Africa",
    tags: ["影视飓风", "南非样片日记", "潜水基地", "Rocky Bay", "运营地已确认"],
    shootingTypes: ["潜水准备", "滨海风光", "旅行纪录", "幕后纪实"],
    creator: mediaStormCreator,
    locationConfidence: "高",
    videos: [{ label: "Rocky Bay 海岸影像参考", url: "https://www.youtube.com/results?search_query=Rocky+Bay+Park+Rynie+South+Africa" }],
    sourceLinks: [
      { label: "影视飓风视频", url: "https://www.bilibili.com/video/BV1c7GA6kEqN/" },
      { label: "Mokarran 官方出海说明", url: "https://www.mokarrandive.com/boat-rides" },
      { label: "实景图片来源", url: "https://commons.wikimedia.org/wiki/File:Rocky_Bay_Resorts,_Park_Rynie,_South_Africa_(Unsplash).jpg" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-07", kind: "逐帧核对", text: "潜水服上的 Mokarran Dive Charters 字样与其公开地址、Rocky Bay 受控下水点一致。潜水和船拍必须由合资格运营方组织，并以海况判断为准。" }],
  },
  {
    id: "ysjf-south-africa-sardine-run-waters",
    name: "KwaZulu-Natal Sardine Run Waters",
    region: "Off Park Rynie, KwaZulu-Natal",
    country: "South Africa",
    lat: -30.335,
    lng: 30.815,
    category: "coast",
    status: "海域区域点",
    updated: "2026-08-07",
    photoDate: "2022-07-03",
    bestTime: "每年冬季迁徙期，以运营方和海况为准",
    difficulty: "很高",
    crowd: "低",
    lens: "水下广角 / 鱼眼 / 70-200mm 船拍",
    image: "assets/ysjf-location-sa-sardine-run.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Sardine_run_in_South_Africa_2022.jpg",
    imageCredit: "Borut Furlan / Wikimedia Commons",
    imageStatus: "南非沙丁鱼迁徙实景资料",
    video: "https://www.youtube.com/results?search_query=South+Africa+sardine+run+underwater",
    summary: "视频约 05:40-15:40 的核心样片记录沙丁鱼群、海豚、鲸类与追逐鱼群的海鸟。团队岸上基地可确认在 Park Rynie，但鱼群和拍摄船持续移动，因此本点以 Rocky Bay 外海作为区域锚点，不宣称为单一精确下潜坐标。",
    address: "Indian Ocean off Park Rynie, KwaZulu-Natal, South Africa (regional marine point)",
    tags: ["影视飓风", "南非样片日记", "沙丁鱼风暴", "水下摄影", "区域点"],
    shootingTypes: ["水下摄影", "野生动物", "船拍", "自然纪录"],
    creator: mediaStormCreator,
    locationConfidence: "区域级",
    videos: [{ label: "South Africa Sardine Run 影像参考", url: "https://www.youtube.com/results?search_query=South+Africa+sardine+run+underwater" }],
    sourceLinks: [
      { label: "影视飓风视频", url: "https://www.bilibili.com/video/BV1c7GA6kEqN/" },
      { label: "PADI Sardine Run 资料", url: "https://www.padi.com/dive-site/south-africa/sardine-run-wild-coast-south-africa/" },
      { label: "实景图片来源", url: "https://commons.wikimedia.org/wiki/File:Sardine_run_in_South_Africa_2022.jpg" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-07", kind: "区域精度", text: "沙丁鱼迁徙没有固定点位，坐标只表示本次已确认运营基地外海的区域中心。实际拍摄位置由船长、观察机、鱼群与海况共同决定。" }],
  },
  {
    id: "ysjf-south-africa-sea-point-promenade",
    name: "Sea Point Promenade",
    region: "Cape Town, Western Cape",
    country: "South Africa",
    lat: -33.9207,
    lng: 18.377,
    category: "urban",
    status: "航拍画面已确认",
    updated: "2026-08-07",
    photoDate: "2010-12-26",
    bestTime: "日落前后或清晨",
    difficulty: "轻松",
    crowd: "中高",
    lens: "24-70mm / 70-200mm",
    image: "assets/ysjf-location-sa-sea-point.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Sea_Point,_Cape_Town,_South_Africa_(5293670223).jpg",
    imageCredit: "Derek Keats / Wikimedia Commons",
    imageStatus: "点位实景资料",
    video: "https://www.youtube.com/results?search_query=Sea+Point+Promenade+Cape+Town+photography",
    summary: "视频约 17:20 的直升机样片清楚呈现 Sea Point 海岸线、滨海草地、Beach Road 与高层住宅的组合。地面可沿 promenade 拍摄城市海岸、人流与大西洋落日；航拍或直升机拍摄需另行核查空域与运营许可。",
    address: "Sea Point Promenade, Beach Road, Cape Town, South Africa",
    tags: ["影视飓风", "南非样片日记", "Sea Point", "城市海岸", "航拍画面已确认"],
    shootingTypes: ["城市风景", "滨海纪实", "日落", "航拍"],
    creator: mediaStormCreator,
    locationConfidence: "高",
    videos: [{ label: "Sea Point Promenade 摄影参考", url: "https://www.youtube.com/results?search_query=Sea+Point+Promenade+Cape+Town+photography" }],
    sourceLinks: [
      { label: "影视飓风视频", url: "https://www.bilibili.com/video/BV1c7GA6kEqN/" },
      { label: "Cape Town Tourism 地点页", url: "https://www.capetown.travel/sea-point/" },
      { label: "实景图片来源", url: "https://commons.wikimedia.org/wiki/File:Sea_Point,_Cape_Town,_South_Africa_(5293670223).jpg" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-07", kind: "逐帧核对", text: "约 17:20 的海岸公园、弧形岸线与建筑组合可高置信匹配 Sea Point Promenade。当前坐标落在画面中段的公共滨海步道。" }],
  },
  {
    id: "ysjf-south-africa-cape-point",
    name: "Cape Point",
    region: "Cape Peninsula, Western Cape",
    country: "South Africa",
    lat: -34.3569,
    lng: 18.4969,
    category: "landscape",
    status: "视频标注已确认",
    updated: "2026-08-07",
    photoDate: "2007-10-21",
    bestTime: "上午或傍晚，避开强风与低云",
    difficulty: "中等",
    crowd: "中高",
    lens: "16-35mm / 24-70mm / 70-200mm",
    image: "assets/ysjf-location-sa-cape-point.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Lighthouse_Cape_Point,_South_Africa.JPG",
    imageCredit: "S. Lukas / Wikimedia Commons",
    imageStatus: "点位实景资料",
    video: "https://www.youtube.com/results?search_query=Cape+Point+South+Africa+photography",
    summary: "视频约 17:50 的航拍样片直接标注 Cape Point，可见云层贴近半岛山脊、峭壁与外海。该点适合灯塔、海崖、天气层次与大尺度海岸构图，强风和低云会显著影响拍摄与步道开放。",
    address: "Cape Point, Table Mountain National Park, Cape Peninsula, South Africa",
    tags: ["影视飓风", "南非样片日记", "Cape Point", "海崖", "视频标注已确认"],
    shootingTypes: ["海岸风光", "灯塔", "天气摄影", "航拍"],
    creator: mediaStormCreator,
    locationConfidence: "高",
    videos: [{ label: "Cape Point 摄影参考", url: "https://www.youtube.com/results?search_query=Cape+Point+South+Africa+photography" }],
    sourceLinks: [
      { label: "影视飓风视频", url: "https://www.bilibili.com/video/BV1c7GA6kEqN/" },
      { label: "SANParks 官方地点页", url: "https://www.sanparks.org/parks/table-mountain/what-to-do/attractions/cape-of-good-hope-cape-point" },
      { label: "实景图片来源", url: "https://commons.wikimedia.org/wiki/File:Lighthouse_Cape_Point,_South_Africa.JPG" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-07", kind: "逐帧核对", text: "视频画面直接出现 Cape Point 英文标注，地点置信度高。具体航拍路线仍不等于公共起飞点，现场应遵守国家公园与民航规定。" }],
  },
  {
    id: "ysjf-south-africa-cape-good-hope-wildlife-road",
    name: "Cape of Good Hope Wildlife Road",
    region: "Cape Peninsula, Western Cape",
    country: "South Africa",
    lat: -34.3513,
    lng: 18.4706,
    category: "landscape",
    status: "画面与实景坐标匹配",
    updated: "2026-08-07",
    photoDate: "2022-07-29",
    bestTime: "清晨或傍晚，保持车内观察",
    difficulty: "中等",
    crowd: "中",
    lens: "70-200mm / 100-400mm",
    image: "assets/ysjf-location-sa-cape-good-hope.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Cape_of_Good_hope_ostrich.jpg",
    imageCredit: "Ad Meskens / Wikimedia Commons",
    imageStatus: "带坐标实景资料",
    video: "https://www.youtube.com/results?search_query=Cape+of+Good+Hope+ostrich+wildlife",
    summary: "视频约 18:55-19:35 在开普半岛低矮灌丛道路旁拍到野生鸵鸟。公开带坐标实景照片记录了同一 Cape of Good Hope 道路环境，当前据此设置野生动物道路锚点；动物位置不固定，点位只用于提示常见环境与拍摄规范。",
    address: "Cape of Good Hope Section, Table Mountain National Park, South Africa (wildlife road area)",
    tags: ["影视飓风", "南非样片日记", "鸵鸟", "自然保护区", "区域锚点"],
    shootingTypes: ["野生动物", "长焦生态", "自然风光", "旅行纪录"],
    creator: mediaStormCreator,
    locationConfidence: "区域级",
    videos: [{ label: "Cape of Good Hope 野生动物参考", url: "https://www.youtube.com/results?search_query=Cape+of+Good+Hope+ostrich+wildlife" }],
    sourceLinks: [
      { label: "影视飓风视频", url: "https://www.bilibili.com/video/BV1c7GA6kEqN/" },
      { label: "SANParks 官方地点页", url: "https://www.sanparks.org/parks/table-mountain/what-to-do/attractions/cape-of-good-hope-cape-point" },
      { label: "带坐标实景图片", url: "https://commons.wikimedia.org/wiki/File:Cape_of_Good_hope_ostrich.jpg" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-07", kind: "生态与精度", text: "此坐标来自同一道路环境的公开带坐标鸵鸟照片，不表示视频中的动物停留在固定位置。请在安全停车点或车内使用长焦，严禁靠近、围堵或投喂。" }],
  },
  {
    id: "ysjf-south-africa-kwandwe-game-reserve",
    name: "Kwandwe Private Game Reserve",
    region: "Eastern Cape",
    country: "South Africa",
    lat: -33.1301,
    lng: 26.5283,
    category: "landscape",
    status: "车辆标识已确认",
    updated: "2026-08-07",
    photoDate: "官方图库",
    bestTime: "清晨或傍晚，由向导安排",
    difficulty: "高",
    crowd: "预约制",
    lens: "100-400mm / 200-600mm",
    image: "assets/ysjf-location-kwandwe.jpg",
    imageSource: "https://www.kwandwe.com/experiences-gallery/",
    imageCredit: "Kwandwe Private Game Reserve",
    imageStatus: "地点官方图库",
    video: "https://www.youtube.com/results?search_query=Kwandwe+Private+Game+Reserve+wildlife",
    summary: "视频约 21:35-22:30 的狮子样片中，敞篷越野车侧面可清楚读到 KWANDWE。该保护区位于 Eastern Cape 的 Great Fish River 两岸，公开资料确认拥有狮子等大型野生动物；拍摄必须跟随保护区向导和车辆规则。",
    address: "Heatherton Towers, Fort Brown District, Eastern Cape 6140, South Africa",
    tags: ["影视飓风", "南非样片日记", "Kwandwe", "狮子", "车辆标识已确认"],
    shootingTypes: ["野生动物", "长焦生态", "自然纪录", "车辆跟拍"],
    creator: mediaStormCreator,
    locationConfidence: "高",
    videos: [{ label: "Kwandwe 野生动物影像参考", url: "https://www.youtube.com/results?search_query=Kwandwe+Private+Game+Reserve+wildlife" }],
    sourceLinks: [
      { label: "影视飓风视频", url: "https://www.bilibili.com/video/BV1c7GA6kEqN/" },
      { label: "Kwandwe 官方野生动物页", url: "https://www.kwandwe.com/wildlife/" },
      { label: "Kwandwe 官方图库", url: "https://www.kwandwe.com/experiences-gallery/" },
      { label: "官方到达坐标", url: "https://www.kwandwe.com/wp-content/uploads/Kwandwe-Private-Game-Reserve-Directions.pdf" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-07", kind: "逐帧核对", text: "样片车辆侧面的 KWANDWE 字样可直接确认保护区。地图点采用保护区中心，不公开动物实时位置；所有离车、机位和拍摄距离须由现场向导决定。" }],
  },
  {
    id: "ysjf-2025-tumpak-sewu",
    name: "Tumpak Sewu Waterfall",
    region: "Lumajang, East Java",
    country: "Indonesia",
    lat: -8.23118,
    lng: 112.91788,
    category: "landscape",
    status: "官方素材条目已确认",
    updated: "2026-08-11",
    photoDate: "2018-11-10",
    bestTime: "旱季清晨，避开正午硬光与午后降雨",
    difficulty: "中高",
    crowd: "中高",
    lens: "14-24mm / 24-70mm / 无人机",
    image: "assets/ysjf-location-tumpak-sewu.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Tumpak_sewu_waterfall.jpg",
    imageCredit: "Muhyiddin / Wikimedia Commons",
    imageStatus: "点位实景资料",
    video: "https://www.youtube.com/results?search_query=Tumpak+Sewu+Waterfall+photography",
    summary: "年度样片约 00:54-00:58 出现从瀑布正上方俯拍的环形水帘，与影视飓风素材库中“赛武瀑布”系列及 Tumpak Sewu 的放射状地貌一致。地图落点位于 Sidomulyo 一侧的主要观景区域；谷底路线湿滑且水量变化快。",
    address: "Jalan Tumpak Sewu, Sidomulyo, Pronojiwo, Lumajang, East Java, Indonesia",
    tags: ["影视飓风", "2025年度样片", "赛武瀑布", "瀑布", "官方条目已确认"],
    shootingTypes: ["自然风光", "航拍", "慢门瀑布", "环境人像"],
    creator: mediaStormCreator,
    locationConfidence: "高",
    creatorVideo: { title: "影视飓风年度样片（2025 精选）", url: "https://www.bilibili.com/video/BV1NGZtBwELa/", thumbnail: "assets/ysjf-video-2025-showreel.jpg" },
    videos: [{ label: "Tumpak Sewu 堪景参考", url: "https://www.youtube.com/results?search_query=Tumpak+Sewu+Waterfall+photography" }],
    sourceLinks: [
      { label: "年度样片", url: "https://www.bilibili.com/video/BV1NGZtBwELa/" },
      { label: "影视飓风官方素材条目", url: "https://www.ysjf.com/material/m-000181449605934092288" },
      { label: "Lumajang 官方旅游资料", url: "https://lumajangtourism.com/" },
      { label: "实景图片来源", url: "https://commons.wikimedia.org/wiki/File:Tumpak_sewu_waterfall.jpg" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-11", kind: "逐帧核对", text: "环形水帘和官方“赛武瀑布”素材条目可以互相印证。雨季、暴雨后和水位异常时不要进入谷底；无人机拍摄需现场确认景区和当地空域规则。" }],
  },
  {
    id: "ysjf-2025-komodo-loh-liang",
    name: "Loh Liang, Komodo National Park",
    region: "Komodo Island, East Nusa Tenggara",
    country: "Indonesia",
    lat: -8.56076,
    lng: 119.4977,
    category: "landscape",
    status: "官方素材条目已确认",
    updated: "2026-08-11",
    photoDate: "2015-05-20",
    bestTime: "清晨，由国家公园向导统一安排",
    difficulty: "中高",
    crowd: "中",
    lens: "70-200mm / 100-400mm",
    image: "assets/ysjf-location-komodo.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Komodo_dragon_(Varanus_komodoensis).jpg",
    imageCredit: "Charles J. Sharp / Wikimedia Commons",
    imageStatus: "科莫多岛实景资料",
    video: "https://www.youtube.com/results?search_query=Komodo+National+Park+dragon+photography",
    summary: "年度样片约 01:12-01:16 的科莫多巨蜥镜头与影视飓风“样片日记-印度尼西亚”官方素材条目直接对应。Loh Liang 是进入科莫多岛的主要访客入口，本点用于记录有向导陪同的陆地拍摄区域，不代表动物固定出现位置。",
    address: "Loh Liang, Komodo Island, West Manggarai, East Nusa Tenggara, Indonesia",
    tags: ["影视飓风", "2025年度样片", "科莫多巨蜥", "国家公园", "野生动物"],
    shootingTypes: ["野生动物", "生态纪录", "长焦特写", "自然风光"],
    creator: mediaStormCreator,
    locationConfidence: "高",
    creatorVideo: { title: "影视飓风年度样片（2025 精选）", url: "https://www.bilibili.com/video/BV1NGZtBwELa/", thumbnail: "assets/ysjf-video-2025-showreel.jpg" },
    videos: [{ label: "Komodo National Park 影像参考", url: "https://www.youtube.com/results?search_query=Komodo+National+Park+dragon+photography" }],
    sourceLinks: [
      { label: "年度样片", url: "https://www.bilibili.com/video/BV1NGZtBwELa/" },
      { label: "影视飓风官方素材条目", url: "https://www.ysjf.com/material/m-000181449606122835968" },
      { label: "印度尼西亚官方 Loh Liang 介绍", url: "https://www.indonesia.travel/id/id/destination/bali-nusa-tenggara/east-nusa-tenggara/loh-liang" },
      { label: "实景图片来源", url: "https://commons.wikimedia.org/wiki/File:Komodo_dragon_(Varanus_komodoensis).jpg" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-11", kind: "生态安全", text: "科莫多巨蜥是会主动移动的野生动物。必须跟随国家公园向导，保持向导指定距离，不追逐、不投喂，也不要为了低机位脱离步道。" }],
  },
  {
    id: "ysjf-2025-mount-fuji",
    name: "Mount Fuji",
    region: "Shizuoka / Yamanashi",
    country: "Japan",
    lat: 35.36284,
    lng: 138.73077,
    category: "landscape",
    status: "官方素材条目已确认",
    updated: "2026-08-11",
    photoDate: "2019-03-24",
    bestTime: "冬春清晨，低湿度和高能见度时段",
    difficulty: "因机位而异",
    crowd: "中高",
    lens: "70-200mm / 100-400mm / 航拍视角",
    image: "assets/ysjf-location-mount-fuji.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Aerial_view_of_Mount_Fuji_20190324.jpg",
    imageCredit: "Suicasmo / Wikimedia Commons",
    imageStatus: "航拍实景资料",
    video: "https://www.youtube.com/results?search_query=Mount+Fuji+aerial+photography",
    summary: "年度样片约 01:30-01:34 出现完整富士山锥体及云层，影视飓风日本样片素材库同时列有四条“富士山”素材。当前坐标采用山体中心用于地图识别；视频视角属于远距离或航空视角，并不是可直接到达的地面机位。",
    address: "Mount Fuji, Shizuoka / Yamanashi, Japan (mountain center; choose a legal public viewpoint)",
    tags: ["影视飓风", "2025年度样片", "富士山", "航拍视角", "官方条目已确认"],
    shootingTypes: ["山岳风光", "长焦层次", "延时", "航空摄影"],
    creator: mediaStormCreator,
    locationConfidence: "高",
    creatorVideo: { title: "影视飓风年度样片（2025 精选）", url: "https://www.bilibili.com/video/BV1NGZtBwELa/", thumbnail: "assets/ysjf-video-2025-showreel.jpg" },
    videos: [{ label: "Mount Fuji 摄影参考", url: "https://www.youtube.com/results?search_query=Mount+Fuji+aerial+photography" }],
    sourceLinks: [
      { label: "年度样片", url: "https://www.bilibili.com/video/BV1NGZtBwELa/" },
      { label: "影视飓风官方素材条目", url: "https://www.ysjf.com/material/m-000170614797754568704" },
      { label: "实景图片来源", url: "https://commons.wikimedia.org/wiki/File:Aerial_view_of_Mount_Fuji_20190324.jpg" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-11", kind: "机位说明", text: "画面可以确认主体为富士山，但无法仅凭混剪确认航空器路线。地图点用于定位山体；地面拍摄应另外选择开放观景点，飞行拍摄须遵守日本航空与地方管理规定。" }],
  },
  {
    id: "ysjf-2025-tokyo-skytree",
    name: "Tokyo Skytree",
    region: "Sumida, Tokyo",
    country: "Japan",
    lat: 35.71005,
    lng: 139.81071,
    category: "urban",
    status: "官方素材条目已确认",
    updated: "2026-08-11",
    photoDate: "2017-01-29",
    bestTime: "蓝调时刻至入夜",
    difficulty: "轻松",
    crowd: "高",
    lens: "24-70mm / 70-200mm",
    image: "assets/ysjf-location-tokyo-skytree.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Tokyo_Skytree_DSC05774.jpg",
    imageCredit: "Zengame / Wikimedia Commons",
    imageStatus: "点位实景资料",
    video: "https://www.youtube.com/results?search_query=Tokyo+Skytree+cityscape+photography",
    summary: "年度样片约 01:44 的东京城市画面可见东京晴空塔，官方“样片日记-日本”素材库也单独列有晴空塔日景和夜景条目。塔下、隅田公园和浅草沿岸都能获得不同尺度的城市构图；商业机位与三脚架规则需按场地确认。",
    address: "1 Chome-1-2 Oshiage, Sumida City, Tokyo 131-0045, Japan",
    tags: ["影视飓风", "2025年度样片", "东京晴空塔", "城市天际线", "官方条目已确认"],
    shootingTypes: ["城市风光", "建筑", "夜景", "长焦压缩"],
    creator: mediaStormCreator,
    locationConfidence: "高",
    creatorVideo: { title: "影视飓风年度样片（2025 精选）", url: "https://www.bilibili.com/video/BV1NGZtBwELa/", thumbnail: "assets/ysjf-video-2025-showreel.jpg" },
    videos: [{ label: "Tokyo Skytree 摄影参考", url: "https://www.youtube.com/results?search_query=Tokyo+Skytree+cityscape+photography" }],
    sourceLinks: [
      { label: "年度样片", url: "https://www.bilibili.com/video/BV1NGZtBwELa/" },
      { label: "影视飓风官方素材条目", url: "https://www.ysjf.com/material/m-000170614797687459840" },
      { label: "Tokyo Skytree 官方网站", url: "https://www.tokyo-skytree.jp/en/" },
      { label: "实景图片来源", url: "https://commons.wikimedia.org/wiki/File:Tokyo_Skytree_DSC05774.jpg" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-11", kind: "逐帧核对", text: "年度样片中的塔体轮廓与官方东京样片条目一致。若进入展望台拍摄，应提前确认三脚架、灯具和商业拍摄限制。" }],
  },
  {
    id: "ysjf-2025-manhattan-helicopter-route",
    name: "Manhattan Aerial Photography Route",
    region: "New York City, New York",
    country: "United States",
    lat: 40.75796,
    lng: -73.98553,
    category: "urban",
    status: "航拍路线级匹配",
    updated: "2026-08-11",
    photoDate: "2018-07-10",
    bestTime: "日落前至蓝调时刻，以获批航线和天气为准",
    difficulty: "很高",
    crowd: "预约制",
    lens: "24-70mm / 70-200mm",
    image: "assets/ysjf-location-manhattan-aerial.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:New_York_City_skyline_with_Statue_of_Liberty_at_dusk_aerial_2018.jpg",
    imageCredit: "SebastianBlumeArt / Wikimedia Commons",
    imageStatus: "纽约航空实景资料",
    video: "https://www.youtube.com/results?search_query=Manhattan+open+door+helicopter+photography",
    summary: "年度样片约 01:38-01:44 可见拍摄者在开放式航空器中俯拍 Central Park、东河和下曼哈顿建筑群；影视飓风官方素材库以“纽约市上空”收录同组内容。本点是曼哈顿区域锚点，不是起飞点，也不代表固定航线或允许悬停的位置。",
    address: "Manhattan, New York City, NY, United States (regional aerial route; operator departure point varies)",
    tags: ["影视飓风", "2025年度样片", "纽约", "直升机航拍", "区域点"],
    shootingTypes: ["城市航拍", "天际线", "蓝调夜景", "长焦建筑"],
    creator: mediaStormCreator,
    locationConfidence: "区域级",
    creatorVideo: { title: "影视飓风年度样片（2025 精选）", url: "https://www.bilibili.com/video/BV1NGZtBwELa/", thumbnail: "assets/ysjf-video-2025-showreel.jpg" },
    videos: [{ label: "Manhattan 航空摄影参考", url: "https://www.youtube.com/results?search_query=Manhattan+open+door+helicopter+photography" }],
    sourceLinks: [
      { label: "年度样片", url: "https://www.bilibili.com/video/BV1NGZtBwELa/" },
      { label: "影视飓风官方素材条目", url: "https://www.ysjf.com/material/m-000162193722486165504" },
      { label: "实景图片来源", url: "https://commons.wikimedia.org/wiki/File:New_York_City_skyline_with_Statue_of_Liberty_at_dusk_aerial_2018.jpg" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-11", kind: "路线与安全", text: "画面能确认纽约市上空，但不能反推出运营方、起降点或实际航线。开放式航空摄影必须使用合规运营方和固定装具，不能把地图坐标当作可自行飞行的航点。" }],
  },
  {
    id: "ysjf-2025-venice-beach-skatepark",
    name: "Venice Beach Skatepark",
    region: "Los Angeles, California",
    country: "United States",
    lat: 33.98708,
    lng: -118.47527,
    category: "urban",
    status: "官方素材条目已确认",
    updated: "2026-08-11",
    photoDate: "2018-04-07",
    bestTime: "日落前 1-2 小时",
    difficulty: "轻松",
    crowd: "高",
    lens: "16-35mm / 24-70mm / 70-200mm",
    image: "assets/ysjf-location-venice-skatepark.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Venice_Beach_Skatepark_P4070293.jpg",
    imageCredit: "Alexander Migl / Wikimedia Commons",
    imageStatus: "点位实景资料",
    video: "https://www.youtube.com/results?search_query=Venice+Beach+Skatepark+photography",
    summary: "年度样片约 02:52 的滑板镜头可见 Venice Beach Skatepark 特有的混凝土碗池、太平洋方向低日照和 Santa Monica 山脉轮廓；影视飓风素材库“样片日记-加州”还列有完整威尼斯海滩系列。适合运动、人文和逆光剪影。",
    address: "1800 Ocean Front Walk, Venice, CA 90291, United States",
    tags: ["影视飓风", "2025年度样片", "Venice Beach", "滑板", "官方条目已确认"],
    shootingTypes: ["运动摄影", "街头人文", "日落逆光", "慢动作"],
    creator: mediaStormCreator,
    locationConfidence: "高",
    creatorVideo: { title: "影视飓风年度样片（2025 精选）", url: "https://www.bilibili.com/video/BV1NGZtBwELa/", thumbnail: "assets/ysjf-video-2025-showreel.jpg" },
    videos: [{ label: "Venice Beach Skatepark 影像参考", url: "https://www.youtube.com/results?search_query=Venice+Beach+Skatepark+photography" }],
    sourceLinks: [
      { label: "年度样片", url: "https://www.bilibili.com/video/BV1NGZtBwELa/" },
      { label: "影视飓风官方素材条目", url: "https://www.ysjf.com/material/m-000273083670038188032" },
      { label: "实景图片来源", url: "https://commons.wikimedia.org/wiki/File:Venice_Beach_Skatepark_P4070293.jpg" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-11", kind: "现场礼仪", text: "滑板区是持续运动的公共场地。不要站上行进线路或在碗池边突然后退；近距离人物特写和商业拍摄应先征得本人及场地许可。" }],
  },
  {
    id: "ysjf-2025-circuito-navarra",
    name: "Circuito de Navarra",
    region: "Los Arcos, Navarra",
    country: "Spain",
    lat: 42.56118,
    lng: -2.16498,
    category: "urban",
    status: "赛道标识已确认",
    updated: "2026-08-11",
    photoDate: "2015",
    bestTime: "按公开赛程或获批测试时段",
    difficulty: "高",
    crowd: "赛事时高",
    lens: "70-200mm / 100-400mm",
    image: "assets/ysjf-location-navarra-circuit.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Moto2_FIM_CEV_Repsol_Navarra_2015.jpg",
    imageCredit: "Box Repsol / Wikimedia Commons",
    imageStatus: "赛道实景资料",
    video: "https://www.youtube.com/results?search_query=Circuito+de+Navarra+motorcycle+race",
    summary: "年度样片约 02:34-02:38 的摩托车过弯画面中，观众席横幅可读到 NAVARRA，赛道布局与 Circuito de Navarra 相符。该场地位于 Los Arcos，拍摄通常受赛事证件、媒体区域和安全缓冲区管理。",
    address: "Calle Malvasia 5, 31210 Los Arcos, Navarra, Spain",
    tags: ["影视飓风", "2025年度样片", "Navarra", "摩托车", "标识已确认"],
    shootingTypes: ["赛车运动", "高速追焦", "长焦压缩", "赛事纪录"],
    creator: mediaStormCreator,
    locationConfidence: "高",
    creatorVideo: { title: "影视飓风年度样片（2025 精选）", url: "https://www.bilibili.com/video/BV1NGZtBwELa/", thumbnail: "assets/ysjf-video-2025-showreel.jpg" },
    videos: [{ label: "Circuito de Navarra 赛事影像", url: "https://www.youtube.com/results?search_query=Circuito+de+Navarra+motorcycle+race" }],
    sourceLinks: [
      { label: "年度样片", url: "https://www.bilibili.com/video/BV1NGZtBwELa/" },
      { label: "Circuito de Navarra 官方网站", url: "https://www.circuitodenavarra.com/" },
      { label: "官方交通与停车信息", url: "https://www.circuitodenavarra.com/es/circuit/access%26car-park" },
      { label: "实景图片来源", url: "https://commons.wikimedia.org/wiki/File:Moto2_FIM_CEV_Repsol_Navarra_2015.jpg" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-11", kind: "逐帧核对", text: "NAVARRA 横幅是本点的直接识别证据。赛事摄影必须在开放观众区或获批媒体区进行，绝不能进入缓冲区、维修通道或赛道。" }],
  },
  {
    id: "ysjf-2025-shandan-horse-ranch",
    name: "山丹军马场",
    region: "Zhangye, Gansu",
    country: "China",
    lat: 38.56302,
    lng: 101.24056,
    category: "landscape",
    status: "官方素材条目已确认",
    updated: "2026-08-11",
    photoDate: "影视飓风官方素材",
    bestTime: "夏季清晨或日落前，由场区安排马群活动",
    difficulty: "中高",
    crowd: "低至中",
    lens: "70-200mm / 100-400mm / 无人机",
    image: "assets/ysjf-location-shandan-horse-ranch.jpg",
    imageSource: "https://www.ysjf.com/material/m-000194856217528897536",
    imageCredit: "影视飓风素材库",
    imageStatus: "官方点位实景封面",
    video: "https://www.youtube.com/results?search_query=Shandan+Horse+Ranch+Gansu",
    summary: "年度样片约 03:00-03:04 的马群在开阔草地迎着落日奔跑，与影视飓风“样片日记-甘肃”中“山丹军马场-01”官方素材封面和地貌一致。马群活动、道路和航拍范围需要由场区或牧场人员协调。",
    address: "Shandan Horse Ranch, Shandan County, Zhangye, Gansu, China",
    tags: ["影视飓风", "2025年度样片", "山丹军马场", "马群", "官方条目已确认"],
    shootingTypes: ["动物群像", "草原风光", "日落逆光", "航拍"],
    creator: mediaStormCreator,
    locationConfidence: "高",
    creatorVideo: { title: "影视飓风年度样片（2025 精选）", url: "https://www.bilibili.com/video/BV1NGZtBwELa/", thumbnail: "assets/ysjf-video-2025-showreel.jpg" },
    videos: [{ label: "山丹军马场影像参考", url: "https://www.youtube.com/results?search_query=Shandan+Horse+Ranch+Gansu" }],
    sourceLinks: [
      { label: "年度样片", url: "https://www.bilibili.com/video/BV1NGZtBwELa/" },
      { label: "影视飓风官方素材条目", url: "https://www.ysjf.com/material/m-000194856217528897536" },
      { label: "点位背景资料", url: "https://en.people.cn/n3/2021/0726/c90000-9876686.html" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-11", kind: "现场协调", text: "马群不是固定表演时刻，远距离长焦通常比追赶马群更安全。车辆跟拍、无人机和大规模器材应提前联系场区，避免惊扰马匹。" }],
  },
  {
    id: "ysjf-2025-meili-feilai-temple",
    name: "飞来寺梅里雪山观景台",
    region: "Deqin, Yunnan",
    country: "China",
    lat: 28.4412,
    lng: 98.87618,
    category: "landscape",
    status: "官方素材条目已确认",
    updated: "2026-08-11",
    photoDate: "2013-06-10",
    bestTime: "10 月至次年 5 月日出前后",
    difficulty: "中等",
    crowd: "高",
    lens: "70-200mm / 100-400mm",
    image: "assets/ysjf-location-meili.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Meili_Snow_Mountain,_Deqin_County,_Yunnan.jpg",
    imageCredit: "Kevin Poh / Wikimedia Commons",
    imageStatus: "点位实景资料",
    video: "https://www.youtube.com/results?search_query=Meili+Snow+Mountain+sunrise+Feilai+Temple",
    summary: "年度样片约 00:48-00:52 的日照金山画面呈现梅里雪山连续尖峰轮廓，与影视飓风素材库“风景梅里雪山”条目相符。飞来寺观景台是公开且容易到达的经典正面机位，具体云量与日照仍高度依赖天气。",
    address: "Feilai Temple Viewing Platform, Deqin County, Diqing, Yunnan, China",
    tags: ["影视飓风", "2025年度样片", "梅里雪山", "日照金山", "官方条目已确认"],
    shootingTypes: ["山岳风光", "日出", "长焦拼接", "延时"],
    creator: mediaStormCreator,
    locationConfidence: "中高",
    creatorVideo: { title: "影视飓风年度样片（2025 精选）", url: "https://www.bilibili.com/video/BV1NGZtBwELa/", thumbnail: "assets/ysjf-video-2025-showreel.jpg" },
    videos: [{ label: "梅里雪山日出摄影参考", url: "https://www.youtube.com/results?search_query=Meili+Snow+Mountain+sunrise+Feilai+Temple" }],
    sourceLinks: [
      { label: "年度样片", url: "https://www.bilibili.com/video/BV1NGZtBwELa/" },
      { label: "影视飓风官方素材条目", url: "https://www.ysjf.com/material/m-000125964482887684096" },
      { label: "实景图片来源", url: "https://commons.wikimedia.org/wiki/File:Meili_Snow_Mountain,_Deqin_County,_Yunnan.jpg" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-11", kind: "机位精度", text: "雪山主体和官方素材条目能够确认，但混剪没有给出相机 GPS；因此选用最常见的公开飞来寺观景台作为堪景锚点，不宣称就是原片脚架位置。" }],
  },
  {
    id: "ysjf-2025-lapland-levi",
    name: "Finnish Lapland Aurora Region",
    region: "Levi, Kittilä",
    country: "Finland",
    lat: 67.78441,
    lng: 24.85573,
    category: "landscape",
    status: "区域级匹配",
    updated: "2026-08-11",
    photoDate: "2023-09-15",
    bestTime: "9 月至次年 3 月晴夜，远离灯光",
    difficulty: "高",
    crowd: "低至中",
    lens: "14-24mm / 20mm F1.4 / 三脚架",
    image: "assets/ysjf-location-lapland-levi.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Gentle_but_wide_green_aurora_display_over_Levi,_Kittil%C3%A4,_Lapland,_Finland,_2023_September_-_2.jpg",
    imageCredit: "Ximonic (Simo Räsänen) / Wikimedia Commons",
    imageStatus: "Levi 极光实景资料",
    video: "https://www.youtube.com/results?search_query=Levi+Lapland+aurora+photography",
    summary: "年度样片约 03:18-03:22 出现针叶林上方的绿色极光；影视飓风官方素材库将同组内容统一标为“样片日记-芬兰 / 拉普兰”。由于目录未公开更精确 GPS，本点以 Levi 作为芬兰拉普兰拍摄区域锚点，不宣称为原片机位。",
    address: "Levi, Kittilä, Finnish Lapland, Finland (regional anchor)",
    tags: ["影视飓风", "2025年度样片", "芬兰拉普兰", "极光", "区域级匹配"],
    shootingTypes: ["极光", "星空", "雪地夜景", "延时"],
    creator: mediaStormCreator,
    locationConfidence: "区域级",
    creatorVideo: { title: "影视飓风年度样片（2025 精选）", url: "https://www.bilibili.com/video/BV1NGZtBwELa/", thumbnail: "assets/ysjf-video-2025-showreel.jpg" },
    videos: [{ label: "Levi 极光摄影参考", url: "https://www.youtube.com/results?search_query=Levi+Lapland+aurora+photography" }],
    sourceLinks: [
      { label: "年度样片", url: "https://www.bilibili.com/video/BV1NGZtBwELa/" },
      { label: "影视飓风官方素材条目", url: "https://www.ysjf.com/material/m-000262620395181838336" },
      { label: "Visit Finland 拉普兰资料", url: "https://www.visitfinland.com/zh/places-to-go/lapland/" },
      { label: "实景图片来源", url: "https://commons.wikimedia.org/wiki/File:Gentle_but_wide_green_aurora_display_over_Levi,_Kittil%C3%A4,_Lapland,_Finland,_2023_September_-_2.jpg" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-11", kind: "区域精度", text: "官方目录只确认芬兰拉普兰，没有公开原片 GPS。Levi 是地图锚点；实际追光应依据云量、道路、地形和当地向导判断，严禁把车辆停在无照明公路上。" }],
  },
  {
    id: "ysjf-2025-wanaka-tree",
    name: "That Wānaka Tree",
    region: "Wānaka, Otago",
    country: "New Zealand",
    lat: -44.69835,
    lng: 169.11756,
    category: "landscape",
    status: "地标画面匹配",
    updated: "2026-08-11",
    photoDate: "2020-10-18",
    bestTime: "日出前后或蓝调时刻",
    difficulty: "轻松",
    crowd: "中高",
    lens: "24-70mm / 70-200mm",
    image: "assets/ysjf-location-wanaka-tree.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Lake_Wanaka_Tree.jpg",
    imageCredit: "Keerti Siag / Wikimedia Commons",
    imageStatus: "点位实景资料",
    video: "https://www.youtube.com/results?search_query=That+Wanaka+Tree+photography",
    summary: "年度样片约 03:30-03:36 的片尾画面是一株独立生长在湖水中的柳树，远处可见 Wānaka 湖岸、山体和城镇带，地标形态与 That Wānaka Tree 高度一致。此点靠近公共湖岸步道，但树体本身非常脆弱。",
    address: "Waterfall Creek Track, Wānaka 9305, Otago, New Zealand",
    tags: ["影视飓风", "2025年度样片", "Wānaka", "湖中孤树", "地标匹配"],
    shootingTypes: ["湖景", "极简风光", "日出", "长曝光"],
    creator: mediaStormCreator,
    locationConfidence: "中高",
    creatorVideo: { title: "影视飓风年度样片（2025 精选）", url: "https://www.bilibili.com/video/BV1NGZtBwELa/", thumbnail: "assets/ysjf-video-2025-showreel.jpg" },
    videos: [{ label: "That Wānaka Tree 摄影参考", url: "https://www.youtube.com/results?search_query=That+Wanaka+Tree+photography" }],
    sourceLinks: [
      { label: "年度样片", url: "https://www.bilibili.com/video/BV1NGZtBwELa/" },
      { label: "Wikimedia 地标资料", url: "https://commons.wikimedia.org/wiki/Category:That_Wanaka_Tree" },
      { label: "实景图片来源", url: "https://commons.wikimedia.org/wiki/File:Lake_Wanaka_Tree.jpg" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-11", kind: "地标保护", text: "画面地标特征高度吻合，但片尾没有文字标注，因此保留“中高”置信度。请留在岸边拍摄，不下水攀爬、触碰或悬挂器材到树枝上。" }],
  },
  {
    id: "ysjf-2025-changbai-mountain",
    name: "长白山雪景拍摄区域",
    region: "Changbai Mountain, Jilin",
    country: "China",
    lat: 42.0355,
    lng: 128.0574,
    category: "landscape",
    status: "节目与区域已确认",
    updated: "2026-08-11",
    photoDate: "影视飓风节目封面",
    bestTime: "12 月至次年 2 月，按景区开放与天气安排",
    difficulty: "高",
    crowd: "中高",
    lens: "16-35mm / 24-70mm / 70-200mm",
    image: "assets/ysjf-location-changbai.jpg",
    imageSource: "https://www.bilibili.com/video/BV1wK2QBPEDv/",
    imageCredit: "影视飓风 / Bilibili",
    imageStatus: "官方节目实景封面",
    video: "https://www.youtube.com/results?search_query=Changbai+Mountain+winter+photography",
    summary: "年度样片约 00:32-00:46 的雾凇森林、雪地河流和大范围雪山镜头，与影视飓风 2025 年《零下20度的长白山长什么样？》及素材库“样片日记-东北”内容一致。混剪未公开每个镜头的 GPS，因此当前采用长白山北坡区域锚点。",
    address: "Changbai Mountain North Scenic Area, Antu County, Jilin, China (regional anchor)",
    tags: ["影视飓风", "2025年度样片", "长白山", "雾凇", "区域级匹配"],
    shootingTypes: ["雪景", "雾凇森林", "山岳风光", "航拍"],
    creator: mediaStormCreator,
    locationConfidence: "区域级",
    creatorVideo: { title: "影视飓风年度样片（2025 精选）", url: "https://www.bilibili.com/video/BV1NGZtBwELa/", thumbnail: "assets/ysjf-video-2025-showreel.jpg" },
    videos: [{ label: "长白山冬季摄影参考", url: "https://www.youtube.com/results?search_query=Changbai+Mountain+winter+photography" }],
    sourceLinks: [
      { label: "年度样片", url: "https://www.bilibili.com/video/BV1NGZtBwELa/" },
      { label: "影视飓风长白山节目", url: "https://www.bilibili.com/video/BV1wK2QBPEDv/" },
      { label: "影视飓风素材库", url: "https://www.ysjf.com/material" },
    ],
    comments: [{ user: "Storm Map", date: "2026-08-11", kind: "区域精度", text: "节目和长白山区域可以确认，但年度混剪把多个雪景机位连续剪辑，不能安全拆成精确 GPS。点位用于行程规划，实际拍摄位置应以景区开放线路和当天管制为准。" }],
  },
];

const mediaStormSpotMedia = {
  "ysjf-avenue-of-baobabs": {
    name: "Avenue of the Baobabs",
    image: "assets/ysjf-location-baobabs.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Adansonia_grandidieri04.jpg",
    imageCredit: "Bernard Gagnon / Wikimedia Commons",
    imageStatus: "实景资料",
    photoDate: "实景资料",
    video: "https://www.youtube.com/results?search_query=Avenue+of+the+Baobabs+photography",
    videos: [{ label: "Avenue of the Baobabs 摄影参考", url: "https://www.youtube.com/results?search_query=Avenue+of+the+Baobabs+photography" }],
    creatorVideo: {
      title: "第一次去非洲拍样片日记…",
      url: "https://www.bilibili.com/video/BV1EZGy6xEoM/",
      thumbnail: "assets/ysjf-video-baobabs.jpg",
    },
  },
  "ysjf-geneva-lakefront": {
    name: "Jet d'Eau, Lake Geneva",
    image: "assets/ysjf-location-geneva.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Le_jet_d-eau_de_Gen%C3%A8ve.jpg",
    imageCredit: "Bernard Vogel / Wikimedia Commons",
    imageStatus: "实景资料",
    photoDate: "实景资料",
    video: "https://www.youtube.com/results?search_query=Jet+d%27Eau+Geneva+photography",
    videos: [{ label: "Jet d'Eau 日内瓦摄影参考", url: "https://www.youtube.com/results?search_query=Jet+d%27Eau+Geneva+photography" }],
    creatorVideo: {
      title: "“超微距”下的瑞士长什么样？",
      url: "https://www.bilibili.com/video/BV1vkVB6NEuR/",
      thumbnail: "assets/ysjf-video-geneva.jpg",
    },
  },
  "ysjf-tengger-desert-restoration": {
    image: "assets/ysjf-location-tengger.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:%E6%B2%99%E5%9D%A1%E5%A4%B4%E9%BB%84%E6%B2%B3,_Huanghe_near_Shapotou,_Tengger_Desert_-_panoramio.jpg",
    imageCredit: "sylvannus / Wikimedia Commons",
    imageStatus: "实景资料",
    photoDate: "2011-07-30",
    video: "https://www.youtube.com/results?search_query=Tengger+Desert+Shapotou+photography",
    videos: [{ label: "腾格里沙漠摄影参考", url: "https://www.youtube.com/results?search_query=Tengger+Desert+Shapotou+photography" }],
    creatorVideo: {
      title: "在沙漠里种了1800万棵树，然后呢？",
      url: "https://www.bilibili.com/video/BV1TR766zEvE/",
      thumbnail: "assets/ysjf-location-tengger.jpg",
    },
  },
  "ysjf-sangke-grassland": {
    image: "assets/ysjf-location-sangke.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:%E5%A4%8F%E6%B2%B3_%E6%A1%91%E7%A7%91%E8%8D%89%E5%8E%9F%E4%B8%8E%E6%BA%AA%E6%B5%81%E9%A3%8E%E5%85%89_06.jpg",
    imageCredit: "Liuxingy / Wikimedia Commons",
    imageStatus: "实景资料",
    photoDate: "2023-08-10",
    video: "https://www.youtube.com/results?search_query=Sangke+Grassland+photography",
    videos: [{ label: "桑科草原摄影参考", url: "https://www.youtube.com/results?search_query=Sangke+Grassland+photography" }],
    creatorVideo: {
      title: "探访草原深处，我们拍到了……",
      url: "https://www.bilibili.com/video/BV13PKV6zEUB/",
      thumbnail: "assets/ysjf-video-sangke.jpg",
    },
  },
  "ysjf-chaozhou-paifang-street": {
    image: "assets/ysjf-location-chaozhou.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Arch_street_of_Chaozhou1.jpg",
    imageCredit: "Polar1 / Wikimedia Commons",
    imageStatus: "实景资料",
    photoDate: "实景资料",
    video: "https://www.youtube.com/results?search_query=Chaozhou+Paifang+Street+travel+photography",
    videos: [{ label: "潮州牌坊街影像参考", url: "https://www.youtube.com/results?search_query=Chaozhou+Paifang+Street+travel+photography" }],
    creatorVideo: {
      title: "去了一趟潮汕。",
      url: "https://www.bilibili.com/video/BV1st7G6WEYR/",
      thumbnail: "assets/ysjf-video-chaozhou.jpg",
    },
  },
  "ysjf-fort-worth-stockyards": {
    name: "Fort Worth Stockyards",
    image: "assets/ysjf-location-fort-worth.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:0011Fort_Worth_Stockyards_Exchange_Ave_E_Texas.jpg",
    imageCredit: "Mark Fisher / Wikimedia Commons",
    imageStatus: "实景资料",
    photoDate: "实景资料",
    video: "https://www.youtube.com/results?search_query=Fort+Worth+Stockyards+photography",
    videos: [{ label: "Fort Worth Stockyards 影像参考", url: "https://www.youtube.com/results?search_query=Fort+Worth+Stockyards+photography" }],
    creatorVideo: {
      title: "去了一趟得克萨斯州。",
      url: "https://www.bilibili.com/video/BV1LoN76dEmF/",
      thumbnail: "assets/ysjf-video-fort-worth.jpg",
    },
  },
  "ysjf-manchester-castlefield": {
    name: "Castlefield Industrial Heritage District",
    image: "assets/ysjf-location-castlefield.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Castlefield_Canals_and_Bridges,_Manchester_-_panoramio.jpg",
    imageCredit: "Heikki Immonen / Wikimedia Commons",
    imageStatus: "实景资料",
    photoDate: "2011-03-18",
    video: "https://www.youtube.com/results?search_query=Castlefield+Manchester+photography",
    videos: [{ label: "Castlefield Manchester 摄影参考", url: "https://www.youtube.com/results?search_query=Castlefield+Manchester+photography" }],
    creatorVideo: {
      title: "去了一趟英国-李四维篇",
      url: "https://www.bilibili.com/video/BV1hFX6BFECi/",
      thumbnail: "assets/ysjf-video-castlefield.jpg",
    },
  },
  "ysjf-san-francisco-california-street": {
    name: "California Street Photography Area",
    image: "assets/ysjf-location-san-francisco.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Cable_car_in_California_Street.jpg",
    imageCredit: "Matthiasmullie / Wikimedia Commons",
    imageStatus: "实景资料",
    photoDate: "2014-11-17",
    video: "https://www.youtube.com/results?search_query=California+Street+San+Francisco+photography",
    videos: [{ label: "California Street 街拍参考", url: "https://www.youtube.com/results?search_query=California+Street+San+Francisco+photography" }],
    creatorVideo: {
      title: "跟着夜景摄影师拍旧金山，我悟了…",
      url: "https://www.bilibili.com/video/BV1okNwzFEHt/",
      thumbnail: "assets/ysjf-video-san-francisco.jpg",
    },
  },
  "ysjf-beihai-silver-beach": {
    image: "assets/ysjf-location-beihai.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:Beihai-Silver-Beach-2007-08-27.jpg",
    imageCredit: "Gbrlhtclcq / Wikimedia Commons",
    imageStatus: "实景资料",
    photoDate: "2007-08-27",
    video: "https://www.youtube.com/results?search_query=Beihai+Silver+Beach+travel+photography",
    videos: [{ label: "北海银滩影像参考", url: "https://www.youtube.com/results?search_query=Beihai+Silver+Beach+travel+photography" }],
    creatorVideo: {
      title: "去了一趟广西。",
      url: "https://www.bilibili.com/video/BV1uNwCzdEqF/",
      thumbnail: "assets/ysjf-video-beihai.jpg",
    },
  },
  "ysjf-ulan-butong-storm": {
    image: "assets/ysjf-location-ulan-butong.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:%E4%B9%8C%E5%85%B0%E5%B8%83%E7%BB%9F3.jpg",
    imageCredit: "Wikimedia Commons contributor",
    imageStatus: "实景资料",
    photoDate: "2012-02-05",
    video: "https://www.youtube.com/results?search_query=Ulan+Butong+Grassland+photography",
    videos: [{ label: "乌兰布统草原摄影参考", url: "https://www.youtube.com/results?search_query=Ulan+Butong+Grassland+photography" }],
    creatorVideo: {
      title: "追着风暴拍样片，能拍到什么？",
      url: "https://www.bilibili.com/video/BV1yUnFzGEwP/",
      thumbnail: "assets/ysjf-video-ulan-butong.jpg",
    },
  },
  "ysjf-brazil-christ-redeemer": {
    creatorVideo: {
      title: "在巴西能拍到什么？",
      url: "https://www.bilibili.com/video/BV1AwTu6EEpB/",
      thumbnail: "https://i1.hdslb.com/bfs/archive/cf129d7d79e919d51455cf6bf1295f16f0383675.jpg@1280w_720h",
    },
  },
  "ysjf-brazil-domingos-cardoso-atelier": {
    creatorVideo: {
      title: "在巴西能拍到什么？",
      url: "https://www.bilibili.com/video/BV1AwTu6EEpB/",
      thumbnail: "https://i1.hdslb.com/bfs/archive/cf129d7d79e919d51455cf6bf1295f16f0383675.jpg@1280w_720h",
    },
  },
  "ysjf-brazil-meeting-of-waters": {
    creatorVideo: {
      title: "在巴西能拍到什么？",
      url: "https://www.bilibili.com/video/BV1AwTu6EEpB/",
      thumbnail: "https://i1.hdslb.com/bfs/archive/cf129d7d79e919d51455cf6bf1295f16f0383675.jpg@1280w_720h",
    },
  },
  "ysjf-brazil-rio-negro-rds": {
    creatorVideo: {
      title: "在巴西能拍到什么？",
      url: "https://www.bilibili.com/video/BV1AwTu6EEpB/",
      thumbnail: "https://i1.hdslb.com/bfs/archive/cf129d7d79e919d51455cf6bf1295f16f0383675.jpg@1280w_720h",
    },
  },
  "ysjf-brazil-janauari-ecological-park": {
    creatorVideo: {
      title: "在巴西能拍到什么？",
      url: "https://www.bilibili.com/video/BV1AwTu6EEpB/",
      thumbnail: "https://i1.hdslb.com/bfs/archive/cf129d7d79e919d51455cf6bf1295f16f0383675.jpg@1280w_720h",
    },
  },
  "ysjf-brazil-tatuyo-community": {
    creatorVideo: {
      title: "在巴西能拍到什么？",
      url: "https://www.bilibili.com/video/BV1AwTu6EEpB/",
      thumbnail: "https://i1.hdslb.com/bfs/archive/cf129d7d79e919d51455cf6bf1295f16f0383675.jpg@1280w_720h",
    },
  },
  "ysjf-south-africa-boulders-penguins": {
    creatorVideo: {
      title: "我们拍到了水下风暴",
      url: "https://www.bilibili.com/video/BV1c7GA6kEqN/",
      thumbnail: "assets/ysjf-video-south-africa.jpg",
    },
  },
  "ysjf-south-africa-hout-bay-harbour": {
    creatorVideo: {
      title: "我们拍到了水下风暴",
      url: "https://www.bilibili.com/video/BV1c7GA6kEqN/",
      thumbnail: "assets/ysjf-video-south-africa.jpg",
    },
  },
  "ysjf-south-africa-rocky-bay-resorts": {
    creatorVideo: {
      title: "我们拍到了水下风暴",
      url: "https://www.bilibili.com/video/BV1c7GA6kEqN/",
      thumbnail: "assets/ysjf-video-south-africa.jpg",
    },
  },
  "ysjf-south-africa-sardine-run-waters": {
    creatorVideo: {
      title: "我们拍到了水下风暴",
      url: "https://www.bilibili.com/video/BV1c7GA6kEqN/",
      thumbnail: "assets/ysjf-video-south-africa.jpg",
    },
  },
  "ysjf-south-africa-sea-point-promenade": {
    creatorVideo: {
      title: "我们拍到了水下风暴",
      url: "https://www.bilibili.com/video/BV1c7GA6kEqN/",
      thumbnail: "assets/ysjf-video-south-africa.jpg",
    },
  },
  "ysjf-south-africa-cape-point": {
    creatorVideo: {
      title: "我们拍到了水下风暴",
      url: "https://www.bilibili.com/video/BV1c7GA6kEqN/",
      thumbnail: "assets/ysjf-video-south-africa.jpg",
    },
  },
  "ysjf-south-africa-cape-good-hope-wildlife-road": {
    creatorVideo: {
      title: "我们拍到了水下风暴",
      url: "https://www.bilibili.com/video/BV1c7GA6kEqN/",
      thumbnail: "assets/ysjf-video-south-africa.jpg",
    },
  },
  "ysjf-south-africa-kwandwe-game-reserve": {
    creatorVideo: {
      title: "我们拍到了水下风暴",
      url: "https://www.bilibili.com/video/BV1c7GA6kEqN/",
      thumbnail: "assets/ysjf-video-south-africa.jpg",
    },
  },
};

for (const spot of mediaStormSpots) {
  Object.assign(spot, mediaStormSpotMedia[spot.id] || {});
}

spots.push(...mediaStormSpots);

const state = {
  activeId: null,
  filter: "all",
  query: "",
  isDetailOpen: false,
  panelStop: 1,
  isRoutePlanning: false,
  routeSelection: [],
  activeRouteId: null,
  profileTab: "profile",
  selectedFavoriteListId: "favorites-default",
  favoriteListFilterId: null,
  routeDetailId: null,
};

const userDataStorageKey = "global-spots-map-user-v1";
const sampleRoute = {
  id: "route-south-africa-sample",
  name: "南非海岸拍摄规划",
  category: "拍摄计划",
  createdAt: "2026-08-14",
  spotIds: [
    "ysjf-south-africa-sea-point-promenade",
    "ysjf-south-africa-hout-bay-harbour",
    "ysjf-south-africa-boulders-penguins",
    "ysjf-south-africa-cape-point",
    "ysjf-south-africa-cape-good-hope-wildlife-road",
  ],
};

function loadUserData() {
  const defaults = {
    profile: { name: "Storm Explorer", title: "勘景计划者", home: "未设置", avatar: "" },
    favorites: [],
    favoriteLists: [{ id: "favorites-default", name: "我的收藏", spotIds: [], createdAt: "2026-08-14" }],
    routes: [sampleRoute],
    contributions: [],
    settings: { showRouteLines: true, distanceUnit: "km" },
  };
  try {
    const saved = JSON.parse(localStorage.getItem(userDataStorageKey) || "null");
    if (!saved || typeof saved !== "object") return defaults;
    const legacyFavorites = Array.isArray(saved.favorites) ? saved.favorites : [];
    const favoriteLists = Array.isArray(saved.favoriteLists) && saved.favoriteLists.length
      ? saved.favoriteLists.map((list) => ({ ...list, spotIds: Array.isArray(list.spotIds) ? list.spotIds : [] }))
      : [{ ...defaults.favoriteLists[0], spotIds: legacyFavorites }];
    return {
      ...defaults,
      ...saved,
      profile: { ...defaults.profile, ...(saved.profile || {}) },
      settings: { ...defaults.settings, ...(saved.settings || {}) },
      favorites: legacyFavorites,
      favoriteLists,
      routes: Array.isArray(saved.routes) ? saved.routes : defaults.routes,
      contributions: Array.isArray(saved.contributions) ? saved.contributions : [],
    };
  } catch (error) {
    console.warn("Unable to load local user data", error);
    return defaults;
  }
}

const userData = loadUserData();

function syncFavoriteIndex() {
  userData.favorites = [...new Set(userData.favoriteLists.flatMap((list) => list.spotIds || []))];
}

syncFavoriteIndex();

function saveUserData() {
  try {
    syncFavoriteIndex();
    localStorage.setItem(userDataStorageKey, JSON.stringify(userData));
  } catch (error) {
    console.warn("Unable to save local user data", error);
  }
}

const scoutingProfiles = {
  "yosemite-tunnel-view": {
    address: "Wawona Road, Yosemite National Park, CA 95389",
    shootingTypes: ["风光大片", "延时", "长焦山体", "旅行合影"],
    scouting: "主机位在观景台前沿，构图稳定但同质化高。更好的办法是先用 24-35mm 做全景，再用 70mm 切 El Capitan、Bridalveil Fall 和 Half Dome 的层次。",
    actualStatus: "护栏无遮挡，树线不会挡主体。雨后地面湿滑，黄昏时观景台前排很快站满。",
    restrictions: "国家公园内无人机禁飞，商业拍摄需要额外许可。",
    traffic: "自驾最方便，停车区就在机位旁；旺季进入山谷会堵车。",
    noise: "车辆和游客声音明显，不适合同步收现场声。",
    light: "日落侧逆光更有空气感，阴天适合黑白或雾气层次。",
    parking: "免费停车位有限，高峰需要等位。",
    permit: "普通手持拍摄无须许可，商业拍摄需向 NPS 申请。",
    videos: [
      { label: "Tunnel View 堪景搜索", url: "https://www.youtube.com/results?search_query=Yosemite+Tunnel+View+photography" },
      { label: "Yosemite 光线参考", url: "https://www.youtube.com/results?search_query=Yosemite+sunset+photography+Tunnel+View" },
    ],
    sourceLinks: [
      { label: "NPS Tunnel View", url: "https://www.nps.gov/places/000/tunnel-view.htm" },
      { label: "NPS Filming & Still Photography", url: "https://home.nps.gov/yose/planyourvisit/filming.htm" },
    ],
  },
  "big-sur-bixby": {
    address: "CA-1, Monterey County, CA 93940",
    shootingTypes: ["海岸风光", "航拍替代构图", "公路旅行", "人车环境照"],
    scouting: "桥北侧路肩是最直观的机位，南侧坡面能获得更完整的海岸线。长焦可压桥，广角适合带入悬崖和海雾。",
    actualStatus: "路肩空间很窄，三脚架要靠内侧。雾气变化很快，清晨更容易出现层次。",
    restrictions: "不要越过护栏或进入私人区域，强风时不建议靠近悬崖边。",
    traffic: "沿 Highway 1 自驾到达，路段可能因天气维护临时关闭。",
    noise: "车辆噪音持续存在，视频建议单独配乐或后期降噪。",
    light: "清晨柔和，下午容易出现海面高光溢出。",
    parking: "桥两端有少量临停空间，周末紧张。",
    permit: "普通拍摄通常无须许可，商业团队需确认州立公园/道路管理要求。",
    videos: [
      { label: "Bixby Bridge 摄影机位", url: "https://www.youtube.com/results?search_query=Bixby+Creek+Bridge+photography" },
      { label: "Big Sur 雾气参考", url: "https://www.youtube.com/results?search_query=Big+Sur+fog+photography" },
    ],
    sourceLinks: [
      { label: "See Monterey: Bixby Bridge", url: "https://www.seemonterey.com/regions/big-sur/bixby-bridge/" },
      { label: "Visit California parking update", url: "https://missions.visitcalifornia.com/our-impact/newsroom/new-parking-rules-on-highway-1-near-bixby-bridge" },
    ],
  },
  "dumbo-manhattan-bridge": {
    address: "Washington Street, Brooklyn, NY 11201",
    shootingTypes: ["城市街拍", "长焦压缩", "人像", "短视频开场"],
    scouting: "Washington Street 中轴线最经典，85mm 可把远处建筑压进桥洞。低角度能减少游客干扰，但要留出车行空间。",
    actualStatus: "人流很高，街道仍有车辆通过。清晨路面反光和橱窗灯更适合拍视频。",
    restrictions: "不可阻塞道路，商拍和大型器材可能需要纽约市相关许可。",
    traffic: "地铁 York St 或 High St 步行可达。",
    noise: "车辆、游客和桥上列车声很明显。",
    light: "日出后侧光较柔，正午楼宇阴影硬。",
    parking: "路边停车困难，不建议自驾。",
    permit: "普通手持拍摄无须许可，大型商业拍摄需申请。",
    videos: [
      { label: "DUMBO 机位参考", url: "https://www.youtube.com/results?search_query=DUMBO+Manhattan+Bridge+photo+spot" },
      { label: "NYC 街拍走线", url: "https://www.youtube.com/results?search_query=Brooklyn+DUMBO+street+photography" },
    ],
    sourceLinks: [
      { label: "NYC DOT: Manhattan Bridge", url: "https://www.nyc.gov/html/dot/html/infrastructure/manhattan-bridge.shtml" },
      { label: "NYC MOME permit basics", url: "https://www.nyc.gov/site/mome/permits/when-permit-required.page" },
    ],
  },
  "monument-valley-forrest": {
    address: "US-163 Scenic, Mexican Hat, UT 84531",
    shootingTypes: ["长焦公路", "荒漠风光", "汽车广告感", "日出延时"],
    scouting: "公路中心线构图很强，但必须在安全路肩拍摄。70-200mm 是主力，压缩道路和孤丘的距离。",
    actualStatus: "无遮阴、风大、车速快。空气通透时效果最好，沙尘天画面会偏灰。",
    restrictions: "禁止站在车道中间长时间拍摄，部落公园区域有独立规定。",
    traffic: "自驾到达，周边补给少，需要提前加油和带水。",
    noise: "风声大，车辆间歇通过。",
    light: "日出顺光温暖，日落轮廓更明显。",
    parking: "路肩可临停，但空间有限。",
    permit: "普通路边拍摄通常无须许可，商业用途需确认 Navajo Nation 相关规定。",
    videos: [
      { label: "Forrest Gump Point 摄影", url: "https://www.youtube.com/results?search_query=Forrest+Gump+Point+photography" },
      { label: "Monument Valley 日出", url: "https://www.youtube.com/results?search_query=Monument+Valley+sunrise+photography" },
    ],
    sourceLinks: [
      { label: "Commons: Forrest Gump Point", url: "https://commons.wikimedia.org/wiki/Category:Forrest_Gump_Point" },
      { label: "Monument Valley Navajo Tribal Park", url: "https://navajonationparks.org/tribal-parks/monument-valley/" },
    ],
  },
  "moraine-lake-rockpile": {
    address: "Moraine Lake Road, Lake Louise, AB T0L 1E0",
    shootingTypes: ["雪山湖泊", "倒影", "日出风光", "明信片构图"],
    scouting: "Rockpile Trail 顶部是经典机位，广角能带湖面和十峰，长焦可切山尖受光细节。",
    actualStatus: "道路季节性开放，公共接驳限制多。清晨低温明显，湖面风大时倒影会破碎。",
    restrictions: "遵守季节性道路与接驳规则，不要离开步道踩踏植被。",
    traffic: "通常需要预约接驳或官方班车，不能假设自驾可达。",
    noise: "游客多但环境噪音低，适合收自然声。",
    light: "日出蓝调到山尖金光的窗口很短。",
    parking: "自驾停车限制强，优先查官方接驳。",
    permit: "普通拍摄无须许可，商业拍摄需 Parks Canada 许可。",
    videos: [
      { label: "Moraine Lake Rockpile", url: "https://www.youtube.com/results?search_query=Moraine+Lake+Rockpile+photography" },
      { label: "Banff 日出机位", url: "https://www.youtube.com/results?search_query=Banff+sunrise+photography+spots" },
    ],
    sourceLinks: [
      { label: "Parks Canada parking & shuttles", url: "https://parks.canada.ca/pn-np/ab/banff/visit/installations-facilities/~/~/link.aspx?_id=024c458b6b0a4916ac7c55f89c9ed6c3&_z=z" },
      { label: "Parks Canada filming & photography", url: "https://parks.canada.ca/voyage-travel/tournage-filming" },
    ],
  },
  "vancouver-gastown-clock": {
    address: "305 Water St, Vancouver, BC V6B 1B9",
    shootingTypes: ["城市夜景", "街拍", "雨后反光", "竖屏短视频"],
    scouting: "钟体本身不大，35mm 适合带街区环境，50mm 适合压缩人流和橱窗灯。雨后路面反光是加分项。",
    actualStatus: "游客会围观整点喷汽，周边餐厅灯光很杂。夜间画面更有氛围。",
    restrictions: "人行道狭窄，三脚架不要阻挡通行。",
    traffic: "市中心步行或公共交通方便。",
    noise: "游客、车辆和餐厅声混杂。",
    light: "蓝调和雨后夜景最佳，晴天中午普通。",
    parking: "附近收费停车场较多，路边停车不稳定。",
    permit: "普通拍摄无须许可，商业拍摄需确认城市许可。",
    videos: [
      { label: "Gastown Steam Clock", url: "https://www.youtube.com/results?search_query=Gastown+Steam+Clock+photography" },
      { label: "Vancouver 夜景街拍", url: "https://www.youtube.com/results?search_query=Vancouver+night+street+photography" },
    ],
    sourceLinks: [
      { label: "Destination Vancouver: Steamclock", url: "https://www.destinationvancouver.com/things-to-do/listings/steamclock" },
      { label: "Commons: Gastown Steam Clock", url: "https://commons.wikimedia.org/wiki/Category:Gastown_Steam_Clock" },
    ],
  },
  "toronto-polson-pier": {
    address: "11 Polson St, Toronto, ON M5A 1A4",
    shootingTypes: ["天际线", "蓝调", "长焦城市", "夜景延时"],
    scouting: "隔水天际线干净，70-200mm 可以切不同楼群。风平时可拍倒影，风大时更适合拍灯光纹理。",
    actualStatus: "湖边风冷，夜间人少但环境空旷。蓝调窗口短，要提前架好机位。",
    restrictions: "靠水区域注意安全，商业拍摄需确认场地管理。",
    traffic: "公交可达但夜间班次要提前查，自驾更方便。",
    noise: "交通声较低，风声可能明显。",
    light: "日落后 20-35 分钟城市灯光和天空平衡最好。",
    parking: "周边有停车区域，活动日可能满位。",
    permit: "普通拍摄通常无须许可，商业用途需确认物业/城市要求。",
    videos: [
      { label: "Toronto Skyline Polson Pier", url: "https://www.youtube.com/results?search_query=Polson+Pier+Toronto+skyline+photography" },
      { label: "Toronto 蓝调夜景", url: "https://www.youtube.com/results?search_query=Toronto+blue+hour+photography" },
    ],
    sourceLinks: [
      { label: "Polson Pier guide", url: "https://www.toronto2anywhere.ca/polson-pier/" },
      { label: "Commons image page", url: "https://commons.wikimedia.org/wiki/File:Toronto_Skyline_from_Polson_Pier_(5461949752).jpg" },
    ],
  },
  "biblioteca-vasconcelos": {
    address: "Eje 1 Nte. S/N, Buenavista, 06350 Ciudad de Mexico",
    shootingTypes: ["建筑空间", "中轴构图", "室内人像", "线条结构"],
    scouting: "多层悬挂书架是主视觉。三层和四层的中轴位更稳，广角要注意垂直线校正。",
    actualStatus: "室内光线均匀，但读者多时需要降低存在感。部分区域可能临时维护。",
    restrictions: "保持安静，不影响读者；商业拍摄或大型器材需提前申请。",
    traffic: "地铁/公交到 Buenavista 后步行可达。",
    noise: "整体安静，适合拍无声画面，不适合大声口播。",
    light: "工作日上午自然光最干净，傍晚室内灯光偏暖。",
    parking: "周边停车复杂，建议公共交通。",
    permit: "手持游客拍摄通常可以，商业拍摄需馆方许可。",
    videos: [
      { label: "Biblioteca Vasconcelos 建筑摄影", url: "https://www.youtube.com/results?search_query=Biblioteca+Vasconcelos+photography" },
      { label: "Mexico City 建筑机位", url: "https://www.youtube.com/results?search_query=Mexico+City+architecture+photography" },
    ],
    sourceLinks: [
      { label: "Biblioteca Vasconcelos official", url: "https://bibliotecavasconcelos.gob.mx/directorio.php" },
      { label: "Commons image page", url: "https://commons.wikimedia.org/wiki/File:Estanter%C3%ADa_de_la_Biblioteca_Vasconcelos.jpg" },
    ],
  },
  "hierve-el-agua": {
    address: "Hierve el Agua, San Lorenzo Albarradas, Oaxaca",
    shootingTypes: ["自然纹理", "旅行人像", "山谷风光", "无人感广角"],
    scouting: "钙化瀑布的侧面步道更有纵深，水池边适合旅行人像。强光来得快，早点进入比较稳。",
    actualStatus: "步道有碎石，旱季植被偏黄。游客集中在水池边，侧面机位相对干净。",
    restrictions: "不要进入危险边缘区域，遵守当地开放时间。",
    traffic: "从 Oaxaca 出发车程较长，部分路段颠簸。",
    noise: "游客区较吵，远离水池后明显安静。",
    light: "日出后 1 小时内岩壁纹理最好，正午反差强。",
    parking: "入口附近有停车区域，需准备现金费用。",
    permit: "普通拍摄通常无须许可，商业拍摄需与当地管理方确认。",
    videos: [
      { label: "Hierve el Agua 摄影", url: "https://www.youtube.com/results?search_query=Hierve+el+Agua+photography" },
      { label: "Oaxaca 风光机位", url: "https://www.youtube.com/results?search_query=Oaxaca+landscape+photography" },
    ],
    sourceLinks: [
      { label: "Oaxaca Travel: Hierve el Agua", url: "https://www.oaxaca.travel/index.php/en-us/all-destinations/hierve-el-agua-en" },
      { label: "Commons image page", url: "https://commons.wikimedia.org/wiki/File:Hierve_el_Agua.jpg" },
    ],
  },
  "tulum-ruins-coast": {
    address: "Zona Hotelera Tulum, Quintana Roo 77780",
    shootingTypes: ["海岸遗址", "旅行人像", "晨光", "纪录短片"],
    scouting: "遗址、海岸线和植被可以形成三层画面。开门后直接去海边视角，能避开后续人流。",
    actualStatus: "人流很高，无遮挡阴影少。海风盐雾重，镜头前组容易脏。",
    restrictions: "遗址区域禁止进入封闭区域，三脚架和商拍可能受限制。",
    traffic: "从 Tulum 镇区打车或自驾到达，旺季入口排队。",
    noise: "游客声和导览声多，环境声不干净。",
    light: "开门后 1 小时内最柔，正午海面反光强。",
    parking: "入口周边有收费停车，旺季价格浮动。",
    permit: "普通拍摄通常可以，商业拍摄需 INAH/场地许可。",
    videos: [
      { label: "Tulum Ruins 摄影", url: "https://www.youtube.com/results?search_query=Tulum+ruins+coast+photography" },
      { label: "Tulum 旅行视频参考", url: "https://www.youtube.com/results?search_query=Tulum+travel+video+cinematic" },
    ],
    sourceLinks: [
      { label: "INAH: Zona Arqueologica de Tulum", url: "https://www.inah.gob.mx/zonas/99-zona-arqueologica-de-tulum" },
      { label: "INAH photo/video authorization", url: "https://tramites.inah.gob.mx/INAH-01-001.html" },
    ],
  },
};

const uploadedImages = new Map();

const ratingDimensions = [
  { key: "shootingPotential", label: "成片潜力", hint: "取景、光线、天气、季节与现场氛围综合", legacyKeys: ["visual", "light"] },
  { key: "access", label: "到达便利", hint: "交通、步行距离、路线清晰度" },
  { key: "crowd", label: "人流友好", hint: "拥挤程度、避人难度、排队情况" },
  { key: "production", label: "拍摄可执行", hint: "停车、限制、许可、噪音综合" },
];

function hydrateSpot(spot) {
  const profile = scoutingProfiles[spot.id] || {};
  const existingTags = Array.isArray(spot.tags) && spot.tags.length ? spot.tags : ["待审核"];
  const existingTypes = Array.isArray(spot.shootingTypes) && spot.shootingTypes.length ? spot.shootingTypes : [categoryLabel(spot.category), "旅行记录"];
  return Object.assign(spot, {
    address: profile.address || spot.address || `${spot.region}, ${spot.country}`,
    tags: existingTags,
    shootingTypes: profile.shootingTypes || existingTypes,
    scouting: profile.scouting || "此点位还没有完整堪景记录，适合由用户补充镜头、机位和时间信息。",
    actualStatus: profile.actualStatus || spot.summary,
    restrictions: profile.restrictions || "暂无明确限制，拍摄前仍需确认现场规则。",
    traffic: profile.traffic || "交通信息待补充。",
    noise: profile.noise || "噪音情况待补充。",
    light: profile.light || spot.bestTime,
    parking: profile.parking || "停车信息待补充。",
    permit: profile.permit || "许可情况待确认。",
    rating: profile.rating || spot.rating || { status: "待评分", dimensions: {} },
    videos: profile.videos || spot.videos || [{ label: "视频线索", url: spot.video }],
    sourceLinks: [
      ...(spot.sourceLinks || []),
      ...(profile.sourceLinks || []),
      ...(spot.imageSource ? [{ label: "图片来源", url: spot.imageSource }] : []),
    ],
    gallery: [
      { src: spot.image, date: spot.photoDate, by: spot.imageCredit || "Curated", status: spot.imageStatus || "已审核", source: spot.imageSource },
    ],
  });
}

spots.forEach(hydrateSpot);

const spotFeedbackStorageKey = "global-spots-map-feedback-v1";

function readSpotFeedback() {
  try {
    return JSON.parse(localStorage.getItem(spotFeedbackStorageKey) || "{}") || {};
  } catch (error) {
    return {};
  }
}

function loadSpotFeedback() {
  const feedback = readSpotFeedback();
  spots.forEach((spot) => {
    const saved = feedback[spot.id];
    if (!saved) return;
    if (saved.rating) spot.rating = saved.rating;
    if (Array.isArray(saved.comments) && saved.comments.length) {
      spot.comments.unshift(...saved.comments);
    }
  });
}

function saveSpotFeedback(spot, comment) {
  const feedback = readSpotFeedback();
  const saved = feedback[spot.id] || { comments: [] };
  saved.rating = spot.rating;
  if (comment) saved.comments = [comment, ...(saved.comments || [])].slice(0, 100);
  feedback[spot.id] = saved;
  try {
    localStorage.setItem(spotFeedbackStorageKey, JSON.stringify(feedback));
  } catch (error) {
    // The submitted feedback still remains available for the current session.
  }
}

loadSpotFeedback();

const map = new maplibregl.Map({
  container: "map",
  center: [10, 24],
  zoom: 2,
  minZoom: 0,
  maxZoom: 20,
  attributionControl: false,
  renderWorldCopies: false,
  dragRotate: true,
  touchPitch: false,
  style: {
    version: 8,
    projection: { type: "globe" },
    sources: {
      streetMap: {
        type: "raster",
        tiles: [
          "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
        ],
        tileSize: 256,
        maxzoom: 19,
        attribution: 'Street tiles &copy; Esri',
      },
      satelliteMap: {
        type: "raster",
        tiles: [
          "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        ],
        tileSize: 256,
        attribution: 'Tiles &copy; Esri',
      },
      satelliteLabels: {
        type: "raster",
        tiles: [
          "https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
        ],
        tileSize: 256,
        attribution: 'Reference tiles &copy; Esri',
      },
    },
    layers: [
      {
        id: "sky-background",
        type: "background",
        paint: {
          "background-color": "#bfeeff",
          "background-opacity": 1,
        },
      },
      {
        id: "street-map",
        type: "raster",
        source: "streetMap",
        paint: {
          "raster-opacity": 1,
          "raster-saturation": 0.16,
          "raster-contrast": 0.02,
          "raster-brightness-min": 0,
          "raster-brightness-max": 1,
        },
      },
      {
        id: "satellite-map",
        type: "raster",
        source: "satelliteMap",
        layout: {
          visibility: "none",
        },
        paint: {
          "raster-opacity": 1,
          "raster-saturation": 0.08,
          "raster-contrast": 0.04,
        },
      },
      {
        id: "satellite-labels",
        type: "raster",
        source: "satelliteLabels",
        layout: {
          visibility: "none",
        },
        paint: {
          "raster-opacity": 1,
        },
      },
    ],
    sky: {
      "atmosphere-blend": [
        "interpolate",
        ["linear"],
        ["zoom"],
        0,
        0.45,
        5,
        0.28,
        7,
        0,
      ],
    },
  },
});

map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "bottom-right");
map.addControl(new maplibregl.ScaleControl({ maxWidth: 80, unit: "metric" }), "bottom-left");

const markers = new Map();
const weatherCache = new Map();
const aiAnswers = new Map();
const aiSearchState = {
  status: "idle",
  query: "",
  answer: "",
  citations: [],
  routeSuggestion: null,
  candidates: [],
  requestId: 0,
};
let searchMarker = null;
let userLocationMarker = null;
let userLocationWatchId = null;
let isSearchPopoverOpen = false;
const mapStage = document.querySelector(".map-stage");
const listEl = document.querySelector("#spot-list");
const detailEl = document.querySelector("#detail");
const countEl = document.querySelector("#spot-count");
const searchEl = document.querySelector("#search");
const searchWrap = document.querySelector(".search-wrap");
const searchAiButton = document.querySelector("#search-ai");
const searchPopover = document.querySelector("#search-popover");
const submitDialog = document.querySelector("#submit-dialog");
const submitForm = document.querySelector("#submit-form");
const submitStatus = document.querySelector("#submit-status");
const countrySelect = document.querySelector("#country-select");
const mapLocateButton = document.querySelector("[data-map-locate]");
const layerButtons = document.querySelectorAll("[data-map-layer]");
const scaleSlot = document.querySelector("[data-map-scale]");
const routeSelectToggle = document.querySelector("#route-select-toggle");
const routeBuilder = document.querySelector("#route-builder");
const routeNameInput = document.querySelector("#route-name");
const routeCategorySelect = document.querySelector("#route-category");
const routeSelectedList = document.querySelector("#route-selected-list");
const routeSelectedCount = document.querySelector("#route-selected-count");
const routeGenerateButton = document.querySelector("#route-generate");
const routeSwitcher = document.querySelector("#route-switcher");
const activeRouteSelect = document.querySelector("#active-route-select");
const activeRouteStats = document.querySelector("#active-route-stats");
const profileDialog = document.querySelector("#profile-dialog");
const profileContent = document.querySelector("#profile-content");
const routeDetailDialog = document.querySelector("#route-detail-dialog");
const routeDetailTitle = document.querySelector("#route-detail-title");
const routeDetailSummary = document.querySelector("#route-detail-summary");
const routeDetailStops = document.querySelector("#route-detail-stops");
const collectionMapFilter = document.querySelector("#collection-map-filter");
const collectionFilterName = document.querySelector("#collection-filter-name");
const collectionFilterCount = document.querySelector("#collection-filter-count");

const bottomRightControls = map.getContainer().querySelector(".maplibregl-ctrl-bottom-right");
const orbitControls = mapLocateButton?.closest(".map-orbit-controls");
if (bottomRightControls && orbitControls) {
  bottomRightControls.appendChild(orbitControls);
}

const scaleElement = map.getContainer().querySelector(".maplibregl-ctrl-scale");
if (scaleSlot && scaleElement) {
  scaleSlot.appendChild(scaleElement);
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function updateSkyBackdrop() {
  if (!mapStage) return;

  const opacity = clamp((3.6 - map.getZoom()) / 2.6, 0, 1);
  mapStage.style.setProperty("--sky-opacity", opacity.toFixed(3));
}

let currentLayer = "street";
async function setMapLayer(layer) {
  if (layer === currentLayer || AppleLayer.switching) return;
  const native = layer === "apple" || (layer === "satellite" && AppleLayer.available);
  if (native || AppleLayer.active) {
    if (!await AppleLayer.switchTo(layer)) return;
  }
  currentLayer = layer;
  if (!native && map.getSource("streetMap")) {
    const satellite = layer === "satellite";
    map.setLayoutProperty("street-map", "visibility", satellite ? "none" : "visible");
    map.setLayoutProperty("satellite-map", "visibility", satellite ? "visible" : "none");
    map.setLayoutProperty("satellite-labels", "visibility", satellite ? "visible" : "none");
  }
  layerButtons.forEach(button => {
    const active = button.dataset.mapLayer === layer;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

map.on("zoom", updateSkyBackdrop);
map.on("zoomend", updateSkyBackdrop);
map.on("load", () => {
  updateSkyBackdrop();
  ensureRouteLayers();
  renderActiveRoute();
  map.on("click", "planned-route-line", () => openRouteDetail());
  map.on("mouseenter", "planned-route-line", () => { map.getCanvas().style.cursor = "pointer"; });
  map.on("mouseleave", "planned-route-line", () => { map.getCanvas().style.cursor = ""; });
});
updateSkyBackdrop();

const countryOptions = `
阿富汗
阿尔巴尼亚
阿尔及利亚
安道尔
安哥拉
安提瓜和巴布达
阿根廷
亚美尼亚
澳大利亚
奥地利
阿塞拜疆
巴哈马
巴林
孟加拉国
巴巴多斯
白俄罗斯
比利时
伯利兹
贝宁
不丹
玻利维亚
波斯尼亚和黑塞哥维那
博茨瓦纳
巴西
文莱
保加利亚
布基纳法索
布隆迪
佛得角
柬埔寨
喀麦隆
加拿大
中非共和国
乍得
智利
中国
中国香港
中国澳门
中国台湾
哥伦比亚
科摩罗
刚果共和国
刚果民主共和国
哥斯达黎加
科特迪瓦
克罗地亚
古巴
塞浦路斯
捷克
丹麦
吉布提
多米尼克
多米尼加共和国
厄瓜多尔
埃及
萨尔瓦多
赤道几内亚
厄立特里亚
爱沙尼亚
斯威士兰
埃塞俄比亚
斐济
芬兰
法国
加蓬
冈比亚
格鲁吉亚
德国
加纳
希腊
格林纳达
危地马拉
几内亚
几内亚比绍
圭亚那
海地
洪都拉斯
匈牙利
冰岛
印度
印度尼西亚
伊朗
伊拉克
爱尔兰
以色列
意大利
牙买加
日本
约旦
哈萨克斯坦
肯尼亚
基里巴斯
朝鲜
韩国
科威特
吉尔吉斯斯坦
老挝
拉脱维亚
黎巴嫩
莱索托
利比里亚
利比亚
列支敦士登
立陶宛
卢森堡
马达加斯加
马拉维
马来西亚
马尔代夫
马里
马耳他
马绍尔群岛
毛里塔尼亚
毛里求斯
墨西哥
密克罗尼西亚联邦
摩尔多瓦
摩纳哥
蒙古
黑山
摩洛哥
莫桑比克
缅甸
纳米比亚
瑙鲁
尼泊尔
荷兰
新西兰
尼加拉瓜
尼日尔
尼日利亚
北马其顿
挪威
阿曼
巴基斯坦
帕劳
巴勒斯坦
巴拿马
巴布亚新几内亚
巴拉圭
秘鲁
菲律宾
波兰
葡萄牙
卡塔尔
罗马尼亚
俄罗斯
卢旺达
圣基茨和尼维斯
圣卢西亚
圣文森特和格林纳丁斯
萨摩亚
圣马力诺
圣多美和普林西比
沙特阿拉伯
塞内加尔
塞尔维亚
塞舌尔
塞拉利昂
新加坡
斯洛伐克
斯洛文尼亚
所罗门群岛
索马里
南非
南苏丹
西班牙
斯里兰卡
苏丹
苏里南
瑞典
瑞士
叙利亚
塔吉克斯坦
坦桑尼亚
泰国
东帝汶
多哥
汤加
特立尼达和多巴哥
突尼斯
土耳其
土库曼斯坦
图瓦卢
乌干达
乌克兰
阿联酋
英国
美国
乌拉圭
乌兹别克斯坦
瓦努阿图
梵蒂冈
委内瑞拉
越南
也门
赞比亚
津巴布韦
科索沃
西撒哈拉
格陵兰
法罗群岛
波多黎各
关岛
法属波利尼西亚
新喀里多尼亚
`.trim().split("\n");

function categoryLabel(category) {
  return {
    landscape: "自然",
    urban: "城市",
    coast: "海岸",
    desert: "荒漠",
  }[category] || "点位";
}

function populateCountryOptions() {
  if (!countrySelect) return;

  const fragment = document.createDocumentFragment();
  const sortedCountries = [...countryOptions].sort((a, b) => a.localeCompare(b, "zh-Hans-CN"));

  for (const country of sortedCountries) {
    const option = document.createElement("option");
    option.value = country;
    option.textContent = country;
    fragment.append(option);
  }

  countrySelect.append(fragment);
}

populateCountryOptions();

function googleMapsUrl(spot) {
  return `https://www.google.com/maps/search/?api=1&query=${spot.lat},${spot.lng}`;
}

function formatCoord(value) {
  return Number(value).toFixed(5);
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function parseOptionalCoordinate(value) {
  const rawValue = String(value || "").trim();
  if (!rawValue) return null;

  const coordinate = Number(rawValue);
  return Number.isFinite(coordinate) ? coordinate : Number.NaN;
}

function photoBadgeLabel(value) {
  const photoDate = String(value || "").trim();
  if (!photoDate) return "Photo 待补";
  if (/^\d{4}-\d{2}-\d{2}$/.test(photoDate)) return `Photo ${photoDate.slice(5)}`;
  return `Photo ${photoDate}`;
}

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);
}

function spotSearchText(spot) {
  return [
    spot.name,
    spot.region,
    spot.country,
    spot.category,
    spot.address,
    spot.shootingTypes.join(" "),
    spot.actualStatus,
    spot.restrictions,
    spot.traffic,
    spot.tags.join(" "),
  ].join(" ").toLowerCase();
}

function filteredSpots(text = state.query) {
  const query = text.trim().toLowerCase();
  const favoriteList = userData.favoriteLists.find((list) => list.id === state.favoriteListFilterId);
  return spots.filter((spot) => {
    const categoryMatch = state.filter === "all" || spot.category === state.filter;
    const queryMatch = !query || spotSearchText(spot).includes(query);
    const favoriteMatch = !favoriteList || favoriteList.spotIds.includes(spot.id);
    return categoryMatch && queryMatch && favoriteMatch;
  });
}

function looksLikeAiQuestion(query) {
  const normalized = query.trim();
  if (!normalized) return false;
  return /[?？]/.test(normalized)
    || /^(哪里|什么|怎么|如何|哪个|哪些|推荐|帮我|查一下|寻找|有没有)/.test(normalized)
    || /(适合|是否|能不能|最好|天气|开放|许可|安全吗|方便吗)/.test(normalized);
}

function spotById(id) {
  return spots.find((spot) => spot.id === id);
}

function routeSpots(route) {
  return (route?.spotIds || []).map(spotById).filter(Boolean);
}

function distanceKm(a, b) {
  const radians = (value) => value * Math.PI / 180;
  const earthRadius = 6371;
  const dLat = radians(b.lat - a.lat);
  const dLng = radians(b.lng - a.lng);
  const latA = radians(a.lat);
  const latB = radians(b.lat);
  const value = Math.sin(dLat / 2) ** 2
    + Math.cos(latA) * Math.cos(latB) * Math.sin(dLng / 2) ** 2;
  return earthRadius * 2 * Math.atan2(Math.sqrt(value), Math.sqrt(1 - value));
}

function routeDistance(spotList) {
  return spotList.slice(1).reduce((total, spot, index) => total + distanceKm(spotList[index], spot), 0);
}

function formatRouteDistance(spotList) {
  const km = routeDistance(spotList);
  return formatDistanceKm(km);
}

function formatDistanceKm(km) {
  if (userData.settings.distanceUnit === "mi") return `${Math.round(km * 0.621371)} mi`;
  return `${Math.round(km)} km`;
}

function optimizeSpotOrder(spotList) {
  if (spotList.length < 3) return [...spotList];
  const remaining = spotList.slice(1);
  const ordered = [spotList[0]];
  while (remaining.length) {
    const current = ordered[ordered.length - 1];
    let nearestIndex = 0;
    let nearestDistance = Infinity;
    remaining.forEach((candidate, index) => {
      const candidateDistance = distanceKm(current, candidate);
      if (candidateDistance < nearestDistance) {
        nearestDistance = candidateDistance;
        nearestIndex = index;
      }
    });
    ordered.push(remaining.splice(nearestIndex, 1)[0]);
  }
  return ordered;
}

function routeGeoJson(spotList) {
  if (spotList.length < 2) {
    return { type: "FeatureCollection", features: [] };
  }
  return {
    type: "FeatureCollection",
    features: [{
      type: "Feature",
      properties: {},
      geometry: {
        type: "LineString",
        coordinates: spotList.map((spot) => [spot.lng, spot.lat]),
      },
    }],
  };
}

function ensureRouteLayers() {
  if (!map.getSource("streetMap")) return;
  if (!map.getSource("planned-route")) {
    map.addSource("planned-route", { type: "geojson", data: routeGeoJson([]) });
    map.addLayer({
      id: "planned-route-line",
      type: "line",
      source: "planned-route",
      paint: {
        "line-color": "#17191d",
        "line-width": ["interpolate", ["linear"], ["zoom"], 2, 1, 10, 1.8],
        "line-opacity": 0.88,
      },
      layout: { "line-cap": "round", "line-join": "round" },
    });
  }
}

function activeRouteSpots() {
  if (state.isRoutePlanning && state.routeSelection.length) {
    return state.routeSelection.map(spotById).filter(Boolean);
  }
  const route = userData.routes.find((item) => item.id === state.activeRouteId);
  return routeSpots(route);
}

function renderActiveRoute() {
  renderRouteSwitcher();
  AppleLayer.refresh();
  if (!map.getSource("streetMap")) return;
  ensureRouteLayers();
  const spotList = userData.settings.showRouteLines === false ? [] : activeRouteSpots();
  map.getSource("planned-route")?.setData(routeGeoJson(spotList));
  const highlightedIds = new Set(activeRouteSpots().map((spot) => spot.id));
  for (const [id, marker] of markers.entries()) {
    marker.getElement().classList.toggle("route-highlighted", highlightedIds.has(id));
  }
}

function fitRoute(spotList, animated = true) {
  if (!spotList.length) return;
  trackingRoute = true;
  if (AppleLayer.active && spotList.length > 1) {
    AppleLayer.fit(spotList, routeInsets(), animated && motion());
    return;
  }
  if (spotList.length === 1) {
    flyToPlace({ center: [spotList[0].lng, spotList[0].lat], zoom: 10, duration: animated && motion() ? 700 : 0, essential: false });
    return;
  }
  const bounds = spotList.reduce((result, spot) => result.extend([spot.lng, spot.lat]), new maplibregl.LngLatBounds());
  map.fitBounds(bounds, {
    padding: routeInsets(),
    maxZoom: 10,
    duration: animated && motion() ? 650 : 0,
    essential: false,
  });
}

function renderRouteSwitcher() {
  if (!routeSwitcher || !activeRouteSelect) return;
  const activeRoute = userData.routes.find((route) => route.id === state.activeRouteId);
  routeSwitcher.classList.toggle("hidden", !activeRoute);
  if (!activeRoute) return;
  activeRouteSelect.innerHTML = userData.routes.map((route) => `
    <option value="${esc(route.id)}" ${route.id === activeRoute.id ? "selected" : ""}>${esc(route.name)}</option>
  `).join("");
  const spotList = routeSpots(activeRoute);
  activeRouteStats.textContent = `${spotList.length} 站 · ${formatRouteDistance(spotList)}`;
}

function renderCollectionMapFilter() {
  if (!collectionMapFilter) return;
  const list = userData.favoriteLists.find((item) => item.id === state.favoriteListFilterId);
  collectionMapFilter.classList.toggle("hidden", !list);
  if (!list) return;
  collectionFilterName.textContent = list.name;
  collectionFilterCount.textContent = `${list.spotIds.length} 个点位`;
}

function activateRoute(routeId, shouldFit = true) {
  const route = userData.routes.find((item) => item.id === routeId);
  if (!route) return;
  state.activeRouteId = route.id;
  if (state.panelStop === 2) state.panelStop = 1;
  state.isDetailOpen = false;
  renderDetail();
  state.isRoutePlanning = false;
  renderRouteBuilder();
  renderActiveRoute();
  if (shouldFit) fitRoute(routeSpots(route));
}

function openRouteDetail(routeId = state.activeRouteId) {
  const route = userData.routes.find((item) => item.id === routeId);
  if (!route || !routeDetailDialog) return;
  state.routeDetailId = route.id;
  const spotList = routeSpots(route);
  routeDetailTitle.textContent = route.name;
  routeDetailSummary.textContent = `${route.category} · ${spotList.length} 个点位 · 约 ${formatRouteDistance(spotList)} 直线串联`;
  routeDetailStops.innerHTML = spotList.map((spot, index) => `
    <article class="route-stop-card">
      <button type="button" data-route-detail-spot="${esc(spot.id)}" aria-label="打开 ${esc(spot.name)} 点位详情">
        <span class="route-stop-order">${index + 1}</span>
        <img src="${esc(spot.image)}" alt="" loading="lazy">
        <span class="route-stop-copy">
          <span><strong>${esc(spot.name)}</strong><small>${esc(spot.region)} · ${esc(spot.country)}</small></span>
          <span class="route-stop-tags"><em>${categoryLabel(spot.category)}</em><em>${esc(spot.shootingTypes.slice(0, 1).join(""))}</em></span>
          <span class="route-leg-distance">${index === 0 ? "起点" : `距上一站 ${formatDistanceKm(distanceKm(spotList[index - 1], spot))}`}</span>
          <span class="route-stop-facts"><small>建议时间</small><b>${esc(spot.bestTime)}</b><small>地址</small><b>${esc(spot.address)}</b></span>
        </span>
        <span class="route-stop-arrow" aria-hidden="true">›</span>
      </button>
    </article>
  `).join("");
  routeDetailStops.querySelectorAll("[data-route-detail-spot]").forEach((button) => {
    button.addEventListener("click", () => {
      routeDetailDialog.close();
      selectSpot(button.dataset.routeDetailSpot, true);
    });
  });
  routeDetailDialog.showModal();
}

async function loadRouteImage(src) {
  const photos = window.webkit?.messageHandlers?.routePhoto;
  if (photos && src.startsWith("assets/")) {
    src = await photos.postMessage(src.slice(7)).catch(() => null);
    if (!src) return null;
  }
  return new Promise((resolve) => {
    const image = new Image();
    if (/^https?:/i.test(src)) image.crossOrigin = "anonymous";
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = new URL(src, window.location.href).href;
  });
}

function canvasRoundRect(context, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  context.beginPath();
  context.moveTo(x + r, y);
  context.arcTo(x + width, y, x + width, y + height, r);
  context.arcTo(x + width, y + height, x, y + height, r);
  context.arcTo(x, y + height, x, y, r);
  context.arcTo(x, y, x + width, y, r);
  context.closePath();
}

function drawImageCover(context, image, x, y, width, height) {
  if (!image) {
    context.fillStyle = "#dfe4e9";
    canvasRoundRect(context, x, y, width, height, 14);
    context.fill();
    return;
  }
  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const sourceWidth = width / scale;
  const sourceHeight = height / scale;
  const sourceX = (image.naturalWidth - sourceWidth) / 2;
  const sourceY = (image.naturalHeight - sourceHeight) / 2;
  context.save();
  canvasRoundRect(context, x, y, width, height, 14);
  context.clip();
  context.drawImage(image, sourceX, sourceY, sourceWidth, sourceHeight, x, y, width, height);
  context.restore();
}

function canvasText(context, text, maxLength) {
  const value = String(text || "");
  return value.length > maxLength ? `${value.slice(0, maxLength)}…` : value;
}

async function exportRouteAsImage(routeId = state.routeDetailId) {
  const route = userData.routes.find((item) => item.id === routeId);
  if (!route) return;
  const spotList = routeSpots(route);
  if (!spotList.length) return;
  const exportButton = document.querySelector("#export-route-image");
  const exportLabel = exportButton?.lastElementChild;
  if (exportButton) exportButton.disabled = true;
  if (exportLabel) exportLabel.textContent = "正在生成";

  try {
    const images = await Promise.all(spotList.map((spot) => loadRouteImage(spot.image)));
    const width = 1400;
    const headerHeight = 250;
    const rowHeight = 224;
    const footerHeight = 104;
    const canvas = document.createElement("canvas");
    const height = headerHeight + spotList.length * rowHeight + footerHeight;
    const scale = Math.min(1, 12000 / height, Math.sqrt(10000000 / (height * width)));
    canvas.width = Math.ceil(width * scale);
    canvas.height = Math.ceil(height * scale);
    const context = canvas.getContext("2d");
    context.scale(scale,scale);

    context.fillStyle = "#eef2f5";
    context.fillRect(0, 0, width, height);
    context.fillStyle = "#111318";
    context.font = '700 52px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    context.fillText(canvasText(context, route.name, 28), 82, 92);
    context.fillStyle = "#68707d";
    context.font = '500 24px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    context.fillText(`${route.category} · ${spotList.length} 个点位 · 总计约 ${formatRouteDistance(spotList)}`, 84, 138);
    context.fillStyle = "#111318";
    context.font = '800 18px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    context.fillText("Lightward · 拍摄路线", 84, 198);

    spotList.forEach((spot, index) => {
      const y = headerHeight + index * rowHeight;
      const cardX = 72;
      const cardY = y + 8;
      const cardWidth = width - 144;
      const cardHeight = 198;
      context.fillStyle = "#ffffff";
      canvasRoundRect(context, cardX, cardY, cardWidth, cardHeight, 16);
      context.fill();
      context.strokeStyle = "rgba(17,19,24,0.10)";
      context.lineWidth = 2;
      context.stroke();

      context.fillStyle = "#111318";
      context.beginPath();
      context.arc(112, cardY + 99, 25, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = "#ffffff";
      context.font = '800 20px -apple-system, BlinkMacSystemFont, sans-serif';
      context.textAlign = "center";
      context.fillText(String(index + 1), 112, cardY + 106);
      context.textAlign = "left";

      drawImageCover(context, images[index], 158, cardY + 19, 252, 160);
      context.fillStyle = "#111318";
      context.font = '700 30px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
      context.fillText(canvasText(context, spot.name, 30), 446, cardY + 48);
      context.fillStyle = "#68707d";
      context.font = '500 19px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
      context.fillText(canvasText(context, `${spot.region} · ${spot.country}`, 48), 446, cardY + 80);

      context.fillStyle = "#007aff";
      context.font = '700 18px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
      context.fillText(`${categoryLabel(spot.category)} · ${spot.shootingTypes.slice(0, 2).join(" / ")}`, 446, cardY + 116);
      context.fillStyle = "#68707d";
      context.font = '500 17px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
      context.fillText(`建议时间  ${canvasText(context, spot.bestTime, 42)}`, 446, cardY + 150);
      context.fillText(`地址  ${canvasText(context, spot.address, 48)}`, 446, cardY + 176);

      const legLabel = index === 0 ? "起点" : `距上一站 ${formatDistanceKm(distanceKm(spotList[index - 1], spot))}`;
      context.font = '700 18px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
      const badgeWidth = context.measureText(legLabel).width + 34;
      context.fillStyle = index === 0 ? "#111318" : "#e9f3ff";
      canvasRoundRect(context, width - 94 - badgeWidth, cardY + 20, badgeWidth, 38, 19);
      context.fill();
      context.fillStyle = index === 0 ? "#ffffff" : "#005ecb";
      context.fillText(legLabel, width - 77 - badgeWidth, cardY + 46);
    });

    const footerY = height - 58;
    context.fillStyle = "#8d95a1";
    context.font = '500 16px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    context.fillText(`生成日期 ${today()} · 距离为点位间直线估算，不代表实际道路里程`, 82, footerY);

    if (window.webkit?.messageHandlers?.storm) {
      window.webkit.messageHandlers.storm.postMessage({ action: "share", png: canvas.toDataURL().split(",")[1] });
      return;
    }
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    if (!blob) throw new Error("Unable to create route image");
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${route.name.replace(/[\\/:*?"<>|]/g, "-") || "拍摄路线"}.png`;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch (error) {
    console.warn("Unable to export route image", error);
    window.alert("路线图片生成失败，请稍后重试。");
  } finally {
    if (exportButton) exportButton.disabled = false;
    if (exportLabel) exportLabel.textContent = "分享路线快照";
  }
}

const routeRegionAliases = [
  ["南非", ["south africa", "南非"]],
  ["巴西", ["brazil", "巴西"]],
  ["日本", ["japan", "日本"]],
  ["美国", ["united states", "usa", "美国"]],
  ["加拿大", ["canada", "加拿大"]],
  ["墨西哥", ["mexico", "墨西哥"]],
  ["中国", ["china", "中国"]],
  ["巴基斯坦", ["pakistan", "巴基斯坦"]],
  ["越南", ["vietnam", "越南"]],
];

function suggestRouteFromQuery(query) {
  const normalized = query.trim().toLowerCase();
  const routeIntent = /(路线|行程|规划|串联|拍摄计划|road trip|itinerary|route)/i.test(normalized);
  if (!routeIntent) return null;

  const alias = routeRegionAliases.find(([label, values]) => normalized.includes(label) || values.some((value) => normalized.includes(value)));
  let candidates = alias
    ? spots.filter((spot) => alias[1].some((value) => spotSearchText(spot).includes(value)))
    : spots.filter((spot) => {
      const fields = [spot.name, spot.region, spot.country, ...spot.tags, ...spot.shootingTypes]
        .join(" ").toLowerCase();
      return [spot.name, spot.region, spot.country]
        .filter(Boolean)
        .some((value) => normalized.includes(String(value).toLowerCase())) || fields.includes(normalized);
    });

  const categoryTerms = [
    ["自然", "landscape"], ["城市", "urban"], ["海岸", "coast"], ["荒漠", "desert"],
  ];
  const category = categoryTerms.find(([label]) => normalized.includes(label))?.[1];
  if (category) {
    const narrowed = candidates.filter((spot) => spot.category === category);
    if (narrowed.length >= 2) candidates = narrowed;
  }
  if (candidates.length < 2 && state.filter !== "all") candidates = filteredSpots();
  if (candidates.length < 2) return null;

  const ordered = optimizeSpotOrder(candidates.slice(0, 8));
  return {
    name: `${alias?.[0] || candidates[0].region || "自定义"}拍摄路线`,
    category: "AI 规划",
    spotIds: ordered.map((spot) => spot.id),
  };
}

function saveSuggestedRoute(suggestion) {
  const route = {
    ...suggestion,
    id: `route-ai-${Date.now()}`,
    createdAt: today(),
  };
  userData.routes.unshift(route);
  saveUserData();
  activateRoute(route.id);
  isSearchPopoverOpen = false;
  renderSearchPopover();
}

function renderSearchSources(citations = []) {
  if (!citations.length) return "";
  return `
    <div class="search-ai-sources" aria-label="AI 搜索来源">
      ${citations.slice(0, 4).map((citation) => `
        <a href="${esc(citation.url)}" target="_blank" rel="noopener">${esc(citation.title || "参考来源")} ↗</a>
      `).join("")}
    </div>
  `;
}

function renderSearchPopover() {
  if (!searchPopover || !searchEl) return;
  const query = searchEl.value.trim();
  const shouldShow = isSearchPopoverOpen && Boolean(query);
  searchPopover.classList.toggle("hidden", !shouldShow);
  searchEl.setAttribute("aria-expanded", shouldShow ? "true" : "false");
  searchAiButton?.classList.toggle("active", shouldShow && aiSearchState.status !== "idle");
  searchAiButton?.toggleAttribute("disabled", aiSearchState.status === "loading");
  if (!shouldShow) return;

  const localMatches = filteredSpots(query);
  const visibleMatches = localMatches.slice(0, 10);
  const aiStateMatchesQuery = aiSearchState.query === query;
  const routeSuggestion = aiStateMatchesQuery ? aiSearchState.routeSuggestion : suggestRouteFromQuery(query);
  const suggestedSpots = routeSuggestion ? routeSpots(routeSuggestion) : [];
  const routeResult = routeSuggestion ? `
    <div class="search-route-result">
      <div class="search-route-head">
        <span class="route-line-icon" aria-hidden="true"></span>
        <span><strong>${esc(routeSuggestion.name)}</strong><small>${suggestedSpots.length} 个点位 · 约 ${formatRouteDistance(suggestedSpots)} 直线串联</small></span>
      </div>
      <div class="search-route-stops">${suggestedSpots.slice(0, 5).map((spot, index) => `<span>${index + 1}. ${esc(spot.name)}</span>`).join("")}</div>
      <button type="button" data-save-ai-route>保存并显示路线</button>
    </div>
  ` : "";
  let aiResult = "";
  if (aiStateMatchesQuery && aiSearchState.status === "loading") {
    aiResult = `
      <div class="search-ai-result" aria-busy="true">
        <div class="search-ai-result-head"><strong>豆包搜索</strong><span>正在查询</span></div>
        <p>正在结合地图点位与外部资料查找…</p>
      </div>
    `;
  } else if (aiStateMatchesQuery && aiSearchState.status === "success") {
    aiResult = `
      <div class="search-ai-result">
        <div class="search-ai-result-head"><strong>豆包搜索</strong><span>${aiSearchState.candidates.length ? aiSearchState.candidates.length + " 个地点" : "Seed 2.1 Pro"}</span></div>
        ${aiSearchState.candidates.map((place, i) => `
          <button type="button" class="search-local-result" data-place-index="${i}">
            <span><strong>${esc(place.name)}</strong><small>${esc(place.address || place.lat.toFixed(4) + ", " + place.lng.toFixed(4))}</small></span>
            <span class="search-result-type">${place.id ? "点位" : "定位"} ›</span>
          </button>`).join("")}
        ${aiSearchState.missed ? "<small>部分地点未取得地图坐标，请补充城市或完整地名。</small>" : ""}
        <p>${esc(aiSearchState.answer)}</p>
        ${renderSearchSources(aiSearchState.citations)}
      </div>
    `;
  } else if (aiStateMatchesQuery && aiSearchState.status === "error") {
    aiResult = `
      <div class="search-ai-result error">
        <div class="search-ai-result-head"><strong>豆包搜索</strong><span>暂不可用</span></div>
        <p>${esc(aiSearchState.answer)}</p>
      </div>
    `;
  }

  const queryLabel = query.length > 30 ? `${query.slice(0, 30)}…` : query;
  const localSection = `
    <div class="search-results-head"><span>地图内</span><span>${localMatches.length} 个结果</span></div>
    <div class="search-local-results">
      ${visibleMatches.length ? visibleMatches.map((spot) => `
        <button class="search-local-result" type="button" data-search-spot="${esc(spot.id)}">
          <span><strong>${esc(spot.name)}</strong><small>${esc(spot.region)} · ${esc(spot.country)}</small></span>
          <span class="search-result-type">${categoryLabel(spot.category)}</span>
        </button>
      `).join("") : `<div class="search-empty-local">地图中暂时没有直接匹配的点位</div>`}
    </div>
  `;
  searchPopover.innerHTML = `
    ${aiResult || localSection}
    <div class="search-ai-section">
      <button class="search-ai-action" type="button" data-run-ai-search>
        <span class="search-ai-mark">AI</span>
        <span><strong>使用豆包搜索“${esc(queryLabel)}”</strong><small>地图点位 · 按需联网</small></span>
        <span aria-hidden="true">›</span>
      </button>
      ${routeResult}
    </div>
    ${aiResult && localMatches.length ? localSection : ""}
  `;

  searchPopover.querySelectorAll("[data-place-index]").forEach(button => {
    button.addEventListener("click", () => showSearchPlace(aiSearchState.candidates[button.dataset.placeIndex]));
  });
  searchPopover.querySelectorAll("[data-search-spot]").forEach((button) => {
    button.addEventListener("click", () => {
      isSearchPopoverOpen = false;
      renderSearchPopover();
      selectSpot(button.dataset.searchSpot, true);
    });
  });
  searchPopover.querySelector("[data-run-ai-search]")?.addEventListener("click", () => runAiSearch(query));
  searchPopover.querySelector("[data-save-ai-route]")?.addEventListener("click", () => saveSuggestedRoute(routeSuggestion));
}

async function runAiSearch(question = searchEl?.value || "") {
  const query = String(question).trim();
  if (aiSearchState.status === "loading" && aiSearchState.query === query) return;
  if (!query || !searchPopover) {
    searchEl?.focus();
    return;
  }

  isSearchPopoverOpen = true;
  searchEl.blur();
  if (state.panelStop === 2) settlePanel(1);
  searchPopover.scrollTop = 0;
  const requestId = aiSearchState.requestId + 1;
  Object.assign(aiSearchState, {
    status: "loading",
    query,
    answer: "",
    citations: [],
    candidates: [],
    missed: false,
    routeSuggestion: suggestRouteFromQuery(query),
    requestId,
  });
  renderSearchPopover();

  try {
    const isCurrent = () => aiSearchState.requestId === requestId && searchEl.value.trim() === query;
    const catalog = spots.filter(spot => !userData.contributions.includes(spot.id));
    const result = await Doubao.search(query, catalog, window.webkit?.messageHandlers?.doubao, isCurrent);
    if (!isCurrent()) return;
    Object.assign(aiSearchState, result, {status:"success"});
    if (isSearchPopoverOpen) {
      searchPopover.scrollTop = 0;
      if (!result.missed && result.candidates.length === 1) showSearchPlace(result.candidates[0]);
    }
  } catch (error) {
    if (aiSearchState.requestId !== requestId) return;
    Object.assign(aiSearchState, {
      status: "error",
      answer: error.message || "豆包搜索暂时不可用，请稍后重试。",
      citations: [],
    });
  } finally {
    renderSearchPopover();
  }
}

function clearSearchMarker() {
  searchMarker?.remove();
  searchMarker = null;
  AppleLayer.refresh();
}

function showSearchPlace(place) {
  if (!place) return;
  clearSearchMarker();
  isSearchPopoverOpen = false;
  searchEl.blur();
  // Keep the question in the field for reopening the results, not as a literal filter.
  state.query = "";
  state.filter = "all";
  state.favoriteListFilterId = null;
  document.querySelectorAll(".segment").forEach(item => item.classList.toggle("active", item.dataset.filter === "all"));
  state.isDetailOpen = false;
  state.activeId = null;
  trackingRoute = false;
  render();
  if (place.id) {
    selectSpot(place.id, true);
    return;
  }
  state.panelStop = 0;
  layout();
  const pin = document.createElement("button");
  pin.type = "button";
  pin.className = "search-place-pin";
  pin.textContent = place.name;
  pin.title = place.address;
  pin.addEventListener("click", () => {
    isSearchPopoverOpen = true;
    renderSearchPopover();
    searchPopover.scrollTop = 0;
  });
  const center = [place.lng, place.lat];
  searchMarker = new maplibregl.Marker({element:pin, anchor:"bottom", opacityWhenCovered:0})
    .setLngLat(center).addTo(map);
  AppleLayer.refresh();
  flyToPlace({center, zoom:13, duration:motion() ? 850 : 0, essential:false});
}

function createMarker(spot) {
  const element = document.createElement("button");
  const isRouteSpot = activeRouteSpots().some((item) => item.id === spot.id);
  element.className = `spot-marker ${spot.id === state.activeId ? "active" : ""} ${isRouteSpot ? "route-highlighted" : ""}`;
  element.type = "button";
  element.setAttribute("aria-label", `打开 ${spot.name} 点位详情`);
  element.innerHTML = `<span class="spot-pin ${spot.category}"><span></span></span>`;
  element.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (state.isRoutePlanning) toggleRouteSpot(spot.id);
    else selectSpot(spot.id, true);
  });

  return new maplibregl.Marker({
    element,
    anchor: "bottom",
    offset: [0, 0],
    opacity: 1,
    opacityWhenCovered: 0,
  }).setLngLat([spot.lng, spot.lat]);
}

function toggleRouteSpot(id) {
  const index = state.routeSelection.indexOf(id);
  if (index >= 0) state.routeSelection.splice(index, 1);
  else state.routeSelection.push(id);
  renderRouteBuilder();
  renderList();
  renderMarkers();
  renderActiveRoute();
}

function moveRouteSpot(id, direction) {
  const index = state.routeSelection.indexOf(id);
  const nextIndex = index + direction;
  if (index < 0 || nextIndex < 0 || nextIndex >= state.routeSelection.length) return;
  [state.routeSelection[index], state.routeSelection[nextIndex]] = [state.routeSelection[nextIndex], state.routeSelection[index]];
  renderRouteBuilder();
  renderActiveRoute();
}

function renderRouteBuilder() {
  if (!routeBuilder) return;
  routeBuilder.classList.toggle("hidden", !state.isRoutePlanning);
  routeSelectToggle?.classList.toggle("active", state.isRoutePlanning);
  routeSelectToggle?.querySelector("span:last-child")?.replaceChildren(document.createTextNode(state.isRoutePlanning ? "结束选择" : "规划路线"));
  routeSelectedCount?.classList.toggle("hidden", !state.isRoutePlanning);
  if (routeSelectedCount) routeSelectedCount.textContent = `已选 ${state.routeSelection.length} 个`;
  if (routeGenerateButton) routeGenerateButton.disabled = state.routeSelection.length < 2;
  if (!state.routeSelection.length) {
    routeSelectedList.innerHTML = `<p class="route-builder-empty">在列表或地图上选择至少 2 个点位</p>`;
    return;
  }
  routeSelectedList.innerHTML = state.routeSelection.map((id, index) => {
    const spot = spotById(id);
    if (!spot) return "";
    return `
      <div class="route-selected-item">
        <span>${index + 1}</span>
        <strong>${esc(spot.name)}</strong>
        <div>
          <button type="button" data-route-move="-1" data-route-id="${esc(id)}" aria-label="向前移动" ${index === 0 ? "disabled" : ""}>↑</button>
          <button type="button" data-route-move="1" data-route-id="${esc(id)}" aria-label="向后移动" ${index === state.routeSelection.length - 1 ? "disabled" : ""}>↓</button>
          <button type="button" data-route-remove="${esc(id)}" aria-label="移除点位">×</button>
        </div>
      </div>
    `;
  }).join("");
  routeSelectedList.querySelectorAll("[data-route-move]").forEach((button) => {
    button.addEventListener("click", () => moveRouteSpot(button.dataset.routeId, Number(button.dataset.routeMove)));
  });
  routeSelectedList.querySelectorAll("[data-route-remove]").forEach((button) => {
    button.addEventListener("click", () => toggleRouteSpot(button.dataset.routeRemove));
  });
}

function defaultRouteName() {
  const selected = state.routeSelection.map(spotById).filter(Boolean);
  if (!selected.length) return "我的拍摄路线";
  const country = selected[0].country;
  const sameCountry = selected.every((spot) => spot.country === country);
  return `${sameCountry ? country : selected[0].region}拍摄路线`;
}

function generateSelectedRoute() {
  if (state.routeSelection.length < 2) return;
  const ordered = optimizeSpotOrder(state.routeSelection.map(spotById).filter(Boolean));
  const route = {
    id: `route-${Date.now()}`,
    name: routeNameInput.value.trim() || defaultRouteName(),
    category: routeCategorySelect.value || "拍摄计划",
    createdAt: today(),
    spotIds: ordered.map((spot) => spot.id),
  };
  userData.routes.unshift(route);
  saveUserData();
  state.routeSelection = [];
  routeNameInput.value = "";
  activateRoute(route.id);
  renderList();
}

function renderMarkers() {
  AppleLayer.refresh();
  for (const marker of markers.values()) {
    marker.remove();
  }
  markers.clear();
  for (const spot of filteredSpots()) {
    const marker = createMarker(spot);
    marker.addTo(map);
    markers.set(spot.id, marker);
  }
}

function renderList() {
  const visible = filteredSpots();
  countEl.textContent = visible.length;
  if (!visible.length) {
    listEl.innerHTML = `<div class="empty-state">没有匹配点位</div>`;
    return;
  }
  listEl.innerHTML = visible.map((spot) => `
    <button class="spot-card ${spot.id === state.activeId ? "active" : ""} ${state.routeSelection.includes(spot.id) ? "route-selected" : ""} ${state.isRoutePlanning ? "route-selectable" : ""}" type="button" data-id="${esc(spot.id)}">
      <img class="spot-thumb" src="${esc(spot.image)}" alt="" loading="lazy">
      ${state.isRoutePlanning ? `<span class="route-card-check" aria-hidden="true">${state.routeSelection.includes(spot.id) ? state.routeSelection.indexOf(spot.id) + 1 : "＋"}</span>` : ""}
      <span class="spot-card-main">
        <span>
          <h2>${esc(spot.name)}</h2>
          <p>${esc(spot.region)}</p>
        </span>
        <span class="spot-meta">
          <span class="chip ${spot.category === "coast" ? "blue" : spot.category === "landscape" ? "green" : spot.category === "desert" ? "orange" : ""}">${categoryLabel(spot.category)}</span>
          <span class="chip">${esc(photoBadgeLabel(spot.photoDate))}</span>
        </span>
      </span>
    </button>
  `).join("");

  for (const card of listEl.querySelectorAll(".spot-card")) {
    card.addEventListener("click", () => {
      if (state.isRoutePlanning) toggleRouteSpot(card.dataset.id);
      else selectSpot(card.dataset.id, true);
    });
  }
}

function conditionItems(spot) {
  return [
    ["拍摄限制", spot.restrictions],
    ["交通", spot.traffic],
    ["噪音", spot.noise],
    ["人流", spot.crowd],
    ["光线", spot.light],
    ["停车", spot.parking],
    ["许可", spot.permit],
  ];
}

const droneAuthorityByCountry = {
  "United States": {
    name: "FAA",
    mapLabel: "FAA B4UFLY 官方飞行地图",
    mapUrl: "https://www.faa.gov/uas/getting_started/b4ufly",
    notamLabel: "FAA NOTAM / TFR 实时查询",
    notamUrl: "https://notams.aim.faa.gov/notamSearch/",
    permitLabel: "FAA DroneZone / 授权说明",
    permitUrl: "https://www.faa.gov/uas/getting_started/laanc",
  },
  Canada: {
    name: "Transport Canada",
    mapLabel: "加拿大官方无人机地图",
    mapUrl: "https://tc.canada.ca/en/aviation/drone-safety/learn-rules-you-fly-your-drone/where-fly-your-drone",
    notamLabel: "NAV CANADA NOTAM 查询",
    notamUrl: "https://plan.navcanada.ca/",
    permitLabel: "Drone Management Portal",
    permitUrl: "https://tc.canada.ca/en/aviation/drone-safety/drone-management-portal",
  },
  Australia: {
    name: "CASA",
    mapLabel: "CASA 无人机规则与地图",
    mapUrl: "https://www.casa.gov.au/knowyourdrone/drone-rules",
    notamLabel: "Airservices Australia NOTAM",
    notamUrl: "https://www.airservicesaustralia.com/naips/",
    permitLabel: "CASA 许可与认证入口",
    permitUrl: "https://www.casa.gov.au/drones",
  },
  "New Zealand": {
    name: "CAA New Zealand",
    mapLabel: "新西兰无人机与空域指南",
    mapUrl: "https://www.aviation.govt.nz/drones/",
    permitLabel: "AirShare 飞行计划入口",
    permitUrl: "https://www.airshare.co.nz/",
  },
  "United Kingdom": {
    name: "UK CAA",
    mapLabel: "UK CAA 无人机规则",
    mapUrl: "https://www.caa.co.uk/drones/",
    permitLabel: "英国飞行授权入口",
    permitUrl: "https://www.caa.co.uk/drones/",
  },
  Japan: {
    name: "JCAB / MLIT",
    mapLabel: "日本无人机规则",
    mapUrl: "https://www.mlit.go.jp/en/koku/uas.html",
    notamLabel: "DIPS 2.0 禁飞区与飞行计划",
    notamUrl: "https://www.ossportal.dips.mlit.go.jp/portal/top?lang=en",
    permitLabel: "DIPS 2.0 飞行许可申请",
    permitUrl: "https://www.ossportal.dips.mlit.go.jp/portal/top?lang=en",
  },
  China: {
    name: "中国民航局",
    mapLabel: "UOM 民用无人驾驶航空器平台",
    mapUrl: "https://uom.caac.gov.cn/",
    permitLabel: "实名登记与运行申请",
    permitUrl: "https://uom.caac.gov.cn/",
  },
  "South Africa": {
    name: "SACAA",
    mapLabel: "SACAA 无人机监管信息",
    mapUrl: "https://www.caa.co.za/industry-information/remotely-piloted-aircraft-systems/",
    permitLabel: "SACAA RPAS 许可入口",
    permitUrl: "https://www.caa.co.za/industry-information/remotely-piloted-aircraft-systems/",
  },
  Brazil: {
    name: "ANAC Brasil",
    mapLabel: "ANAC 无人机规则",
    mapUrl: "https://www.gov.br/anac/pt-br/assuntos/drones",
    permitLabel: "ANAC 无人机服务入口",
    permitUrl: "https://www.gov.br/anac/pt-br/assuntos/drones",
  },
  Mexico: {
    name: "AFAC México",
    mapLabel: "AFAC RPAS 规则",
    mapUrl: "https://www.gob.mx/afac/acciones-y-programas/rpas-drones",
    permitLabel: "AFAC 许可信息",
    permitUrl: "https://www.gob.mx/afac/acciones-y-programas/rpas-drones",
  },
  Indonesia: {
    name: "DGCA Indonesia",
    mapLabel: "印尼民航监管入口",
    mapUrl: "https://hubud.kemenhub.go.id/",
    permitLabel: "印尼飞行许可入口",
    permitUrl: "https://imsis-djpu.dephub.go.id/",
  },
  Vietnam: {
    name: "CAAV",
    mapLabel: "越南民航监管入口",
    mapUrl: "https://caa.gov.vn/",
    permitLabel: "越南飞行许可信息",
    permitUrl: "https://caa.gov.vn/",
  },
  "United Arab Emirates": {
    name: "UAE GCAA",
    mapLabel: "UAE GCAA 无人机规则",
    mapUrl: "https://www.gcaa.gov.ae/en/Pages/UAS.aspx",
    permitLabel: "UAE 无人机注册与许可",
    permitUrl: "https://www.gcaa.gov.ae/en/Pages/UAS.aspx",
  },
  Peru: {
    name: "MTC Perú",
    mapLabel: "秘鲁无人机监管信息",
    mapUrl: "https://www.gob.pe/mtc/temas/drones",
    permitLabel: "秘鲁无人机许可入口",
    permitUrl: "https://www.gob.pe/mtc/temas/drones",
  },
  Tanzania: {
    name: "TCAA",
    mapLabel: "TCAA RPAS 规则",
    mapUrl: "https://www.tcaa.go.tz/pages/remotely-piloted-aircraft-systems-rpas",
    permitLabel: "TCAA RPAS 许可入口",
    permitUrl: "https://www.tcaa.go.tz/pages/remotely-piloted-aircraft-systems-rpas",
  },
  Namibia: {
    name: "Namibia NCAA",
    mapLabel: "纳米比亚无人机监管入口",
    mapUrl: "https://www.ncaa.com.na/",
    permitLabel: "NCAA 许可入口",
    permitUrl: "https://www.ncaa.com.na/",
  },
  Mauritius: {
    name: "Mauritius DCA",
    mapLabel: "毛里求斯无人机规则",
    mapUrl: "https://civil-aviation.govmu.org/",
    permitLabel: "DCA 许可入口",
    permitUrl: "https://civil-aviation.govmu.org/",
  },
  Madagascar: {
    name: "Aviation Civile de Madagascar",
    mapLabel: "马达加斯加民航监管入口",
    mapUrl: "https://www.acm.mg/",
    permitLabel: "ACM 许可入口",
    permitUrl: "https://www.acm.mg/",
  },
  Myanmar: {
    name: "Myanmar DCA",
    mapLabel: "缅甸民航监管入口",
    mapUrl: "https://dcamyanmar.com/",
    permitLabel: "DCA 许可入口",
    permitUrl: "https://dcamyanmar.com/",
  },
};

const easaCountries = new Set([
  "Croatia", "Finland", "France", "Italy", "Norway", "Portugal", "Spain", "Switzerland",
]);

const faaFacilityMapEndpoint = "https://services6.arcgis.com/ssFJjBXIUyZDrSYZ/arcgis/rest/services/FAA_UAS_FacilityMap_Data/FeatureServer/0/query";
const droneVerificationCache = new Map();

function droneAuthorityForSpot(spot) {
  if (droneAuthorityByCountry[spot.country]) return droneAuthorityByCountry[spot.country];
  if (easaCountries.has(spot.country)) {
    return {
      name: "EASA / 当地民航机构",
      mapLabel: "EASA 国家空域地图入口",
      mapUrl: "https://www.easa.europa.eu/en/domains/civil-drones/naa",
      notamLabel: "当地 NAA 官方地理围栏 / NOTAM",
      notamUrl: "https://www.easa.europa.eu/en/domains/civil-drones/naa",
      permitLabel: "当地民航机构许可入口",
      permitUrl: "https://www.easa.europa.eu/en/domains/civil-drones/naa",
    };
  }
  return {
    name: "当地民航机构",
    mapLabel: "DJI FlySafe 全球地图",
    mapUrl: "https://fly-safe.dji.com/",
    notamLabel: "国际 NOTAM 查询 (FAA FNS)",
    notamUrl: "https://notams.aim.faa.gov/notamSearch/",
    permitLabel: "查询当地许可机构",
    permitUrl: "https://www.icao.int/safety/UA/Pages/default.aspx",
  };
}

function getDroneInfo(spot) {
  let authority = droneAuthorityForSpot(spot);
  const ruleText = [spot.restrictions, spot.permit, ...(spot.comments || []).map((comment) => comment.text)]
    .filter(Boolean)
    .join(" ");
  const explicitBan = /无人机.{0,10}(禁飞|禁止)|禁飞.{0,10}无人机|drone.{0,12}(prohibited|not allowed)|no[- ]drone/i.test(ruleText);
  const locationText = `${spot.name} ${spot.region || ""} ${spot.address} ${(spot.tags || []).join(" ")}`;
  const usNationalPark = spot.country === "United States" && /national park|国家公园/i.test(locationText);
  const protectedArea = /national park|国家公园|reserve|保护区|wildlife|遗址|ruins|自然公园/i.test(locationText);
  const flightBan = explicitBan || usNationalPark;
  const urbanArea = spot.category === "urban";
  const manual = spot.drone || {};

  if (usNationalPark) {
    authority = {
      ...authority,
      name: "NPS / FAA",
      permitLabel: "NPS 无人机政策与许可说明",
      permitUrl: "https://www.nps.gov/articles/uncrewed-aircraft-in-the-national-parks.htm",
    };
  }

  const zoneType = manual.zoneType || (
    usNationalPark
      ? "美国国家公园管理局禁飞区域"
      : explicitBan
      ? "明确禁飞或场地管理限制区"
      : protectedArea
        ? "保护地 / 景区敏感区域"
        : urbanArea
          ? "城市及人口密集区域"
          : "空域类型待实时核验"
  );
  const tone = manual.tone || (flightBan ? "blocked" : "restricted");
  const flightStatus = tone === "blocked" ? "禁止飞行" : tone === "restricted" ? "限制飞行" : "可飞行";
  const summary = manual.summary || (
    usNationalPark
      ? "美国国家公园管理局通常禁止在其管理的土地和水域内起飞、降落或操作无人机；只有获得书面批准等少数例外情况才可开展飞行。"
      : explicitBan
      ? `现有点位资料已注明限制：${spot.restrictions}`
      : urbanArea
        ? "城市和人口密集区可能同时受机场净空、受控空域、人群与本地起降规则限制。必须在起飞前通过官方地图和 NOTAM 确认。"
        : "尚未完成当次飞行的 NOTAM、机场净空和场地权限核验，因此不直接标记为可飞行。请使用下方官方入口完成起飞前确认。"
  );
  const permit = manual.permit || (
    usNationalPark
      ? "一般娱乐或商业航拍不得直接飞行；特殊用途须事先取得公园管理方书面批准。"
      : explicitBan
      ? "通常需要特殊书面许可；部分禁飞区域不接受一般航拍申请。"
      : "是否需要许可取决于空域、飞行高度、机型重量、拍摄用途和场地管理要求。"
  );

  return { authority, zoneType, flightStatus, tone, summary, permit };
}

function renderDroneVerificationLoading(spot) {
  const isUnitedStates = spot.country === "United States";
  return `
    <div class="drone-live-check" data-drone-live="${esc(spot.id)}">
      <div class="drone-live-head">
        <div><span>官方数据核验</span><strong>${isUnitedStates ? "正在查询 FAA UAS Facility Map" : "需要在官方地图核验"}</strong></div>
        <span class="drone-live-badge pending">${isUnitedStates ? "查询中" : "待核验"}</span>
      </div>
      <p>${isUnitedStates ? "正在按点位坐标查询机场受控空域网格。" : `坐标 ${formatCoord(spot.lat)}, ${formatCoord(spot.lng)} 已准备好，请打开下方官方空域地图和 NOTAM 入口核验。`}</p>
    </div>
  `;
}

function renderFaaVerification(result) {
  if (result.error) {
    return `
      <div class="drone-live-head">
        <div><span>FAA 官方数据</span><strong>暂时无法完成查询</strong></div>
        <span class="drone-live-badge pending">待核验</span>
      </div>
      <p>${esc(result.error)} 请直接打开 FAA B4UFLY 与 NOTAM Search 完成核验。</p>
      <button type="button" data-drone-refresh>重新查询</button>
    `;
  }

  if (!result.features.length) {
    return `
      <div class="drone-live-head">
        <div><span>FAA 官方数据</span><strong>未命中 UAS Facility Map 机场网格</strong></div>
        <span class="drone-live-badge pending">仍需 NOTAM</span>
      </div>
      <p>未命中受控机场授权高度网格，但这不等于已获得飞行许可。仍需核验 TFR / NOTAM、特殊使用空域、安保限制与起降点规则。</p>
      <small>查询时间 ${esc(result.checkedAt)}</small>
    `;
  }

  const feature = result.features[0].attributes || {};
  const ceiling = Number.isFinite(Number(feature.CEILING)) ? `${feature.CEILING} ${feature.UNIT || "Feet"} AGL` : "未标注";
  const airport = [feature.APT1_NAME, feature.APT1_ICAO].filter(Boolean).join(" · ") || "附近受控机场";
  const laanc = Number(feature.APT1_LAANC) === 1 ? "支持 LAANC" : "不支持自动 LAANC";
  return `
    <div class="drone-live-head">
      <div><span>FAA 官方数据</span><strong>位于机场受控空域授权网格</strong></div>
      <span class="drone-live-badge restricted">需要授权</span>
    </div>
    <div class="drone-live-grid">
      <span>相关机场<strong>${esc(airport)}</strong></span>
      <span>空域 / LAANC<strong>${esc(feature.AIRSPACE_1 || "受控")} · ${esc(laanc)}</strong></span>
      <span>FAA 网格值<strong>${esc(ceiling)}</strong></span>
      <span>数据生效<strong>${esc(feature.MAP_EFF || feature.LAST_EDIT || "未标注")}</strong></span>
    </div>
    <p>FAA 网格值是授权申请参考高度，不是飞行许可。在受控空域飞行前仍须通过 LAANC 或 FAA DroneZone 取得授权，并另行查询当日 NOTAM / TFR。</p>
    <small>查询时间 ${esc(result.checkedAt)}</small>
  `;
}

async function queryFaaFacilityMap(spot, force = false) {
  const cacheKey = `${formatCoord(spot.lat)},${formatCoord(spot.lng)}`;
  if (!force && droneVerificationCache.has(cacheKey)) return droneVerificationCache.get(cacheKey);

  const params = new URLSearchParams({
    f: "json",
    geometry: `${spot.lng},${spot.lat}`,
    geometryType: "esriGeometryPoint",
    inSR: "4326",
    spatialRel: "esriSpatialRelIntersects",
    outFields: "CEILING,UNIT,APT1_NAME,APT1_ICAO,APT1_LAANC,AIRSPACE_1,LAST_EDIT,MAP_EFF",
    returnGeometry: "false",
  });

  try {
    const response = await fetch(`${faaFacilityMapEndpoint}?${params}`);
    if (!response.ok) throw new Error(`FAA 数据服务返回 ${response.status}`);
    const payload = await response.json();
    if (payload.error) throw new Error(payload.error.message || "FAA 数据查询失败");
    const result = {
      features: Array.isArray(payload.features) ? payload.features : [],
      checkedAt: new Intl.DateTimeFormat("zh-CN", { dateStyle: "short", timeStyle: "short" }).format(new Date()),
    };
    droneVerificationCache.set(cacheKey, result);
    return result;
  } catch (error) {
    return { features: [], checkedAt: "", error: error.message || "网络连接失败" };
  }
}

async function loadDroneVerification(spot, force = false) {
  const container = detailEl.querySelector(`[data-drone-live="${spot.id}"]`);
  if (!container || spot.country !== "United States") return;
  if (force) container.innerHTML = `<div class="drone-live-head"><div><span>FAA 官方数据</span><strong>正在重新查询</strong></div><span class="drone-live-badge pending">查询中</span></div>`;
  const result = await queryFaaFacilityMap(spot, force);
  if (state.activeId !== spot.id || !state.isDetailOpen) return;
  const activeContainer = detailEl.querySelector(`[data-drone-live="${spot.id}"]`);
  if (!activeContainer) return;
  activeContainer.innerHTML = renderFaaVerification(result);
  activeContainer.querySelector("[data-drone-refresh]")?.addEventListener("click", () => loadDroneVerification(spot, true));
}

function renderDronePanel(spot) {
  const drone = getDroneInfo(spot);
  return `
    <section class="detail-section drone-panel" aria-label="无人机航拍限制">
      <div class="drone-panel-head">
        <div>
          <span class="drone-kicker">Drone Check</span>
          <h3>无人机航拍</h3>
        </div>
        <div class="drone-status-wrap">
          <span class="drone-status ${esc(drone.tone)}">${esc(drone.flightStatus)}</span>
          <small>起飞前核验</small>
        </div>
      </div>
      <div class="drone-facts">
        <div><span>限制区域</span><strong>${esc(drone.zoneType)}</strong></div>
        <div><span>监管机构</span><strong>${esc(drone.authority.name)}</strong></div>
        <div><span>许可证</span><strong>${esc(drone.permit)}</strong></div>
      </div>
      <p class="drone-summary">${esc(drone.summary)}</p>
      ${renderDroneVerificationLoading(spot)}
      <div class="drone-links">
        <a href="${esc(drone.authority.mapUrl)}" target="_blank" rel="noopener"><span>${esc(drone.authority.mapLabel)}</span><i>↗</i></a>
        <a class="notam-link" href="${esc(drone.authority.notamUrl || "https://notams.aim.faa.gov/notamSearch/")}" target="_blank" rel="noopener"><span>${esc(drone.authority.notamLabel || "NOTAM / 临时空域查询")}</span><i>↗</i></a>
        <a class="permit-link" href="${esc(drone.authority.permitUrl)}" target="_blank" rel="noopener"><span>${esc(drone.authority.permitLabel)}</span><i>↗</i></a>
        <a href="https://fly-safe.dji.com/" target="_blank" rel="noopener"><span>DJI FlySafe 参考地图</span><i>↗</i></a>
      </div>
      <small class="drone-disclaimer">安全判断顺序：场地禁令 → 机场净空 / 受控空域 → NOTAM / TFR → 起降点与人员资质。DJI 与 OpenAIP 等第三方地图只作参考，官方数据和现场管制优先。</small>
    </section>
  `;
}

function cleanRatingScore(value) {
  const score = Number(value);
  if (!Number.isFinite(score)) return null;
  return Math.min(5, Math.max(0, score));
}

function renderRatingValue(score) {
  return `<strong class="rating-value">${score == null ? "--" : score.toFixed(1)}<span>/5</span></strong>`;
}

function getDimensionScore(dimension, dimensionScores) {
  const directScore = cleanRatingScore(dimensionScores[dimension.key]);
  if (directScore != null) return directScore;
  const fallbackScores = (dimension.legacyKeys || [])
    .map((key) => cleanRatingScore(dimensionScores[key]))
    .filter((score) => score != null);
  if (!fallbackScores.length) return null;
  return fallbackScores.reduce((total, score) => total + score, 0) / fallbackScores.length;
}

function getSpotRating(spot) {
  const raw = spot.rating || {};
  const dimensionScores = raw.dimensions || {};
  const dimensions = ratingDimensions.map((dimension) => ({
    ...dimension,
    score: getDimensionScore(dimension, dimensionScores),
  }));
  const scoredDimensions = dimensions.map((dimension) => dimension.score).filter((score) => score != null);
  const overall = cleanRatingScore(raw.overall) ?? (
    scoredDimensions.length
      ? scoredDimensions.reduce((total, score) => total + score, 0) / scoredDimensions.length
      : null
  );
  return {
    overall,
    count: Number.isFinite(Number(raw.count)) ? Number(raw.count) : 0,
    status: raw.status || (overall == null ? "待评分" : "已评分"),
    dimensions,
  };
}

function applyUserRating(spot, formData) {
  const submitted = {};
  ratingDimensions.forEach((dimension) => {
    const score = cleanRatingScore(formData.get(`rating_${dimension.key}`));
    if (score != null && score >= 1) submitted[dimension.key] = score;
  });
  if (!Object.keys(submitted).length) return "";

  const current = spot.rating || { dimensions: {} };
  const currentDimensions = current.dimensions || {};
  const dimensionCounts = current.dimensionCounts || {};
  const nextDimensions = { ...currentDimensions };
  const nextDimensionCounts = { ...dimensionCounts };

  Object.entries(submitted).forEach(([key, score]) => {
    const oldScore = cleanRatingScore(currentDimensions[key]);
    const fallbackCount = oldScore == null ? 0 : Math.max(1, Number(current.count) || 1);
    const oldCount = Math.max(0, Number(dimensionCounts[key]) || fallbackCount);
    nextDimensions[key] = oldCount ? ((oldScore * oldCount) + score) / (oldCount + 1) : score;
    nextDimensionCounts[key] = oldCount + 1;
  });

  const scoredValues = ratingDimensions
    .map((dimension) => cleanRatingScore(nextDimensions[dimension.key]))
    .filter((score) => score != null);
  spot.rating = {
    status: "已评分",
    count: Math.max(0, Number(current.count) || 0) + 1,
    overall: scoredValues.reduce((total, score) => total + score, 0) / scoredValues.length,
    dimensions: nextDimensions,
    dimensionCounts: nextDimensionCounts,
  };

  return ratingDimensions
    .filter((dimension) => submitted[dimension.key] != null)
    .map((dimension) => `${dimension.label} ${submitted[dimension.key].toFixed(1)}/5`)
    .join(" · ");
}

function renderRatingInputs() {
  const options = [1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5]
    .map((score) => `<option value="${score}">${score.toFixed(1)}</option>`)
    .join("");
  return `
    <fieldset class="feedback-rating">
      <legend>为这个点位评分 <small>可选</small></legend>
      <div class="feedback-rating-grid">
        ${ratingDimensions.map((dimension) => `
          <label>
            <span>${esc(dimension.label)}</span>
            <select name="rating_${esc(dimension.key)}" aria-label="${esc(dimension.label)}评分">
              <option value="">--</option>
              ${options}
            </select>
          </label>
        `).join("")}
      </div>
    </fieldset>
  `;
}

function renderRatingPanel(spot) {
  const rating = getSpotRating(spot);
  return `
    <section class="rating-panel" aria-label="点位评分">
      <div class="rating-summary">
        <div>
          <span class="rating-label">综合评分</span>
          ${renderRatingValue(rating.overall)}
        </div>
        <div class="rating-meta">
          <span>${rating.count ? `${rating.count} 条评分` : rating.status}</span>
        </div>
      </div>
      <div class="rating-dimensions">
        ${rating.dimensions.map((dimension) => `
          <article class="rating-dimension">
            <div>
              <strong>${esc(dimension.label)}</strong>
              <span>${esc(dimension.hint)}</span>
            </div>
            <div class="dimension-score">
              ${renderRatingValue(dimension.score)}
            </div>
          </article>
        `).join("")}
      </div>
    </section>
  `;
}

function getSpotImages(spot) {
  return [...(spot.gallery || []), ...(uploadedImages.get(spot.id) || [])];
}

function renderVideos(spot) {
  return spot.videos.map((video, index) => `
    <a class="resource-link" href="${esc(video.url)}" target="_blank" rel="noopener">
      <span>
        <strong>${esc(video.label)}</strong>
        <small>${index === 0 ? "主参考" : "补充线索"}</small>
      </span>
      <span aria-hidden="true">↗</span>
    </a>
  `).join("");
}

function renderGallery(spot) {
  return getSpotImages(spot).map((image) => `
    <figure class="gallery-item">
      <img src="${esc(image.src)}" alt="" loading="lazy">
      <figcaption>
        <span>${esc(image.date)}</span>
        ${image.source ? `<a href="${esc(image.source)}" target="_blank" rel="noopener">${esc(image.by || "来源")}</a>` : `<strong>${esc(image.status)}</strong>`}
      </figcaption>
    </figure>
  `).join("");
}

function renderSources(spot) {
  const seen = new Set();
  return spot.sourceLinks
    .filter((source) => {
      if (!source.url || seen.has(source.url)) return false;
      seen.add(source.url);
      return true;
    })
    .map((source) => `
      <a class="source-link" href="${esc(source.url)}" target="_blank" rel="noopener">
        <span>${esc(source.label)}</span>
        <span aria-hidden="true">↗</span>
      </a>
    `).join("");
}

function renderCreatorBadge(spot) {
  if (!spot.creator) return "";
  return `
    <a class="creator-source-badge" href="${esc(spot.creator.url)}" target="_blank" rel="noopener" title="${esc(spot.creator.label)}" aria-label="${esc(spot.creator.label)}">
      <img src="${esc(spot.creator.logo)}" alt="影视飓风">
    </a>
  `;
}

function renderCreatorVideo(spot) {
  if (!spot.creatorVideo) return "";
  return `
    <section class="detail-section creator-video-section">
      <a class="creator-video-card" href="${esc(spot.creatorVideo.url)}" target="_blank" rel="noopener">
        <span class="creator-video-cover">
          <img src="${esc(spot.creatorVideo.thumbnail)}" alt="" loading="lazy">
          <span class="creator-video-play" aria-hidden="true">▶</span>
        </span>
        <span class="creator-video-copy">
          <strong>${esc(spot.creatorVideo.title)}</strong>
          <small>在 bilibili 查看完整视频</small>
        </span>
        <span class="creator-video-arrow" aria-hidden="true">↗</span>
      </a>
    </section>
  `;
}

const weatherCodeDetails = {
  0: ["晴朗", "sun"],
  1: ["大致晴朗", "sun"],
  2: ["部分多云", "partly-cloudy"],
  3: ["阴天", "cloudy"],
  45: ["有雾", "fog"],
  48: ["雾凇", "fog"],
  51: ["小毛毛雨", "rain"],
  53: ["毛毛雨", "rain"],
  55: ["强毛毛雨", "rain"],
  56: ["冻毛毛雨", "sleet"],
  57: ["强冻毛毛雨", "sleet"],
  61: ["小雨", "rain"],
  63: ["中雨", "rain"],
  65: ["大雨", "rain"],
  66: ["冻雨", "sleet"],
  67: ["强冻雨", "sleet"],
  71: ["小雪", "snow"],
  73: ["中雪", "snow"],
  75: ["大雪", "snow"],
  77: ["米雪", "snow"],
  80: ["小阵雨", "rain"],
  81: ["阵雨", "rain"],
  82: ["强阵雨", "rain"],
  85: ["阵雪", "snow"],
  86: ["强阵雪", "snow"],
  95: ["雷暴", "storm"],
  96: ["雷暴伴冰雹", "storm"],
  99: ["强雷暴伴冰雹", "storm"],
};

function weatherDetails(code) {
  return weatherCodeDetails[Number(code)] || ["天气变化", "cloudy"];
}

function weatherIcon(type, isDay = true) {
  const symbols = {
    sun: isDay ? "☀︎" : "☾",
    "partly-cloudy": isDay ? "☀︎" : "☾",
    cloudy: "☁︎",
    fog: "≋",
    rain: "☂︎",
    sleet: "◇",
    snow: "❄︎",
    storm: "ϟ",
  };
  return symbols[type] || "☁︎";
}

function windDirectionLabel(degrees) {
  const directions = ["北风", "东北风", "东风", "东南风", "南风", "西南风", "西风", "西北风"];
  const normalized = ((Number(degrees) % 360) + 360) % 360;
  return directions[Math.round(normalized / 45) % directions.length];
}

function forecastWeekday(date, index) {
  if (index === 0) return "今天";
  return new Intl.DateTimeFormat("zh-CN", { weekday: "short", timeZone: "UTC" })
    .format(new Date(`${date}T12:00:00Z`));
}

function renderWeatherLoading(spot) {
  return `
    <section class="weather-panel" data-weather-panel="${esc(spot.id)}" aria-live="polite">
      <div class="weather-loading">
        <span class="weather-spinner" aria-hidden="true"></span>
        <span>正在获取实时天气…</span>
      </div>
    </section>
  `;
}

function formatWeatherTime(value) {
  return String(value || "").split("T")[1]?.slice(0, 5) || "--:--";
}

function windyWeatherUrl(spot) {
  return `https://www.windy.com/${Number(spot.lat).toFixed(4)}/${Number(spot.lng).toFixed(4)}`;
}

function renderWeatherData(panel, weather, spot) {
  const current = weather.current || {};
  const daily = weather.daily || {};
  const [condition, iconType] = weatherDetails(current.weather_code);
  const currentTime = String(current.time || "").split("T")[1] || "刚刚更新";
  const sunrise = formatWeatherTime(daily.sunrise?.[0]);
  const sunset = formatWeatherTime(daily.sunset?.[0]);
  const forecast = (daily.time || []).slice(0, 7).map((date, index) => {
    const [dayCondition, dayIconType] = weatherDetails(daily.weather_code?.[index]);
    const high = Math.round(daily.temperature_2m_max?.[index]);
    const low = Math.round(daily.temperature_2m_min?.[index]);
    const rainChance = Math.round(daily.precipitation_probability_max?.[index] || 0);
    return `
      <article class="forecast-day" title="${esc(dayCondition)}，降水概率 ${rainChance}%">
        <strong>${forecastWeekday(date, index)}</strong>
        <span class="forecast-icon weather-${dayIconType}" aria-hidden="true">${weatherIcon(dayIconType)}</span>
        <span class="forecast-temp"><b>${high}°</b><em>${low}°</em></span>
        <small>${rainChance}%</small>
      </article>
    `;
  }).join("");

  panel.innerHTML = `
    <a class="weather-link" href="${windyWeatherUrl(spot)}" target="_blank" rel="noopener" aria-label="打开 ${esc(spot.name)} 的详细天气网页">
      <span class="weather-open-label">详细天气 <span aria-hidden="true">↗</span></span>
      <div class="weather-current">
      <div class="weather-current-main">
        <span class="weather-main-icon weather-${iconType}" aria-hidden="true">${weatherIcon(iconType, current.is_day !== 0)}</span>
        <div>
          <span class="weather-kicker">实时天气 · ${esc(currentTime)}</span>
          <strong class="weather-temperature">${Math.round(current.temperature_2m)}<sup>°C</sup></strong>
          <span class="weather-condition">${esc(condition)} · 体感 ${Math.round(current.apparent_temperature)}°</span>
        </div>
      </div>
      <dl class="weather-metrics">
        <div><dt>降水概率</dt><dd>${Math.round(current.precipitation_probability || 0)}%</dd></div>
        <div><dt>湿度</dt><dd>${Math.round(current.relative_humidity_2m || 0)}%</dd></div>
        <div><dt>风速</dt><dd>${Math.round(current.wind_speed_10m || 0)} km/h</dd></div>
        <div><dt>风向</dt><dd>${windDirectionLabel(current.wind_direction_10m)}</dd></div>
      </dl>
      </div>
      <div class="weather-sun-times">
        <span>日出 <strong>${sunrise}</strong></span>
        <span>日落 <strong>${sunset}</strong></span>
      </div>
      <div class="weather-forecast-label">
        <strong>未来 7 天</strong>
        <span>高温 / 低温 · 降水概率</span>
      </div>
      <div class="weather-forecast">${forecast}</div>
      <div class="weather-source">天气数据由 Open-Meteo 提供 · ${esc(weather.timezone_abbreviation || weather.timezone || "当地时间")}</div>
    </a>
  `;
}

function renderWeatherError(panel, spot) {
  panel.innerHTML = `
    <div class="weather-error">
      <div><strong>暂时无法获取天气</strong><span>请检查网络连接后重试</span></div>
      <button type="button" data-weather-retry>重试</button>
    </div>
  `;
  panel.querySelector("[data-weather-retry]")?.addEventListener("click", () => {
    weatherCache.delete(spot.id);
    panel.innerHTML = `<div class="weather-loading"><span class="weather-spinner" aria-hidden="true"></span><span>正在重新获取…</span></div>`;
    loadWeatherForSpot(spot);
  });
}

async function loadWeatherForSpot(spot) {
  const panel = detailEl.querySelector(`[data-weather-panel="${CSS.escape(spot.id)}"]`);
  if (!panel) return;

  const cached = weatherCache.get(spot.id);
  if (cached && Date.now() - cached.fetchedAt < 10 * 60 * 1000) {
    renderWeatherData(panel, cached.data, spot);
    return;
  }

  const params = new URLSearchParams({
    latitude: String(spot.lat),
    longitude: String(spot.lng),
    current: "temperature_2m,apparent_temperature,relative_humidity_2m,precipitation_probability,weather_code,is_day,wind_speed_10m,wind_direction_10m,precipitation",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset",
    timezone: "auto",
    forecast_days: "7",
  });

  try {
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
    if (!response.ok) throw new Error(`Weather request failed: ${response.status}`);
    const data = await response.json();
    weatherCache.set(spot.id, { data, fetchedAt: Date.now() });
    const activePanel = detailEl.querySelector(`[data-weather-panel="${CSS.escape(spot.id)}"]`);
    if (activePanel) renderWeatherData(activePanel, data, spot);
  } catch (error) {
    console.warn("Unable to load weather", error);
    const activePanel = detailEl.querySelector(`[data-weather-panel="${CSS.escape(spot.id)}"]`);
    if (activePanel) renderWeatherError(activePanel, spot);
  }
}

function aiSpotContext(spot) {
  const weather = weatherCache.get(spot.id)?.data;
  const current = weather?.current || {};
  const daily = weather?.daily || {};
  return {
    name: spot.name,
    coordinates: { latitude: spot.lat, longitude: spot.lng },
    region: spot.region,
    country: spot.country,
    address: spot.address,
    tags: spot.tags,
    shootingTypes: spot.shootingTypes,
    bestTime: spot.bestTime,
    lens: spot.lens,
    scouting: spot.scouting,
    actualStatus: spot.actualStatus,
    restrictions: spot.restrictions,
    traffic: spot.traffic,
    noise: spot.noise,
    crowd: spot.crowd,
    light: spot.light,
    parking: spot.parking,
    permit: spot.permit,
    updated: spot.updated,
    weather: Number.isFinite(Number(current.temperature_2m)) ? {
      observedAt: current.time,
      temperatureC: current.temperature_2m,
      apparentTemperatureC: current.apparent_temperature,
      precipitationProbability: current.precipitation_probability,
      humidity: current.relative_humidity_2m,
      windSpeedKmh: current.wind_speed_10m,
      sunrise: daily.sunrise?.[0],
      sunset: daily.sunset?.[0],
      timezone: weather.timezone,
    } : null,
  };
}

function renderAiSources(citations = []) {
  if (!citations.length) return "";
  return `
    <div class="ai-sources" aria-label="参考来源">
      ${citations.slice(0, 4).map((citation) => `
        <a href="${esc(citation.url)}" target="_blank" rel="noopener">${esc(citation.title || "参考来源")} <span aria-hidden="true">↗</span></a>
      `).join("")}
    </div>
  `;
}

function renderAiAskPanel(spot) {
  const saved = aiAnswers.get(spot.id);
  return `
    <section class="ai-ask-panel" aria-label="问一问">
      <header class="ai-ask-head">
        <strong>问一问</strong>
        <a class="ai-provider-badge" href="https://dev.meta.ai/products/meta-model-api" target="_blank" rel="noopener" title="查看模型信息">Meta · Muse Spark 1.3 <span aria-hidden="true">↗</span></a>
      </header>
      <form class="ai-ask-form" data-ai-form>
        <input name="question" type="text" maxlength="500" placeholder="询问这个点位或其他问题…" aria-label="输入问题" autocomplete="off">
        <button type="submit" aria-label="发送问题" title="发送问题">↑</button>
      </form>
      <div class="ai-answer ${saved ? "" : "hidden"}" data-ai-answer aria-live="polite">
        <div class="ai-answer-meta"><strong>回答</strong><span data-ai-model>${saved ? esc(saved.modelLabel) : "Muse"}</span></div>
        <p data-ai-answer-text>${saved ? esc(saved.answer) : ""}</p>
        <div data-ai-sources>${saved ? renderAiSources(saved.citations) : ""}</div>
        <small>现场状况和规定可能变化，请以最新官方信息为准。</small>
      </div>
    </section>
  `;
}

async function askAi(spot, question) {
  const answerBox = detailEl.querySelector("[data-ai-answer]");
  const answerText = detailEl.querySelector("[data-ai-answer-text]");
  const modelLabel = detailEl.querySelector("[data-ai-model]");
  const sources = detailEl.querySelector("[data-ai-sources]");
  const submitButton = detailEl.querySelector("[data-ai-form] button[type='submit']");
  if (!answerBox || !answerText || !modelLabel || !sources) return;

  answerBox.classList.remove("hidden");
  answerBox.classList.add("loading");
  answerBox.setAttribute("aria-busy", "true");
  answerText.textContent = "正在思考…";
  modelLabel.textContent = "Meta · Muse Spark 1.3";
  sources.innerHTML = "";
  if (submitButton) submitButton.disabled = true;

  try {
    const response = await requestAssistant({
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        question,
        spot: aiSpotContext(spot),
      }),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || "AI 服务暂时不可用");
    if (state.activeId !== spot.id) return;

    const saved = {
      question,
      answer: result.answer,
      citations: Array.isArray(result.citations) ? result.citations : [],
      modelLabel: result.modelLabel || "Muse",
    };
    aiAnswers.set(spot.id, saved);
    answerText.textContent = saved.answer;
    modelLabel.textContent = saved.modelLabel;
    sources.innerHTML = renderAiSources(saved.citations);
  } catch (error) {
    console.warn("Unable to ask AI", error);
    answerText.textContent = error.message || "AI 服务暂时不可用，请稍后重试。";
    modelLabel.textContent = "服务暂不可用";
  } finally {
    answerBox.classList.remove("loading");
    answerBox.removeAttribute("aria-busy");
    if (submitButton) submitButton.disabled = false;
  }
}

function isFavorite(id) {
  return userData.favoriteLists.some((list) => list.spotIds.includes(id));
}

function favoriteListsForSpot(id) {
  return userData.favoriteLists.filter((list) => list.spotIds.includes(id));
}

function toggleSpotInFavoriteList(spotId, listId) {
  const list = userData.favoriteLists.find((item) => item.id === listId);
  if (!list) return;
  const index = list.spotIds.indexOf(spotId);
  if (index >= 0) list.spotIds.splice(index, 1);
  else list.spotIds.unshift(spotId);
  saveUserData();
  updateFavoriteButton(spotId);
}

function createFavoriteList(name, spotId = null) {
  const cleanName = String(name || "").trim().slice(0, 30);
  if (!cleanName) return null;
  const list = {
    id: `favorites-${Date.now()}`,
    name: cleanName,
    spotIds: spotId ? [spotId] : [],
    createdAt: today(),
  };
  userData.favoriteLists.push(list);
  state.selectedFavoriteListId = list.id;
  saveUserData();
  return list;
}

function updateFavoriteButton(id) {
  const button = detailEl.querySelector("[data-favorite-spot]");
  if (button) {
    const active = isFavorite(id);
    button.classList.toggle("active", active);
    button.setAttribute("aria-label", active ? "管理收藏" : "收藏点位");
    button.title = active ? "管理收藏" : "收藏点位";
    button.textContent = active ? "★" : "☆";
  }
}

function renderFavoriteMenu(spot) {
  return `
    <div class="favorite-menu hidden" data-favorite-menu>
      <div class="favorite-menu-head"><strong>保存到收藏夹</strong><span>${favoriteListsForSpot(spot.id).length ? `已保存到 ${favoriteListsForSpot(spot.id).length} 个` : "选择收藏夹"}</span></div>
      <div class="favorite-menu-lists">
        ${userData.favoriteLists.map((list) => `
          <button type="button" data-favorite-list="${esc(list.id)}" class="${list.spotIds.includes(spot.id) ? "selected" : ""}">
            <span>${esc(list.name)}</span><small>${list.spotIds.length} 个点位</small><i aria-hidden="true">${list.spotIds.includes(spot.id) ? "✓" : ""}</i>
          </button>
        `).join("")}
      </div>
      <form data-new-favorite-list>
        <input name="listName" maxlength="30" placeholder="添加新的收藏列表" aria-label="收藏列表名称">
        <button type="submit">添加</button>
      </form>
    </div>
  `;
}

function renderProfileIdentity() {
  const avatarMarkup = userData.profile.avatar
    ? `<img src="${esc(userData.profile.avatar)}" alt="">`
    : esc((userData.profile.name || "S").slice(0, 1).toUpperCase());
  const topAvatar = document.querySelector("#open-profile span");
  const profileAvatar = document.querySelector("#profile-avatar");
  if (topAvatar) topAvatar.innerHTML = avatarMarkup;
  if (profileAvatar) profileAvatar.innerHTML = avatarMarkup;
  const identityLine = document.querySelector("#profile-identity-line");
  if (identityLine) identityLine.textContent = `${userData.profile.name} · ${userData.profile.title}`;
}

function avatarDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const image = new Image();
      image.onerror = reject;
      image.onload = () => {
        const size = 180;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const context = canvas.getContext("2d");
        const crop = Math.min(image.naturalWidth, image.naturalHeight);
        const sx = (image.naturalWidth - crop) / 2;
        const sy = (image.naturalHeight - crop) / 2;
        context.drawImage(image, sx, sy, crop, crop, 0, 0, size, size);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function profileEmpty(title, copy) {
  return `<div class="profile-empty"><strong>${esc(title)}</strong><p>${esc(copy)}</p></div>`;
}

function renderProfileContent() {
  if (!profileContent) return;
  document.querySelectorAll("[data-profile-tab]").forEach((button) => {
    button.classList.toggle("active", button.dataset.profileTab === state.profileTab);
  });

  if (state.profileTab === "profile") {
    const avatarPreview = userData.profile.avatar
      ? `<img src="${esc(userData.profile.avatar)}" alt="">`
      : esc((userData.profile.name || "S").slice(0, 1).toUpperCase());
    profileContent.innerHTML = `
      <section class="profile-overview">
        <div class="profile-stat"><strong>${userData.routes.length}</strong><span>我的路线</span></div>
        <div class="profile-stat"><strong>${userData.favorites.length}</strong><span>已收藏</span></div>
        <div class="profile-stat"><strong>${userData.contributions.length}</strong><span>已贡献</span></div>
      </section>
      <form class="profile-form" data-profile-form>
        <div class="profile-avatar-editor">
          <span data-profile-avatar-preview>${avatarPreview}</span>
          <label>上传头像<input name="avatar" type="file" accept="image/*"></label>
          ${userData.profile.avatar ? `<button type="button" data-remove-avatar>移除头像</button>` : ""}
        </div>
        <label>显示名称<input name="name" value="${esc(userData.profile.name)}" maxlength="30"></label>
        <label>个人身份<input name="title" value="${esc(userData.profile.title)}" maxlength="30"></label>
        <label>常驻地区<input name="home" value="${esc(userData.profile.home)}" maxlength="50"></label>
        <button class="blue-button" type="submit">保存资料</button>
      </form>
    `;
    profileContent.querySelector("[data-profile-form]")?.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      userData.profile.name = String(data.get("name") || "Storm Explorer").trim();
      userData.profile.title = String(data.get("title") || "勘景计划者").trim();
      userData.profile.home = String(data.get("home") || "未设置").trim();
      saveUserData();
      renderProfileIdentity();
    });
    profileContent.querySelector("input[name='avatar']")?.addEventListener("change", async (event) => {
      const file = event.target.files?.[0];
      if (!file || !file.type.startsWith("image/")) return;
      try {
        userData.profile.avatar = await avatarDataUrl(file);
        saveUserData();
        renderProfileIdentity();
        renderProfileContent();
      } catch (error) {
        console.warn("Unable to process avatar", error);
      }
    });
    profileContent.querySelector("[data-remove-avatar]")?.addEventListener("click", () => {
      userData.profile.avatar = "";
      saveUserData();
      renderProfileIdentity();
      renderProfileContent();
    });
    return;
  }

  if (state.profileTab === "routes") {
    profileContent.innerHTML = userData.routes.length ? `
      <div class="profile-list-head"><strong>我的路线</strong><span>可随时切换并显示在地图上</span></div>
      <div class="profile-route-list">
        ${userData.routes.map((route) => {
          const spotList = routeSpots(route);
          return `
            <article class="profile-route-row ${route.id === state.activeRouteId ? "active" : ""}">
              <div class="profile-route-copy">
                <span>${esc(route.category)} · ${esc(route.createdAt)}</span>
                <strong>${esc(route.name)}</strong>
                <p>${spotList.length} 个点位 · 约 ${formatRouteDistance(spotList)} 直线串联</p>
                <div>${spotList.slice(0, 4).map((spot) => `<span>${esc(spot.name)}</span>`).join("")}</div>
              </div>
              <div class="profile-row-actions">
                <button type="button" data-route-details="${esc(route.id)}">查看详情</button>
                <button type="button" data-show-route="${esc(route.id)}">${route.id === state.activeRouteId ? "正在显示" : "地图显示"}</button>
                <button class="danger" type="button" data-delete-route="${esc(route.id)}">删除</button>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    ` : profileEmpty("还没有路线", "从左侧列表选择点位，生成第一条拍摄路线。 ");
    profileContent.querySelectorAll("[data-show-route]").forEach((button) => {
      button.addEventListener("click", () => {
        activateRoute(button.dataset.showRoute);
        profileDialog.close();
      });
    });
    profileContent.querySelectorAll("[data-route-details]").forEach((button) => {
      button.addEventListener("click", () => {
        profileDialog.close();
        openRouteDetail(button.dataset.routeDetails);
      });
    });
    profileContent.querySelectorAll("[data-delete-route]").forEach((button) => {
      button.addEventListener("click", () => {
        const routeId = button.dataset.deleteRoute;
        userData.routes = userData.routes.filter((route) => route.id !== routeId);
        if (state.activeRouteId === routeId) state.activeRouteId = null;
        saveUserData();
        renderActiveRoute();
        renderProfileContent();
      });
    });
    return;
  }

  if (state.profileTab === "favorites") {
    const selectedList = userData.favoriteLists.find((list) => list.id === state.selectedFavoriteListId) || userData.favoriteLists[0];
    state.selectedFavoriteListId = selectedList.id;
    const favoriteSpots = selectedList.spotIds.map(spotById).filter(Boolean);
    profileContent.innerHTML = `
      <div class="favorite-library">
        <aside class="favorite-list-nav">
          <div><strong>收藏列表</strong><span>${userData.favoriteLists.length}</span></div>
          ${userData.favoriteLists.map((list) => `
            <button type="button" data-select-favorite-list="${esc(list.id)}" class="${list.id === selectedList.id ? "active" : ""}">
              <span>${esc(list.name)}</span><small>${list.spotIds.length}</small>
            </button>
          `).join("")}
          <form data-profile-new-list><input name="listName" maxlength="30" placeholder="新建收藏列表" aria-label="收藏列表名称"><button type="submit">＋</button></form>
        </aside>
        <section class="favorite-list-content">
          <div class="profile-list-head">
            <div><strong>${esc(selectedList.name)}</strong><span>${favoriteSpots.length} 个点位</span></div>
            <button type="button" data-show-favorite-list="${esc(selectedList.id)}" ${favoriteSpots.length ? "" : "disabled"}>显示在地图上</button>
          </div>
          ${favoriteSpots.length ? `
            <div class="profile-spot-grid">
              ${favoriteSpots.map((spot) => `
                <button type="button" data-profile-spot="${esc(spot.id)}">
                  <img src="${esc(spot.image)}" alt="" loading="lazy">
                  <span><strong>${esc(spot.name)}</strong><small>${esc(spot.region)} · ${esc(spot.country)}</small></span>
                  <span class="profile-favorite-star" aria-hidden="true">★</span>
                </button>
              `).join("")}
            </div>
          ` : profileEmpty("这个收藏夹还是空的", "在点位图片左上角点击星标，把点位保存到这里。")}
        </section>
      </div>
    `;
    profileContent.querySelectorAll("[data-select-favorite-list]").forEach((button) => {
      button.addEventListener("click", () => {
        state.selectedFavoriteListId = button.dataset.selectFavoriteList;
        renderProfileContent();
      });
    });
    profileContent.querySelector("[data-profile-new-list]")?.addEventListener("submit", (event) => {
      event.preventDefault();
      const list = createFavoriteList(new FormData(event.currentTarget).get("listName"));
      if (list) renderProfileContent();
    });
    profileContent.querySelector("[data-show-favorite-list]")?.addEventListener("click", (event) => {
      state.favoriteListFilterId = event.currentTarget.dataset.showFavoriteList;
      state.activeRouteId = null;
      state.query = "";
      state.filter = "all";
      searchEl.value = "";
      document.querySelectorAll(".segment").forEach((item) => item.classList.toggle("active", item.dataset.filter === "all"));
      profileDialog.close();
      render();
      renderActiveRoute();
      const listSpots = selectedList.spotIds.map(spotById).filter(Boolean);
      fitRoute(listSpots);
    });
  } else if (state.profileTab === "contributions") {
    const contributions = userData.contributions.map(spotById).filter(Boolean);
    profileContent.innerHTML = contributions.length ? `
      <div class="profile-list-head"><strong>已贡献的点位</strong><span>${contributions.length} 个</span></div>
      <div class="profile-spot-grid">
        ${contributions.map((spot) => `
          <button type="button" data-profile-spot="${esc(spot.id)}">
            <img src="${esc(spot.image)}" alt="" loading="lazy">
            <span><strong>${esc(spot.name)}</strong><small>${esc(spot.status)} · ${esc(spot.region)}</small></span>
          </button>
        `).join("")}
      </div>
    ` : profileEmpty("还没有贡献记录", "通过顶部“添加点位”提交后，会在这里保留记录。 ");
  } else {
    profileContent.innerHTML = `
      <div class="profile-list-head"><strong>地图设置</strong><span>设置仅保存在本机</span></div>
      <div class="settings-list">
        <details class="release-notes">
          <summary>更新日志 <span>Lightward 2.1 · ${lightwardReleases.length} 个版本</span></summary>
          ${releaseHistory()}
        </details>
        <div class="muse-settings">
          <span><strong>豆包 · 地点搜索</strong><small data-doubao-status aria-live="polite"></small></span>
          <button data-doubao-settings type="button">添加密钥</button>
          <a href="https://console.volcengine.com/ark/region:cn-beijing/apiKey" target="_blank" rel="noopener">获取火山方舟 API 密钥 ↗</a>
        </div>
        <div class="muse-settings">
          <span><strong>Muse · 点位问一问</strong><small data-muse-status aria-live="polite"></small></span>
          <button data-muse-settings type="button">添加密钥</button>
          <a href="https://dev.meta.ai/docs/quickstart" target="_blank" rel="noopener">获取 Meta API 密钥 ↗</a>
        </div>
        <label><span><strong>显示路线连线</strong><small>在地图上绘制当前路线和途经点</small></span><input type="checkbox" data-route-lines ${userData.settings.showRouteLines !== false ? "checked" : ""}></label>
        <label><span><strong>距离单位</strong><small>路线距离为点位间直线估算</small></span><select data-distance-unit><option value="km">公里</option><option value="mi" ${userData.settings.distanceUnit === "mi" ? "selected" : ""}>英里</option></select></label>
      </div>
    `;
    setupAssistantSettings(profileContent, "doubao");
    setupAssistantSettings(profileContent, "muse");
    profileContent.querySelector("[data-route-lines]")?.addEventListener("change", (event) => {
      userData.settings.showRouteLines = event.target.checked;
      saveUserData();
      renderActiveRoute();
    });
    profileContent.querySelector("[data-distance-unit]")?.addEventListener("change", (event) => {
      userData.settings.distanceUnit = event.target.value;
      saveUserData();
      renderRouteSwitcher();
    });
  }

  profileContent.querySelectorAll("[data-profile-spot]").forEach((button) => {
    button.addEventListener("click", () => {
      profileDialog.close();
      selectSpot(button.dataset.profileSpot, true);
    });
  });
}

function bindDetailActions(spot) {
  const closeButton = detailEl.querySelector("[data-close-detail]");
  if (closeButton) {
    closeButton.addEventListener("click", () => {
      state.isDetailOpen = false;
      renderDetail();
    });
  }

  const favoriteButton = detailEl.querySelector("[data-favorite-spot]");
  const favoriteMenu = detailEl.querySelector("[data-favorite-menu]");
  favoriteButton?.addEventListener("click", (event) => {
    event.stopPropagation();
    favoriteMenu?.classList.toggle("hidden");
  });
  favoriteMenu?.querySelectorAll("[data-favorite-list]").forEach((button) => {
    button.addEventListener("click", () => {
      toggleSpotInFavoriteList(spot.id, button.dataset.favoriteList);
      renderDetail();
      detailEl.querySelector("[data-favorite-menu]")?.classList.remove("hidden");
    });
  });
  favoriteMenu?.querySelector("[data-new-favorite-list]")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const list = createFavoriteList(new FormData(event.currentTarget).get("listName"), spot.id);
    if (!list) return;
    renderDetail();
    detailEl.querySelector("[data-favorite-menu]")?.classList.remove("hidden");
  });

  const noteForm = detailEl.querySelector("[data-note-form]");
  if (noteForm) {
    noteForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(noteForm);
      const text = String(data.get("note") || "").trim();
      const ratingSummary = applyUserRating(spot, data);
      const formMessage = noteForm.querySelector("[data-note-message]");
      if (!text && !ratingSummary) {
        if (formMessage) formMessage.textContent = "请填写补充说明或至少选择一项评分。";
        return;
      }
      const comment = {
        user: String(data.get("name") || "Guest").trim() || "Guest",
        date: today(),
        kind: text ? data.get("kind") : "评分",
        text: text || "提交了点位评分。",
        ratingSummary,
      };
      spot.comments.unshift(comment);
      saveSpotFeedback(spot, comment);
      renderDetail();
    });
  }

  const uploadInput = detailEl.querySelector("[data-upload-input]");
  const uploadButton = detailEl.querySelector("[data-upload-button]");
  if (uploadButton && uploadInput) {
    uploadButton.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      uploadInput.click();
    });
  }

  if (uploadInput) {
    const resetUploadInput = () => {
      uploadInput.value = "";
    };

    uploadInput.addEventListener("click", (event) => {
      event.stopPropagation();
    });

    uploadInput.addEventListener("cancel", resetUploadInput);

    uploadInput.addEventListener("change", (event) => {
      event.stopPropagation();
      const files = Array.from(uploadInput.files || []).filter((file) => file.type.startsWith("image/"));
      if (!files.length) {
        resetUploadInput();
        return;
      }

      const targetSpot = spots.find((item) => item.id === spot.id);
      if (!targetSpot) {
        resetUploadInput();
        return;
      }

      const current = uploadedImages.get(targetSpot.id) || [];
      const additions = files.map((file) => ({
        src: URL.createObjectURL(file),
        date: today(),
        by: "You",
        status: "待审核",
        name: file.name,
      }));
      uploadedImages.set(targetSpot.id, [...additions, ...current]);
      resetUploadInput();
      renderDetail();
    });
  }

  const aiForm = detailEl.querySelector("[data-ai-form]");
  const aiInput = aiForm?.querySelector("input[name='question']");

  aiForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const question = String(new FormData(aiForm).get("question") || "").trim();
    if (!question) {
      aiInput?.focus();
      return;
    }
    askAi(spot, question);
  });
}

function renderDetail() {
  detailEl.classList.toggle("closed", !state.isDetailOpen);
  detailEl.setAttribute("aria-hidden", state.isDetailOpen ? "false" : "true");
  mapStage?.classList.toggle("detail-open", state.isDetailOpen);
  if (!state.isDetailOpen) {
    detailEl.innerHTML = "";
    return;
  }

  const grip = '<button type="button" class="grip" aria-label="展开点位详情" aria-expanded="false"></button>';
  if (!filteredSpots().length) {
    detailEl.innerHTML = `
      ${grip}
      <div class="empty-detail">
        <button class="detail-close" type="button" data-close-detail aria-label="关闭详情">×</button>
        <span class="eyebrow">No Results</span>
        <h2>没有匹配点位</h2>
        <p>换一个城市、国家或题材关键词。</p>
      </div>
    `;
    bindDetailActions();
    return;
  }
  const spot = spots.find((item) => item.id === state.activeId) || filteredSpots()[0] || spots[0];
  if (!spot) {
    detailEl.innerHTML = `
      ${grip}
      <div class="empty-detail">
        <button class="detail-close" type="button" data-close-detail aria-label="关闭详情">×</button>
        <span class="eyebrow">Empty</span>
        <h2>暂无点位信息</h2>
        <p>添加一个点位后，这里会显示详细信息。</p>
      </div>
    `;
    bindDetailActions();
    return;
  }
  state.activeId = spot.id;
  detailEl.innerHTML = `
    <button class="detail-close detail-floating-close" type="button" data-close-detail aria-label="关闭详情">×</button>
    ${grip}
    <div class="detail-scroll">
      <div class="hero-photo">
        <img src="${esc(spot.image)}" alt="">
        <button class="favorite-button ${isFavorite(spot.id) ? "active" : ""}" type="button" data-favorite-spot aria-label="${isFavorite(spot.id) ? "管理收藏" : "收藏点位"}" title="${isFavorite(spot.id) ? "管理收藏" : "收藏点位"}">${isFavorite(spot.id) ? "★" : "☆"}</button>
        ${renderFavoriteMenu(spot)}
        <span class="photo-date">Photo ${esc(spot.photoDate)}</span>
      </div>
      <div class="detail-body">
        <div class="detail-title-row">
          <div class="detail-title-main">
            <div class="detail-title-heading">
              <h2>${esc(spot.name)}</h2>
              ${renderCreatorBadge(spot)}
            </div>
            <p class="region-line">${esc(spot.region)} · ${esc(spot.country)}</p>
          </div>
          <div class="detail-title-actions">
            <span class="status-badge">${esc(spot.status)}</span>
          </div>
        </div>

        ${renderRatingPanel(spot)}

        <div class="detail-grid">
          <div class="info-tile"><span>Best Time</span><strong>${esc(spot.bestTime)}</strong></div>
          <div class="info-tile"><span>Lens</span><strong>${esc(spot.lens)}</strong></div>
          <div class="info-tile"><span>Type</span><strong>${esc(spot.shootingTypes.slice(0, 2).join(" / "))}</strong></div>
          <div class="info-tile"><span>Updated</span><strong>${esc(spot.updated)}</strong></div>
        </div>

        ${renderWeatherLoading(spot)}

        ${renderAiAskPanel(spot)}

        <section class="detail-section">
          <h3>点位信息</h3>
          <div class="fact-list">
            <div><span>名称</span><strong>${esc(spot.name)}</strong></div>
            <div><span>坐标</span><strong>${formatCoord(spot.lat)}, ${formatCoord(spot.lng)}</strong></div>
            <div><span>地址</span><strong>${esc(spot.address)}</strong></div>
            <div><span>适合拍摄</span><strong>${esc(spot.shootingTypes.join(" · "))}</strong></div>
          </div>
        </section>

        ${renderDronePanel(spot)}

        <section class="detail-section">
          <h3>专业堪景</h3>
          <p>${esc(spot.scouting)}</p>
        </section>

        <section class="detail-section">
          <h3>现场实际情况</h3>
          <p>${esc(spot.actualStatus)}</p>
          <div class="condition-grid">
            ${conditionItems(spot).map(([label, value]) => `
              <article class="condition-card">
                <span>${esc(label)}</span>
                <p>${esc(value)}</p>
              </article>
            `).join("")}
          </div>
        </section>

        <section class="detail-section">
          <h3>标签</h3>
          <div class="tag-row">
            ${spot.tags.map((tag) => `<span class="chip">${esc(tag)}</span>`).join("")}
            ${spot.shootingTypes.map((type) => `<span class="chip blue">${esc(type)}</span>`).join("")}
          </div>
        </section>

        <section class="detail-section">
          <h3>视频链接</h3>
          <div class="resource-list">${renderVideos(spot)}</div>
        </section>

        <section class="detail-section">
          <h3>图片</h3>
          <div class="gallery-grid">${renderGallery(spot)}</div>
          <div class="upload-drop">
            <button class="upload-trigger" type="button" data-upload-button>
              <span>＋ 上传现场照片</span>
              <small>原型中会先显示为待审核图片</small>
            </button>
            <input data-upload-input type="file" accept="image/*" multiple aria-label="上传现场照片">
          </div>
        </section>

        ${renderCreatorVideo(spot)}

        <section class="detail-section">
          <h3>资料来源</h3>
          <div class="source-list">${renderSources(spot)}</div>
        </section>

        <section class="detail-section">
          <h3>评论与补充说明</h3>
          <div class="comment-list">
            ${spot.comments.map((comment) => `
              <article class="comment">
                <strong>
                  <span>${esc(comment.user)}${comment.kind ? ` · ${esc(comment.kind)}` : ""}</span>
                  <time>${esc(comment.date)}</time>
                </strong>
                <p>${esc(comment.text)}</p>
                ${comment.ratingSummary ? `<small class="comment-rating">${esc(comment.ratingSummary)}</small>` : ""}
              </article>
            `).join("")}
          </div>
          <form class="note-form" data-note-form>
            <div class="note-form-row">
              <input name="name" placeholder="你的名字" aria-label="你的名字">
              <select name="kind" aria-label="补充类型">
                <option value="现场">现场</option>
                <option value="限制">限制</option>
                <option value="交通">交通</option>
                <option value="光线">光线</option>
                <option value="停车">停车</option>
                <option value="许可">许可</option>
              </select>
            </div>
            ${renderRatingInputs()}
            <textarea name="note" rows="3" placeholder="补充说明：封闭、人流、噪音、光线、停车、许可等（可选）"></textarea>
            <small class="note-form-message" data-note-message aria-live="polite"></small>
            <button class="blue-button" type="submit">提交补充</button>
          </form>
        </section>
      </div>
    </div>
    <div class="detail-actions">
      <a class="map-link" href="${googleMapsUrl(spot)}" target="_blank" rel="noopener">打开地图</a>
      <a class="video-link" href="${esc(spot.video || spot.videos[0]?.url)}" target="_blank" rel="noopener">视频线索</a>
    </div>
  `;
  bindDetailActions(spot);
  loadWeatherForSpot(spot);
  loadDroneVerification(spot);
}

function refreshActiveMarker() {
  AppleLayer.refresh();
  for (const [id, marker] of markers.entries()) {
    marker.getElement().classList.toggle("active", id === state.activeId);
  }
}

function selectSpot(id, fly = false) {
  clearSearchMarker();
  trackingRoute = false;
  const spot = spots.find((item) => item.id === id);
  if (!spot) return;
  state.activeId = id;
  state.isDetailOpen = true;
  state.panelStop = 1;
  refreshActiveMarker();
  renderList();
  renderDetail();
  layout();
  if (fly) {
    flyToPlace({
      center: [spot.lng, spot.lat],
      zoom: Math.max(AppleLayer.camera?.zoom ?? map.getZoom(), 8),
      duration: 700,
      essential: false,
    });
  }
}

function render() {
  const visible = filteredSpots();
  if (state.isDetailOpen && !visible.some((spot) => spot.id === state.activeId) && visible[0]) {
    state.activeId = visible[0].id;
  } else if (!state.isDetailOpen && !visible.some((spot) => spot.id === state.activeId)) {
    state.activeId = null;
  }
  renderMarkers();
  renderList();
  renderDetail();
  renderRouteBuilder();
  renderRouteSwitcher();
  renderCollectionMapFilter();
  renderSearchPopover();
}

document.querySelectorAll(".segment").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".segment").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    state.filter = button.dataset.filter;
    render();
  });
});

searchEl.addEventListener("input", () => {
  clearSearchMarker();
  aiSearchState.requestId++;
  aiSearchState.status = "idle";
  aiSearchState.query = "";
  state.query = searchEl.value;
  isSearchPopoverOpen = Boolean(searchEl.value.trim());
  render();
});

searchEl.addEventListener("focus", () => {
  if (state.panelStop === 2) settlePanel(1);
  if (!searchEl.value.trim()) return;
  isSearchPopoverOpen = true;
  renderSearchPopover();
});

searchEl.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    isSearchPopoverOpen = false;
    renderSearchPopover();
    searchEl.blur();
    return;
  }
  if (event.key !== "Enter" || event.isComposing) return;
  event.preventDefault();
  const query = searchEl.value.trim();
  if (!query) return;
  const localMatches = filteredSpots(query);
  if (localMatches.length && !looksLikeAiQuestion(query)) {
    if (localMatches.length > 1) {
      isSearchPopoverOpen = true;
      renderSearchPopover();
      searchEl.blur();
      return;
    }
    isSearchPopoverOpen = false;
    renderSearchPopover();
    searchEl.blur();
    selectSpot(localMatches[0].id, true);
    return;
  }
  runAiSearch(query);
});

searchAiButton?.addEventListener("click", () => {
  const query = searchEl.value.trim();
  if (!query) {
    searchEl.focus();
    return;
  }
  runAiSearch(query);
});

document.addEventListener("pointerdown", (event) => {
  if (!event.target.closest(".favorite-button") && !event.target.closest(".favorite-menu")) {
    detailEl.querySelector("[data-favorite-menu]")?.classList.add("hidden");
  }
  if (searchWrap?.contains(event.target)) return;
  isSearchPopoverOpen = false;
  renderSearchPopover();
});

const topLocateButton = document.querySelector("#locate");
const locateControls = [topLocateButton, mapLocateButton].filter(Boolean);

function setLocateControlState(stateName, title) {
  locateControls.forEach((button) => {
    button.classList.toggle("located", stateName === "ready");
    button.classList.toggle("locating", stateName === "locating");
    button.classList.toggle("locate-error", stateName === "error");
    if (stateName === "locating") button.setAttribute("aria-busy", "true");
    else button.removeAttribute("aria-busy");
    button.title = title;
    button.setAttribute("aria-label", title);
  });
}

function locationFailed(message) {
  userLocationMarker?.remove();
  userLocationMarker = null;
  setLocateControlState("error", message);
}

function updateUserLocation(position, shouldCenter) {
  const lngLat = [position.coords.longitude, position.coords.latitude];
  if (!userLocationMarker) {
    const element = document.createElement("div");
    element.className = "user-location-marker";
    element.setAttribute("role", "img");
    element.setAttribute("aria-label", "我的位置");
    element.innerHTML = `<span class="user-location-pulse"></span><span class="user-location-dot"></span>`;
    userLocationMarker = new maplibregl.Marker({
      element,
      anchor: "center",
      opacity: 1,
      opacityWhenCovered: 0,
    }).setLngLat(lngLat).addTo(map);
  } else {
    userLocationMarker.setLngLat(lngLat);
  }

  const accuracy = position.coords.accuracy;
  setLocateControlState("ready", accuracy > 250 ? "我的大致位置" : "我的位置");
  if (shouldCenter) {
    map.stop();
    flyToPlace({
      center: lngLat,
      zoom: accuracy > 250 ? Math.max(4, Math.min(12, Math.floor(Math.log2(10000000 / accuracy)))) : Math.max(AppleLayer.camera?.zoom ?? map.getZoom(), 15),
      duration: 750,
      essential: false,
    });
  }
}

function locateUser() {
  trackingRoute = false;
  if (state.panelStop === 2) state.panelStop = 1;
  layout();
  setLocateControlState("locating", "正在定位…");
  if (window.webkit?.messageHandlers?.storm) {
    window.webkit.messageHandlers.storm.postMessage({action: "locate"});
    return;
  }
  if (!navigator.geolocation) {
    locationFailed("当前浏览器不支持定位");
    window.alert("当前浏览器不支持定位，请使用 Lightward App。");
    return;
  }

  if (userLocationWatchId != null) {
    navigator.geolocation.clearWatch(userLocationWatchId);
  }

  let shouldCenter = true;
  userLocationWatchId = navigator.geolocation.watchPosition((position) => {
    updateUserLocation(position, shouldCenter);
    shouldCenter = false;
  }, (error) => {
    navigator.geolocation.clearWatch(userLocationWatchId);
    userLocationWatchId = null;
    const message = error.code === 1 ? "请在浏览器中允许此页面使用定位。" : "没有获取到当前位置，请检查信号后重试。";
    locationFailed(message);
    window.alert(message);
  }, {
    enableHighAccuracy: true,
    timeout: 12000,
    maximumAge: 0,
  });
}

mapLocateButton?.addEventListener("click", locateUser);
topLocateButton?.addEventListener("click", locateUser);

document.querySelector("[data-product-feedback]")?.addEventListener("click", () => {
  window.alert("产品反馈入口将在内测阶段开放。");
});

layerButtons.forEach((button) => {
  button.setAttribute("aria-pressed", String(button.dataset.mapLayer === currentLayer));
  button.addEventListener("click", () => {
    setMapLayer(button.dataset.mapLayer || "street");
  });
});

routeSelectToggle?.addEventListener("click", () => {
  state.isRoutePlanning = !state.isRoutePlanning;
  if (!state.isRoutePlanning) state.routeSelection = [];
  renderRouteBuilder();
  renderList();
  renderActiveRoute();
});

document.querySelector("#route-clear")?.addEventListener("click", () => {
  state.routeSelection = [];
  renderRouteBuilder();
  renderList();
  renderActiveRoute();
});

routeGenerateButton?.addEventListener("click", generateSelectedRoute);

activeRouteSelect?.addEventListener("change", () => activateRoute(activeRouteSelect.value));

document.querySelector("#open-route-detail")?.addEventListener("click", () => openRouteDetail());

document.querySelector("[data-close-route-detail]")?.addEventListener("click", () => routeDetailDialog.close());

document.querySelector("#clear-active-route")?.addEventListener("click", () => {
  state.activeRouteId = null;
  renderActiveRoute();
});

document.querySelector("#clear-collection-filter")?.addEventListener("click", () => {
  state.favoriteListFilterId = null;
  render();
});

document.querySelector("#open-profile")?.addEventListener("click", () => {
  state.profileTab = "profile";
  renderProfileIdentity();
  renderProfileContent();
  profileDialog.showModal();
  profileContent.scrollTop = 0;
  profileDialog.querySelector(".profile-tabs").scrollTo(0, 0);
});

document.querySelector("[data-close-profile]")?.addEventListener("click", () => profileDialog.close());

document.querySelectorAll("[data-profile-tab]").forEach((button) => {
  button.addEventListener("click", () => {
    state.profileTab = button.dataset.profileTab;
    renderProfileContent();
    profileContent.scrollTop = 0;
  });
});

document.querySelector("#open-submit").addEventListener("click", () => {
  submitStatus.textContent = "";
  submitDialog.showModal();
});

document.querySelector(".dialog-close").addEventListener("click", () => submitDialog.close());
document.querySelector("[data-cancel]").addEventListener("click", () => submitDialog.close());

submitForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(submitForm);
  const latInput = parseOptionalCoordinate(data.get("lat"));
  const lngInput = parseOptionalCoordinate(data.get("lng"));
  const hasLat = latInput !== null;
  const hasLng = lngInput !== null;

  if (hasLat !== hasLng) {
    submitStatus.textContent = "纬度和经度需要一起填写";
    return;
  }

  if (hasLat && (!Number.isFinite(latInput) || !Number.isFinite(lngInput))) {
    submitStatus.textContent = "坐标格式需要检查";
    return;
  }

  if (hasLat && (latInput < -90 || latInput > 90 || lngInput < -180 || lngInput > 180)) {
    submitStatus.textContent = "坐标范围需要检查";
    return;
  }

  const mapCenter = AppleLayer.camera ?? map.getCenter();
  const lat = hasLat ? latInput : Number(mapCenter.lat.toFixed(5));
  const lng = hasLng ? lngInput : Number(mapCenter.lng.toFixed(5));
  const coordinateNote = hasLat ? "" : "坐标暂用当前地图中心，待审核时补充准确坐标。";
  const tags = String(data.get("tags") || "").split(/[,，、\s]+/).filter(Boolean).slice(0, 6);
  const note = String(data.get("note") || "").trim();
  const city = String(data.get("city") || "").trim();
  const province = String(data.get("province") || "").trim();
  const country = String(data.get("country") || "").trim();
  const postalCode = String(data.get("postalCode") || "").trim();
  const streetAddress = String(data.get("address") || "").trim();
  const region = [city, province].filter(Boolean).join(", ") || country || "位置待补充";
  const fullAddress = [streetAddress, postalCode, city, province, country].filter(Boolean).join(" · ");
  const summary = note || `新提交点位，等待照片与现场状态审核。${coordinateNote ? ` ${coordinateNote}` : ""}`;

  const newSpot = {
    id: `draft-${Date.now()}`,
    name: data.get("name"),
    region,
    country: country || "待补充",
    city,
    province,
    postalCode,
    lat,
    lng,
    category: data.get("category") || "landscape",
    status: coordinateNote ? "待补坐标" : "待审核",
    updated: today(),
    photoDate: data.get("date") || "",
    bestTime: "待补充",
    difficulty: "待确认",
    crowd: "待确认",
    lens: "待补充",
    image: "assets/yosemite.png",
    video: "https://www.youtube.com/results?search_query=photography+location",
    summary,
    address: fullAddress,
    streetAddress,
    tags,
    shootingTypes: tags.slice(0, 4),
    comments: [{ user: "Contributor", date: today(), text: note || coordinateNote || "待补充现场说明。" }],
  };

  hydrateSpot(newSpot);
  spots.unshift(newSpot);
  userData.contributions.unshift(newSpot.id);
  saveUserData();
  state.activeId = newSpot.id;
  state.filter = "all";
  state.isDetailOpen = true;
  state.panelStop = 1;
  document.querySelectorAll(".segment").forEach((item) => item.classList.toggle("active", item.dataset.filter === "all"));
  submitForm.reset();
  submitDialog.close();
  render();
  layout();
  flyToPlace({
    center: [lng, lat],
    zoom: 9,
    duration: 750,
    essential: false,
  });
});

renderProfileIdentity();
render();
