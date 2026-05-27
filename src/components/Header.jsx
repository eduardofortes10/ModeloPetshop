import { Menu, PawPrint, X } from 'lucide-react';
import { useState } from 'react';
import { navLinks, whatsappLink } from '../data.js';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/60 bg-white/90 backdrop-blur-xl">
      <div className="section-shell flex h-20 items-center justify-between">
        <a href="#inicio" className="flex items-center gap-3" onClick={closeMenu}>
          <span className="grid h-11 w-11 place-items-center rounded-full bg-aqua-100 text-aqua-600">
            <PawPrint size={23} aria-hidden="true" />
          </span>
          <span>
            <span className="block text-lg font-black text-ink">PetCare Feliz</span>
            <span className="block text-xs font-semibold text-slate-500">Banho, tosa e cuidado pet</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegação principal">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-bold text-slate-600 transition hover:text-aqua-600"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={whatsappLink} className="primary-button">
            Agendar banho
          </a>
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-aqua-100 text-ink lg:hidden"
          aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-aqua-100 bg-white lg:hidden">
          <nav className="section-shell flex flex-col gap-1 py-4" aria-label="Navegação mobile">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-2xl px-3 py-3 text-sm font-bold text-slate-700 transition hover:bg-aqua-50 hover:text-aqua-600"
                onClick={closeMenu}
              >
                {link.label}
              </a>
            ))}
            <a href={whatsappLink} className="primary-button mt-3 w-full" onClick={closeMenu}>
              Agendar banho
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
