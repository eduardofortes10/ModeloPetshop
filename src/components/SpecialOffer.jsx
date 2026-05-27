import { CalendarCheck, CheckCircle2 } from 'lucide-react';
import { whatsappLink } from '../data.js';

export default function SpecialOffer() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="section-shell">
        <div className="overflow-hidden rounded-[36px] bg-ink shadow-soft">
          <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="p-7 sm:p-10 lg:p-14">
              <span className="inline-flex rounded-full bg-honey px-4 py-2 text-sm font-black text-ink">
                Oferta fictícia da semana
              </span>
              <h2 className="mt-6 text-3xl font-black leading-tight text-white sm:text-4xl">Pacote Banho + Tosa</h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-200">
                Inclui banho completo, tosa higiênica, corte de unhas e perfume pet para deixar o cuidado mais prático.
              </p>
              <ul className="mt-7 grid gap-3 text-sm font-bold text-white sm:grid-cols-2">
                {['Banho completo', 'Tosa higiênica', 'Corte de unhas', 'Perfume pet'].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="text-honey" size={18} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-center bg-aqua-600 p-7 text-white sm:p-10 lg:p-14">
              <span className="text-sm font-bold uppercase text-aqua-100">Preço promocional</span>
              <strong className="mt-3 text-5xl font-black">R$ 119</strong>
              <span className="mt-2 text-sm font-semibold text-aqua-50">Valor fictício para pets de pequeno porte</span>
              <a href={whatsappLink} className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-black text-aqua-600 shadow-card transition hover:-translate-y-0.5">
                <CalendarCheck size={18} aria-hidden="true" />
                Agendar pacote
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
