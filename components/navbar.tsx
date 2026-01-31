import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/70 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <span className="text-blue-600">🚗</span>
          <span>Boa Direção</span>
        </Link>

        {/* Navegação */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <Link
            href="/instructors"
            className="hover:text-slate-900 transition"
          >
            Instrutores
          </Link>

          <Link
            href="#como-funciona"
            className="hover:text-slate-900 transition"
          >
            Como funciona
          </Link>

          <Link
            href="/sou-instrutor"
            className="hover:text-slate-900 transition"
          >
            Sou instrutor
          </Link>
        </nav>

        {/* CTA */}
        <a
          href="https://wa.me/55XXXXXXXXXXX"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition"
        >
          Falar no WhatsApp
        </a>
      </div>
    </header>
  );
}
