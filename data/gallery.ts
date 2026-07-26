import { GalleryImage } from "@/types";

/**
 * 갤러리 데이터 파일
 * -------------------------------------------------
 * 갤러리에 노출할 사진 목록입니다. 항목을 추가/삭제하거나
 * src 경로를 실제 사진 파일로 교체해 사용하세요.
 */
export const galleryImages: GalleryImage[] = [
  {
    id: "gallery-1",
    src: "/images/hanwoo-marbled-sliced.jpg",
    alt: "선명한 마블링을 자랑하는 한우 원육",
    category: "beef",
  },
  {
    id: "gallery-2",
    src: "/images/hanwoo-spicy-dish.jpg",
    alt: "얼큰하게 끓여낸 한우 요리를 숟가락으로 떠먹는 모습",
    category: "beef",
  },
  {
    id: "gallery-3",
    src: "/images/hanwoo-table-spread-2.jpg",
    alt: "정성스럽게 차려진 한우 상차림",
    category: "table",
  },
  {
    id: "gallery-4",
    src: "/images/hanwoo-table-spread-1.jpg",
    alt: "정갈한 곁들이 반찬과 함께 차려진 한우 원육 한 상",
    category: "table",
  },
  {
    id: "gallery-5",
    src: "/images/hanwoo-display-case.jpg",
    alt: "숙성 중인 한우 원육이 진열된 정육 쇼케이스",
    category: "interior",
  },
  {
    id: "gallery-6",
    src: "/images/hanwoo-room-tables.jpg",
    alt: "프라이빗하게 즐길 수 있는 룸",
    category: "interior",
  },
  {
    id: "gallery-7",
    src: "/images/store-exterior.png",
    alt: "한우가 매장 외관 전경",
    category: "exterior",
  },
  {
    id: "gallery-8",
    src: "/images/hanwoo-raw-platter.jpg",
    alt: "다양한 부위로 구성된 한우 세트",
    category: "beef",
  },
];
