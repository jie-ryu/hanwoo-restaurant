import Image from "next/image";
import { storeInfo } from "@/data/store";

export default function Hero() {
  return (
    <section
      id="home"
      aria-label="메인 화면"
      className="relative flex min-h-[88vh] items-center overflow-hidden bg-hanwoo-black text-hanwoo-cream"
    >
      <Image
        src="/images/hanwoo-hero-grill.jpg"
        alt="갓 피운 숯불과 함께 준비된 선명한 마블링의 한우 원육"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      {/* 가독성을 위한 그라데이션 오버레이 */}
      <div className="absolute inset-0 bg-gradient-to-t from-hanwoo-black via-hanwoo-black/70 to-hanwoo-brown-dark/40" />
      <div className="absolute inset-0 bg-gradient-to-r from-hanwoo-black/60 via-transparent to-hanwoo-black/30" />

      <div className="relative mx-auto flex w-full max-w-7xl flex-col items-start px-4 py-24 sm:px-6 lg:px-8">
        {/* 시그니처 배지: 한우 등급 스탬프 모티프 */}
        <div
          className="grade-badge mb-6 h-20 w-20 border-hanwoo-gold-light text-hanwoo-gold-light sm:h-24 sm:w-24"
          aria-hidden
        >
          <span className="text-[10px] tracking-widest sm:text-xs">GRADE</span>
          <span className="font-display text-lg font-bold sm:text-xl">1++</span>
        </div>

        <p className="text-sm font-semibold tracking-[0.2em] text-hanwoo-gold-light sm:text-base">
          {storeInfo.region} 한우 전문점 · {storeInfo.name}
        </p>

        <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight text-hanwoo-cream sm:text-5xl lg:text-6xl">
          {storeInfo.slogan}
        </h1>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-hanwoo-beige-soft sm:text-lg">
          엄선된 한우와 정성스러운 상차림을 제공하는 가족 중심 한우 전문점,{" "}
          {storeInfo.name}입니다.
        </p>

        <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a
            href="#menu"
            className="inline-flex items-center justify-center rounded-full bg-hanwoo-gold px-7 py-3.5 text-sm font-semibold text-hanwoo-black transition-colors hover:bg-hanwoo-gold-light sm:text-base"
          >
            대표 메뉴 보기
          </a>
          <a
            href={`tel:${storeInfo.phone}`}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-hanwoo-cream/70 bg-hanwoo-ember px-7 py-3.5 text-sm font-semibold text-hanwoo-cream transition-colors hover:bg-hanwoo-ember-dark sm:text-base"
          >
            📞 전화 예약
          </a>
          <a
            href="#location"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-hanwoo-cream/50 px-7 py-3.5 text-sm font-semibold text-hanwoo-cream transition-colors hover:bg-hanwoo-cream/10 sm:text-base"
          >
            오시는 길
          </a>
        </div>
      </div>
    </section>
  );
}
