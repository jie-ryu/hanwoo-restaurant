import Image from "next/image";
import { storeInfo } from "@/data/store";

const INFO_ROWS = [
  { label: "영업시간", value: storeInfo.businessHours.map((h) => `${h.label} ${h.time}`).join(" · ") },
  { label: "휴무일", value: storeInfo.closedDays },
  { label: "예약 전화번호", value: storeInfo.phoneDisplay },
  { label: "매장 주소", value: `${storeInfo.address} ${storeInfo.addressDetail}` },
  { label: "주차 안내", value: storeInfo.parking },
  { label: "단체석 안내", value: storeInfo.groupSeatInfo },
  { label: "룸 안내", value: storeInfo.roomInfo },
];

export default function StoreInfoSection() {
  return (
    <section
      id="store"
      aria-labelledby="store-heading"
      className="bg-hanwoo-cream py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-[0.2em] text-hanwoo-ember">
            STORE GUIDE
          </p>
          <h2
            id="store-heading"
            className="mt-3 font-display text-3xl font-bold text-hanwoo-brown-dark sm:text-4xl"
          >
            매장 안내
          </h2>
          <p className="mt-4 text-base leading-relaxed text-hanwoo-brown">
            가족 모임부터 회식, 단체 모임까지 편안하게 즐기실 수 있는 공간을
            소개합니다.
          </p>
        </div>

        {/* 매장 사진 그리드 */}
        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {storeInfo.storeImages.map((img) => (
            <figure
              key={img.id}
              className="group relative aspect-square overflow-hidden rounded-xl"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-hanwoo-black/80 to-transparent px-3 py-2 text-sm font-semibold text-hanwoo-cream">
                {img.label}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* 매장 정보 테이블 */}
        <div className="mt-14 overflow-hidden rounded-2xl border border-hanwoo-beige bg-hanwoo-beige-soft/60">
          <dl className="divide-y divide-hanwoo-beige">
            {INFO_ROWS.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-1 gap-1 px-6 py-5 sm:grid-cols-4 sm:gap-4 sm:px-8"
              >
                <dt className="font-display text-sm font-semibold text-hanwoo-ember sm:col-span-1">
                  {row.label}
                </dt>
                <dd className="text-sm leading-relaxed text-hanwoo-brown-dark sm:col-span-3">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
