/* school.js: 이 저장소의 학교 설정. 엔진 파일(world, player, rpg, ui, roles, main, i18n)은 모든 지거국 *-rpg 저장소가 같고,
   학교마다 다른 것은 이 파일, content/*.json, tools/site.json, campus.json 뿐이다.
   start: 정문 안쪽 시작 자리(site.json origin 기준 미터, x 동쪽 z 남쪽), yaw: 바라보는 쪽.
   quests: {id, t:[한국어, English], rx(건물 이름 정규식) 또는 kind, goal, xp} */
window.SCHOOL = {
 "id": "chonnam",
 "short": [
  "전남대",
  "CNU"
 ],
 "full": [
  "전남대학교",
  "Chonnam National University"
 ],
 "campus": [
  "광주캠퍼스",
  "Gwangju campus"
 ],
 "start": [
  115,
  207
 ],
 "yaw": 2.856,
 "titles": [
  [
   1,
   "새내기",
   "Freshman"
  ],
  [
   3,
   "용봉동 산책러",
   "Yongbong-dong Stroller"
  ],
  [
   5,
   "캠퍼스 지도 장인",
   "Campus Cartographer"
  ],
  [
   8,
   "봉지 벤치 단골",
   "Bongji Bench Regular"
  ],
  [
   12,
   "중도 단골",
   "Library Regular"
  ],
  [
   16,
   "민주마루 탐방가",
   "Minju Maru Visitor"
  ],
  [
   20,
   "졸업 프로젝트 생존자",
   "Capstone Survivor"
  ],
  [
   25,
   "용봉탑 수호자",
   "Keeper of Yongbong Tower"
  ],
  [
   30,
   "전대 전설",
   "CNU Legend"
  ]
 ],
 "quests": [
  {
   "id": "lib",
   "t": [
    "중앙도서관과 도서관 별관 찾기",
    "Find the Central Library and its annex"
   ],
   "rx": "중앙도서관|도서관 별관",
   "goal": 2,
   "xp": 80
  },
  {
   "id": "hist",
   "t": [
    "민주마루와 민주역사기념관 들러 보기",
    "Visit Minju Maru and the Democracy History Hall"
   ],
   "rx": "민주마루|민주역사기념관",
   "goal": 2,
   "xp": 100
  },
  {
   "id": "eng",
   "t": [
    "공과대 호관 네 곳",
    "Four engineering halls"
   ],
   "rx": "^공과대 [0-9]호관$",
   "goal": 4,
   "xp": 100
  },
  {
   "id": "hum",
   "t": [
    "인문대 1, 2, 3호관",
    "Humanities halls 1, 2 and 3"
   ],
   "rx": "^인문대 [1-3]호관$",
   "goal": 3,
   "xp": 90
  },
  {
   "id": "dorm",
   "t": [
    "생활관 세 곳 둘러보기",
    "Tour three dorms"
   ],
   "kind": "dorm",
   "goal": 3,
   "xp": 80
  },
  {
   "id": "labs",
   "t": [
    "연구동 4곳 들여다보기",
    "Peek into 4 research buildings"
   ],
   "kind": "lab",
   "goal": 4,
   "xp": 120
  },
  {
   "id": "clubs",
   "t": [
    "동아리방과 체육 시설 4곳",
    "4 club rooms and sports spots"
   ],
   "kind": "club",
   "goal": 4,
   "xp": 100
  },
  {
   "id": "libs",
   "t": [
    "도서관 3곳 모두 들르기",
    "Stop by all 3 libraries"
   ],
   "kind": "library",
   "goal": 3,
   "xp": 120
  },
  {
   "id": "office",
   "t": [
    "본부와 행정 건물 3곳",
    "3 admin buildings"
   ],
   "kind": "admin",
   "goal": 3,
   "xp": 90
  },
  {
   "id": "qengr",
   "t": [
    "공학 계열 건물 4곳",
    "4 engineering buildings"
   ],
   "rx": "공학|공대|IT|정보|전자|기계|컴퓨터",
   "goal": 4,
   "xp": 100
  },
  {
   "id": "qsci",
   "t": [
    "자연과학 건물 4곳",
    "4 natural science buildings"
   ],
   "rx": "자연과학|과학관|생명|화학|물리",
   "goal": 4,
   "xp": 100
  }
 ],
 "testBuilding": "대학본부"
};
document.documentElement.style.setProperty("--c1", "#00704a");
document.documentElement.style.setProperty("--c2", "#1f9d6b");
/* school-mascot: 학교 색과 상징물(mascot.js, loading.js가 읽는다). 출처는 mascot.source */
Object.assign(window.SCHOOL, {
 "colors": {
  "main": "#00704a",
  "accent": "#ffd54a"
 },
 "mascot": {
  "kind": "dragon",
  "count": 6,
  "name": [
   "용비와 봉비",
   "Yongbi and Bongbi"
  ],
  "about": [
   "전남대 캐릭터 용비와 봉비는 학교 상징인 용과 봉황에서 나왔어요. 캠퍼스 용봉탑 꼭대기에도 봉황이 있어요.",
   "Chonnam's Yongbi and Bongbi come from the school's dragon and phoenix, and a phoenix sits atop the campus Yongbong Tower."
  ],
  "source": "https://encykorea.aks.ac.kr/Article/E0049318",
  "cast": [
   {
    "kind": "dragon",
    "name": [
     "용비",
     "Yongbi"
    ],
    "body": "#2f8f6a",
    "accent": "#ffd54a"
   },
   {
    "kind": "phoenix",
    "name": [
     "봉비",
     "Bongbi"
    ]
   }
  ],
  "emoji": "🐉"
 }
});

/* school-landmarks: 대표 랜드마크(campus-landmarks.js가 읽는다). 자리는 OSM 노드와 길, 모양은 공개 자료 설명을 보고 단순화한 것 */
window.SCHOOL.landmarks = [
 {"id": "gate", "kind": "gate", "style": "parts", "at": [3.9, 500.3], "name": ["전남대학교 정문", "CNU Main Gate"], "plate": ["전남대학교", "CHONNAM NATIONAL UNIVERSITY"], "about": ["5·18 민주화운동이 시작된 곳이에요. 차도를 가로지르는 문 대신 양쪽 보도 위에 굵은 기둥과 평지붕을 얹은 문이 한 쌍 있고, 왼쪽에 위가 뚫린 가는 콘크리트 탑이 서 있어요.", "Where the May 18 Democratic Uprising began on the morning of 18 May 1980. Instead of spanning the road, a pair of flat-roofed portals on stout pillars covers the sidewalks, with a slim concrete tower, open at the top, on the left."], "w": 14, "parts": [{"t": "box", "s": [1.4, 5, 1.4], "p": [7.5, 2.5, 0], "c": "#d6ccb6", "m": 1}, {"t": "box", "s": [1.4, 5, 1.4], "p": [16.5, 2.5, 0], "c": "#d6ccb6", "m": 1}, {"t": "box", "s": [11, 0.7, 4], "p": [12, 5.35, 0], "c": "#e2dccd", "m": 1}, {"t": "plate", "s": [6, 0.55], "p": [12, 5.35, 2.02], "m": 1, "bg": "#e2dccd", "fg": "#2b3a5a"}, {"t": "box", "s": [1.5, 12, 1.5], "p": [-20, 6, 0], "c": "#cfcac0"}, {"t": "box", "s": [0.3, 4, 0.3], "p": [-20.6, 14, -0.6], "c": "#cfcac0"}, {"t": "box", "s": [0.3, 4, 0.3], "p": [-19.4, 14, -0.6], "c": "#cfcac0"}, {"t": "box", "s": [0.3, 4, 0.3], "p": [-20.6, 14, 0.6], "c": "#cfcac0"}, {"t": "box", "s": [0.3, 4, 0.3], "p": [-19.4, 14, 0.6], "c": "#cfcac0"}, {"t": "box", "s": [1.6, 0.4, 1.6], "p": [-20, 16.2, 0], "c": "#cfcac0"}, {"t": "box", "s": [1.6, 0.25, 1.6], "p": [-20, 12.1, 0], "c": "#bdb8ae"}, {"t": "box", "s": [5, 3, 4], "p": [21, 1.5, 4], "c": "#ecebe6"}, {"t": "box", "s": [5.8, 0.35, 4.8], "p": [21, 3.15, 4], "c": "#c9c9c4"}]},
 {"id": "m518", "kind": "stele", "at": [56.3, 462], "name": ["5·18 사적비", "May 18 Memorial Stone"], "about": ["5·18 민주화운동 사적지 제1호를 알리는 비석이에요.", "A stone marking Memorial Site No. 1 of the May 18 Democratic Uprising."], "plate": ["5·18 사적지 1호", "MAY 18 SITE No.1"]},
 {"id": "yongbong", "kind": "obelisk", "at": [122.7, 180.8], "name": ["용봉탑", "Yongbong Tower"], "about": ["학교 상징 용과 봉황의 이름을 딴 탑. 용봉은 전남대 곳곳에서 볼 수 있는 이름이에요.", "Named after the dragon and phoenix symbols. You will see 'Yongbong' all over CNU."], "h": 12, "r": 1.1, "color": "#e5e0d5", "accent": "#ffd54a", "plate": ["용봉탑", "YONGBONG TOWER"]},
 {"id": "pagoda", "kind": "pagoda", "at": [228.3, 191.5], "name": ["청풍사지 5층석탑", "Cheongpungsa Stone Pagoda"], "about": ["박물관 뜰에 옮겨 놓은 고려 시대 석탑이에요.", "A Goryeo-era stone pagoda moved to the museum garden."], "floors": 5, "size": 0.8, "model": "models/landmarks/pagoda.json", "mh": 5},
 {"id": "clock", "kind": "clocktower", "at": [435.6, -216.8], "name": ["공과대 시계탑", "Engineering Clock Tower"], "about": ["공대생들의 약속 장소, 공과대 시계탑.", "The engineering students' meeting spot."], "h": 11, "r": 1.2},
 {"id": "yongji", "kind": "rock", "at": [455.5, 185.7], "name": ["용지 (봉지)", "Yongji Pond (Bongji)"], "about": ["전남대 대표 호수 용지(봉지)예요. 벚꽃 철과 가을 단풍 때 산책로와 벤치가 학생들로 붐벼요.", "Yongji (affectionately called Bongji), CNU's iconic campus pond framed by cherry-blossom walkways and benches."], "plate": ["용지 · 봉지", "YONGJI POND"], "w": 4.2, "h": 2.0},
 {"id": "minjugil", "kind": "stele", "at": [119, 125], "name": ["5·18 민주길", "May 18 Democracy Trail"], "about": ["정문에서 용봉탑·용봉관·민주마루로 이어지는 5·18 민주화운동 역사 탐방로예요.", "The May 18 Democratic Uprising heritage trail linking the Main Gate, Yongbong Tower, Yongbong Hall, and Minju Maru."], "plate": ["5·18 민주길", "MAY 18 TRAIL"], "w": 2.2, "h": 2.8},
 {"id": "hqflags", "kind": "flags", "at": [266, 128], "name": ["대학본부 광장 국기게양대", "Admin Plaza Flagpoles"], "about": ["대학본부 앞 광장에 나란히 선 국기·교기 게양대예요.", "Flagpoles standing in front of the University Administration plaza."], "n": 3, "h": 12, "gap": 3}
];

/* shuttle-route: 교내 셔틀 노선(실제 교내 순환버스가 없어 게임에서 고른 정류장). shuttle 고리는 campus.json 차길 마디를 이은 것(school-routes.js가 CampusTraffic[loop]로 읽는다) */
window.CampusTraffic = Object.assign(window.CampusTraffic || {}, { shuttle: [[109.1,184.4],[103.7,178.7],[106.8,215.5],[130.7,197.5],[170.3,191.9],[250,223.6],[253,224.2],[256.1,185.9],[303.6,143.9],[359.5,128.8],[391.8,118.6],[396.7,110.1],[481,79],[489.9,98.8],[514.2,153.3],[607.2,132.4],[612.4,131.6],[616.2,157.5],[617.4,163.7],[620.3,183.7],[615.7,217],[658.3,237.4],[661.7,231.2],[658.3,237.4],[615.7,217],[620.3,183.7],[617.4,163.7],[616.2,157.5],[612.4,131.6],[678.4,119.9],[687.4,118.4],[699.6,116.8],[692.1,54.3],[687.8,14.9],[681.2,-46.4],[675.1,-99],[663.9,-196.2],[660.6,-224.2],[654,-313.1],[651,-332.8],[657,-350.2],[675.9,-388.8],[630.6,-440.3],[609.9,-464.7],[562.5,-520.3],[468.9,-575.5],[464,-577.6],[453.1,-555.1],[478.3,-494.1],[500.9,-444.4],[518.9,-451.1],[524.9,-439.5],[526.8,-440.3],[534.5,-445.3],[526.8,-440.3],[544.3,-405.1],[523.1,-395.1],[532.5,-374],[492.9,-340.8],[481.1,-335.8],[433.4,-314.4],[415.5,-306.4],[413.1,-311.8],[355.6,-286.9],[302.4,-262.9],[306.5,-249.4],[271.5,-234.1],[255.1,-227.4],[238.9,-220.9],[213.7,-189.1],[179.4,-195.6],[144.5,-207],[112.8,-285.4],[103.6,-319.9],[94.5,-354.7],[84.7,-391.9],[81.5,-404.7],[84.7,-391.9],[94.5,-354.7],[58.8,-312.5],[94.4,-317.6],[102.8,-282.8],[112.8,-285.4],[144.5,-207],[111,-148.9],[78.1,-122],[51.4,-79.6],[78.2,-40.8],[101.7,-35.4],[78.2,-40.8],[51.4,-79.6],[78.1,-122],[111,-148.9],[144.5,-207],[179.4,-195.6],[213.7,-189.1],[272.7,-151.5],[214.6,-38.7],[195.8,41.3],[184.5,97.9],[167.3,157],[166.9,163.1],[154.8,180.8],[138.5,193.1],[130.7,197.5],[106.8,215.5],[28.8,432],[3.4,425.2],[-0.8,426.6],[-108.8,430.1],[-112.7,428.7],[-155.3,392.7],[-191.8,354],[-196.7,348.9],[-228.3,316.7],[-244.1,299.8],[-267.3,276.1],[-254.7,264.1],[-241.5,252.3],[-228.8,241],[-165.3,242.1],[-228.8,241],[-192,208.1],[-161.3,181.3],[-129.5,236.9],[-119.3,250.7],[-69.2,267.3],[-70.5,354.7],[3.4,425.2],[28.8,432],[106.8,215.5],[103.7,178.7],[109.1,184.4]] });
window.SCHOOL.shuttle = Object.assign({ name: ["교내 순환 셔틀", "Campus loop shuttle"], loop: "shuttle", stops: [
  ["gate", "용봉탑", "Yongbong Tower", null, [114, 178], 3.5],
  ["hq", "대학본부", "University Administration", "대학본부", null, 3.5],
  ["gym", "체육관", "Gymnasium", null, [662, 201], 3.5],
  ["eng", "공과대학", "College of Engineering", null, [649, -209], 3.5],
  ["dormE", "생활관 정아학사", "Residence Hall 5", "생활관 5호관 정아학사", null, 3.5],
  ["dormS", "예향학사", "Yehyang Residence Hall", "생활관 9A동 예향학사", null, 3.5],
  ["lib", "중앙도서관", "Central Library", "중앙도서관", null, 3.5],
  ["maru2", "제2학생마루", "Student Hall 2", "제2학생마루", null, 3.5]
] }, window.SCHOOL.shuttle || {});
// 지역 메뉴(학식 버프 메뉴에 더해짐): [한국어, English, 아이콘, 속도 배수, 초]
window.SCHOOL.menu = [["상추튀김", "Lettuce-wrapped fritters", "🥬", 1.16, 120], ["애호박찌개", "Zucchini stew", "🍲", 1.12, 180]];
// school-facades: 건물 외벽 종류(campus-facades.js가 읽는다). 근거: 한국학중앙연구원 문화유산 위키에 용봉관(1957)이 조적식 벽돌 건물, 미래교육관(1955)은 우수건축자산. 큰 신축은 유리, 나머지는 섞기(자료 적음) 로드뷰(2026-12-04): 공과대학 1호관은 흰 칠 콘크리트 5층, 창마다 차양 턱, 1층 필로티.
window.SCHOOL.facades = { mix: {ribbon:.45, brick:.35, stone:.1, glass:.1}, names: [["^용봉관$","brick"], ["미래교육관","brick"], ["대학본부","stone"], ["^중앙도서관$","stone"], ["교육융합관","glass"], ["G&R허브","glass"]], tint: {ribbon:"#f1f0ec"} };
