import { StarIcon, testimonials } from '../data.js';

export default function Testimonials() {
  return (
    <section id="avaliacoes" className="bg-aqua-50 py-20 sm:py-24">
      <div className="section-shell">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-kicker">Avaliações</span>
          <h2 className="section-title">Clientes fictícios, cuidado convincente</h2>
          <p className="section-copy mx-auto">
            Depoimentos criados para demonstrar a prova social que um pet shop real poderia apresentar.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.name} className="rounded-[28px] bg-white p-6 shadow-card">
              <div className="flex gap-1 text-honey" aria-label="Avaliação 5 de 5">
                {Array.from({ length: 5 }).map((_, index) => (
                  <StarIcon key={index} size={18} fill="currentColor" aria-hidden="true" />
                ))}
              </div>
              <p className="mt-5 text-base leading-7 text-slate-600">&ldquo;{item.comment}&rdquo;</p>
              <div className="mt-6 border-t border-slate-100 pt-5">
                <strong className="block text-ink">{item.name}</strong>
                <span className="text-sm font-semibold text-aqua-600">Tutor(a) do {item.pet}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
