import Link from "next/link";
import type { Post } from "@prisma/client";
import { formatDate } from "@/lib/utils";

export default function PostCard({ post }: { post: Post }) {
  return (
    <article className="group flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md">
      <div className="mb-2 flex items-center gap-2 text-xs text-slate-400">
        <span>{formatDate(post.publishedAt ?? post.createdAt)}</span>
        {post.status === "draft" && (
          <span className="rounded bg-amber-100 px-1.5 py-0.5 text-amber-700">
            草稿
          </span>
        )}
      </div>
      <h2 className="mb-2 text-lg font-semibold text-slate-900 group-hover:text-indigo-600">
        <Link href={`/posts/${post.slug}`}>{post.title}</Link>
      </h2>
      <p className="line-clamp-3 flex-1 text-sm leading-6 text-slate-600">
        {post.summary || post.content.slice(0, 120)}
      </p>
      <Link
        href={`/posts/${post.slug}`}
        className="mt-4 text-sm font-medium text-indigo-600 hover:text-indigo-800"
      >
        阅读全文 →
      </Link>
    </article>
  );
}
