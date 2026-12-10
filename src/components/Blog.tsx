import Link from "next/link";
import { POSTS } from "@/data/posts";

export default function Blog() {
  return (
    <section id="blog" className="w-full bg-[#0A0A0A] py-16">
      <div className="max-w-7xl mx-auto px-5 md:px-8 space-y-12">
        <div className="space-y-6 reveal">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 border border-[#6869E8]/50 bg-[#6869E8]/10 text-[#8B8CF0] text-[14px] lg:text-[clamp(14px,1.6vh,16px)] font-mono uppercase tracking-[0.2em]">
              <span className="w-1.5 h-1.5 bg-[#6869E8]" />
              05 / Blog
            </span>
            <span className="hidden sm:block flex-1 h-px bg-gradient-to-r from-[#6869E8]/30 to-transparent" />
          </div>

          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pb-6 border-b border-[#1f1f2e]">
            <h2 className="border-l-4 border-[#6869E8] pl-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-none">
              Latest <span className="text-[#6869E8]">Blog</span>
            </h2>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 reveal-group">
          {POSTS.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group relative flex flex-col gap-4 p-6 rounded-lg overflow-hidden bg-[#111111] border border-[#1A1A1A] hover:border-[#6869E8]/50 transition-colors duration-300">
              <span aria-hidden="true" className="absolute left-0 top-0 h-full w-[3px] bg-[#6869E8] scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-300" />

              <div className="flex items-center justify-between text-[14px] lg:text-[clamp(14px,1.6vh,16px)] font-mono uppercase tracking-widest">
                <span className="text-[#8B8CF0]">{post.tag}</span>
                <span className="text-[#8A8A9A]">{post.date}</span>
              </div>

              <h3 className="text-lg lg:text-[clamp(1.05rem,2.4vh,1.35rem)] font-semibold text-[#F0F0F0] group-hover:text-[#6869E8] transition-colors leading-snug">
                {post.title}
              </h3>

              <p className="text-base text-[#8A8A9A] leading-relaxed flex-1">
                {post.excerpt}
              </p>

              <div className="flex items-center justify-between pt-2 border-t border-[#1f1f2e] text-[14px] lg:text-[clamp(14px,1.6vh,16px)] text-[#8A8A9A]">
                <span>{post.readTime}</span>
                <span className="text-[#8B8CF0] group-hover:translate-x-1 transition-transform">
                  Read more →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
