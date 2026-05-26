import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, Clock, Tag } from "lucide-react";
import { getAllPosts } from "@/lib/blog";
import { StructuredData, generateBlogListingSchema } from "@/lib/structured-data";
import Image from "next/image";

const defaultUrl = "https://amos-friday-ogbonna.vercel.app";

export const metadata: Metadata = {
  title: "Blog - Performance & Video Insights | Amos Friday Ogbonna",
  description:
    "Practical insights on social media scaling, high-frequency video creation, and profitable Meta advertising campaigns.",
  alternates: {
    canonical: `${defaultUrl}/blog`,
  },
};

export default function BlogPage() {
  const posts = getAllPosts();
  const blogSchema = generateBlogListingSchema(posts);

  return (
    <>
      <StructuredData data={blogSchema} />
      <main className="min-h-screen bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-16 text-center">
            <h1 className="mb-4 text-transit-heading text-foreground mix-blend-difference font-sans">INSIGHTS</h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground font-mono">
              Practical insights on social media scaling, high-frequency video creation, and Meta advertising.
            </p>
          </div>

          {/* Posts Grid */}
          {posts.length === 0 ? (
            <div className="rounded-none border border-border bg-card p-12 text-center">
              <p className="text-muted-foreground font-mono">No blog posts yet. Check back soon.</p>
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col border border-border bg-card transition-colors duration-300 hover:bg-secondary/20 rounded-none"
                >
                  {/* Image placeholder */}
                  {post.image ? (
                    <div className="relative aspect-video w-full overflow-hidden bg-secondary">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="aspect-video w-full bg-secondary" />
                  )}

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-6">
                    {/* Category */}
                    <div className="mb-4">
                      <span className="border border-foreground/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-muted-foreground font-mono">
                        {post.category}
                      </span>
                    </div>

                    {/* Title */}
                    <h2 className="mb-3 text-2xl font-bold text-foreground leading-tight group-hover:text-foreground/70 transition-colors uppercase tracking-tight font-sans">
                      {post.title}
                    </h2>

                    {/* Description */}
                    <p className="mb-4 flex-1 text-sm text-muted-foreground line-clamp-3 leading-relaxed font-mono">{post.description}</p>

                    {/* Meta */}
                    <div className="mt-auto flex items-center justify-between border-t border-border pt-4 text-xs font-medium text-muted-foreground uppercase tracking-widest font-mono">
                      <time dateTime={post.date}>
                        {new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                      </time>
                      <span>{post.readingTime}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
