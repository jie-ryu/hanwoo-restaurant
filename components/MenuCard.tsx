import Image from "next/image";
import { MenuItem } from "@/types";

export default function MenuCard({ item }: { item: MenuItem }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-hanwoo-beige bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-square w-full overflow-hidden bg-hanwoo-beige-soft">
        <Image
          src={item.image}
          alt={`${item.name} 메뉴 사진`}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 90vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-semibold text-hanwoo-brown-dark">
          {item.name}
        </h3>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-hanwoo-brown">
          {item.description}
        </p>
        <p className="mt-4 text-right font-display text-lg font-bold text-hanwoo-ember">
          {item.price}
        </p>
      </div>
    </article>
  );
}
