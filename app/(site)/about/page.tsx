import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import MarkdownContent from "@/components/MarkdownContent";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "关于我" };

export default async function AboutPage() {
  const setting = await prisma.setting.findUnique({ where: { key: "about" } });

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="mb-10 rounded-2xl bg-gradient-to-br from-indigo-50 to-white p-8 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-600 text-2xl font-bold text-white">
          我
        </div>
        <h1 className="text-2xl font-bold text-slate-900">关于我</h1>
        <p className="mt-2 text-sm text-slate-500">一点点介绍，一点点交集</p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <MarkdownContent
          content={
            setting?.value ?? "这里还没有内容，去后台设置一下吧。"
          }
        />
      </div>
    </div>
  );
}
