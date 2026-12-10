import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { POSTS } from "@/data/posts";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  return post
    ? { title: `${post.title} | Subroto`, description: post.excerpt }
    : {};
}

function TableOfContents({ headings }: { headings: string[] }) {
  return (
    <aside className="hidden lg:flex flex-col items-start gap-2 w-[260px] shrink-0">
      <h4 className="text-[12px] font-mono uppercase tracking-widest text-[#8A8A9A] mb-3">
        Table of Contents
      </h4>
      <nav className="space-y-1.5">
        {headings.map((h, i) => (
          <Link
            key={i}
            href={`#${h.toLowerCase().replace(/\s+/g, "-")}`}
            className="text-[14px] text-[#A0A0B0] hover:text-[#6869E8] transition-colors"
          >
            {h}
          </Link>
        ))}
      </nav>
    </aside>
  );
}

function KeyTakeaways({ items }: { items: string[] }) {
  return (
    <section className="mt-16 border border-[#1f1f2e] rounded-lg p-8 bg-[#0F0F13]">
      <h3 className="text-xl font-semibold text-[#F0F0F0] mb-6 border-b border-[#1f1f2e] pb-3">
        Key Takeaways
      </h3>
      <ul className="space-y-3 text-[#cfcfdc] leading-relaxed">
        {items.map((item, i) => (
          <li key={i} className="flex gap-3">
            <span className="text-[#6869E8] font-bold shrink-0">
              {i + 1}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function RelatedArticles({ currentSlug }: { currentSlug: string }) {
  const related = POSTS.filter((p) => p.slug !== currentSlug).slice(0, 2);

  return (
    <section className="mt-16">
      <h3 className="text-xl font-semibold text-[#F0F0F0] mb-6 border-b border-[#1f1f2e] pb-3">
        Related Articles
      </h3>
      <div className="grid gap-6 md:grid-cols-2">
        {related.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group flex flex-col gap-3 p-5 rounded-lg border border-[#1A1A1A] hover:border-[#6869E8]/50 transition-colors bg-[#0F0F13]"
          >
            <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-widest">
              <span className="px-2 py-1 border border-[#6869E8]/50 bg-[#6869E8]/10 text-[#8B8CF0]">
                {post.tag}
              </span>
              <span className="text-[#8A8A9A]">{post.date}</span>
            </div>
            <h4 className="text-lg font-semibold text-[#F0F0F0] group-hover:text-[#6869E8] transition-colors">
              {post.title}
            </h4>
            <p className="text-[#8A8A9A] text-base leading-relaxed">{post.excerpt}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  // Extract heading2 blocks for Table of Contents
  const headings = post.content
    .filter((block): block is { type: "heading2"; text: string } => block.type === "heading2")
    .map((b) => b.text);

  // Extract key-takeaways block
  const keyTakeawaysBlock = post.content.find(
    (b): b is { type: "key-takeaways"; items: string[] } => b.type === "key-takeaways"
  );

  return (
    <main className="min-h-screen bg-[#0A0A0A]">
      <nav className="max-w-7xl mx-auto px-5 md:px-8 py-6">
        <Link
          href="/#blog"
          className="inline-flex items-center gap-2 text-[13px] font-mono text-[#8B8CF0] hover:text-white transition-colors"
        >
          ← Back to Blog
        </Link>
      </nav>

      <article className="max-w-7xl mx-auto px-5 md:px-8 py-12">
        {/* Cover Image */}
        <div className="relative h-80 lg:h-[300px] rounded-lg overflow-hidden mb-10 border border-[#1f1f2e]">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute bottom-6 left-6">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 border border-[#6869E8]/50 bg-[#6869E8]/10 text-[#8B8CF0] text-[11px] font-mono uppercase tracking-widest">
              {post.tag}
            </span>
          </div>
        </div>

        {/* Meta */}
        <div className="mt-6 flex items-center gap-3 text-[11px] font-mono uppercase tracking-widest text-[#8A8A9A]">
          <span>{post.date}</span>
          <span>·</span>
          <span>{post.readTime}</span>
        </div>

        <div className="lg:flex lg:gap-12 mt-10">
          {/* Main Content */}
          <div className="lg:w-2/3">
            <h1 className="border-l-4 border-[#6869E8] pl-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              {post.title}
            </h1>

            <div className="mt-12 space-y-10 text-[#cfcfdc] leading-relaxed max-w-none">
              {post.content.map((block, i) => {
                if (block.type === "paragraph") {
                  return <p key={i} className="mb-4">{block.text}</p>;
                }
                if (block.type === "heading2") {
                  return (
                    <h2
                      key={i}
                      id={block.text.toLowerCase().replace(/\s+/g, "-")}
                      className="mt-12 mb-6 text-2xl font-semibold text-[#F0F0F0] border-b border-[#1f1f2e] pb-2"
                    >
                      {block.text}
                    </h2>
                  );
                }
                if (block.type === "heading3") {
                  return (
                    <h3
                      key={i}
                      id={block.text.toLowerCase().replace(/\s+/g, "-")}
                      className="mt-8 mb-4 text-xl font-semibold text-[#F0F0F0]"
                    >
                      {block.text}
                    </h3>
                  );
                }
                if (block.type === "list") {
                  return (
                    <ul key={i} className="mt-4 mb-6 space-y-2 list-disc pl-6 text-[#cfcfdc]">
                      {block.items.map((item, j) => (
                        <li key={j} className="mb-2">{item}</li>
                      ))}
                    </ul>
                  );
                }
                if (block.type === "code") {
                  return (
                    <div key={i} className="mt-6 mb-6 rounded-lg border border-[#1f1f2e] bg-[#0A0A0A] overflow-hidden">
                      <pre className="p-4 overflow-x-auto text-sm font-mono text-[#cfcfdc]">
                        <code className="block">{block.code}</code>
                      </pre>
                    </div>
                  );
                }
                if (block.type === "key-takeaways") {
                  return <KeyTakeaways items={block.items} key={i} />;
                }
                if (block.type === "related-articles") {
                  return (
                    <RelatedArticles key={i} currentSlug={slug} />
                  );
                }
                return null;
              })}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:w-1/3">
            <TableOfContents headings={headings} />
          </div>
        </div>
      </article>
    </main>
  );
}
