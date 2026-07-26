import { storeInfo } from "@/data/store";

export default function MobileBottomNav() {
  return (
    <nav
      aria-label="모바일 빠른 메뉴"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-hanwoo-beige bg-hanwoo-brown-dark text-hanwoo-cream md:hidden"
    >
      <div className="grid grid-cols-3">
        <a
          href={`tel:${storeInfo.phone}`}
          className="flex flex-col items-center gap-1 py-3 text-xs font-medium transition-colors active:bg-hanwoo-brown"
        >
          <span aria-hidden className="text-lg">📞</span>
          전화하기
        </a>
        <a
          href={storeInfo.naverMapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 border-x border-hanwoo-brown py-3 text-xs font-medium transition-colors active:bg-hanwoo-brown"
        >
          <span aria-hidden className="text-lg">🧭</span>
          길찾기
        </a>
        <a
          href="#location"
          className="flex flex-col items-center gap-1 py-3 text-xs font-medium transition-colors active:bg-hanwoo-brown"
        >
          <span aria-hidden className="text-lg">💬</span>
          예약 문의
        </a>
      </div>
    </nav>
  );
}
