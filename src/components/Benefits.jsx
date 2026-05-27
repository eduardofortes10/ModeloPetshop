import { benefits } from '../data.js';

export default function Benefits() {
  return (
    <section className="bg-aqua-50 py-20 sm:py-24">
      <div className="section-shell">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-kicker">Por que escolher</span>
          <h2 className="section-title">Uma experiência tranquila para você e seu pet</h2>
          <p className="section-copy mx-auto">
            A PetCare Feliz combina processos simples, equipe atenciosa e um ambiente acolhedor para tornar o cuidado
            mais leve.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map(({ icon: Icon, title }) => (
            <div key={title} className="flex items-center gap-4 rounded-[24px] bg-white p-5 shadow-card">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-skySoft text-aqua-600">
                <Icon size={23} aria-hidden="true" />
              </span>
              <strong className="text-base text-ink">{title}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
