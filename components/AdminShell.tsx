import Link from "next/link";
import { logoutAction } from "@/app/admin/actions";

const nav = [
  { href: "/admin", label: "仪表盘" },
  { href: "/admin/posts", label: "文章管理" },
  { href: "/admin/posts/new", label: "写文章" },
  { href: "/admin/settings", label: "关于我设置" },
];

export default function AdminShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/admin" className="text-lg font-bold text-slate-900">
            <span className="text-indigo-600">my</span>blog
            <span className="ml-2 text-xs font-normal text-slate-400">管理后台</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/"
              target="_blank"
              className="hidden text-sm text-slate-500 hover:text-indigo-600 sm:inline"
            >
              查看站点 ↗
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="rounded-md border border-slate-200 px-3 py-1.5 text-sm text-slate-500 transition hover:border-red-300 hover:text-red-600"
              >
                退出登录
              </button>
            </form>
          </div>
        </div>
        <nav className="border-t border-slate-100 md:hidden">
          <div className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 py-2">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap rounded-md px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-100"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </header>

      <div className="mx-auto flex max-w-6xl gap-6 px-4 py-8 sm:px-6">
        <aside className="hidden w-48 shrink-0 md:block">
          <nav className="sticky top-6 space-y-1">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-lg px-3 py-2 text-sm text-slate-600 transition hover:bg-white hover:text-indigo-600"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
