import Link from "next/link";

const links = [
  { href: "/", label: "首页" },
  { href: "/about", label: "关于我" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="text-lg font-bold tracking-tight text-slate-900">
          <span className="text-indigo-600">my</span>blog
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-1.5 text-sm text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/admin"
            className="ml-1 rounded-md border border-slate-200 px-3 py-1.5 text-sm text-slate-500 transition hover:border-indigo-300 hover:text-indigo-600"
          >
            管理
          </Link>
        </nav>
      </div>
    </header>
  );
}
