export default function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-5xl px-4 py-6 text-center text-sm text-slate-500 sm:px-6">
        <p>© {new Date().getFullYear()} myblog · 用 Next.js 构建</p>
      </div>
    </footer>
  );
}
