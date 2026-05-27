import { Facebook, Instagram, MessageCircle, PawPrint } from 'lucide-react';
import { navLinks, whatsappLink } from '../data.js';

export default function Footer() {
  return (
    <footer className="bg-white py-12">
      <div className="section-shell">
        <div className="grid gap-9 border-b border-slate-100 pb-10 md:grid-cols-[1.2fr_0.8fr_1fr_0.8fr]">
          <div>
            <a href="#inicio" className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-aqua-100 text-aqua-600">
                <PawPrint size={23} aria-hidden="true" />
              </span>
              <span className="text-lg font-black text-ink">PetCare Feliz</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-600">
              Modelo fictício de landing page para pet shop, criado para portfólio freelancer.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase text-ink">Links rápidos</h3>
            <div className="mt-4 grid gap-2">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className="text-sm font-semibold text-slate-600 hover:text-aqua-600">
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase text-ink">Endereço</h3>
            <p className="mt-4 text-sm leading-6 text-slate-600">Rua das Patinhas, 123 - Vila Feliz, São Paulo/SP</p>
            <a href={whatsappLink} className="mt-3 inline-flex items-center gap-2 text-sm font-black text-aqua-600">
              <MessageCircle size={16} aria-hidden="true" />
              (11) 99999-9999
            </a>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase text-ink">Redes sociais</h3>
            <div className="mt-4 flex gap-3">
              <a className="grid h-10 w-10 place-items-center rounded-full bg-aqua-50 text-aqua-600 transition hover:bg-aqua-600 hover:text-white" href="#" aria-label="Instagram fictício">
                <Instagram size={19} />
              </a>
              <a className="grid h-10 w-10 place-items-center rounded-full bg-aqua-50 text-aqua-600 transition hover:bg-aqua-600 hover:text-white" href="#" aria-label="Facebook fictício">
                <Facebook size={19} />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 pt-6 text-sm text-slate-500 sm:flex-row">
          <span>© 2026 PetCare Feliz. Todos os direitos reservados.</span>
          <span>Projeto fictício para demonstração profissional.</span>
        </div>
      </div>
    </footer>
  );
}
