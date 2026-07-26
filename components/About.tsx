import Image from "next/image";
import { storeInfo } from "@/data/store";

const FEATURES = [
  {
    icon: "🥩",
    title: "엄선된 품질 좋은 한우",
    desc: "매일 아침 산지에서 직접 들여온 신선한 한우만을 선별하여 사용합니다.",
  },
  {
    icon: "✅",
    title: "신선도와 품질 최우선",
    desc: "손질부터 숙성, 손님상에 오르기까지 신선도와 품질 관리를 철저히 합니다.",
  },
  {
    icon: "👨‍👩‍👧‍👦",
    title: "다양한 모임에 적합",
    desc: "가족 외식, 부모님과의 식사, 회식, 단체 모임까지 폭넓게 이용하실 수 있습니다.",
  },
  {
    icon: "🍽️",
    title: "정성스러운 한 끼",
    desc: "정갈한 반찬과 상차림으로 특별한 날의 품격 있는 한 끼를 완성합니다.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-hanwoo-cream py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="relative order-2 aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-xl lg:order-1">
          <Image
            src="/images/hanwoo-table-spread-1.jpg"
            alt={`${storeInfo.name}의 정성스러운 한우 원육과 곁들이 반찬 상차림`}
            fill
            sizes="(min-width: 1024px) 40vw, 90vw"
            className="object-cover"
          />
        </div>

        <div className="order-1 lg:order-2">
          <p className="text-sm font-semibold tracking-[0.2em] text-hanwoo-ember">
            RESTAURANT INTRO
          </p>
          <h2
            id="about-heading"
            className="mt-3 font-display text-3xl font-bold text-hanwoo-brown-dark sm:text-4xl"
          >
            정성으로 완성하는
            <br />한 끼, {storeInfo.name}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-hanwoo-brown sm:text-lg">
            {storeInfo.name}는 {storeInfo.region}에서 엄선된 품질 좋은 한우만을
            고집하는 한우 전문점입니다. 신선도와 품질을 무엇보다 중요하게
            생각하며, 가족 외식이나 부모님과의 식사, 회식과 단체 모임까지 어떤
            자리에도 잘 어울리는 따뜻하고 편안한 공간을 준비했습니다.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-hanwoo-beige bg-hanwoo-beige-soft/60 p-5"
              >
                <span aria-hidden className="text-2xl">
                  {feature.icon}
                </span>
                <h3 className="mt-3 font-display text-base font-semibold text-hanwoo-brown-dark">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-hanwoo-brown">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
