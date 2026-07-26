import { galleryImages } from "@/data/gallery";
import GalleryModal from "./GalleryModal";

export default function GallerySection() {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-hanwoo-beige-soft py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-[0.2em] text-hanwoo-ember">
            GALLERY
          </p>
          <h2
            id="gallery-heading"
            className="mt-3 font-display text-3xl font-bold text-hanwoo-brown-dark sm:text-4xl"
          >
            갤러리
          </h2>
          <p className="mt-4 text-base leading-relaxed text-hanwoo-brown">
            한우와 상차림, 매장의 분위기를 사진으로 만나보세요. 사진을 클릭하면
            크게 볼 수 있습니다.
          </p>
        </div>

        <div className="mt-14">
          <GalleryModal images={galleryImages} />
        </div>
      </div>
    </section>
  );
}
