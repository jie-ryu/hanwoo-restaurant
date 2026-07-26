"use client";

import { useState } from "react";
import Link from "next/link";
import { storeInfo } from "@/data/store";

const NAV_LINKS = [
  { href: "#home", label: "홈" },
  { href: "#about", label: "식당 소개" },
  { href: "#menu", label: "대표 메뉴" },
  { href: "#store", label: "매장 안내" },
  { href: "#gallery", label: "갤러리" },
  { href: "#location", label: "오시는 길" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-hanwoo-beige/70 bg-hanwoo-cream/95 backdrop-blur supports-[backdrop-filter]:bg-hanwoo-cream/85">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8">
        {/* 로고 / 식당명 */}
        <Link
          href="#home"
          className="flex items-center gap-2 font-display text-xl font-bold tracking-tight text-hanwoo-brown-dark lg:text-2xl"
        >
          <span
            aria-hidden
            className="grade-badge h-9 w-9 shrink-0 border-hanwoo-gold text-hanwoo-gold lg:h-11 lg:w-11"
          >
            <span className="text-sm font-bold lg:text-base">牛</span>
          </span>
          {storeInfo.name}
        </Link>

        {/* 데스크톱 내비게이션 */}
        <nav
          aria-label="주요 메뉴"
          className="hidden items-center gap-8 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-hanwoo-brown transition-colors hover:text-hanwoo-ember"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* 전화 예약 버튼 (데스크톱) */}
          <a
            href={`tel:${storeInfo.phone}`}
            className="hidden items-center gap-2 rounded-full bg-hanwoo-ember px-5 py-2.5 text-sm font-semibold text-hanwoo-cream shadow-sm transition-colors hover:bg-hanwoo-ember-dark lg:inline-flex"
          >
            <span aria-hidden>📞</span>
            전화 예약 {storeInfo.phoneDisplay}
          </a>

          {/* 모바일 메뉴 토글 */}
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-hanwoo-beige text-hanwoo-brown-dark lg:hidden"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "메뉴 닫기" : "메뉴 열기"}
            onClick={() => setIsOpen((prev) => !prev)}
          >
            {isOpen ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* 모바일 내비게이션 패널 */}
      {isOpen && (
        <nav
          id="mobile-menu"
          aria-label="모바일 메뉴"
          className="border-t border-hanwoo-beige bg-hanwoo-cream px-4 pb-6 pt-2 lg:hidden"
        >
          <ul className="flex flex-col divide-y divide-hanwoo-beige/70">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block py-3 text-base font-medium text-hanwoo-brown-dark"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={`tel:${storeInfo.phone}`}
            className="mt-4 flex items-center justify-center gap-2 rounded-full bg-hanwoo-ember px-5 py-3 text-sm font-semibold text-hanwoo-cream"
          >
            📞 전화 예약 {storeInfo.phoneDisplay}
          </a>
        </nav>
      )}
    </header>
  );
}
