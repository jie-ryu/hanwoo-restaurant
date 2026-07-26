import { storeInfo } from "@/data/store";

export default function Footer() {
  return (
    <footer className="bg-hanwoo-brown-dark py-10 text-hanwoo-beige-soft">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="ember-divider mb-8 opacity-60" />
        <div className="flex flex-col gap-6 text-sm leading-relaxed sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-display text-lg font-semibold text-hanwoo-cream">
              {storeInfo.name}
            </p>
            <p className="mt-2">대표자 {storeInfo.representative}</p>
            <p>사업자등록번호 {storeInfo.businessNumber}</p>
          </div>
          <div>
            <p>{storeInfo.address} {storeInfo.addressDetail}</p>
            <p className="mt-2">
              전화{" "}
              <a href={`tel:${storeInfo.phone}`} className="hover:text-hanwoo-gold-light">
                {storeInfo.phoneDisplay}
              </a>
            </p>
          </div>
          <div>
            {storeInfo.businessHours.map((h) => (
              <p key={h.label}>
                {h.label} {h.time}
              </p>
            ))}
            <p className="mt-1 text-hanwoo-gold-light">{storeInfo.closedDays}</p>
          </div>
        </div>
        <p className="mt-8 text-xs text-hanwoo-beige/70">
          © {new Date().getFullYear()} {storeInfo.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
