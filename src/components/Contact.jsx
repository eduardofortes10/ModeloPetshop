import { MapPinned, MessageCircle } from 'lucide-react';
import { contactItems, whatsappLink } from '../data.js';

export default function Contact() {
  return (
    <section id="contato" className="bg-slate-50 py-20 sm:py-24">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-center">
          <div>
            <span className="section-kicker">Contato</span>
            <h2 className="section-title">Agende em poucos cliques</h2>
            <p className="section-copy">
              Fale pelo WhatsApp, consulte horários e combine o melhor cuidado para o seu pet.
            </p>

            <div className="mt-8 grid gap-4">
              {contactItems.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-4 rounded-[22px] bg-white p-4 shadow-card">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-aqua-50 text-aqua-600">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <span className="text-sm font-bold leading-6 text-slate-700">{label}</span>
                </div>
              ))}
            </div>

            <a href={whatsappLink} className="primary-button mt-8">
              <MessageCircle size={19} aria-hidden="true" />
              Agendar pelo WhatsApp
            </a>
          </div>

          <div className="min-h-[390px] overflow-hidden rounded-[36px] bg-white shadow-soft">
            <div className="relative h-full min-h-[390px] bg-[linear-gradient(135deg,#ccfbf1_0%,#dff3ff_45%,#ffe59a_100%)] p-6">
              <div className="absolute inset-6 rounded-[30px] border border-white/70 bg-white/45" />
              <div className="relative flex h-full min-h-[342px] flex-col justify-between">
                <div className="w-fit rounded-full bg-white px-4 py-2 text-sm font-black text-aqua-600 shadow-sm">
                  Localização fictícia
                </div>
                <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-white text-aqua-600 shadow-soft">
                  <MapPinned size={42} aria-hidden="true" />
                </div>
                <div className="rounded-[24px] bg-white p-5 shadow-card">
                  <strong className="block text-lg text-ink">PetCare Feliz</strong>
                  <span className="mt-2 block text-sm leading-6 text-slate-600">
                    Rua das Patinhas, 123 - Vila Feliz, São Paulo/SP
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 rounded-[36px] bg-ink px-6 py-12 text-center shadow-soft sm:px-10">
          <h2 className="text-3xl font-black text-white sm:text-4xl">Seu pet merece esse cuidado</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-200">
            Agende agora e proporcione mais conforto, higiene e carinho para o seu melhor amigo.
          </p>
          <a href={whatsappLink} className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-honey px-6 py-3 text-sm font-black text-ink shadow-card transition hover:-translate-y-0.5">
            <MessageCircle size={19} aria-hidden="true" />
            Agendar agora
          </a>
        </div>
      </div>
    </section>
  );
}
