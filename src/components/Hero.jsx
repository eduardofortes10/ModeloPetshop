import { ArrowDown, CalendarCheck, MessageCircle, ShieldCheck, Sparkles } from 'lucide-react';
import { whatsappLink } from '../data.js';

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate min-h-[720px] overflow-hidden bg-skySoft pt-28 sm:min-h-[760px] lg:min-h-[780px]"
    >
      <img
        src="/petcare-hero.png"
        alt="Cachorro e gato em um ambiente moderno de cuidados pet"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-white via-white/92 to-white/30" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent" />

      <div className="section-shell relative flex min-h-[620px] items-center pb-24 pt-12">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-aqua-100 bg-white/80 px-4 py-2 text-sm font-bold text-aqua-600 shadow-sm backdrop-blur">
            <Sparkles size={17} aria-hidden="true" />
            Pet shop fictício para banho, tosa e bem-estar
          </div>

          <h1 className="max-w-3xl text-4xl font-black leading-tight text-ink sm:text-5xl lg:text-6xl">
            Cuidado, carinho e bem-estar para o seu pet
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Banho, tosa, produtos e atendimento especial para deixar seu melhor amigo ainda mais feliz e saudável.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={whatsappLink} className="primary-button">
              <MessageCircle size={19} aria-hidden="true" />
              Agendar pelo WhatsApp
            </a>
            <a href="#servicos" className="secondary-button">
              Ver serviços
              <ArrowDown size={18} aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { icon: CalendarCheck, text: 'Agenda rápida' },
              { icon: ShieldCheck, text: 'Ambiente seguro' },
              { icon: Sparkles, text: 'Cuidado gentil' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 rounded-2xl bg-white/80 px-4 py-3 shadow-sm backdrop-blur">
                <Icon className="text-aqua-600" size={19} aria-hidden="true" />
                <span className="text-sm font-bold text-slate-700">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
