/**
 * Original Warm Wedding Invitation Configuration
 *
 * 이 파일에서 청첩장의 모든 정보를 수정할 수 있습니다.
 * 이미지는 설정이 필요 없습니다. 아래 폴더에 순번 파일명으로 넣으면 자동 감지됩니다.
 *
 * 이미지 폴더 구조 (파일명 규칙):
 *   images/hero/1.jpg      - 메인 사진 (1장, 필수)
 *   images/story/1.jpg, 2.jpg, ...  - 스토리 사진들 (순번, 자동 감지)
 *   images/gallery/1.jpg, 2.jpg, ... - 갤러리 사진들 (순번, 자동 감지)
 *   images/location/1.jpg  - 약도/지도 이미지 (1장)
 *   images/og/1.jpg        - 카카오톡 공유 썸네일 (1장)
 */

const CONFIG = {
  // ── 초대장 열기 ──
  useCurtain: false,  // 커튼 열림 애니메이션 사용 여부 (true: 사용, false: 바로 본문 표시)

  // ── 메인 (히어로) ──
  groom: {
    name: "권순교",
    father: "권산",
    mother: "김은아",
    fatherDeceased: false,
    motherDeceased: false
  },

  bride: {
    name: "양채은",
    father: "양승복",
    mother: "김미라",
    fatherDeceased: true,
    motherDeceased: false
  },

  wedding: {
    date: "2027-02-27",
    time: "11:00",
    venue: "오펠리스웨딩컨벤션",
    address: "서울특별시 중구 세종대로9길 41 퍼시픽타워 20F 라비체홀",
    mapLinks: {
      kakao: "https://kko.to/-Y4FwFv_xJ",
      naver: "https://naver.me/5iTdlENB"
    }
  },

  // ── 우리의 이야기 ──
  story: {
    title: "우리의 이야기",
    content: "서로 다른 길을 걷던 두 사람이\n하나의 길을 함께 걷게 되었습니다.\n\n여러분을 소중한 자리에 초대합니다."
  },

  // ── 오시는 길 ──
  // (mapLinks는 wedding 객체 내에 포함)

  // ── 예식장 안내 ──
  venueGuide: [
    {
      icon: "🚌",
      title: "버스 안내",
      content: "신한은행 본점 정류장 하차 후 도보 약 5분\n삼성본관앞 정류장 하차 후 도보 약 5분"
    },
    {
      icon: "🚇",
      title: "지하철 안내",
      content: "시청역(1·2호선) 9번 출구에서 도보 약 5분\n서울역(1·4호선) 3번 출구에서 도보 약 10분"
    },
    {
      icon: "🚗",
      title: "자가용 안내",
      content: "내비게이션에 '오펠리스', '퍼시픽타워' 또는 '세종대로9길 41'을 검색해 주세요.\n퍼시픽타워 지하주차장 이용 시 3시간 무료 주차가 가능합니다.\n주차 정산은 축의대 반대편 정산패드를 이용해 주세요.\n주차장 입구가 협소하오니 진입 시 유의해 주시기 바랍니다."
    },
    {
      icon: "🏧",
      title: "ATM 안내",
      content: "건물 내부에는 ATM 기기가 설치되어 있지 않습니다.\n필요하신 경우 미리 현금을 준비해 주시기 바랍니다."
    },
    {
      icon: "📸",
      title: "사진기록",
      content: "예식 당일 로비에서 포토부스가 운영됩니다.\n소중한 날의 행복한 순간을 사진으로 남겨주세요.\n여러분이 남겨주신 사진과 따뜻한 한마디를 오래도록 소중히 간직하겠습니다."
    }
  ],

  // ── 식사 안내 ──
  mealGuide: [
    {
      icon: "🍴",
      title: "연회장 뷔페",
      content: "20층 연회장에서 오전 10시 30분부터 오후 12시 30분까지 식사하실 수 있습니다.\n맛있는 식사와 함께 감사의 마음을 전하겠습니다."
    },
    {
      icon: "👶",
      title: "유아 동행",
      content: "연회장에는 아기의자가 준비되어 있습니다.\n필요하신 분들은 현장 직원에게 말씀해 주세요."
    }
  ],
  // ── 마음 전하실 곳 ──
  accounts: {
    groom: [
      { role: "신랑", bank: "카카오뱅크", number: "3333-12-9049685" },
      { role: "아버지", bank: "농협은행", number: "207081-51-033467" },
      { role: "어머니", bank: "국민은행", number: "670125-01-006155" }
    ],
    bride: [
      { role: "신부", bank: "우리은행", number: "1002-047-477767" },
      { role: "어머니", bank: "하나은행", number: "283-910185-08207" }
    ]
  },

  // ── 링크 공유 시 나타나는 문구 ──
  meta: {
    title: "신랑 권순교 ♥ 신부 양채은 결혼합니다",
    description: "2027년 2월 27일, 소중한 분들을 초대합니다."
  }
};
