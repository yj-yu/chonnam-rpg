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
  114,
  178
 ],
 "yaw": -1.846,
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
 {"id": "gate", "kind": "gate", "style": "arch", "at": [3.9, 500.3], "name": ["전남대학교 정문", "CNU Main Gate"], "plate": ["전남대학교", "CHONNAM NATIONAL UNIVERSITY"], "about": ["1980년 5월 18일 아침, 학생들이 계엄군에 맞서며 5·18 민주화운동이 시작된 곳이에요.", "On the morning of May 18, 1980, students faced martial law troops here and the May 18 Democratic Uprising began."]},
 {"id": "m518", "kind": "stele", "at": [56.3, 462], "name": ["5·18 사적비", "May 18 Memorial Stone"], "about": ["5·18 민주화운동 사적지 제1호를 알리는 비석이에요.", "A stone marking Memorial Site No. 1 of the May 18 Democratic Uprising."], "plate": ["5·18 사적지 1호", "MAY 18 SITE No.1"]},
 {"id": "yongbong", "kind": "sculpture", "at": [122.7, 180.8], "name": ["용봉탑", "Yongbong Tower"], "about": ["학교 상징 용과 봉황의 이름을 딴 탑. 용봉은 전남대 곳곳에서 볼 수 있는 이름이에요.", "Named after the dragon and phoenix symbols. You will see 'Yongbong' all over CNU."], "style": "flame", "h": 9},
 {"id": "pagoda", "kind": "pagoda", "at": [228.3, 191.5], "name": ["청풍사지 5층석탑", "Cheongpungsa Stone Pagoda"], "about": ["박물관 뜰에 옮겨 놓은 고려 시대 석탑이에요.", "A Goryeo-era stone pagoda moved to the museum garden."], "floors": 5, "size": 0.8, "model": "models/landmarks/pagoda.json", "mh": 5},
 {"id": "clock", "kind": "clocktower", "at": [435.6, -216.8], "name": ["공과대 시계탑", "Engineering Clock Tower"], "about": ["공대생들의 약속 장소, 공과대 시계탑.", "The engineering students' meeting spot."], "h": 11, "r": 1.2}
];
