import { CalendarCheck } from 'lucide-react';
import { services, whatsappLink } from '../data.js';

export default function Services() {
  return (
    <section id="servicos" className="bg-white py-20 sm:py-24">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="section-kicker">Serviços</span>
            <h2 className="section-title">Rotina de cuidado completa</h2>
            <p className="section-copy">
              Serviços pensados para higiene, conforto e bem-estar, com atendimento cuidadoso para cães e gatos.
            </p>
          </div>
          <a href={whatsappLink} className="secondary-button w-fit">
            <CalendarCheck size={18} aria-hidden="true" />
            Ver horários
          </a>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, name, description, price }) => (
            <article
              key={name}
              className="group rounded-[28px] border border-slate-100 bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-aqua-100 hover:shadow-soft"
            >
              <div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-aqua-50 text-aqua-600 transition group-hover:bg-aqua-600 group-hover:text-white">
                <Icon size={25} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-black text-ink">{name}</h3>
              <p className="mt-3 min-h-20 text-sm leading-6 text-slate-600">{description}</p>
              <div className="mt-5 flex items-center justify-between gap-4">
                <span className="rounded-full bg-honey/70 px-3 py-1 text-sm font-black text-ink">{price}</span>
                <a href={whatsappLink} className="text-sm font-black text-aqua-600 transition hover:text-aqua-500">
                  Agendar
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
