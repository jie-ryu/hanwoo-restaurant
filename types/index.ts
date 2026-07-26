// 메뉴 아이템 타입
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string; // 예: "39,000원" / "시가" 등 자유 표기를 위해 문자열로 관리
  image: string; // public/images 기준 경로
  category: "beef" | "side"; // beef: 한우 부위, side: 식사/곁들이 메뉴
}

// 갤러리 이미지 타입
export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: "beef" | "table" | "interior" | "exterior";
}

// 매장 내부 사진(매장 안내 섹션) 타입
export interface StoreImage {
  id: string;
  src: string;
  alt: string;
  label: string;
}

// 영업 시간 타입
export interface BusinessHours {
  label: string;
  time: string;
}

// 매장 정보 타입 (data/store.ts 에서 전역으로 사용)
export interface StoreInfo {
  name: string;
  nameEn: string;
  slogan: string;
  representative: string;
  businessNumber: string;
  phone: string; // 예약 전화번호 (tel: 링크용, 숫자/하이픈)
  phoneDisplay: string; // 화면 표시용
  postalCode: string;
  address: string;
  addressDetail: string;
  region: string; // SEO용 지역명 (예: "서울 강남")
  businessHours: BusinessHours[];
  closedDays: string;
  parking: string;
  groupSeatInfo: string;
  roomInfo: string;
  naverMapUrl: string;
  kakaoMapUrl: string;
  naverMapEmbedUrl: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  storeImages: StoreImage[];
}
