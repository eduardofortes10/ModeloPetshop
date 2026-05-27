import { MessageCircle } from 'lucide-react';
import { products, whatsappLink } from '../data.js';

export default function Products() {
  return (
    <section id="produtos" className="bg-white py-20 sm:py-24">
      <div className="section-shell">
        <div>
          <span className="section-kicker">Produtos</span>
          <h2 className="section-title">Itens para cuidar também em casa</h2>
          <p className="section-copy">
            Uma seleção fictícia de produtos para complementar a rotina de higiene, conforto e diversão do seu pet.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {products.map(({ icon: Icon, name, description }) => (
            <article
              key={name}
              className="rounded-[26px] border border-slate-100 bg-white p-5 shadow-card transition duration-300 hover:-translate-y-1 hover:border-aqua-100"
            >
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-honey/70 text-ink">
                <Icon size={22} aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-lg font-black text-ink">{name}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
              <a href={whatsappLink} className="mt-5 inline-flex items-center gap-2 text-sm font-black text-aqua-600">
                <MessageCircle size={16} aria-hidden="true" />
                Consultar disponibilidade
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
