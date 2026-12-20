import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import MarkdownContent from "@/components/MarkdownContent";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.post.findUnique({ where: { slug } });
  return {
    title: post?.title ?? "文章未找到",
    description: post?.summary ?? undefined,
  };
}

export default async function PostDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = await prisma.post.findUnique({ where: { slug } });

  if (!post || post.status !== "published") notFound();

  const neighbors = await prisma.post.findMany({
    where: { status: "published" },
    orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
    select: { id: true, slug: true, title: true },
  });
  const index = neighbors.findIndex((p) => p.id === post.id);
  const prev = index > 0 ? neighbors[index - 1] : null;
  const next = index < neighbors.length - 1 ? neighbors[index + 1] : null;

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link href="/" className="text-sm text-slate-500 hover:text-indigo-600">
        ← 返回首页
      </Link>

      <header className="mb-10 mt-6 border-b border-slate-200 pb-8">
        <h1 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
          {post.title}
        </h1>
        <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
          <span>myblog</span>
          <span className="text-slate-300">·</span>
          <time>{formatDate(post.publishedAt ?? post.createdAt)}</time>
        </div>
        {post.summary && (
          <p className="mt-4 rounded-lg bg-slate-100 px-4 py-3 text-sm leading-6 text-slate-600">
            {post.summary}
          </p>
        )}
      </header>

      <MarkdownContent content={post.content} />

      <nav className="mt-14 grid gap-3 border-t border-slate-200 pt-6 sm:grid-cols-2">
        {prev ? (
          <Link
            href={`/posts/${prev.slug}`}
            className="rounded-lg border border-slate-200 bg-white p-4 text-sm transition hover:border-indigo-300"
          >
            <span className="block text-xs text-slate-400">上一篇</span>
            <span className="mt-1 block text-slate-800">{prev.title}</span>
          </Link>
        ) : (
          <div />
        )}
        {next && (
          <Link
            href={`/posts/${next.slug}`}
            className="rounded-lg border border-slate-200 bg-white p-4 text-right text-sm transition hover:border-indigo-300"
          >
            <span className="block text-xs text-slate-400">下一篇</span>
            <span className="mt-1 block text-slate-800">{next.title}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
