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
    src: "/images/gallery-marbling.png",
    alt: "선명한 마블링을 자랑하는 한우 원육",
    category: "beef",
  },
  {
    id: "gallery-2",
    src: "/images/gallery-grill.png",
    alt: "불판 위에서 노릇하게 구워지는 한우",
    category: "beef",
  },
  {
    id: "gallery-3",
    src: "/images/gallery-table.png",
    alt: "정성스럽게 차려진 한우 상차림",
    category: "table",
  },
  {
    id: "gallery-4",
    src: "/images/gallery-banchan.png",
    alt: "정갈하게 준비된 곁들이 반찬",
    category: "table",
  },
  {
    id: "gallery-5",
    src: "/images/store-interior.png",
    alt: "따뜻한 분위기의 매장 내부",
    category: "interior",
  },
  {
    id: "gallery-6",
    src: "/images/store-room.png",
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
    src: "/images/gallery-hanwoo-set.png",
    alt: "다양한 부위로 구성된 한우 세트",
    category: "beef",
  },
];
