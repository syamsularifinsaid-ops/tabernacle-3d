/* Korean local edition. Original geometry and tour data retained. */
window.TAB = window.TAB || {};
TAB.CUBIT_M = 0.45;
TAB.CUBIT_FT = 1.5;
TAB.TOUR = [
  "overview",
  "court",
  "gate",
  "altar",
  "laver",
  "priests",
  "tent",
  "coverings",
  "boards",
  "screen",
  "table",
  "menorah",
  "incense",
  "veil",
  "ark",
  "cloud",
  "veil-torn"
];
TAB.GROUPS = [
  {
    "id": "g-over",
    "name": "전체 구성",
    "items": [
      "overview",
      "cloud"
    ]
  },
  {
    "id": "g-court",
    "name": "성막의 뜰",
    "items": [
      "court",
      "gate",
      "altar",
      "laver",
      "priests"
    ]
  },
  {
    "id": "g-struct",
    "name": "성막 구조",
    "items": [
      "tent",
      "coverings",
      "boards",
      "screen"
    ]
  },
  {
    "id": "g-holy",
    "name": "성소",
    "items": [
      "table",
      "menorah",
      "incense"
    ]
  },
  {
    "id": "g-mhp",
    "name": "지성소",
    "items": [
      "veil",
      "ark",
      "veil-torn"
    ]
  }
];
TAB.ELEMENTS = {
  "overview": {
    "name": "성막",
    "hebrew": "미쉬칸 — 거처",
    "ref": "출애굽기 25:8–9; 출애굽기 40:34–38",
    "camera": {
      "pos": [
        78,
        46,
        70
      ],
      "target": [
        -2,
        2,
        0
      ]
    },
    "cutaway": 0,
    "label": null,
    "summary": "하나님께서 이스라엘 백성과 함께 거하시기 위해 시내산에서 만들도록 명령하신 이동식 성소입니다. 이스라엘 백성이 약속의 땅으로 이동할 때 함께 운반했습니다.",
    "details": [
      "하나님께서 모세에게 산에서 성막의 모형을 보여 주셨습니다(출 25:8–9). 브살레엘과 아홀리압이 이끄는 숙련된 사람들이 자원하여 드린 헌물로 성막을 제작했습니다(출 35–36장).",
      "이집트에서 나온 뒤 둘째 해 첫째 달 첫째 날에 성막을 세웠습니다(출 40:17). 성막의 입구는 동쪽을 향했으며 열두 지파는 정해진 순서로 주변에 진을 쳤고 레위인들은 그 가까이에 있었습니다(민 2장).",
      "안쪽으로 들어갈수록 재료는 뜰의 놋에서 성막 안의 금, 언약궤의 순금으로 바뀝니다. 뜰에는 이스라엘 백성이 들어갈 수 있었지만 성소는 제사장들만, 지성소는 대제사장만 해마다 한 번 들어갈 수 있었습니다.",
      "성막은 광야 생활을 거쳐 실로(수 18:1), 놉과 기브온에 있었으며 솔로몬이 예루살렘에 성전을 건축할 때까지 약 400년간 사용된 것으로 추정합니다(왕상 8:4)."
    ],
    "dims": [
      {
        "label": "뜰",
        "c": [
          100,
          50
        ]
      },
      {
        "label": "성막",
        "c": [
          30,
          10,
          10
        ]
      },
      {
        "label": "1 큐빗",
        "text": "약 45cm / 18인치(팔꿈치부터 손끝까지)"
      }
    ],
    "materials": "금 약 1톤, 은 약 3.4톤, 놋 약 2.4톤(출 38:24–31, 현대 단위 환산 추정치), 시팀나무, 아마포, 염색한 실, 염소 털, 가죽.",
    "christ": "요한복음 1:14은 말씀이 육신이 되어 우리 가운데 거하셨음을 기록합니다. 히브리서 8–10장은 땅의 성막과 하늘에 속한 것들, 그리고 위대한 대제사장이신 예수 그리스도의 사역을 대조합니다. 요한계시록 21:3은 하나님께서 사람들과 함께 거하실 일을 보여 줍니다.",
    "fact": "성막을 뜻하는 라틴어 타베르나쿨룸은 천막이라는 뜻입니다. 히브리어 미쉬칸은 거처를 뜻하며, 오헬 모에드는 회중의 성막이라는 표현과 관련됩니다.",
    "cue": "chime",
    "refHtml": "<a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=8\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 25:8–9</a>; <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=40&amp;verse=34\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 40:34–38</a>",
    "versesHtml": "<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=8\" target=\"_blank\" rel=\"noopener noreferrer\">8</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=9\" target=\"_blank\" rel=\"noopener noreferrer\">9</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=43&amp;chapter=1&amp;verse=14\" target=\"_blank\" rel=\"noopener noreferrer\">14</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=58&amp;chapter=8&amp;verse=5\" target=\"_blank\" rel=\"noopener noreferrer\">5</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=66&amp;chapter=21&amp;verse=3\" target=\"_blank\" rel=\"noopener noreferrer\">3</a></p></details>"
  },
  "court": {
    "name": "성막의 뜰",
    "hebrew": "하체르 — 둘러싸인 공간",
    "ref": "출애굽기 27:9–19; 출애굽기 38:9–20",
    "camera": {
      "pos": [
        72,
        32,
        55
      ],
      "target": [
        0,
        2,
        0
      ]
    },
    "cutaway": 0,
    "label": [
      0,
      6,
      25
    ],
    "summary": "흰 아마 실로 짠 현수막으로 둘러싸인 높이 5큐빗의 직사각형 뜰로, 성막의 영역을 일반 진영과 구분합니다.",
    "details": [
      "뜰의 길이는 100큐빗, 너비는 50큐빗입니다. 가늘게 꼰 아마 실 현수막을 긴 변마다 20개, 짧은 변마다 10개씩 총 60개의 기둥에 걸었습니다. 기둥은 놋 밑받침 위에 세우고 은 띠와 은 갈고리를 사용했습니다. 놋 말뚝과 줄은 광야의 바람에도 현수막을 팽팽하게 유지하도록 했습니다.",
      "현수막의 높이는 5큐빗(약 2.3m)이므로 밖에서 안을 내려다보기 어려웠습니다. 동쪽에 있는 하나의 문을 통해 안으로 들어가도록 구성했습니다.",
      "이스라엘 백성은 뜰로 헌물을 가져왔고 제사 의식이 여기에서 이루어졌습니다. 제물의 연기가 올라가고 피가 제단에 뿌려지는 모습을 볼 수 있었습니다."
    ],
    "dims": [
      {
        "label": "길이 × 너비",
        "c": [
          100,
          50
        ]
      },
      {
        "label": "현수막 높이",
        "c": [
          5
        ]
      },
      {
        "label": "기둥",
        "text": "60개, 약 5큐빗 간격"
      }
    ],
    "materials": "가늘게 꼰 아마 실 현수막, 놋 밑받침과 말뚝, 은 갈고리와 띠.",
    "christ": "원본 해설은 흰 아마 실로 짠 현수막을 거룩한 영역을 구별하는 모형으로 봅니다. 에베소서 2:13은 멀리 있던 자들이 그리스도의 피로 가까워졌음을 기록합니다.",
    "fact": "뜰은 50×50큐빗 정사각형 두 개로 나눌 수 있습니다. 전통적인 복원에서는 놋 제단과 언약궤를 각각 동쪽과 서쪽 정사각형의 중심에 배치합니다. 이 정확한 배치 관계는 복원상의 추정입니다.",
    "cue": "chime",
    "refHtml": "<a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=27&amp;verse=9\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 27:9–19</a>; <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=38&amp;verse=9\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 38:9–20</a>",
    "versesHtml": "<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=27&amp;verse=9\" target=\"_blank\" rel=\"noopener noreferrer\">9</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=27&amp;verse=10\" target=\"_blank\" rel=\"noopener noreferrer\">10</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=27&amp;verse=11\" target=\"_blank\" rel=\"noopener noreferrer\">11</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=27&amp;verse=12\" target=\"_blank\" rel=\"noopener noreferrer\">12</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=27&amp;verse=13\" target=\"_blank\" rel=\"noopener noreferrer\">13</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=27&amp;verse=14\" target=\"_blank\" rel=\"noopener noreferrer\">14</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=27&amp;verse=15\" target=\"_blank\" rel=\"noopener noreferrer\">15</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=27&amp;verse=16\" target=\"_blank\" rel=\"noopener noreferrer\">16</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=27&amp;verse=17\" target=\"_blank\" rel=\"noopener noreferrer\">17</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=27&amp;verse=18\" target=\"_blank\" rel=\"noopener noreferrer\">18</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=27&amp;verse=19\" target=\"_blank\" rel=\"noopener noreferrer\">19</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=49&amp;chapter=2&amp;verse=13\" target=\"_blank\" rel=\"noopener noreferrer\">13</a></p></details>"
  },
  "gate": {
    "name": "뜰의 문",
    "hebrew": "샤아르 하체르 — 뜰의 문",
    "ref": "출애굽기 27:16; 출애굽기 38:18–19",
    "camera": {
      "pos": [
        74,
        9,
        16
      ],
      "target": [
        50,
        3,
        0
      ]
    },
    "cutaway": 0,
    "label": [
      50,
      6.5,
      0
    ],
    "summary": "동쪽에 있는 유일한 입구로 너비가 20큐빗이며 청색, 자주색, 주홍색 실로 수놓은 현수막이 있습니다.",
    "details": [
      "흰 아마 실로 짠 현수막과 달리 문은 색상이 두드러집니다. 청색, 자주색, 주홍색 실과 가늘게 꼰 아마 실로 만든 20큐빗의 문 현수막을 네 기둥에 걸었습니다. 양옆에는 각각 15큐빗 길이의 흰 현수막이 있습니다.",
      "문은 해가 뜨는 동쪽을 향했습니다. 들어오는 사람은 동쪽에서 서쪽으로 이동합니다. 원본 해설은 이를 에덴에서 쫓겨난 사건(창 3:24)과 대조합니다.",
      "성막 뜰에는 뒤쪽 문이나 옆문 없이 하나의 입구가 있었습니다."
    ],
    "dims": [
      {
        "label": "너비",
        "c": [
          20
        ]
      },
      {
        "label": "높이",
        "c": [
          5
        ]
      },
      {
        "label": "기둥",
        "text": "4개, 놋 밑받침"
      }
    ],
    "materials": "청색, 자주색, 주홍색 실, 가늘게 꼰 아마 실, 놋 밑받침, 은 갈고리.",
    "christ": "예수님께서는 자신이 문이며 길이라고 말씀하셨습니다(요 10:9; 14:6). 그리스도인들은 하나뿐인 성막의 문을 그리스도를 통한 하나님께 나아가는 길의 모형으로 이해해 왔습니다.",
    "fact": "세 가지 색은 뜰의 문, 성막의 문, 내부 천장 현수막 및 현수막에도 나타납니다. 고대에는 해양 생물과 곤충 등을 이용해 염료를 얻었으며 특히 자주색 염료는 귀했습니다.",
    "cue": "chime",
    "refHtml": "<a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=27&amp;verse=16\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 27:16</a>; <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=38&amp;verse=18\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 38:18–19</a>",
    "versesHtml": "<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=27&amp;verse=16\" target=\"_blank\" rel=\"noopener noreferrer\">16</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=43&amp;chapter=10&amp;verse=9\" target=\"_blank\" rel=\"noopener noreferrer\">9</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=43&amp;chapter=14&amp;verse=6\" target=\"_blank\" rel=\"noopener noreferrer\">6</a></p></details>"
  },
  "altar": {
    "name": "놋 제단(번제단)",
    "hebrew": "미즈베아흐 하올라 — 번제 헌물의 제단",
    "ref": "출애굽기 27:1–8; 출애굽기 38:1–7; 레위기 1–7장",
    "camera": {
      "pos": [
        37,
        9,
        13
      ],
      "target": [
        25,
        2,
        0
      ]
    },
    "cutaway": 0,
    "label": [
      25,
      6,
      0
    ],
    "summary": "뜰에 들어서면 처음 만나는 기구입니다. 시팀나무에 놋을 입힌 속이 빈 제단으로 제물을 태우고 피를 바르는 곳입니다.",
    "details": [
      "제단은 길이와 너비가 각각 5큐빗, 높이가 3큐빗이며 시팀나무에 놋을 입혔습니다. 네 모퉁이에는 뿔이 있고, 놋 그물망과 고리, 운반용 막대기가 있었습니다. 속이 비어 있었으며 사용 시 흙이나 돌로 채웠을 가능성이 있다는 것은 복원상의 추정입니다(출 20:24 참조).",
      "제단의 불은 계속 타야 했습니다(레 6:12–13). 아침저녁으로 어린양을 드렸으며(출 29:38–42), 태우는 헌물, 화평 헌물, 죄 헌물과 범법 헌물 등 여러 희생물이 관련되었습니다.",
      "계단 사용이 금지되어(출 20:26) 전통적인 복원에서는 흙 경사로를 사용합니다. 제단 뿔에는 피를 발랐으며(레 4:25), 성막 내부에서 향을 피울 때 쓰는 불은 이 제단에서 가져온 것으로 이해합니다."
    ],
    "dims": [
      {
        "label": "바닥 길이 × 너비",
        "c": [
          5,
          5
        ]
      },
      {
        "label": "높이",
        "c": [
          3
        ]
      }
    ],
    "materials": "놋을 입힌 시팀나무, 놋 그물망, 고리, 재를 담는 통, 삽, 대야, 고기 갈고리, 불 담는 그릇.",
    "christ": "성막 안쪽으로 나아가려면 제단을 지나야 했습니다. 히브리서 9:22과 10:10은 피 흘림과 예수 그리스도의 단 한 번의 희생을 설명합니다. 침례자 요한은 예수님을 세상의 죄를 제거하시는 하나님의 어린양으로 가리켰습니다(요 1:29).",
    "fact": "고라의 반역 이후 반역자들의 놋향로를 두들겨 펴서 제단을 덮는 판으로 만들었습니다. 이것은 경고의 표적이 되었습니다(민 16:38–40).",
    "cue": "chime",
    "refHtml": "<a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=27&amp;verse=1\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 27:1–8</a>; <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=38&amp;verse=1\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 38:1–7</a>; <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=3&amp;chapter=1&amp;verse=1\" target=\"_blank\" rel=\"noopener noreferrer\">레위기 1–7장</a>",
    "versesHtml": "<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=27&amp;verse=1\" target=\"_blank\" rel=\"noopener noreferrer\">1</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=27&amp;verse=2\" target=\"_blank\" rel=\"noopener noreferrer\">2</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=27&amp;verse=3\" target=\"_blank\" rel=\"noopener noreferrer\">3</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=27&amp;verse=4\" target=\"_blank\" rel=\"noopener noreferrer\">4</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=27&amp;verse=5\" target=\"_blank\" rel=\"noopener noreferrer\">5</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=27&amp;verse=6\" target=\"_blank\" rel=\"noopener noreferrer\">6</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=27&amp;verse=7\" target=\"_blank\" rel=\"noopener noreferrer\">7</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=27&amp;verse=8\" target=\"_blank\" rel=\"noopener noreferrer\">8</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=58&amp;chapter=9&amp;verse=22\" target=\"_blank\" rel=\"noopener noreferrer\">22</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=58&amp;chapter=10&amp;verse=10\" target=\"_blank\" rel=\"noopener noreferrer\">10</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=43&amp;chapter=1&amp;verse=29\" target=\"_blank\" rel=\"noopener noreferrer\">29</a></p></details>"
  },
  "laver": {
    "name": "놋 물두멍",
    "hebrew": "키요르 — 물두멍",
    "ref": "출애굽기 30:17–21; 출애굽기 38:8",
    "camera": {
      "pos": [
        17,
        5.5,
        7.5
      ],
      "target": [
        10,
        1.4,
        0
      ]
    },
    "cutaway": 0,
    "label": [
      10,
      4.2,
      0
    ],
    "summary": "제단과 성막 사이에 놓인 놋 물두멍으로 제사장들이 섬기기 전에 손과 발을 씻었습니다.",
    "details": [
      "제사장들은 회중의 성막에 들어가거나 제단에 가까이 가기 전에 손과 발을 씻어야 했습니다(출 30:20–21). 이것은 단순한 위생 문제가 아니라 죽음을 피하기 위한 명령이었습니다.",
      "물두멍의 치수는 성경에 기록되지 않았습니다. 놋 물두멍과 받침은 회중의 성막 문에 모여 집결한 여인들의 거울들로 만들었습니다(출 38:8). 고대에는 광택을 낸 놋을 거울로 사용했습니다.",
      "후에 솔로몬은 성전에 열두 놋 소 위에 놓인 큰 놋 바다를 만들었습니다(왕상 7:23–26)."
    ],
    "dims": [
      {
        "label": "크기",
        "text": "성경에 기록되지 않음(모델에서는 너비 약 3큐빗으로 추정)"
      }
    ],
    "materials": "여인들의 거울로 만든 놋과 놋 받침.",
    "christ": "제사장은 임직 시 온몸을 씻고(출 29:4) 섬길 때마다 손과 발을 씻었습니다. 요한복음 13:10의 말씀, 디도서 3:5의 다시 태어남의 씻음, 에베소서 5:26의 말씀에 의한 씻음과 비교하여 연구할 수 있습니다.",
    "fact": "물두멍이 여인들의 거울로 만들어졌다는 것은 성경에 기록되어 있습니다. 물에 비친 자기 모습을 보며 씻었을 것이라는 설명은 원본 저자의 묵상입니다.",
    "cue": "water",
    "refHtml": "<a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=30&amp;verse=17\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 30:17–21</a>; <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=38&amp;verse=8\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 38:8</a>",
    "versesHtml": "<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=30&amp;verse=18\" target=\"_blank\" rel=\"noopener noreferrer\">18</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=30&amp;verse=19\" target=\"_blank\" rel=\"noopener noreferrer\">19</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=30&amp;verse=20\" target=\"_blank\" rel=\"noopener noreferrer\">20</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=30&amp;verse=21\" target=\"_blank\" rel=\"noopener noreferrer\">21</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=38&amp;verse=8\" target=\"_blank\" rel=\"noopener noreferrer\">8</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=43&amp;chapter=13&amp;verse=10\" target=\"_blank\" rel=\"noopener noreferrer\">10</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=56&amp;chapter=3&amp;verse=5\" target=\"_blank\" rel=\"noopener noreferrer\">5</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=49&amp;chapter=5&amp;verse=26\" target=\"_blank\" rel=\"noopener noreferrer\">26</a></p></details>"
  },
  "priests": {
    "name": "제사장들",
    "hebrew": "코하님 — 제사장들",
    "ref": "출애굽기 28–29장; 레위기 8–9장; 민수기 3–4장",
    "camera": {
      "pos": [
        29.5,
        6.5,
        -13.5
      ],
      "target": [
        22.5,
        2.5,
        -2
      ]
    },
    "cutaway": 0,
    "label": [
      20.3,
      5.2,
      -2.6
    ],
    "summary": "아론과 그의 아들들은 제사장으로 섬겼으며 레위 지파는 성막을 운반하고 지키는 직무를 맡았습니다.",
    "details": [
      "아론은 최초의 대제사장이었으며 그의 아들들이 함께 섬겼습니다. 일반 제사장들은 아마포 옷, 띠, 모자와 속바지를 입었습니다(출 28:40–43). 맨발로 섬기는 모습은 전통적인 복원 표현입니다.",
      "대제사장은 방울과 석류로 장식된 청색 옷, 금실이 들어간 에봇, 열두 지파의 이름을 새긴 열두 보석이 있는 흉패를 착용했습니다. 관에는 ‘주께 거룩한 것’이라 새긴 순금 패가 있었습니다(출 28:36). 백성의 이름을 어깨와 가슴에 지니고 하나님 앞에 나아갔습니다.",
      "레위인들은 구름이 이동할 때 성막을 해체하여 운반하고 다시 세웠습니다(민 3–4장). 고핫 자손은 덮개를 씌운 기구를 어깨에 메었고 게르손 자손은 휘장들을, 므라리 자손은 널빤지와 기둥과 밑받침을 운반했습니다."
    ],
    "dims": [
      {
        "label": "인물 크기",
        "text": "약 4큐빗(약 1.75m), 비교용 추정치"
      }
    ],
    "materials": "고운 아마포, 청색·자주색·주홍색 실, 금실, 줄마노 및 다른 귀한 돌들.",
    "christ": "히브리서 4:14은 예수님을 위대한 대제사장으로 말씀합니다. 예수님께서는 아론과 달리 자신의 죄를 위한 희생이 필요하지 않으시며 영원히 계셔서 우리를 위해 중보하십니다(히 7:24–25). 옷의 방울과 관련된 설명은 원본의 해석이며, 성경 본문과 구별해야 합니다.",
    "fact": "대제사장은 해마다 속죄일에만 지성소에 들어갈 수 있었습니다(레 16장). 그때는 일반적인 금 장식 의복이 아니라 거룩한 아마포 의복을 입었습니다.",
    "cue": "chime",
    "refHtml": "<a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=28&amp;verse=1\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 28–29장</a>; <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=3&amp;chapter=8&amp;verse=1\" target=\"_blank\" rel=\"noopener noreferrer\">레위기 8–9장</a>; <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=3&amp;verse=1\" target=\"_blank\" rel=\"noopener noreferrer\">민수기 3–4장</a>",
    "versesHtml": "<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=28&amp;verse=36\" target=\"_blank\" rel=\"noopener noreferrer\">36</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=58&amp;chapter=4&amp;verse=14\" target=\"_blank\" rel=\"noopener noreferrer\">14</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=58&amp;chapter=7&amp;verse=24\" target=\"_blank\" rel=\"noopener noreferrer\">24</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=58&amp;chapter=7&amp;verse=25\" target=\"_blank\" rel=\"noopener noreferrer\">25</a></p></details>"
  },
  "tent": {
    "name": "성막 본체",
    "hebrew": "오헬 모에드 — 회중의 성막",
    "ref": "출애굽기 26장; 출애굽기 36:8–38; 출애굽기 35:18; 출애굽기 38:20",
    "camera": {
      "pos": [
        26,
        15,
        26
      ],
      "target": [
        -14,
        5,
        0
      ]
    },
    "cutaway": 0,
    "label": [
      -15,
      12.5,
      0
    ],
    "summary": "성막 본체는 길이 약 30큐빗, 너비와 높이 약 10큐빗으로 복원되며 성소와 지성소로 구분됩니다.",
    "details": [
      "성막은 뜰의 서쪽에 세워져 동쪽을 향했습니다. 휘장으로 두 공간이 나뉩니다. 제사장들이 섬기는 성소는 약 20×10×10큐빗, 언약궤가 있는 지성소는 약 10×10×10큐빗의 정육면체로 복원됩니다.",
      "벽은 은 밑받침 위에 세운 금을 입힌 널빤지이고 지붕은 천과 가죽으로 만든 여러 덮개로 이루어집니다. 밖에서는 길고 어두운 가죽 천막처럼 보이지만 안쪽은 금과 여러 색상의 천, 등불로 꾸며졌습니다.",
      "이 치수들은 성경에 전체 길이로 직접 명시된 것이 아니라 48개 널빤지의 치수(너비 1.5큐빗, 높이 10큐빗)와 앙장들의 크기로부터 산출한 복원값입니다. 이 모델은 평평한 지붕 형태를 채택했으나 경사진 지붕을 주장하는 견해도 있습니다.",
      "성막의 줄들과 놋 말뚝은 출애굽기 35:18과 38:20에 근거합니다. 덮개의 바깥쪽으로 당긴 줄, 말뚝의 개수와 간격, 각도 및 연결 위치는 성경에 자세히 기록되지 않았으므로 이 모형은 추정 복원입니다."
    ],
    "dims": [
      {
        "label": "길이 × 너비 × 높이",
        "c": [
          30,
          10,
          10
        ]
      },
      {
        "label": "성소",
        "c": [
          20,
          10,
          10
        ]
      },
      {
        "label": "지성소",
        "c": [
          10,
          10,
          10
        ]
      }
    ],
    "materials": "금을 입힌 시팀나무 널빤지, 은 밑받침, 아마포, 염소 털, 붉게 물들인 숫양 가죽 및 오소리 가죽 덮개.",
    "christ": "이사야 53:2은 주의 종의 외모에 관해 기록합니다. 성막 외부와 내부의 대비를 겉으로 평범해 보이나 신격의 모든 충만함이 육체로 거하시는 예수님(골 2:9)의 모형으로 읽는 것은 그리스도인들의 해석입니다.",
    "fact": "지성소는 정육면체로 복원됩니다. 요한계시록 21:16에 기록된 새 예루살렘 역시 길이, 너비, 높이가 같습니다. 두 공간의 관계를 연구할 수 있습니다.",
    "cue": "chime",
    "refHtml": "<a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=1\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 26장</a>; <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=36&amp;verse=8\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 36:8–38</a>; <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=35&amp;verse=18\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 35:18</a>; <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=38&amp;verse=20\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 38:20</a>",
    "versesHtml": "<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=23&amp;chapter=53&amp;verse=2\" target=\"_blank\" rel=\"noopener noreferrer\">2</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=51&amp;chapter=2&amp;verse=9\" target=\"_blank\" rel=\"noopener noreferrer\">9</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=66&amp;chapter=21&amp;verse=16\" target=\"_blank\" rel=\"noopener noreferrer\">16</a></p></details>"
  },
  "coverings": {
    "name": "성막의 네 겹 덮개",
    "hebrew": "예리오트 — 앙장들 / 미크세 — 덮개",
    "ref": "출애굽기 26:1–14; 출애굽기 36:8–19; 출애굽기 35:18; 출애굽기 38:20",
    "camera": {
      "pos": [
        14,
        17,
        20
      ],
      "target": [
        -14,
        6,
        0
      ]
    },
    "cutaway": 0,
    "peel": true,
    "label": [
      -15,
      12.5,
      0
    ],
    "summary": "널빤지 위에 놓인 네 겹의 구조입니다. 안쪽의 수놓은 아마 실로 짠 천, 염소 털, 붉게 물들인 숫양 가죽, 오소리 가죽 순서입니다.",
    "details": [
      "첫째 겹(가장 안쪽)은 가늘게 꼰 아마 실와 청색·자주색·주홍색 실로 만든 열 폭의 앙장입니다. 그룹들을 수놓았으며 각 폭은 28×4큐빗입니다. 다섯 폭씩 연결하여 금 걸쇠 50개로 두 부분을 이어 붙였습니다. 이 내부 앙장이 성막의 천장을 이루었습니다(출 26:1, 6).",
      "둘째 겹은 염소 털로 만든 열한 폭의 앙장입니다. 각 폭은 30×4큐빗이며 놋 걸쇠로 연결하고 여분의 폭을 앞쪽에서 접었습니다. 고대 근동의 염소 털 천은 물에 젖으면 팽창하여 비를 막는 데 유용했습니다.",
      "셋째 겹은 붉게 물들인 숫양 가죽이며, 넷째 겹은 오소리 가죽입니다(출 26:14). 마제스티 성경은 오소리 가죽으로 번역합니다. 외부 가죽의 구체적인 동물 종류에 관해서는 다른 견해도 있습니다.",
      "성막의 줄들과 놋 말뚝은 출애굽기 35:18과 38:20에 근거합니다. 덮개의 바깥쪽으로 당긴 줄, 말뚝의 개수와 간격, 각도 및 연결 위치는 성경에 자세히 기록되지 않았으므로 이 모형은 추정 복원입니다."
    ],
    "dims": [
      {
        "label": "아마 실 앙장",
        "text": "10폭, 각 28×4큐빗(연결 시 40×28)"
      },
      {
        "label": "염소 털 앙장",
        "text": "11폭, 각 30×4큐빗(연결 시 44×30)"
      },
      {
        "label": "가죽",
        "text": "크기가 기록되지 않음"
      }
    ],
    "materials": "염색한 실로 수놓은 아마 실로 짠 천, 염소 털, 붉게 물들인 숫양 가죽, 오소리 가죽, 금·놋 걸쇠.",
    "christ": "원본 해설은 내부의 영광을 고린도후서 4:7의 질그릇에 있는 보배, 5:1의 하늘에 있는 영원한 집의 말씀과 연결합니다. 이는 관련 본문을 비교한 묵상입니다.",
    "fact": "아마 실로 짠 천 앙장을 연결한 크기와 널빤지 구조에 따라 바닥의 은 밑받침 일부가 드러나는 형태로 복원했습니다. 화면의 덮개 제거 기능으로 구조를 살펴볼 수 있습니다.",
    "cue": "whoosh",
    "refHtml": "<a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=1\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 26:1–14</a>; <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=36&amp;verse=8\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 36:8–19</a>; <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=35&amp;verse=18\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 35:18</a>; <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=38&amp;verse=20\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 38:20</a>",
    "versesHtml": "<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=1\" target=\"_blank\" rel=\"noopener noreferrer\">1</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=2\" target=\"_blank\" rel=\"noopener noreferrer\">2</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=3\" target=\"_blank\" rel=\"noopener noreferrer\">3</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=4\" target=\"_blank\" rel=\"noopener noreferrer\">4</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=5\" target=\"_blank\" rel=\"noopener noreferrer\">5</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=6\" target=\"_blank\" rel=\"noopener noreferrer\">6</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=7\" target=\"_blank\" rel=\"noopener noreferrer\">7</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=8\" target=\"_blank\" rel=\"noopener noreferrer\">8</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=9\" target=\"_blank\" rel=\"noopener noreferrer\">9</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=10\" target=\"_blank\" rel=\"noopener noreferrer\">10</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=11\" target=\"_blank\" rel=\"noopener noreferrer\">11</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=12\" target=\"_blank\" rel=\"noopener noreferrer\">12</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=13\" target=\"_blank\" rel=\"noopener noreferrer\">13</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=14\" target=\"_blank\" rel=\"noopener noreferrer\">14</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=47&amp;chapter=4&amp;verse=7\" target=\"_blank\" rel=\"noopener noreferrer\">7</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=47&amp;chapter=5&amp;verse=1\" target=\"_blank\" rel=\"noopener noreferrer\">1</a></p></details>"
  },
  "boards": {
    "name": "널빤지와 가로 막대기",
    "hebrew": "케라쉼 — 널빤지들",
    "ref": "출애굽기 26:15–30; 출애굽기 36:20–34; 출애굽기 38:27",
    "camera": {
      "pos": [
        12,
        15,
        18
      ],
      "target": [
        -14,
        5,
        0
      ]
    },
    "cutaway": 1,
    "label": [
      -15,
      11,
      5
    ],
    "summary": "금을 입힌 시팀나무 널빤지 48개를 은 밑받침 위에 세우고 각 벽을 다섯 개의 가로 막대기로 연결했습니다.",
    "details": [
      "각 널빤지의 높이는 10큐빗, 너비는 1.5큐빗입니다. 아래쪽의 두 촉를 두 은 밑받침에 끼웠습니다. 남쪽과 북쪽에 각각 20개, 서쪽에 6개, 모퉁이에 2개로 총 48개의 널빤지와 96개의 은 밑받침입니다.",
      "시팀나무에 금을 입힌 다섯 막대기를 각 벽의 금 고리에 끼워 널빤지들을 고정했습니다. 가운데 막대기는 끝에서 끝까지 이었습니다(출 26:28). 레위인들은 이를 분해하여 운반하고 구름이 머무는 곳에서 다시 세웠습니다.",
      "밑받침의 은은 인구 조사 때 스무 살 이상인 남자들이 반 세겔씩 드린 속죄 돈에서 나왔습니다(출 30:11–16; 38:25–27). 원본은 이것을 성소가 백성의 속전 위에 서 있는 모습으로 해석합니다."
    ],
    "dims": [
      {
        "label": "널빤지 한 개",
        "c": [
          1.5,
          10
        ]
      },
      {
        "label": "널빤지",
        "text": "48개(20+20+6+모퉁이 2)"
      },
      {
        "label": "은 밑받침",
        "text": "96개, 각각 1달란트(약 34kg)"
      }
    ],
    "materials": "금을 입힌 시팀나무, 은 밑받침, 금 고리와 금을 입힌 막대기.",
    "christ": "널빤지은 속죄 돈으로 마련한 은 받침 위에 놓였습니다. 베드로전서 1:18–19는 은이나 금이 아니라 그리스도의 보배로운 피로 구속받았음을 기록합니다. 에베소서 2:20은 그리스도 예수님을 모퉁잇돌로 하는 기초를 설명합니다.",
    "fact": "시팀나무는 사막 환경에 적응한 아카시아 계열의 나무로 이해됩니다. 단단하고 부식에 강하며 성막에 쓰인 주요 목재였습니다.",
    "cue": "chime",
    "refHtml": "<a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=15\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 26:15–30</a>; <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=36&amp;verse=20\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 36:20–34</a>; <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=38&amp;verse=27\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 38:27</a>",
    "versesHtml": "<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=15\" target=\"_blank\" rel=\"noopener noreferrer\">15</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=16\" target=\"_blank\" rel=\"noopener noreferrer\">16</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=17\" target=\"_blank\" rel=\"noopener noreferrer\">17</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=18\" target=\"_blank\" rel=\"noopener noreferrer\">18</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=19\" target=\"_blank\" rel=\"noopener noreferrer\">19</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=20\" target=\"_blank\" rel=\"noopener noreferrer\">20</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=21\" target=\"_blank\" rel=\"noopener noreferrer\">21</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=22\" target=\"_blank\" rel=\"noopener noreferrer\">22</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=23\" target=\"_blank\" rel=\"noopener noreferrer\">23</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=24\" target=\"_blank\" rel=\"noopener noreferrer\">24</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=25\" target=\"_blank\" rel=\"noopener noreferrer\">25</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=26\" target=\"_blank\" rel=\"noopener noreferrer\">26</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=27\" target=\"_blank\" rel=\"noopener noreferrer\">27</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=28\" target=\"_blank\" rel=\"noopener noreferrer\">28</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=29\" target=\"_blank\" rel=\"noopener noreferrer\">29</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=30\" target=\"_blank\" rel=\"noopener noreferrer\">30</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=30&amp;verse=16\" target=\"_blank\" rel=\"noopener noreferrer\">16</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=60&amp;chapter=1&amp;verse=18\" target=\"_blank\" rel=\"noopener noreferrer\">18</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=60&amp;chapter=1&amp;verse=19\" target=\"_blank\" rel=\"noopener noreferrer\">19</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=49&amp;chapter=2&amp;verse=20\" target=\"_blank\" rel=\"noopener noreferrer\">20</a></p></details>"
  },
  "screen": {
    "name": "성막의 문",
    "hebrew": "마사크 — 문을 가리는 막",
    "ref": "출애굽기 26:36–37; 출애굽기 36:37–38",
    "camera": {
      "pos": [
        13,
        6.5,
        9
      ],
      "target": [
        0,
        5,
        0
      ]
    },
    "cutaway": 0,
    "label": [
      0.5,
      11,
      0
    ],
    "summary": "뜰의 문과 같은 청색·자주색·주홍색으로 장막 문에 달 현수막입니다. 금을 입힌 다섯 기둥에 걸렸습니다.",
    "details": [
      "성막 문에 달 현수막은 청색·자주색·주홍색 실과 고운 아마포로 수놓아 만들었습니다. 금 갈고리로 금을 입힌 시팀나무 기둥 다섯 개에 걸고 놋 밑받침 위에 세웠습니다. 내부 휘장과 달리 그룹 무늬가 명시되지 않습니다.",
      "금 기둥은 성막 내부의 재료와, 놋 밑받침은 뜰의 재료와 연결됩니다. 원본은 이 재료의 변화를 두 공간의 경계로 설명합니다.",
      "이 문을 지나 성소에서 섬길 수 있는 사람은 제사장들이었습니다. 저녁 무렵 출입구에서 등불의 빛을 볼 수 있었을 것이라는 것은 복원상의 추정입니다."
    ],
    "dims": [
      {
        "label": "너비 × 높이",
        "c": [
          10,
          10
        ]
      },
      {
        "label": "기둥",
        "text": "5개, 금을 입힘, 놋 밑받침"
      }
    ],
    "materials": "고운 아마포, 청색·자주색·주홍색 실, 금을 입힌 시팀나무 기둥, 금 갈고리, 놋 밑받침.",
    "christ": "구약 시대 제사장들만 들어가던 장소와 달리 히브리서 4:16은 은혜의 왕좌로 담대히 나아가라고 권합니다. 다섯 기둥을 복음서와 사도행전에 연결하는 견해도 있으나 성경 자체가 그런 관계를 명시하지는 않습니다.",
    "fact": "뜰의 문(20큐빗), 성막 문(복원상 10큐빗), 내부 휘장(복원상 10큐빗)의 세 가지 출입구에는 같은 세 가지 색상이 쓰입니다.",
    "cue": "chime",
    "refHtml": "<a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=36\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 26:36–37</a>; <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=36&amp;verse=37\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 36:37–38</a>",
    "versesHtml": "<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=36\" target=\"_blank\" rel=\"noopener noreferrer\">36</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=37\" target=\"_blank\" rel=\"noopener noreferrer\">37</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=58&amp;chapter=4&amp;verse=16\" target=\"_blank\" rel=\"noopener noreferrer\">16</a></p></details>"
  },
  "table": {
    "name": "보여 주는 빵을 놓는 상",
    "hebrew": "슐한 레헴 하파님 — 하나님 앞에 두는 빵의 상",
    "ref": "출애굽기 25:23–30; 출애굽기 37:10–16; 레위기 24:5–9",
    "camera": {
      "pos": [
        -3.6,
        5.4,
        2.4
      ],
      "target": [
        -10,
        1.3,
        -3
      ]
    },
    "cutaway": 2,
    "label": [
      -10,
      4,
      -3
    ],
    "summary": "성소의 북쪽에 있는 금을 입힌 상입니다. 열두 개의 빵을 놓았고 안식일마다 새 빵으로 바꾸었습니다.",
    "details": [
      "상은 길이 2큐빗, 너비 1큐빗, 높이 1.5큐빗입니다. 시팀나무에 금을 입혀 만들었으며 금 테두리, 손바닥 너비의 턱, 운반용 고리와 막대기가 있었습니다. 순금 접시들과 숟가락들과 덮개들과 대접들을 만들었습니다(출 25:29).",
      "고운 가루로 만든 빵 열두 개를 여섯 개씩 두 줄로 놓고 유향을 더했습니다(레 24:5–9). 안식일마다 새 빵을 두었고 이전 빵은 제사장들이 거룩한 곳에서 먹었습니다.",
      "히브리어 명칭은 하나님 앞에 두는 빵이라는 뜻으로 이해됩니다. 열두 빵과 열두 지파의 관계는 전통적 해석입니다."
    ],
    "dims": [
      {
        "label": "길이 × 너비 × 높이",
        "c": [
          2,
          1,
          1.5
        ]
      },
      {
        "label": "빵",
        "text": "12개, 여섯 개씩 두 줄"
      }
    ],
    "materials": "순금을 입힌 시팀나무, 순금 접시들, 숟가락들, 덮개들과 대접들.",
    "christ": "예수님께서는 자신을 생명의 빵이라고 말씀하셨습니다(요 6:35). 마지막 만찬에서는 빵을 자신의 몸과 연결하셨습니다(눅 22:19). 다윗은 사울을 피할 때 이 빵을 먹었으며(삼상 21:6), 예수님께서도 그 사건을 언급하셨습니다(마 12:3–4).",
    "fact": "각 빵에는 에바의 십분의 이가 사용되었습니다(레 24:5). 이를 현대 부피 단위로 환산하면 약 4.5리터라는 추정이 있으나 환산값은 달라질 수 있습니다.",
    "cue": "chime",
    "refHtml": "<a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=23\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 25:23–30</a>; <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=37&amp;verse=10\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 37:10–16</a>; <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=3&amp;chapter=24&amp;verse=5\" target=\"_blank\" rel=\"noopener noreferrer\">레위기 24:5–9</a>",
    "versesHtml": "<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=23\" target=\"_blank\" rel=\"noopener noreferrer\">23</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=24\" target=\"_blank\" rel=\"noopener noreferrer\">24</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=25\" target=\"_blank\" rel=\"noopener noreferrer\">25</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=26\" target=\"_blank\" rel=\"noopener noreferrer\">26</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=27\" target=\"_blank\" rel=\"noopener noreferrer\">27</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=28\" target=\"_blank\" rel=\"noopener noreferrer\">28</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=29\" target=\"_blank\" rel=\"noopener noreferrer\">29</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=30\" target=\"_blank\" rel=\"noopener noreferrer\">30</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=3&amp;chapter=24&amp;verse=5\" target=\"_blank\" rel=\"noopener noreferrer\">5</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=3&amp;chapter=24&amp;verse=6\" target=\"_blank\" rel=\"noopener noreferrer\">6</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=3&amp;chapter=24&amp;verse=7\" target=\"_blank\" rel=\"noopener noreferrer\">7</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=3&amp;chapter=24&amp;verse=8\" target=\"_blank\" rel=\"noopener noreferrer\">8</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=3&amp;chapter=24&amp;verse=9\" target=\"_blank\" rel=\"noopener noreferrer\">9</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=43&amp;chapter=6&amp;verse=35\" target=\"_blank\" rel=\"noopener noreferrer\">35</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=42&amp;chapter=22&amp;verse=19\" target=\"_blank\" rel=\"noopener noreferrer\">19</a></p></details>"
  },
  "menorah": {
    "name": "금 등잔대",
    "hebrew": "메노라 — 등잔대",
    "ref": "출애굽기 25:31–40; 출애굽기 27:20–21; 출애굽기 37:17–24; 민수기 8:1–4",
    "camera": {
      "pos": [
        -5,
        5,
        10
      ],
      "target": [
        -10,
        2,
        3
      ]
    },
    "cutaway": 2,
    "label": [
      -10,
      4.6,
      3
    ],
    "summary": "순금 한 달란트를 두들겨 한 덩어리로 만들었습니다. 가운데 줄기와 여섯 가지, 일곱 등잔을 갖추었습니다.",
    "details": [
      "순금 한 달란트(약 34kg)를 두들겨 받침, 줄기, 여섯 가지와 아몬드꽃 모양의 잔과 꽃 장식을 만들었습니다. 일곱 등잔에는 순수한 올리브기름을 사용하여 주 앞에서 등불을 관리했습니다(출 25:31–40; 27:20–21).",
      "등잔대는 성소 남쪽에 두어 상과 마주 보게 했습니다. 민수기 8:2은 등잔들이 등잔대 앞쪽을 비추게 하라고 기록합니다.",
      "등잔대의 높이는 성경에 기록되지 않았습니다. 유대 전통에서는 약 3큐빗으로 추정합니다. 나무와 비슷한 가지 모양을 생명나무와 연결하는 것은 해석입니다."
    ],
    "dims": [
      {
        "label": "높이",
        "text": "기록되지 않음(전통적인 추정 약 3큐빗)"
      },
      {
        "label": "무게",
        "text": "순금 1달란트, 약 34kg"
      },
      {
        "label": "등잔",
        "text": "7개"
      }
    ],
    "materials": "두들겨 만든 순금, 찧어서 얻은 순수한 올리브기름.",
    "christ": "예수님께서는 자신이 세상의 빛이라고 말씀하셨습니다(요 8:12). 요한계시록 1:12–20의 일곱 금 등잔대는 일곱 교회입니다. 스가랴 4:6은 힘이나 능력이 아니라 주의 영에 관한 말씀을 전합니다.",
    "fact": "이스라엘에서는 아몬드나무가 비교적 이른 시기에 꽃을 피웁니다. 아론의 싹 난 막대기에도 아몬드가 열렸습니다(민 17:8).",
    "cue": "chime",
    "refHtml": "<a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=31\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 25:31–40</a>; <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=27&amp;verse=20\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 27:20–21</a>; <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=37&amp;verse=17\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 37:17–24</a>; <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=8&amp;verse=1\" target=\"_blank\" rel=\"noopener noreferrer\">민수기 8:1–4</a>",
    "versesHtml": "<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=31\" target=\"_blank\" rel=\"noopener noreferrer\">31</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=32\" target=\"_blank\" rel=\"noopener noreferrer\">32</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=33\" target=\"_blank\" rel=\"noopener noreferrer\">33</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=34\" target=\"_blank\" rel=\"noopener noreferrer\">34</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=35\" target=\"_blank\" rel=\"noopener noreferrer\">35</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=36\" target=\"_blank\" rel=\"noopener noreferrer\">36</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=37\" target=\"_blank\" rel=\"noopener noreferrer\">37</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=38\" target=\"_blank\" rel=\"noopener noreferrer\">38</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=39\" target=\"_blank\" rel=\"noopener noreferrer\">39</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=40\" target=\"_blank\" rel=\"noopener noreferrer\">40</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=27&amp;verse=20\" target=\"_blank\" rel=\"noopener noreferrer\">20</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=27&amp;verse=21\" target=\"_blank\" rel=\"noopener noreferrer\">21</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=43&amp;chapter=8&amp;verse=12\" target=\"_blank\" rel=\"noopener noreferrer\">12</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=38&amp;chapter=4&amp;verse=6\" target=\"_blank\" rel=\"noopener noreferrer\">6</a></p></details>"
  },
  "incense": {
    "name": "향을 피울 제단",
    "hebrew": "미즈베아흐 하케토레트 — 향을 위한 제단",
    "ref": "출애굽기 30:1–10; 출애굽기 30:34–38; 출애굽기 37:25–29; 레위기 16:12–13",
    "camera": {
      "pos": [
        -13.5,
        5,
        8.5
      ],
      "target": [
        -18.6,
        1.6,
        0
      ]
    },
    "cutaway": 2,
    "label": [
      -18.6,
      4.4,
      0
    ],
    "summary": "휘장 바로 앞에 있는 작은 금 제단으로, 아침과 저녁에 향을 태우는 곳입니다.",
    "details": [
      "길이와 너비가 각각 1큐빗이고 높이가 2큐빗입니다. 금을 입힌 시팀나무로 만들어 네 뿔, 금 테두리, 운반용 고리와 막대기를 갖추었습니다. 증언궤 앞의 휘장 앞쪽에 두었습니다(출 30:6).",
      "향은 소합향, 나감향, 풍자향과 순수한 유향을 각각 같은 무게로 섞어 만들었습니다(출 30:34–38). 다른 용도로 사용하는 것이 금지되었습니다. 원본은 바깥의 희생 제단에서 가져온 불로 성막 안쪽의 향을 피우는 관계를 설명합니다.",
      "속죄일에는 향 제단의 뿔 위에 피로 속죄했습니다(출 30:10). 대제사장은 불을 담은 향로와 향을 가지고 휘장 안으로 들어가 향의 구름이 긍휼의 자리를 덮게 했습니다(레 16:12–13)."
    ],
    "dims": [
      {
        "label": "바닥 길이 × 너비",
        "c": [
          1,
          1
        ]
      },
      {
        "label": "높이",
        "c": [
          2
        ]
      }
    ],
    "materials": "순금을 입힌 시팀나무, 소합향, 나감향, 풍자향, 순수한 유향.",
    "christ": "시편 141:2과 요한계시록 5:8, 8:3–4은 향과 기도의 관계를 보여 줍니다. 히브리서 7:25은 그리스도의 중보를 기록하며 고린도후서 2:15은 그리스도의 향기에 관해 설명합니다.",
    "fact": "침례자 요한의 아버지 사가랴가 성전에서 향을 피우고 있을 때 천사 가브리엘이 나타났습니다(눅 1:8–11).",
    "cue": "chime",
    "refHtml": "<a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=30&amp;verse=1\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 30:1–10</a>; <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=30&amp;verse=34\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 30:34–38</a>; <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=37&amp;verse=25\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 37:25–29</a>; <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=3&amp;chapter=16&amp;verse=12\" target=\"_blank\" rel=\"noopener noreferrer\">레위기 16:12–13</a>",
    "versesHtml": "<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=30&amp;verse=1\" target=\"_blank\" rel=\"noopener noreferrer\">1</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=30&amp;verse=2\" target=\"_blank\" rel=\"noopener noreferrer\">2</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=30&amp;verse=3\" target=\"_blank\" rel=\"noopener noreferrer\">3</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=30&amp;verse=4\" target=\"_blank\" rel=\"noopener noreferrer\">4</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=30&amp;verse=5\" target=\"_blank\" rel=\"noopener noreferrer\">5</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=30&amp;verse=6\" target=\"_blank\" rel=\"noopener noreferrer\">6</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=30&amp;verse=7\" target=\"_blank\" rel=\"noopener noreferrer\">7</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=30&amp;verse=8\" target=\"_blank\" rel=\"noopener noreferrer\">8</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=30&amp;verse=9\" target=\"_blank\" rel=\"noopener noreferrer\">9</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=30&amp;verse=10\" target=\"_blank\" rel=\"noopener noreferrer\">10</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=30&amp;verse=34\" target=\"_blank\" rel=\"noopener noreferrer\">34</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=30&amp;verse=35\" target=\"_blank\" rel=\"noopener noreferrer\">35</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=30&amp;verse=36\" target=\"_blank\" rel=\"noopener noreferrer\">36</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=30&amp;verse=37\" target=\"_blank\" rel=\"noopener noreferrer\">37</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=30&amp;verse=38\" target=\"_blank\" rel=\"noopener noreferrer\">38</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=19&amp;chapter=141&amp;verse=2\" target=\"_blank\" rel=\"noopener noreferrer\">2</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=66&amp;chapter=5&amp;verse=8\" target=\"_blank\" rel=\"noopener noreferrer\">8</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=66&amp;chapter=8&amp;verse=3\" target=\"_blank\" rel=\"noopener noreferrer\">3</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=66&amp;chapter=8&amp;verse=4\" target=\"_blank\" rel=\"noopener noreferrer\">4</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=58&amp;chapter=7&amp;verse=25\" target=\"_blank\" rel=\"noopener noreferrer\">25</a></p></details>"
  },
  "veil": {
    "name": "휘장",
    "hebrew": "파로케트 — 구분하는 휘장",
    "ref": "출애굽기 26:31–35; 출애굽기 36:35–36; 레위기 16:2",
    "camera": {
      "pos": [
        -9,
        7.5,
        12.5
      ],
      "target": [
        -20,
        5,
        0
      ]
    },
    "cutaway": 2,
    "label": [
      -20,
      11,
      0
    ],
    "summary": "청색·자주색·주홍색 실과 고운 아마포로 만들고 그룹들을 수놓았습니다. 금을 입힌 네 기둥에 걸려 성소와 지성소를 구분합니다.",
    "details": [
      "안쪽 천장 앙장과 같은 재료로 만들며 그룹들이 수놓여 있습니다. 금을 입힌 시팀나무 기둥 네 개, 은 밑받침과 금 갈고리로 구성됩니다. 천장 두 부분을 연결하는 걸쇠 아래에 걸도록 명령하셨습니다(출 26:31–33).",
      "창세기 3:24의 그룹들은 에덴의 생명나무에 이르는 길을 지켰습니다. 원본 해설은 휘장의 그룹들과 하나님께 나아가는 제한된 길을 연결하여 설명합니다.",
      "대제사장은 해마다 속죄일에 피와 향을 가지고 휘장 안으로 들어갔습니다(레 16:2, 13; 히 9:7)."
    ],
    "dims": [
      {
        "label": "너비 × 높이",
        "c": [
          10,
          10
        ]
      },
      {
        "label": "기둥",
        "text": "4개, 금을 입힘, 은 밑받침"
      }
    ],
    "materials": "청색·자주색·주홍색 실, 가늘게 꼰 아마 실, 그룹 자수, 금을 입힌 시팀나무 기둥, 은 밑받침.",
    "christ": "히브리서 10:19–20은 예수님의 피를 힘입어 거룩한 곳에 들어가는 새롭고 살아 있는 길과, 그분께서 자기 육체인 휘장을 통해 거룩히 구분하신 길을 말씀합니다. 예수님께서 죽으실 때 성전의 휘장이 위에서 아래로 찢어졌습니다(마 27:51). 마지막 관람 단계에서 이 장면을 볼 수 있습니다.",
    "fact": "후대 성전의 휘장이 손바닥 너비만큼 두껍고 많은 제사장들이 필요했다는 전승이 있지만 성경에 명시된 사실은 아닙니다. 마태복음은 위에서 아래로 찢어진 사실을 기록합니다.",
    "cue": "chime",
    "refHtml": "<a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=31\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 26:31–35</a>; <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=36&amp;verse=35\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 36:35–36</a>; <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=3&amp;chapter=16&amp;verse=2\" target=\"_blank\" rel=\"noopener noreferrer\">레위기 16:2</a>",
    "versesHtml": "<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=31\" target=\"_blank\" rel=\"noopener noreferrer\">31</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=32\" target=\"_blank\" rel=\"noopener noreferrer\">32</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=33\" target=\"_blank\" rel=\"noopener noreferrer\">33</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=34\" target=\"_blank\" rel=\"noopener noreferrer\">34</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=26&amp;verse=35\" target=\"_blank\" rel=\"noopener noreferrer\">35</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=3&amp;chapter=16&amp;verse=2\" target=\"_blank\" rel=\"noopener noreferrer\">2</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=3&amp;chapter=16&amp;verse=13\" target=\"_blank\" rel=\"noopener noreferrer\">13</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=58&amp;chapter=10&amp;verse=19\" target=\"_blank\" rel=\"noopener noreferrer\">19</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=58&amp;chapter=10&amp;verse=20\" target=\"_blank\" rel=\"noopener noreferrer\">20</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=40&amp;chapter=27&amp;verse=51\" target=\"_blank\" rel=\"noopener noreferrer\">51</a></p></details>"
  },
  "ark": {
    "name": "언약궤와 긍휼의 자리",
    "hebrew": "아론 하베리트 — 언약궤 / 카포레트 — 긍휼의 자리",
    "ref": "출애굽기 25:10–22; 출애굽기 37:1–9; 레위기 16:14–15; 히브리서 9:4–5",
    "camera": {
      "pos": [
        -20.5,
        5.2,
        7.5
      ],
      "target": [
        -25,
        1.9,
        0
      ]
    },
    "cutaway": 2,
    "label": [
      -25,
      4.8,
      0
    ],
    "summary": "언약의 돌판들을 보관한 금을 입힌 궤입니다. 위에는 긍휼의 자리와 두 그룹이 있으며 하나님께서 그곳에서 모세를 만나겠다고 말씀하셨습니다(출 25:22).",
    "details": [
      "언약궤는 시팀나무로 만든 길이 2.5큐빗, 너비와 높이 1.5큐빗의 궤입니다. 안팎에 순금을 입히고 금 테두리와 네 금 고리를 두었으며 운반용 막대기를 빼지 않도록 했습니다. 언약의 돌판을 궤 안에 넣었습니다(출 25:16; 40:20). 히브리서 9:4은 만나를 담은 금항아리와 아론의 싹 난 막대기 및 언약의 돌판들도 기록합니다(출 16:33–34; 민 17:10 참조).",
      "위의 긍휼의 자리는 순금으로 만들어졌으며 양끝에서 두들겨 만든 두 금 그룹이 서로 마주 보고 날개로 덮었습니다. 하나님께서는 긍휼의 자리 위 두 그룹 사이에서 모세를 만나 말씀하시겠다고 하셨습니다(출 25:22).",
      "언약궤는 출애굽기 25장에서 처음 설명되는 기구입니다. 속죄일에는 대제사장이 긍휼의 자리 위와 그 앞에 피를 뿌렸습니다(레 16:14–15). 역대기상 28:2과 시편 99:1도 관련하여 살펴볼 수 있습니다."
    ],
    "dims": [
      {
        "label": "길이 × 너비 × 높이",
        "c": [
          2.5,
          1.5,
          1.5
        ]
      },
      {
        "label": "지성소",
        "text": "약 10큐빗 정육면체로 복원"
      }
    ],
    "materials": "안팎에 순금을 입힌 시팀나무, 두들겨 만든 순금 긍휼의 자리와 그룹들.",
    "christ": "로마서 3:25은 예수 그리스도와 그분의 피를 통한 화해 헌물에 관한 말씀입니다. 긍휼의 자리와 그리스도의 사역은 히브리서 9장과 함께 연구할 수 있습니다. 요한복음 20:12의 두 천사를 두 그룹과 연결하는 원본 저자의 해석은 성경이 직접 밝힌 예표는 아닙니다.",
    "fact": "언약궤는 요르단을 건넜고(수 3장), 여리고를 돌았으며(수 6장), 블레셋 사람들에게 빼앗겼다가 돌아왔습니다(삼상 4–6장). 다윗이 예루살렘으로 옮겼고(삼하 6장), 솔로몬 성전에 놓았습니다(왕상 8장). 이후 언약궤의 행방은 확실히 알려져 있지 않습니다.",
    "cue": "sacred",
    "refHtml": "<a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=10\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 25:10–22</a>; <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=37&amp;verse=1\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 37:1–9</a>; <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=3&amp;chapter=16&amp;verse=14\" target=\"_blank\" rel=\"noopener noreferrer\">레위기 16:14–15</a>; <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=58&amp;chapter=9&amp;verse=4\" target=\"_blank\" rel=\"noopener noreferrer\">히브리서 9:4–5</a>",
    "versesHtml": "<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=10\" target=\"_blank\" rel=\"noopener noreferrer\">10</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=11\" target=\"_blank\" rel=\"noopener noreferrer\">11</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=12\" target=\"_blank\" rel=\"noopener noreferrer\">12</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=13\" target=\"_blank\" rel=\"noopener noreferrer\">13</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=14\" target=\"_blank\" rel=\"noopener noreferrer\">14</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=15\" target=\"_blank\" rel=\"noopener noreferrer\">15</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=16\" target=\"_blank\" rel=\"noopener noreferrer\">16</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=17\" target=\"_blank\" rel=\"noopener noreferrer\">17</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=18\" target=\"_blank\" rel=\"noopener noreferrer\">18</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=19\" target=\"_blank\" rel=\"noopener noreferrer\">19</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=20\" target=\"_blank\" rel=\"noopener noreferrer\">20</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=21\" target=\"_blank\" rel=\"noopener noreferrer\">21</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=25&amp;verse=22\" target=\"_blank\" rel=\"noopener noreferrer\">22</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=16&amp;verse=33\" target=\"_blank\" rel=\"noopener noreferrer\">33</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=16&amp;verse=34\" target=\"_blank\" rel=\"noopener noreferrer\">34</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=17&amp;verse=10\" target=\"_blank\" rel=\"noopener noreferrer\">10</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=58&amp;chapter=9&amp;verse=4\" target=\"_blank\" rel=\"noopener noreferrer\">4</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=58&amp;chapter=9&amp;verse=5\" target=\"_blank\" rel=\"noopener noreferrer\">5</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=45&amp;chapter=3&amp;verse=25\" target=\"_blank\" rel=\"noopener noreferrer\">25</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=43&amp;chapter=20&amp;verse=12\" target=\"_blank\" rel=\"noopener noreferrer\">12</a></p></details>"
  },
  "cloud": {
    "name": "구름기둥",
    "hebrew": "카보드 — 영광",
    "ref": "출애굽기 40:34–38; 민수기 9:15–23; 레위기 16:2",
    "camera": {
      "pos": [
        22,
        32,
        42
      ],
      "target": [
        -25,
        14,
        0
      ]
    },
    "cutaway": 0,
    "label": [
      -25,
      30,
      0
    ],
    "summary": "성막이 완성되었을 때 구름이 덮고 주의 영광이 충만했습니다. 낮에는 구름, 밤에는 불이 보였습니다.",
    "details": [
      "출애굽기 40:34–35은 구름이 회중의 성막을 덮고 주의 영광이 성막을 채워 모세가 들어갈 수 없었다고 기록합니다. 이스라엘이 이집트에서 나올 때 그들을 인도하셨던 하나님께서 진영 가운데 성막에 영광을 드러내셨습니다.",
      "낮에는 구름, 밤에는 불이 이스라엘 온 집의 눈앞에 있었습니다(출 40:38). 구름이 떠오르면 이스라엘은 이동하고 구름이 머물면 그곳에 진을 쳤습니다(민 9:15–23).",
      "낮과 밤 전환 버튼을 눌러 구름에서 불기둥으로 바뀌는 모형을 볼 수 있습니다."
    ],
    "dims": [],
    "materials": "",
    "christ": "변형산에서는 빛나는 구름이 덮었고 하늘에서 예수님에 관한 음성이 들렸습니다(마 17:5). 예수님의 승천에는 구름이 등장하며(행 1:9), 다시 오실 때에도 구름과 함께 오실 것이 기록됩니다(계 1:7). 누가복음 1:35의 성령님의 역사와 연결하는 설명은 원본의 묵상입니다.",
    "fact": "에스겔은 예루살렘이 멸망하기 전 주의 영광이 떠나는 모습을 보았습니다(겔 10–11장). 에스겔 48:35은 장차 성읍에 주께서 계실 것임을 나타내는 이름을 기록합니다.",
    "cue": "sacred",
    "refHtml": "<a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=40&amp;verse=34\" target=\"_blank\" rel=\"noopener noreferrer\">출애굽기 40:34–38</a>; <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=9&amp;verse=15\" target=\"_blank\" rel=\"noopener noreferrer\">민수기 9:15–23</a>; <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=3&amp;chapter=16&amp;verse=2\" target=\"_blank\" rel=\"noopener noreferrer\">레위기 16:2</a>",
    "versesHtml": "<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=40&amp;verse=34\" target=\"_blank\" rel=\"noopener noreferrer\">34</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=40&amp;verse=35\" target=\"_blank\" rel=\"noopener noreferrer\">35</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=40&amp;verse=36\" target=\"_blank\" rel=\"noopener noreferrer\">36</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=40&amp;verse=37\" target=\"_blank\" rel=\"noopener noreferrer\">37</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=2&amp;chapter=40&amp;verse=38\" target=\"_blank\" rel=\"noopener noreferrer\">38</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=40&amp;chapter=17&amp;verse=5\" target=\"_blank\" rel=\"noopener noreferrer\">5</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=66&amp;chapter=1&amp;verse=7\" target=\"_blank\" rel=\"noopener noreferrer\">7</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=26&amp;chapter=48&amp;verse=35\" target=\"_blank\" rel=\"noopener noreferrer\">35</a></p></details>"
  },
  "veil-torn": {
    "name": "찢어진 휘장",
    "hebrew": "마지막 관람 단계",
    "ref": "마태복음 27:50–51; 히브리서 10:19–22",
    "camera": {
      "pos": [
        -9.5,
        6,
        6.5
      ],
      "target": [
        -20,
        4.5,
        0
      ]
    },
    "cutaway": 2,
    "tear": true,
    "label": null,
    "summary": "예수님께서 십자가에서 죽으셨을 때 성전의 휘장이 위에서 아래로 둘로 찢어졌습니다(마 27:50–51).",
    "details": [
      "구약의 휘장은 지성소로 들어가는 길을 구분했습니다. 예수님께서 죽으셨을 때 헤롯 성전의 휘장이 위에서 아래로 찢어졌습니다. 이 모델은 그 사건을 성막 휘장 모형으로 표현합니다.",
      "히브리서 10:19–22은 예수님의 피를 힘입어 거룩한 곳에 들어가며 그분께서 열어 놓으신 새롭고 살아 있는 길로 참된 마음과 충만한 믿음으로 나아가라고 말씀합니다.",
      "문, 제단과 희생물, 씻는 물, 빵, 빛, 향과 긍휼의 자리 등의 기구를 앞서 살펴보았습니다. 히브리서와 다른 관련 성경 말씀을 통해 그리스도의 사역을 연구할 수 있습니다(계 21:3)."
    ],
    "dims": [],
    "materials": "",
    "christ": "안내 관람이 끝났습니다. 자유롭게 기구를 선택하고 낮과 밤을 전환하거나 성막 덮개를 제거해 보십시오. 다른 단계로 이동하면 휘장이 원래 모습으로 돌아옵니다.",
    "fact": "예수님께서 십자가에서 죽으실 때 찢어진 휘장은 모세의 성막이 아니라 당시의 예루살렘 성전에 있던 휘장입니다. 화면은 성막을 이용한 설명용 재현입니다.",
    "cue": "tear",
    "refHtml": "<a href=\"https://phgbc.kr/study/?source=majesty&amp;book=40&amp;chapter=27&amp;verse=50\" target=\"_blank\" rel=\"noopener noreferrer\">마태복음 27:50–51</a>; <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=58&amp;chapter=10&amp;verse=19\" target=\"_blank\" rel=\"noopener noreferrer\">히브리서 10:19–22</a>",
    "versesHtml": "<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=40&amp;chapter=27&amp;verse=50\" target=\"_blank\" rel=\"noopener noreferrer\">50</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=40&amp;chapter=27&amp;verse=51\" target=\"_blank\" rel=\"noopener noreferrer\">51</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=58&amp;chapter=10&amp;verse=19\" target=\"_blank\" rel=\"noopener noreferrer\">19</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=58&amp;chapter=10&amp;verse=20\" target=\"_blank\" rel=\"noopener noreferrer\">20</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=58&amp;chapter=10&amp;verse=21\" target=\"_blank\" rel=\"noopener noreferrer\">21</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=58&amp;chapter=10&amp;verse=22\" target=\"_blank\" rel=\"noopener noreferrer\">22</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=66&amp;chapter=21&amp;verse=3\" target=\"_blank\" rel=\"noopener noreferrer\">3</a></p></details>"
  }
};
TAB.HELP = [
  [
    "마우스 드래그",
    "시점 회전"
  ],
  [
    "휠 / 두 손가락 오므리기",
    "확대·축소"
  ],
  [
    "오른쪽 버튼 드래그 / 두 손가락 이동",
    "화면 이동"
  ],
  [
    "기구 선택",
    "기구 가까이 이동하고 설명 보기"
  ],
  [
    "← →",
    "이전 / 다음 관람 단계"
  ],
  [
    "스페이스바",
    "안내 관람 재생 / 일시정지"
  ],
  [
    "N",
    "낮 / 밤 전환"
  ],
  [
    "C",
    "전체 / 골격 / 내부 보기 전환"
  ],
  [
    "L",
    "기구 이름 표시 / 숨기기"
  ],
  [
    "M",
    "소리 켜기 / 끄기"
  ],
  [
    "Esc",
    "설명 창 닫기"
  ]
];


/* Local study: Numbers 2–3. Representative camps; exact number of tents unknown. */
TAB.CAMP_ZONES = [{"id":"camp-judah","dir":"east","kind":"tribe","dx":1,"dz":0,"count":74,"population":74600,"across":0,"radial":133,"cols":6,"pitch":9.5},{"id":"camp-issachar","dir":"east","kind":"tribe","dx":1,"dz":0,"count":54,"population":54400,"across":-66,"radial":133,"cols":6,"pitch":9.5},{"id":"camp-zebulun","dir":"east","kind":"tribe","dx":1,"dz":0,"count":57,"population":57400,"across":66,"radial":133,"cols":6,"pitch":9.5},{"id":"camp-moses-aaron","dir":"east","kind":"inner","dx":1,"dz":0,"count":10,"across":0,"radial":73,"cols":5,"pitch":10},{"id":"camp-reuben","dir":"south","kind":"tribe","dx":0,"dz":1,"count":46,"population":46500,"across":0,"radial":133,"cols":6,"pitch":9.5},{"id":"camp-simeon","dir":"south","kind":"tribe","dx":0,"dz":1,"count":59,"population":59300,"across":-66,"radial":133,"cols":6,"pitch":9.5},{"id":"camp-gad","dir":"south","kind":"tribe","dx":0,"dz":1,"count":46,"population":45650,"across":66,"radial":133,"cols":6,"pitch":9.5},{"id":"camp-kohath","dir":"south","kind":"inner","dx":0,"dz":1,"count":10,"across":0,"radial":43,"cols":5,"pitch":10},{"id":"camp-ephraim","dir":"west","kind":"tribe","dx":-1,"dz":0,"count":40,"population":40500,"across":0,"radial":133,"cols":6,"pitch":9.5},{"id":"camp-manasseh","dir":"west","kind":"tribe","dx":-1,"dz":0,"count":32,"population":32200,"across":-66,"radial":133,"cols":6,"pitch":9.5},{"id":"camp-benjamin","dir":"west","kind":"tribe","dx":-1,"dz":0,"count":35,"population":35400,"across":66,"radial":133,"cols":6,"pitch":9.5},{"id":"camp-gershon","dir":"west","kind":"inner","dx":-1,"dz":0,"count":10,"across":0,"radial":73,"cols":5,"pitch":10},{"id":"camp-dan","dir":"north","kind":"tribe","dx":0,"dz":-1,"count":63,"population":62700,"across":0,"radial":133,"cols":6,"pitch":9.5},{"id":"camp-asher","dir":"north","kind":"tribe","dx":0,"dz":-1,"count":41,"population":41500,"across":-66,"radial":133,"cols":6,"pitch":9.5},{"id":"camp-naphtali","dir":"north","kind":"tribe","dx":0,"dz":-1,"count":53,"population":53400,"across":66,"radial":133,"cols":6,"pitch":9.5},{"id":"camp-merari","dir":"north","kind":"inner","dx":0,"dz":-1,"count":10,"across":0,"radial":43,"cols":5,"pitch":10}];
Object.assign(TAB.ELEMENTS, {"camp-east":{"name":"동쪽 · 유다 진영","campShort":"동쪽 · 유다 진영","campKind":"direction","campDir":"east","camera":{"pos":[165,285,35],"target":[165,0,0]},"cutaway":0,"label":[289,5,0],"summary":"동쪽 바깥 진영에는 유다·잇사갈·스불론 지파가 진을 쳤습니다. 군대로 계수된 인원은 186,400명입니다.","details":["이 모형은 인원 비율을 반영해 바깥 진영의 185개 천막을 세 지파 구역으로 나누었습니다.","성막에 가까운 동쪽에는 모세와 아론과 그의 아들들의 진영이 배치됩니다(민수기 3:38)."],"fact":"천막의 수와 크기, 배치 간격, 진영 내부의 정확한 좌우 순서는 성경에 기록되어 있지 않습니다. 이 모형의 천막은 계수된 군대 인원 비율을 반영한 축소 표현이며 실제 천막 수가 아닙니다.","ref":"민수기 2:3–9; 민수기 3:38","refHtml":"<a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=3\">민수기 2:3–9</a>; <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=3&amp;verse=38\">민수기 3:38</a>","versesHtml":"<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=3\" target=\"_blank\" rel=\"noopener noreferrer\">3</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=4\" target=\"_blank\" rel=\"noopener noreferrer\">4</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=5\" target=\"_blank\" rel=\"noopener noreferrer\">5</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=6\" target=\"_blank\" rel=\"noopener noreferrer\">6</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=7\" target=\"_blank\" rel=\"noopener noreferrer\">7</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=8\" target=\"_blank\" rel=\"noopener noreferrer\">8</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=9\" target=\"_blank\" rel=\"noopener noreferrer\">9</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=3&amp;verse=38\" target=\"_blank\" rel=\"noopener noreferrer\">38</a></p></details>","campNav":["camp-overview","camp-judah","camp-issachar","camp-zebulun","camp-moses-aaron"],"cue":"chime"},"camp-judah":{"name":"유다 지파 · 동쪽","campShort":"유다","campKind":"tribe","campDir":"east","camera":{"pos":[190.0,110,18.0],"target":[190.0,0,0.0]},"cutaway":0,"label":[190.0,5.5,0.0],"summary":"유다 지파는 동쪽의 유다 진영에 속하며 군대로 계수된 인원은 74,600명입니다.","details":["인원수 비율에 따라 이 모형에서는 74개 천막으로 나타냈습니다. 지파의 구역은 방향과 규모를 이해하기 위한 추정 배치입니다."],"fact":"천막의 수와 크기, 배치 간격, 진영 내부의 정확한 좌우 순서는 성경에 기록되어 있지 않습니다. 이 모형의 천막은 계수된 군대 인원 비율을 반영한 축소 표현이며 실제 천막 수가 아닙니다.","ref":"민수기 2:3–4","refHtml":"<a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=3\">민수기 2:3–4</a>","versesHtml":"<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=3\" target=\"_blank\" rel=\"noopener noreferrer\">3</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=4\" target=\"_blank\" rel=\"noopener noreferrer\">4</a></p></details>","campNav":["camp-overview","camp-east","camp-issachar","camp-zebulun","camp-moses-aaron"],"cue":"chime"},"camp-issachar":{"name":"잇사갈 지파 · 동쪽","campShort":"잇사갈","campKind":"tribe","campDir":"east","camera":{"pos":[171.0,110,-48.0],"target":[171.0,0,-66.0]},"cutaway":0,"label":[171.0,5.5,-66.0],"summary":"잇사갈 지파는 동쪽의 유다 진영에 속하며 군대로 계수된 인원은 54,400명입니다.","details":["인원수 비율에 따라 이 모형에서는 54개 천막으로 나타냈습니다. 지파의 구역은 방향과 규모를 이해하기 위한 추정 배치입니다."],"fact":"천막의 수와 크기, 배치 간격, 진영 내부의 정확한 좌우 순서는 성경에 기록되어 있지 않습니다. 이 모형의 천막은 계수된 군대 인원 비율을 반영한 축소 표현이며 실제 천막 수가 아닙니다.","ref":"민수기 2:5–6","refHtml":"<a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=5\">민수기 2:5–6</a>","versesHtml":"<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=5\" target=\"_blank\" rel=\"noopener noreferrer\">5</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=6\" target=\"_blank\" rel=\"noopener noreferrer\">6</a></p></details>","campNav":["camp-overview","camp-east","camp-judah","camp-zebulun","camp-moses-aaron"],"cue":"chime"},"camp-zebulun":{"name":"스불론 지파 · 동쪽","campShort":"스불론","campKind":"tribe","campDir":"east","camera":{"pos":[175.75,110,84.0],"target":[175.75,0,66.0]},"cutaway":0,"label":[175.75,5.5,66.0],"summary":"스불론 지파는 동쪽의 유다 진영에 속하며 군대로 계수된 인원은 57,400명입니다.","details":["인원수 비율에 따라 이 모형에서는 57개 천막으로 나타냈습니다. 지파의 구역은 방향과 규모를 이해하기 위한 추정 배치입니다."],"fact":"천막의 수와 크기, 배치 간격, 진영 내부의 정확한 좌우 순서는 성경에 기록되어 있지 않습니다. 이 모형의 천막은 계수된 군대 인원 비율을 반영한 축소 표현이며 실제 천막 수가 아닙니다.","ref":"민수기 2:7–8","refHtml":"<a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=7\">민수기 2:7–8</a>","versesHtml":"<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=7\" target=\"_blank\" rel=\"noopener noreferrer\">7</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=8\" target=\"_blank\" rel=\"noopener noreferrer\">8</a></p></details>","campNav":["camp-overview","camp-east","camp-judah","camp-issachar","camp-moses-aaron"],"cue":"chime"},"camp-moses-aaron":{"name":"모세와 아론과 그의 아들들 · 동쪽","campShort":"모세·아론","campKind":"inner","campDir":"east","camera":{"pos":[79,85,22],"target":[79,0,0]},"cutaway":0,"label":[79,5,0],"summary":"민수기 3:38은 성막 가까운 동쪽에 모세와 아론과 그의 아들들이 진을 치도록 기록합니다.","details":["이 가까운 진영은 바깥 12지파의 군대 인원 비율과 별개로 구분했습니다. 모형의 천막 10개는 위치를 알아보기 위한 상징적 표현입니다."],"fact":"천막의 수와 크기, 배치 간격, 진영 내부의 정확한 좌우 순서는 성경에 기록되어 있지 않습니다. 이 모형의 천막은 계수된 군대 인원 비율을 반영한 축소 표현이며 실제 천막 수가 아닙니다.","ref":"민수기 3:38","refHtml":"<a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=3&amp;verse=38\">민수기 3:38</a>","versesHtml":"<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=3&amp;verse=38\" target=\"_blank\" rel=\"noopener noreferrer\">38</a></p></details>","campNav":["camp-overview","camp-east","camp-judah","camp-issachar","camp-zebulun"],"cue":"chime"},"camp-south":{"name":"남쪽 · 르우벤 진영","campShort":"남쪽 · 르우벤 진영","campKind":"direction","campDir":"south","camera":{"pos":[0,285,200],"target":[0,0,165]},"cutaway":0,"label":[0,5,289],"summary":"남쪽 바깥 진영에는 르우벤·시므온·갓 지파가 진을 쳤습니다. 군대로 계수된 인원은 151,450명입니다.","details":["이 모형은 인원 비율을 반영해 바깥 진영의 151개 천막을 세 지파 구역으로 나누었습니다.","성막에 가까운 남쪽에는 고핫 족속의 진영이 배치됩니다(민수기 3:29)."],"fact":"천막의 수와 크기, 배치 간격, 진영 내부의 정확한 좌우 순서는 성경에 기록되어 있지 않습니다. 이 모형의 천막은 계수된 군대 인원 비율을 반영한 축소 표현이며 실제 천막 수가 아닙니다.","ref":"민수기 2:10–16; 민수기 3:29","refHtml":"<a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=10\">민수기 2:10–16</a>; <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=3&amp;verse=29\">민수기 3:29</a>","versesHtml":"<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=10\" target=\"_blank\" rel=\"noopener noreferrer\">10</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=11\" target=\"_blank\" rel=\"noopener noreferrer\">11</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=12\" target=\"_blank\" rel=\"noopener noreferrer\">12</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=13\" target=\"_blank\" rel=\"noopener noreferrer\">13</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=14\" target=\"_blank\" rel=\"noopener noreferrer\">14</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=15\" target=\"_blank\" rel=\"noopener noreferrer\">15</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=16\" target=\"_blank\" rel=\"noopener noreferrer\">16</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=3&amp;verse=29\" target=\"_blank\" rel=\"noopener noreferrer\">29</a></p></details>","campNav":["camp-overview","camp-reuben","camp-simeon","camp-gad","camp-kohath"],"cue":"chime"},"camp-reuben":{"name":"르우벤 지파 · 남쪽","campShort":"르우벤","campKind":"tribe","campDir":"south","camera":{"pos":[0.0,110,184.25],"target":[0.0,0,166.25]},"cutaway":0,"label":[0.0,5.5,166.25],"summary":"르우벤 지파는 남쪽의 르우벤 진영에 속하며 군대로 계수된 인원은 46,500명입니다.","details":["인원수 비율에 따라 이 모형에서는 46개 천막으로 나타냈습니다. 지파의 구역은 방향과 규모를 이해하기 위한 추정 배치입니다."],"fact":"천막의 수와 크기, 배치 간격, 진영 내부의 정확한 좌우 순서는 성경에 기록되어 있지 않습니다. 이 모형의 천막은 계수된 군대 인원 비율을 반영한 축소 표현이며 실제 천막 수가 아닙니다.","ref":"민수기 2:10–11","refHtml":"<a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=10\">민수기 2:10–11</a>","versesHtml":"<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=10\" target=\"_blank\" rel=\"noopener noreferrer\">10</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=11\" target=\"_blank\" rel=\"noopener noreferrer\">11</a></p></details>","campNav":["camp-overview","camp-south","camp-simeon","camp-gad","camp-kohath"],"cue":"chime"},"camp-simeon":{"name":"시므온 지파 · 남쪽","campShort":"시므온","campKind":"tribe","campDir":"south","camera":{"pos":[-66.0,110,193.75],"target":[-66.0,0,175.75]},"cutaway":0,"label":[-66.0,5.5,175.75],"summary":"시므온 지파는 남쪽의 르우벤 진영에 속하며 군대로 계수된 인원은 59,300명입니다.","details":["인원수 비율에 따라 이 모형에서는 59개 천막으로 나타냈습니다. 지파의 구역은 방향과 규모를 이해하기 위한 추정 배치입니다."],"fact":"천막의 수와 크기, 배치 간격, 진영 내부의 정확한 좌우 순서는 성경에 기록되어 있지 않습니다. 이 모형의 천막은 계수된 군대 인원 비율을 반영한 축소 표현이며 실제 천막 수가 아닙니다.","ref":"민수기 2:12–13","refHtml":"<a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=12\">민수기 2:12–13</a>","versesHtml":"<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=12\" target=\"_blank\" rel=\"noopener noreferrer\">12</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=13\" target=\"_blank\" rel=\"noopener noreferrer\">13</a></p></details>","campNav":["camp-overview","camp-south","camp-reuben","camp-gad","camp-kohath"],"cue":"chime"},"camp-gad":{"name":"갓 지파 · 남쪽","campShort":"갓","campKind":"tribe","campDir":"south","camera":{"pos":[66.0,110,184.25],"target":[66.0,0,166.25]},"cutaway":0,"label":[66.0,5.5,166.25],"summary":"갓 지파는 남쪽의 르우벤 진영에 속하며 군대로 계수된 인원은 45,650명입니다.","details":["인원수 비율에 따라 이 모형에서는 46개 천막으로 나타냈습니다. 지파의 구역은 방향과 규모를 이해하기 위한 추정 배치입니다."],"fact":"천막의 수와 크기, 배치 간격, 진영 내부의 정확한 좌우 순서는 성경에 기록되어 있지 않습니다. 이 모형의 천막은 계수된 군대 인원 비율을 반영한 축소 표현이며 실제 천막 수가 아닙니다.","ref":"민수기 2:14–15","refHtml":"<a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=14\">민수기 2:14–15</a>","versesHtml":"<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=14\" target=\"_blank\" rel=\"noopener noreferrer\">14</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=15\" target=\"_blank\" rel=\"noopener noreferrer\">15</a></p></details>","campNav":["camp-overview","camp-south","camp-reuben","camp-simeon","camp-kohath"],"cue":"chime"},"camp-kohath":{"name":"고핫 족속 · 남쪽","campShort":"고핫 족속","campKind":"inner","campDir":"south","camera":{"pos":[0,85,71],"target":[0,0,49]},"cutaway":0,"label":[0,5,49],"summary":"민수기 3:29은 성막 가까운 남쪽에 고핫 족속이 진을 치도록 기록합니다.","details":["이 가까운 진영은 바깥 12지파의 군대 인원 비율과 별개로 구분했습니다. 모형의 천막 10개는 위치를 알아보기 위한 상징적 표현입니다."],"fact":"천막의 수와 크기, 배치 간격, 진영 내부의 정확한 좌우 순서는 성경에 기록되어 있지 않습니다. 이 모형의 천막은 계수된 군대 인원 비율을 반영한 축소 표현이며 실제 천막 수가 아닙니다.","ref":"민수기 3:29","refHtml":"<a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=3&amp;verse=29\">민수기 3:29</a>","versesHtml":"<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=3&amp;verse=29\" target=\"_blank\" rel=\"noopener noreferrer\">29</a></p></details>","campNav":["camp-overview","camp-south","camp-reuben","camp-simeon","camp-gad"],"cue":"chime"},"camp-west":{"name":"서쪽 · 에브라임 진영","campShort":"서쪽 · 에브라임 진영","campKind":"direction","campDir":"west","camera":{"pos":[-165,285,35],"target":[-165,0,0]},"cutaway":0,"label":[-289,5,0],"summary":"서쪽 바깥 진영에는 에브라임·므낫세·베냐민 지파가 진을 쳤습니다. 군대로 계수된 인원은 108,100명입니다.","details":["이 모형은 인원 비율을 반영해 바깥 진영의 107개 천막을 세 지파 구역으로 나누었습니다.","성막에 가까운 서쪽에는 게르손 족속의 진영이 배치됩니다(민수기 3:23)."],"fact":"천막의 수와 크기, 배치 간격, 진영 내부의 정확한 좌우 순서는 성경에 기록되어 있지 않습니다. 이 모형의 천막은 계수된 군대 인원 비율을 반영한 축소 표현이며 실제 천막 수가 아닙니다.","ref":"민수기 2:18–24; 민수기 3:23","refHtml":"<a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=18\">민수기 2:18–24</a>; <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=3&amp;verse=23\">민수기 3:23</a>","versesHtml":"<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=18\" target=\"_blank\" rel=\"noopener noreferrer\">18</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=19\" target=\"_blank\" rel=\"noopener noreferrer\">19</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=20\" target=\"_blank\" rel=\"noopener noreferrer\">20</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=21\" target=\"_blank\" rel=\"noopener noreferrer\">21</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=22\" target=\"_blank\" rel=\"noopener noreferrer\">22</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=23\" target=\"_blank\" rel=\"noopener noreferrer\">23</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=24\" target=\"_blank\" rel=\"noopener noreferrer\">24</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=3&amp;verse=23\" target=\"_blank\" rel=\"noopener noreferrer\">23</a></p></details>","campNav":["camp-overview","camp-ephraim","camp-manasseh","camp-benjamin","camp-gershon"],"cue":"chime"},"camp-ephraim":{"name":"에브라임 지파 · 서쪽","campShort":"에브라임","campKind":"tribe","campDir":"west","camera":{"pos":[-161.5,110,18.0],"target":[-161.5,0,0.0]},"cutaway":0,"label":[-161.5,5.5,0.0],"summary":"에브라임 지파는 서쪽의 에브라임 진영에 속하며 군대로 계수된 인원은 40,500명입니다.","details":["인원수 비율에 따라 이 모형에서는 40개 천막으로 나타냈습니다. 지파의 구역은 방향과 규모를 이해하기 위한 추정 배치입니다."],"fact":"천막의 수와 크기, 배치 간격, 진영 내부의 정확한 좌우 순서는 성경에 기록되어 있지 않습니다. 이 모형의 천막은 계수된 군대 인원 비율을 반영한 축소 표현이며 실제 천막 수가 아닙니다.","ref":"민수기 2:18–19","refHtml":"<a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=18\">민수기 2:18–19</a>","versesHtml":"<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=18\" target=\"_blank\" rel=\"noopener noreferrer\">18</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=19\" target=\"_blank\" rel=\"noopener noreferrer\">19</a></p></details>","campNav":["camp-overview","camp-west","camp-manasseh","camp-benjamin","camp-gershon"],"cue":"chime"},"camp-manasseh":{"name":"므낫세 지파 · 서쪽","campShort":"므낫세","campKind":"tribe","campDir":"west","camera":{"pos":[-156.75,110,-48.0],"target":[-156.75,0,-66.0]},"cutaway":0,"label":[-156.75,5.5,-66.0],"summary":"므낫세 지파는 서쪽의 에브라임 진영에 속하며 군대로 계수된 인원은 32,200명입니다.","details":["인원수 비율에 따라 이 모형에서는 32개 천막으로 나타냈습니다. 지파의 구역은 방향과 규모를 이해하기 위한 추정 배치입니다."],"fact":"천막의 수와 크기, 배치 간격, 진영 내부의 정확한 좌우 순서는 성경에 기록되어 있지 않습니다. 이 모형의 천막은 계수된 군대 인원 비율을 반영한 축소 표현이며 실제 천막 수가 아닙니다.","ref":"민수기 2:20–21","refHtml":"<a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=20\">민수기 2:20–21</a>","versesHtml":"<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=20\" target=\"_blank\" rel=\"noopener noreferrer\">20</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=21\" target=\"_blank\" rel=\"noopener noreferrer\">21</a></p></details>","campNav":["camp-overview","camp-west","camp-ephraim","camp-benjamin","camp-gershon"],"cue":"chime"},"camp-benjamin":{"name":"베냐민 지파 · 서쪽","campShort":"베냐민","campKind":"tribe","campDir":"west","camera":{"pos":[-156.75,110,84.0],"target":[-156.75,0,66.0]},"cutaway":0,"label":[-156.75,5.5,66.0],"summary":"베냐민 지파는 서쪽의 에브라임 진영에 속하며 군대로 계수된 인원은 35,400명입니다.","details":["인원수 비율에 따라 이 모형에서는 35개 천막으로 나타냈습니다. 지파의 구역은 방향과 규모를 이해하기 위한 추정 배치입니다."],"fact":"천막의 수와 크기, 배치 간격, 진영 내부의 정확한 좌우 순서는 성경에 기록되어 있지 않습니다. 이 모형의 천막은 계수된 군대 인원 비율을 반영한 축소 표현이며 실제 천막 수가 아닙니다.","ref":"민수기 2:22–23","refHtml":"<a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=22\">민수기 2:22–23</a>","versesHtml":"<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=22\" target=\"_blank\" rel=\"noopener noreferrer\">22</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=23\" target=\"_blank\" rel=\"noopener noreferrer\">23</a></p></details>","campNav":["camp-overview","camp-west","camp-ephraim","camp-manasseh","camp-gershon"],"cue":"chime"},"camp-gershon":{"name":"게르손 족속 · 서쪽","campShort":"게르손 족속","campKind":"inner","campDir":"west","camera":{"pos":[-79,85,22],"target":[-79,0,0]},"cutaway":0,"label":[-79,5,0],"summary":"민수기 3:23은 성막 가까운 서쪽에 게르손 족속이 진을 치도록 기록합니다.","details":["이 가까운 진영은 바깥 12지파의 군대 인원 비율과 별개로 구분했습니다. 모형의 천막 10개는 위치를 알아보기 위한 상징적 표현입니다."],"fact":"천막의 수와 크기, 배치 간격, 진영 내부의 정확한 좌우 순서는 성경에 기록되어 있지 않습니다. 이 모형의 천막은 계수된 군대 인원 비율을 반영한 축소 표현이며 실제 천막 수가 아닙니다.","ref":"민수기 3:23","refHtml":"<a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=3&amp;verse=23\">민수기 3:23</a>","versesHtml":"<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=3&amp;verse=23\" target=\"_blank\" rel=\"noopener noreferrer\">23</a></p></details>","campNav":["camp-overview","camp-west","camp-ephraim","camp-manasseh","camp-benjamin"],"cue":"chime"},"camp-north":{"name":"북쪽 · 단 진영","campShort":"북쪽 · 단 진영","campKind":"direction","campDir":"north","camera":{"pos":[0,285,-130],"target":[0,0,-165]},"cutaway":0,"label":[0,5,-289],"summary":"북쪽 바깥 진영에는 단·아셀·납달리 지파가 진을 쳤습니다. 군대로 계수된 인원은 157,600명입니다.","details":["이 모형은 인원 비율을 반영해 바깥 진영의 157개 천막을 세 지파 구역으로 나누었습니다.","성막에 가까운 북쪽에는 므라리 족속의 진영이 배치됩니다(민수기 3:35)."],"fact":"천막의 수와 크기, 배치 간격, 진영 내부의 정확한 좌우 순서는 성경에 기록되어 있지 않습니다. 이 모형의 천막은 계수된 군대 인원 비율을 반영한 축소 표현이며 실제 천막 수가 아닙니다.","ref":"민수기 2:25–31; 민수기 3:35","refHtml":"<a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=25\">민수기 2:25–31</a>; <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=3&amp;verse=35\">민수기 3:35</a>","versesHtml":"<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=25\" target=\"_blank\" rel=\"noopener noreferrer\">25</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=26\" target=\"_blank\" rel=\"noopener noreferrer\">26</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=27\" target=\"_blank\" rel=\"noopener noreferrer\">27</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=28\" target=\"_blank\" rel=\"noopener noreferrer\">28</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=29\" target=\"_blank\" rel=\"noopener noreferrer\">29</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=30\" target=\"_blank\" rel=\"noopener noreferrer\">30</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=31\" target=\"_blank\" rel=\"noopener noreferrer\">31</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=3&amp;verse=35\" target=\"_blank\" rel=\"noopener noreferrer\">35</a></p></details>","campNav":["camp-overview","camp-dan","camp-asher","camp-naphtali","camp-merari"],"cue":"chime"},"camp-dan":{"name":"단 지파 · 북쪽","campShort":"단","campKind":"tribe","campDir":"north","camera":{"pos":[0.0,110,-162.5],"target":[0.0,0,-180.5]},"cutaway":0,"label":[0.0,5.5,-180.5],"summary":"단 지파는 북쪽의 단 진영에 속하며 군대로 계수된 인원은 62,700명입니다.","details":["인원수 비율에 따라 이 모형에서는 63개 천막으로 나타냈습니다. 지파의 구역은 방향과 규모를 이해하기 위한 추정 배치입니다."],"fact":"천막의 수와 크기, 배치 간격, 진영 내부의 정확한 좌우 순서는 성경에 기록되어 있지 않습니다. 이 모형의 천막은 계수된 군대 인원 비율을 반영한 축소 표현이며 실제 천막 수가 아닙니다.","ref":"민수기 2:25–26","refHtml":"<a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=25\">민수기 2:25–26</a>","versesHtml":"<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=25\" target=\"_blank\" rel=\"noopener noreferrer\">25</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=26\" target=\"_blank\" rel=\"noopener noreferrer\">26</a></p></details>","campNav":["camp-overview","camp-north","camp-asher","camp-naphtali","camp-merari"],"cue":"chime"},"camp-asher":{"name":"아셀 지파 · 북쪽","campShort":"아셀","campKind":"tribe","campDir":"north","camera":{"pos":[-66.0,110,-143.5],"target":[-66.0,0,-161.5]},"cutaway":0,"label":[-66.0,5.5,-161.5],"summary":"아셀 지파는 북쪽의 단 진영에 속하며 군대로 계수된 인원은 41,500명입니다.","details":["인원수 비율에 따라 이 모형에서는 41개 천막으로 나타냈습니다. 지파의 구역은 방향과 규모를 이해하기 위한 추정 배치입니다."],"fact":"천막의 수와 크기, 배치 간격, 진영 내부의 정확한 좌우 순서는 성경에 기록되어 있지 않습니다. 이 모형의 천막은 계수된 군대 인원 비율을 반영한 축소 표현이며 실제 천막 수가 아닙니다.","ref":"민수기 2:27–28","refHtml":"<a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=27\">민수기 2:27–28</a>","versesHtml":"<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=27\" target=\"_blank\" rel=\"noopener noreferrer\">27</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=28\" target=\"_blank\" rel=\"noopener noreferrer\">28</a></p></details>","campNav":["camp-overview","camp-north","camp-dan","camp-naphtali","camp-merari"],"cue":"chime"},"camp-naphtali":{"name":"납달리 지파 · 북쪽","campShort":"납달리","campKind":"tribe","campDir":"north","camera":{"pos":[66.0,110,-153.0],"target":[66.0,0,-171.0]},"cutaway":0,"label":[66.0,5.5,-171.0],"summary":"납달리 지파는 북쪽의 단 진영에 속하며 군대로 계수된 인원은 53,400명입니다.","details":["인원수 비율에 따라 이 모형에서는 53개 천막으로 나타냈습니다. 지파의 구역은 방향과 규모를 이해하기 위한 추정 배치입니다."],"fact":"천막의 수와 크기, 배치 간격, 진영 내부의 정확한 좌우 순서는 성경에 기록되어 있지 않습니다. 이 모형의 천막은 계수된 군대 인원 비율을 반영한 축소 표현이며 실제 천막 수가 아닙니다.","ref":"민수기 2:29–30","refHtml":"<a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=29\">민수기 2:29–30</a>","versesHtml":"<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=29\" target=\"_blank\" rel=\"noopener noreferrer\">29</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=30\" target=\"_blank\" rel=\"noopener noreferrer\">30</a></p></details>","campNav":["camp-overview","camp-north","camp-dan","camp-asher","camp-merari"],"cue":"chime"},"camp-merari":{"name":"므라리 족속 · 북쪽","campShort":"므라리 족속","campKind":"inner","campDir":"north","camera":{"pos":[0,85,-27],"target":[0,0,-49]},"cutaway":0,"label":[0,5,-49],"summary":"민수기 3:35은 성막 가까운 북쪽에 므라리 족속이 진을 치도록 기록합니다.","details":["이 가까운 진영은 바깥 12지파의 군대 인원 비율과 별개로 구분했습니다. 모형의 천막 10개는 위치를 알아보기 위한 상징적 표현입니다."],"fact":"천막의 수와 크기, 배치 간격, 진영 내부의 정확한 좌우 순서는 성경에 기록되어 있지 않습니다. 이 모형의 천막은 계수된 군대 인원 비율을 반영한 축소 표현이며 실제 천막 수가 아닙니다.","ref":"민수기 3:35","refHtml":"<a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=3&amp;verse=35\">민수기 3:35</a>","versesHtml":"<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=3&amp;verse=35\" target=\"_blank\" rel=\"noopener noreferrer\">35</a></p></details>","campNav":["camp-overview","camp-north","camp-dan","camp-asher","camp-naphtali"],"cue":"chime"},"camp-overview":{"name":"이스라엘 진영 전체","campShort":null,"campKind":"overview","campDir":null,"camera":{"pos":[0,755,24],"target":[0,0,0]},"cutaway":0,"label":null,"summary":"민수기 2–3장에 따라 회중의 성막을 중심으로 레위 사람들의 가까운 진영과 동서남북 12지파의 바깥 진영을 배치했습니다.","details":["군대로 계수된 이스라엘 자손은 레위 사람들을 제외하고 603,550명입니다. 동쪽 유다 진영 186,400명, 남쪽 르우벤 진영 151,450명, 서쪽 에브라임 진영 108,100명, 북쪽 단 진영 157,600명입니다.","바깥 천막 600개는 12지파 인원 비율을 나타내며, 안쪽 천막 40개는 모세·아론 및 레위 족속의 위치를 상징합니다. 방향·지파 표시 또는 개별 천막을 선택하면 관련 설명과 성경 본문을 볼 수 있습니다."],"fact":"천막의 수와 크기, 배치 간격, 진영 내부의 정확한 좌우 순서는 성경에 기록되어 있지 않습니다. 이 모형의 천막은 계수된 군대 인원 비율을 반영한 축소 표현이며 실제 천막 수가 아닙니다.","ref":"민수기 2:2; 민수기 2:17; 민수기 2:32–34; 민수기 3:23; 민수기 3:29; 민수기 3:35; 민수기 3:38","refHtml":"<a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=2\">민수기 2:2</a>; <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=17\">민수기 2:17</a>; <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=32\">민수기 2:32–34</a>; <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=3&amp;verse=23\">민수기 3:23</a>; <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=3&amp;verse=29\">민수기 3:29</a>; <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=3&amp;verse=35\">민수기 3:35</a>; <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=3&amp;verse=38\">민수기 3:38</a>","versesHtml":"<details class=\"bible-passages\"><summary>관련 성경 본문</summary><p class=\"bible-note\">장절 링크에서 마제스티 성경 본문을 읽을 수 있습니다.</p><p><a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=2\" target=\"_blank\" rel=\"noopener noreferrer\">2</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=17\" target=\"_blank\" rel=\"noopener noreferrer\">17</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=32\" target=\"_blank\" rel=\"noopener noreferrer\">32</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=33\" target=\"_blank\" rel=\"noopener noreferrer\">33</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=2&amp;verse=34\" target=\"_blank\" rel=\"noopener noreferrer\">34</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=3&amp;verse=23\" target=\"_blank\" rel=\"noopener noreferrer\">23</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=3&amp;verse=29\" target=\"_blank\" rel=\"noopener noreferrer\">29</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=3&amp;verse=35\" target=\"_blank\" rel=\"noopener noreferrer\">35</a> · <a href=\"https://phgbc.kr/study/?source=majesty&amp;book=4&amp;chapter=3&amp;verse=38\" target=\"_blank\" rel=\"noopener noreferrer\">38</a></p></details>","campNav":["camp-north","camp-east","camp-south","camp-west"],"cue":"chime"}});
TAB.GROUPS.splice(1,0,{"id":"g-camp","name":"이스라엘 진영 · 민수기 2–3장","items":["camp-overview","camp-east","camp-south","camp-west","camp-north"]});
TAB.ELEMENTS.overview.campNav = ['camp-overview'];
