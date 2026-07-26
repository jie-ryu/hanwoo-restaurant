import { StoreInfo } from "@/types";

/**
 * 매장 정보 데이터 파일
 * -------------------------------------------------
 * 이 파일의 값만 수정하면 홈페이지 전체(헤더, 하단 정보, 오시는 길,
 * 매장 안내, SEO 메타데이터 등)에 자동으로 반영됩니다.
 * 아직 확정되지 않은 값은 임시(placeholder) 값으로 채워져 있으니
 * 실제 정보로 꼭 교체해주세요.
 */
export const storeInfo: StoreInfo = {
  // 식당명 (임시 상호명입니다. 실제 상호명으로 변경해주세요)
  name: "한우가",
  nameEn: "Hanwoo-ga",
  slogan: "좋은 날, 좋은 사람들과 함께하는 한우 한 끼",

  // 대표자명 (임시값)
  representative: "홍길동",
  // 사업자등록번호 (임시값)
  businessNumber: "123-45-67890",

  // 예약 전화번호 (임시값, 실제 매장 전화번호로 교체)
  phone: "02-1234-5678",
  phoneDisplay: "02-1234-5678",

  // 매장 주소 (임시값)
  postalCode: "06234",
  address: "서울특별시 강남구 테헤란로 123",
  addressDetail: "한우빌딩 1~2층",
  region: "서울 강남",

  // 영업시간
  businessHours: [
    { label: "평일 · 주말", time: "11:30 - 22:00" },
    { label: "브레이크타임", time: "15:00 - 17:00" },
    { label: "라스트오더", time: "21:00" },
  ],
  closedDays: "매월 둘째·넷째 주 월요일 휴무 (설·추석 당일 휴무)",

  // 주차 안내
  parking: "매장 전용 주차장 15대 구비 · 만차 시 인근 공영주차장 발렛 안내",

  // 단체석 및 룸 안내
  groupSeatInfo: "최대 40명까지 이용 가능한 단체석을 별도로 운영합니다",
  roomInfo: "4인실~12인실 프라이빗 룸 3개 보유 (가족 모임, 회식 예약 가능)",

  // 지도 연결 (임시 링크입니다. 실제 매장 등록 후 링크로 교체해주세요)
  naverMapUrl: "https://map.naver.com/p/search/한우가",
  kakaoMapUrl: "https://map.kakao.com/link/search/한우가",
  naverMapEmbedUrl:
    "https://map.naver.com/p/search/%ED%95%9C%EC%9A%B0%EA%B0%80",

  // 지도 좌표 (임시값 - 서울시청 좌표. 실제 매장 좌표로 교체해주세요)
  coordinates: {
    lat: 37.5665,
    lng: 126.978,
  },

  // 매장 안내 섹션에 노출되는 사진들
  storeImages: [
    {
      id: "store-interior",
      src: "/images/hanwoo-display-case.jpg",
      alt: "숙성 중인 한우 원육이 진열된 매장 내 정육 쇼케이스",
      label: "매장 내부",
    },
    {
      id: "store-room",
      src: "/images/hanwoo-room-tables.jpg",
      alt: "화로가 놓인 좌식 프라이빗 룸 테이블",
      label: "룸",
    },
    {
      id: "store-group",
      src: "/images/hanwoo-hall-seating.jpg",
      alt: "여러 팀이 함께 이용할 수 있는 넓은 홀 좌석",
      label: "단체석",
    },
    {
      id: "store-exterior",
      src: "/images/store-exterior.png",
      alt: "한우가 매장 외관",
      label: "외관",
    },
    {
      id: "store-parking",
      src: "/images/store-parking.png",
      alt: "한우가 전용 주차장",
      label: "주차장",
    },
  ],
};
