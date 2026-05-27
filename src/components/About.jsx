import { Heart, PawPrint } from 'lucide-react';

export default function About() {
  return (
    <section id="sobre" className="bg-slate-50 py-20 sm:py-24">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div className="relative min-h-[360px] overflow-hidden rounded-[36px] bg-aqua-100 shadow-soft">
          <img
            src="/petcare-hero.png"
            alt="Ambiente acolhedor da PetCare Feliz"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/45 to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-[24px] bg-white/92 p-4 shadow-card backdrop-blur">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-aqua-50 text-aqua-600">
              <Heart size={22} aria-hidden="true" />
            </span>
            <p className="text-sm font-bold leading-6 text-slate-700">
              Atendimento acolhedor, seguro e pensado para cada pet.
            </p>
          </div>
        </div>

        <div>
          <span className="section-kicker">Sobre</span>
          <h2 className="section-title">Um espaço feito para cuidar com calma</h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            A PetCare Feliz nasceu para oferecer um atendimento mais humano, cuidadoso e confortável para cães e gatos.
            Nosso objetivo é garantir que cada pet seja tratado com carinho, segurança e atenção em todos os detalhes.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {['Horários organizados', 'Produtos adequados', 'Equipe atenciosa', 'Comunicação simples'].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-card">
                <PawPrint className="text-aqua-600" size={20} aria-hidden="true" />
                <span className="text-sm font-bold text-slate-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
