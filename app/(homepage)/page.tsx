import Link from "next/link";
import Image from "next/image";
import { catalogData, getCategories, getItemsByCategory, itemToSlug, categoryMeta } from "@/lib/data";

export default function Home() {
  const categories = getCategories();

  return (
    <main className="min-h-screen" style={{ background: "var(--paper)" }}>
      <header
        className="relative overflow-hidden"
        style={{ background: "var(--ink)", color: "var(--paper)" }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
          <p
            className="text-xs tracking-[0.3em] uppercase mb-4"
            style={{ color: "var(--accent)" }}
          >
            Multi-Category
          </p>
          <h1
            className="font-display text-7xl md:text-[10rem] leading-none tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            CATALOG
          </h1>
          <p
            className="mt-4 text-lg max-w-md"
            style={{ color: "#a09890", fontFamily: "var(--font-body)" }}
          >
            {catalogData.length} items across {categories.length} categories — Cars, Bikes,
            Phones & Computers.
          </p>
        </div>
        <div
          className="absolute bottom-0 right-0 w-1/3 h-full opacity-5"
          style={{
            background:
              "repeating-linear-gradient(45deg, var(--paper) 0, var(--paper) 1px, transparent 1px, transparent 12px)",
          }}
        />
      </header>
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 space-y-20">
        {categories.map((category, catIdx) => {
          const items = getItemsByCategory(category);
          const meta = categoryMeta[category] ?? {
            description: "",
            color: "#0d0d0d",
          };

          return (
            <section key={category}>
              <div className="flex items-end justify-between mb-8 pb-4 border-b-2 border-current" style={{ borderColor: "var(--ink)" }}>
                <div className="flex items-center gap-4">
                  <div>
                    <h2
                      className="font-display text-5xl md:text-7xl"
                      style={{ fontFamily: "var(--font-display)", color: meta.color }}
                    >
                      {category.toUpperCase()}
                    </h2>
                    <p className="text-sm mt-1" style={{ color: "var(--muted)", fontFamily: "var(--font-body)" }}>
                      {meta.description} · {items.length} items
                    </p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {items.map((item, i) => (
                  <Link
                    key={item.itemname}
                    href={`/item/${itemToSlug(item.itemname)}`}
                    className="group block"
                  >
                    <article
                      className="item-card rounded-2xl overflow-hidden cursor-pointer flex flex-col h-full"
                      style={{
                        background: "#fff",
                        border: "1.5px solid #e8e4dc",
                        animationDelay: `${i * 60}ms`,
                      }}
                    >
                      <div className="img-zoom aspect-[4/3] relative bg-gray-100 overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.itemname}
                          fill
                          className="object-cover"
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                          unoptimized
                        />
                      </div>
                      <div className="p-4">
                        <p
                          className="text-[10px] tracking-widest uppercase mb-1"
                          style={{ color: meta.color, fontFamily: "var(--font-body)" }}
                        >
                          {item.category}
                        </p>
                        <h3
                          className="font-semibold text-sm leading-tight mb-3 line-clamp-2"
                          style={{ fontFamily: "var(--font-body)", color: "var(--ink)" }}
                        >
                          {item.itemname}
                        </h3>
                        {item.itemprops[0] && (
                          <div className="flex items-center gap-1">
                            <span
                              className="text-[10px] px-2 py-0.5 rounded-full"
                              style={{
                                background: `${meta.color}15`,
                                color: meta.color,
                                fontFamily: "var(--font-body)",
                                fontWeight: 500,
                              }}
                            >
                              {item.itemprops[0].label}: {item.itemprops[0].value}
                            </span>
                          </div>
                        )}
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
      <footer
        className="mt-16 py-8 text-center text-sm"
        style={{
          background: "var(--ink)",
          color: "#a09890",
          fontFamily: "var(--font-body)",
        }}
      >
        Dynamic Multi-Category Catalog · Built with Next.js & Tailwind CSS
      </footer>
    </main>
  );
}
