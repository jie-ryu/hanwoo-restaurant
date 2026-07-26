import { storeInfo } from "@/data/store";

export default function LocationSection() {
  const { lat, lng } = storeInfo.coordinates;
  const delta = 0.006;
  const bbox = `${lng - delta}%2C${lat - delta}%2C${lng + delta}%2C${lat + delta}`;
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lng}`;

  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="bg-hanwoo-cream py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-[0.2em] text-hanwoo-ember">
            LOCATION
          </p>
          <h2
            id="location-heading"
            className="mt-3 font-display text-3xl font-bold text-hanwoo-brown-dark sm:text-4xl"
          >
            오시는 길
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-stretch">
          {/* 지도 삽입 위치 */}
          <div className="order-2 h-80 w-full overflow-hidden rounded-2xl border border-hanwoo-beige shadow-sm lg:order-1 lg:h-full lg:min-h-[420px]">
            <iframe
              title={`${storeInfo.name} 위치 지도`}
              src={osmEmbedUrl}
              className="h-full w-full"
              loading="lazy"
            />
          </div>

          {/* 주소 및 안내 */}
          <div className="order-1 flex flex-col justify-center rounded-2xl border border-hanwoo-beige bg-hanwoo-beige-soft/60 p-8 lg:order-2">
            <h3 className="font-display text-xl font-semibold text-hanwoo-brown-dark">
              {storeInfo.name}
            </h3>
            <p className="mt-2 text-base leading-relaxed text-hanwoo-brown">
              {storeInfo.address} {storeInfo.addressDetail}
            </p>
            <p className="mt-1 text-sm text-hanwoo-brown">
              우편번호 {storeInfo.postalCode}
            </p>

            <div className="mt-4 space-y-1 text-sm text-hanwoo-brown">
              <p>🅿️ {storeInfo.parking}</p>
              <p>📞 예약 문의 {storeInfo.phoneDisplay}</p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={storeInfo.naverMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-hanwoo-brown-dark px-6 py-3 text-sm font-semibold text-hanwoo-cream transition-colors hover:bg-hanwoo-brown"
              >
                네이버 지도로 보기
              </a>
              <a
                href={storeInfo.kakaoMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-hanwoo-gold px-6 py-3 text-sm font-semibold text-hanwoo-black transition-colors hover:bg-hanwoo-gold-light"
              >
                카카오맵으로 보기
              </a>
            </div>
            <a
              href={`https://map.kakao.com/link/to/${encodeURIComponent(storeInfo.name)},${lat},${lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full border border-hanwoo-ember px-6 py-3 text-sm font-semibold text-hanwoo-ember transition-colors hover:bg-hanwoo-ember hover:text-hanwoo-cream"
            >
              🧭 길찾기
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
