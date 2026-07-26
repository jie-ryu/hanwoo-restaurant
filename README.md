# 한우가 (Hanwoo-ga) — 한우 전문점 홍보 홈페이지

한우 전문점 매장 홍보 및 전화 예약 유도를 목적으로 제작된 반응형 원페이지 홈페이지입니다.
Next.js + TypeScript + Tailwind CSS로 제작되었으며, 별도 데이터베이스나 로그인 기능 없이
Vercel에 바로 배포할 수 있는 구조입니다.

## 기술 스택

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Vercel 배포 (DB / 로그인 없음)

## 실행 방법

```bash
# 의존성 설치
npm install

# 로컬 개발 서버 실행 (http://localhost:3000)
npm run dev

# 프로덕션 빌드
npm run build

# 빌드된 결과 로컬 실행
npm run start
```

## Vercel 배포 방법

1. 이 프로젝트를 GitHub 저장소에 push 합니다.
2. Vercel 대시보드에서 "New Project" → 해당 GitHub 저장소를 선택합니다.
3. Framework Preset은 자동으로 "Next.js"가 감지됩니다. 별도 환경 변수나 빌드 설정 변경 없이 그대로 "Deploy" 하면 됩니다.
4. 또는 Claude Code에서 Vercel CLI(`vercel`)를 사용해 바로 배포할 수도 있습니다.

## 폴더 구조

```
app/
  layout.tsx        # 폰트, 공통 레이아웃(헤더/푸터/모바일 하단바), SEO 메타데이터
  page.tsx           # 섹션 조립 (홈 화면 전체 순서)
  globals.css         # 색상/폰트 디자인 토큰(Tailwind theme), 공통 스타일
components/
  Header.tsx            # 상단 메뉴 (로고, 내비게이션, 전화 예약 버튼, 모바일 메뉴)
  Hero.tsx              # 메인 화면
  About.tsx             # 식당 소개
  MenuSection.tsx       # 대표 메뉴 섹션
  MenuCard.tsx          # 메뉴 카드 (사진/이름/설명/가격)
  StoreInfoSection.tsx  # 매장 안내 (사진 + 영업시간/휴무일/주차/단체석 등 정보)
  GallerySection.tsx    # 갤러리 섹션
  GalleryModal.tsx       # 갤러리 확대 모달 (클릭 시 큰 사진 + 이전/다음)
  LocationSection.tsx    # 오시는 길 (지도, 네이버/카카오 버튼, 길찾기)
  Footer.tsx             # 하단 정보 (상호/대표자/사업자번호/주소/전화/영업시간)
  MobileBottomNav.tsx    # 모바일 하단 고정 메뉴 (전화하기/길찾기/예약 문의)
data/
  store.ts    # 매장 정보 (상호명, 전화번호, 주소, 영업시간, 지도 링크 등) — 여기 한 곳만 수정하면 전체 페이지에 반영됩니다
  menu.ts     # 대표 메뉴 목록 (메뉴명/설명/가격/사진 경로)
  gallery.ts  # 갤러리에 노출되는 사진 목록
types/
  index.ts    # MenuItem, GalleryImage, StoreInfo 등 공통 타입 정의
public/images/
  각종 임시(placeholder) 이미지 — 아래 "이미지 교체 방법" 참고
```

## 매장 정보 / 메뉴 / 가격 수정 방법 (코드 수정 없이 데이터만 변경)

1. **매장 정보(상호명, 전화번호, 주소, 영업시간, 휴무일, 주차, 단체석/룸, 지도 링크 등)**
   → `data/store.ts` 파일의 값만 수정하면 헤더, 메인 화면, 매장 안내, 오시는 길, 하단 정보,
   SEO 메타데이터까지 전체 페이지에 자동으로 반영됩니다.

2. **대표 메뉴 (메뉴명 / 설명 / 가격 / 사진)**
   → `data/menu.ts` 배열의 항목을 수정, 추가, 삭제하면 됩니다. 각 항목은 다음 형식입니다.

   ```ts
   {
     id: "sirloin",
     name: "한우 등심",
     description: "부드러운 육질과 고소한 마블링이 어우러진 한우 등심",
     price: "39,000원",
     image: "/images/menu-sirloin.png",
     category: "beef", // "beef"(구이류) 또는 "side"(식사류)
   }
   ```

3. **갤러리 사진**
   → `data/gallery.ts` 배열에서 사진 경로(`src`)와 설명(`alt`)을 수정하면 됩니다.

## 이미지 교체 방법 (중요)

현재 `public/images/` 폴더에는 **실제 매장 사진이 없어 임시(placeholder) 이미지**가 들어가 있습니다.
브랜드 컬러의 그라데이션과 "실제 이미지로 교체가 필요한 임시 이미지입니다" 문구가 표시된 이미지이며,
아래 표에 나온 **동일한 파일명**으로 실제 사진 파일을 덮어쓰기만 하면 자동으로 반영됩니다.
(다른 파일명을 쓰고 싶다면 해당 파일명을 참조하는 `data/store.ts`, `data/menu.ts`, `data/gallery.ts`의 경로 문자열도 함께 수정해주세요.)

| 파일 경로 | 용도 | 권장 사진 |
|---|---|---|
| `public/images/hero-main.png` | 메인 화면(히어로) 배경 | 한우 마블링 또는 불판에서 구워지는 한우 사진 (가로형, 고화질) |
| `public/images/about-main.png` | 식당 소개 섹션 | 매장 대표 사진 또는 정성스러운 상차림 사진 (세로형) |
| `public/images/menu-sirloin.png` | 한우 등심 메뉴 사진 | 정사각형 권장 |
| `public/images/menu-tenderloin.png` | 한우 안심 메뉴 사진 | 정사각형 권장 |
| `public/images/menu-striploin.png` | 한우 채끝 메뉴 사진 | 정사각형 권장 |
| `public/images/menu-special.png` | 한우 특수부위 메뉴 사진 | 정사각형 권장 |
| `public/images/menu-assorted.png` | 한우 모둠 메뉴 사진 | 정사각형 권장 |
| `public/images/menu-yukhoe.png` | 육회 메뉴 사진 | 정사각형 권장 |
| `public/images/menu-doenjang.png` | 된장찌개 메뉴 사진 | 정사각형 권장 |
| `public/images/menu-naengmyeon.png` | 냉면 메뉴 사진 | 정사각형 권장 |
| `public/images/store-interior.png` | 매장 안내 - 매장 내부 | 가로형 |
| `public/images/store-room.png` | 매장 안내 - 룸 | 가로형 |
| `public/images/store-group.png` | 매장 안내 - 단체석 | 가로형 |
| `public/images/store-exterior.png` | 매장 안내 - 외관 | 가로형 |
| `public/images/store-parking.png` | 매장 안내 - 주차장 | 가로형 |
| `public/images/gallery-marbling.png` | 갤러리 - 한우 마블링 | 정사각형 권장 |
| `public/images/gallery-grill.png` | 갤러리 - 불판 구이 | 정사각형 권장 |
| `public/images/gallery-table.png` | 갤러리 - 한우 상차림 | 정사각형 권장 |
| `public/images/gallery-banchan.png` | 갤러리 - 곁들이 반찬 | 정사각형 권장 |
| `public/images/gallery-hanwoo-set.png` | 갤러리 - 한우 세트 | 정사각형 권장 |
| `public/images/og-image.png` | SNS/카카오톡 공유 시 노출되는 대표 이미지(Open Graph) | 1200x630 사이즈 권장 |

> 참고: 매장 내부/룸/단체석/외관/주차장 사진은 `data/gallery.ts`에서 갤러리 섹션에도 함께 재사용되고 있습니다.
> 파일을 교체하면 매장 안내 섹션과 갤러리 섹션 양쪽에 자동으로 반영됩니다.

## 오시는 길 지도 교체 안내

- 현재 지도 삽입 위치(`components/LocationSection.tsx`)에는 **API 키가 필요 없는 OpenStreetMap 임베드**가
  임시로 들어가 있으며, `data/store.ts`의 `coordinates`(위도/경도) 값을 기준으로 표시됩니다.
  실제 매장 좌표로 `coordinates` 값을 교체하면 지도 위치도 함께 업데이트됩니다.
- "네이버 지도로 보기" / "카카오맵으로 보기" / "길찾기" 버튼은 `data/store.ts`의
  `naverMapUrl`, `kakaoMapUrl` 값을 사용합니다. 네이버/카카오에 매장 등록 후 발급되는
  실제 장소 URL로 교체해주세요.
- 만약 네이버 지도 또는 카카오맵의 실제 임베드(iframe/스크립트)를 사용하려면 각 서비스의
  개발자 센터에서 API 키를 발급받아 `LocationSection.tsx`의 iframe 부분을 교체하면 됩니다.

## 아직 확정되지 않아 임시 값으로 채워진 정보

다음 정보들은 `data/store.ts`에 알아보기 쉬운 임시 값으로 채워져 있습니다. 실제 정보로 꼭 교체해주세요.

- 상호명: `한우가` (임시)
- 대표자명: `홍길동` (임시)
- 사업자등록번호: `123-45-67890` (임시)
- 예약 전화번호: `02-1234-5678` (임시)
- 매장 주소: `서울특별시 강남구 테헤란로 123 한우빌딩 1~2층` (임시)
- 지도 좌표: 서울시청 좌표로 임시 설정됨 (임시)
- 메뉴 가격: 각 메뉴별로 임시 가격이 설정되어 있음 (`data/menu.ts` 참고)

## SEO 적용 내역

- `app/layout.tsx`에서 title, meta description, Open Graph, Twitter Card 메타데이터를
  `data/store.ts`의 상호명/지역명을 기반으로 자동 생성합니다.
- 모든 이미지에는 내용을 설명하는 `alt` 속성이 적용되어 있습니다.
- `<header>`, `<main>`, `<section>`, `<nav>`, `<footer>`, `<figure>`, `<dl>` 등
  시맨틱 HTML 태그로 구조화되어 있습니다.

## 빌드 / 점검 결과

- `npm install` — 정상 완료
- `npm run build` — 에러 없이 정상 빌드 완료 (정적 페이지로 생성됨)
- `npm run lint` — 경고/에러 없음
- Playwright로 데스크톱(1440px) / 태블릿(834px) / 모바일(390px) 화면을 스크린샷으로 점검하여
  레이아웃 깨짐, 겹침 없음을 확인했습니다.

## 참고: 반응형 지원 범위

- 모바일(360px~) / 태블릿(768px~) / 데스크톱(1024px~) 전 구간 대응
- 모바일 전용 하단 고정 메뉴(전화하기 / 길찾기 / 예약 문의) 제공
- PC에서는 헤더 우측에 상시 노출되는 전화 예약 버튼 제공
