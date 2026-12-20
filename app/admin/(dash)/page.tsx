import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";

export default async function DashboardPage() {
  const [total, published, draft, recent] = await Promise.all([
    prisma.post.count(),
    prisma.post.count({ where: { status: "published" } }),
    prisma.post.count({ where: { status: "draft" } }),
    prisma.post.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      select: { id: true, title: true, status: true, createdAt: true },
    }),
  ]);

  const stats = [
    { label: "文章总数", value: total, color: "text-indigo-600" },
    { label: "已发布", value: published, color: "text-emerald-600" },
    { label: "草稿", value: draft, color: "text-amber-600" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">仪表盘</h1>
          <p className="mt-1 text-sm text-slate-500">博客数据概览</p>
        </div>
        <Link
          href="/admin/posts/new"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          + 写文章
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <p className="text-sm text-slate-500">{s.label}</p>
            <p className={`mt-2 text-3xl font-bold ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <h2 className="text-sm font-semibold text-slate-800">最近文章</h2>
          <Link
            href="/admin/posts"
            className="text-sm text-indigo-600 hover:text-indigo-800"
          >
            查看全部 →
          </Link>
        </div>
        {recent.length === 0 ? (
          <p className="px-5 py-10 text-center text-sm text-slate-400">
            还没有文章
          </p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {recent.map((post) => (
              <li
                key={post.id}
                className="flex items-center justify-between gap-4 px-5 py-3"
              >
                <Link
                  href={`/admin/posts/${post.id}`}
                  className="truncate text-sm text-slate-800 hover:text-indigo-600"
                >
                  {post.title}
                </Link>
                <div className="flex shrink-0 items-center gap-3">
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs ${
                      post.status === "published"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {post.status === "published" ? "已发布" : "草稿"}
                  </span>
                  <span className="hidden text-xs text-slate-400 sm:inline">
                    {formatDate(post.createdAt)}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
