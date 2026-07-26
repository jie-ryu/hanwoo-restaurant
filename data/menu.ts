import { MenuItem } from "@/types";

/**
 * 대표 메뉴 데이터 파일
 * -------------------------------------------------
 * 메뉴 추가/삭제/가격 수정은 이 배열만 편집하면 됩니다.
 * image 값은 public/images 폴더 안의 파일 경로를 가리킵니다.
 * 실제 메뉴 사진으로 교체할 때는 같은 파일명을 덮어쓰거나
 * 경로만 원하는 파일명으로 바꿔주세요. (README 참고)
 */
export const menuItems: MenuItem[] = [
  {
    id: "sirloin",
    name: "한우 등심",
    description: "부드러운 육질과 고소한 마블링이 어우러진 한우 등심",
    price: "39,000원",
    image: "/images/hanwoo-marbled-sliced.jpg",
    category: "beef",
  },
  {
    id: "tenderloin",
    name: "한우 안심",
    description: "담백하고 부드러워 남녀노소 누구나 즐기기 좋은 부위",
    price: "42,000원",
    image: "/images/menu-tenderloin.png",
    category: "beef",
  },
  {
    id: "striploin",
    name: "한우 채끝",
    description: "쫄깃한 식감과 진한 풍미가 살아있는 채끝 등심",
    price: "40,000원",
    image: "/images/menu-striploin.png",
    category: "beef",
  },
  {
    id: "special-cut",
    name: "한우 특수부위",
    description: "하루 한정 수량만 제공하는 희소 부위 모음",
    price: "45,000원",
    image: "/images/menu-special.png",
    category: "beef",
  },
  {
    id: "assorted",
    name: "한우 모둠",
    description: "등심·안심·채끝을 함께 즐기는 구성으로 여러 명이 나누기 좋음",
    price: "89,000원",
    image: "/images/hanwoo-raw-platter.jpg",
    category: "beef",
  },
  {
    id: "yukhoe",
    name: "육회",
    description: "신선한 한우 육회를 매일 아침 손질하여 정성껏 제공",
    price: "28,000원",
    image: "/images/hanwoo-yukhoe-salad.jpg",
    category: "beef",
  },
  {
    id: "doenjang-jjigae",
    name: "된장찌개",
    description: "고기와 함께 즐기는 구수한 정통 된장찌개",
    price: "9,000원",
    image: "/images/menu-doenjang.png",
    category: "side",
  },
  {
    id: "naengmyeon",
    name: "냉면",
    description: "시원하고 깔끔한 맛으로 고기와 잘 어울리는 냉면",
    price: "11,000원",
    image: "/images/menu-naengmyeon.png",
    category: "side",
  },
];
