import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getItemBySlug, getItemsByCategory, itemToSlug, categoryMeta, catalogData } from "@/lib/data";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return catalogData.map((item) => ({
    slug: itemToSlug(item.itemname),
  }));
}

export default async function ItemPage({ params }: Props) {
  const { slug } = await params;
  const item = getItemBySlug(slug);

  if (!item) {
    notFound();
  }

  const meta = categoryMeta[item.category] ?? {
    description: "",
    color: "#0d0d0d",
  };

  const related = getItemsByCategory(item.category)
    .filter((r) => r.itemname !== item.itemname)
    .slice(0, 4);

  return (
    <main className="min-h-screen" style={{ background: "var(--paper)" }}>
      <nav
        className="sticky top-0 z-50 px-6 md:px-12 py-4 flex items-center gap-4 backdrop-blur-md"
        style={{
          background: "rgba(245,242,236,0.92)",
          borderBottom: "1px solid #e8e4dc",
        }}
      >
        <Link
          href="/"
          className="flex items-center gap-2 text-sm font-medium hover:opacity-70 transition-opacity"
          style={{ fontFamily: "var(--font-body)", color: "var(--ink)" }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 5l-7 7 7 7"/>
          </svg>
          All Categories
        </Link>
        <span style={{ color: "var(--muted)" }}>/</span>
        <span className="text-sm" style={{ color: meta.color, fontFamily: "var(--font-body)" }}>
          {item.category}
        </span>
        <span style={{ color: "var(--muted)" }}>/</span>
        <span className="text-sm truncate max-w-[160px]" style={{ color: "var(--muted)", fontFamily: "var(--font-body)" }}>
          {item.itemname}
        </span>
      </nav>
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="relative">
            <div
              className="rounded-3xl overflow-hidden aspect-[4/3] relative img-zoom"
              style={{ background: "#e8e4dc" }}
            >
              <Image
                src={item.image}
                alt={item.itemname}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
                unoptimized
              />
            </div>
            <div
              className="absolute top-5 left-5 flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
              style={{
                background: "var(--ink)",
                color: "var(--paper)",
                fontFamily: "var(--font-body)",
              }}
            >
              <span>{item.category}</span>
            </div>
          </div>
          <div className="flex flex-col">
            <p
              className="text-xs tracking-[0.3em] uppercase mb-3"
              style={{ color: meta.color, fontFamily: "var(--font-body)" }}
            >
              {item.category}
            </p>
            <h1
              className="font-display leading-none mb-8"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(3rem, 6vw, 5rem)",
                color: "var(--ink)",
              }}
            >
              {item.itemname.toUpperCase()}
            </h1>
            <div className="h-px mb-8" style={{ background: "var(--ink)" }} />
            <div className="space-y-0">
              <p
                className="text-xs tracking-[0.25em] uppercase mb-4"
                style={{ color: "var(--muted)", fontFamily: "var(--font-body)" }}
              >
                Specifications
              </p>
              <div className="divide-y" style={{ borderColor: "#e8e4dc" }}>
                {item.itemprops.map((prop) => (
                  <div
                    key={prop.label}
                    className="flex items-center justify-between py-4"
                  >
                    <span
                      className="text-sm"
                      style={{ color: "var(--muted)", fontFamily: "var(--font-body)" }}
                    >
                      {prop.label}
                    </span>
                    <span
                      className="text-sm font-semibold text-right ml-4"
                      style={{ color: "var(--ink)", fontFamily: "var(--font-body)" }}
                    >
                      {prop.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      {related.length > 0 && (
        <section
          className="border-t mt-8"
          style={{ borderColor: "#e8e4dc" }}
        >
          <div className="max-w-6xl mx-auto px-6 md:px-12 py-16">
            <h2
              className="font-display text-4xl mb-8"
              style={{ fontFamily: "var(--font-display)", color: meta.color }}
            >
              MORE {item.category.toUpperCase()}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 flex- flex-col h-full">
              {related.map((rel) => (
                <Link key={rel.itemname} href={`/item/${itemToSlug(rel.itemname)}`} className="group block">
                  <article
                    className="item-card rounded-2xl overflow-hidden"
                    style={{ background: "#fff", border: "1.5px solid #e8e4dc" }}
                  >
                    <div className="img-zoom aspect-[4/3] relative bg-gray-100 overflow-hidden">
                      <Image
                        src={rel.image}
                        alt={rel.itemname}
                        fill
                        className="object-cover"
                        sizes="25vw"
                        unoptimized
                      />
                    </div>
                    <div className="p-3">
                      <p
                        className="text-[10px] tracking-widest uppercase mb-1"
                        style={{ color: meta.color, fontFamily: "var(--font-body)" }}
                      >
                        {rel.category}
                      </p>
                      <h3
                        className="text-sm font-semibold leading-tight"
                        style={{ fontFamily: "var(--font-body)", color: "var(--ink)" }}
                      >
                        {rel.itemname}
                      </h3>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      <footer
        className="py-8 text-center text-sm"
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
