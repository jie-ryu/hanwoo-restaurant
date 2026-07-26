import { menuItems } from "@/data/menu";
import { storeInfo } from "@/data/store";
import MenuCard from "./MenuCard";

export default function MenuSection() {
  const beefItems = menuItems.filter((item) => item.category === "beef");
  const sideItems = menuItems.filter((item) => item.category === "side");

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="bg-hanwoo-beige-soft py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-[0.2em] text-hanwoo-ember">
            SIGNATURE MENU
          </p>
          <h2
            id="menu-heading"
            className="mt-3 font-display text-3xl font-bold text-hanwoo-brown-dark sm:text-4xl"
          >
            대표 메뉴
          </h2>
          <p className="mt-4 text-base leading-relaxed text-hanwoo-brown">
            엄선된 한우 부위별 특징을 살린 대표 메뉴를 소개합니다. 자세한
            가격과 구성은 매장 상황에 따라 변동될 수 있습니다.
          </p>
        </div>

        <h3 className="mt-14 font-display text-xl font-semibold text-hanwoo-brown-dark">
          한우 구이 &amp; 육회
        </h3>
        <div className="ember-divider mt-3 mb-8" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {beefItems.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>

        <h3 className="mt-16 font-display text-xl font-semibold text-hanwoo-brown-dark">
          식사 &amp; 곁들이 메뉴
        </h3>
        <div className="ember-divider mt-3 mb-8" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {sideItems.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center gap-4 text-center">
          <p className="text-sm text-hanwoo-brown">
            메뉴 구성과 가격은 시세에 따라 변경될 수 있어요. 방문 전 예약 시
            문의해주세요.
          </p>
          <a
            href={`tel:${storeInfo.phone}`}
            className="inline-flex items-center gap-2 rounded-full bg-hanwoo-ember px-7 py-3.5 text-sm font-semibold text-hanwoo-cream shadow-sm transition-colors hover:bg-hanwoo-ember-dark"
          >
            📞 전화로 예약 문의하기
          </a>
        </div>
      </div>
    </section>
  );
}
