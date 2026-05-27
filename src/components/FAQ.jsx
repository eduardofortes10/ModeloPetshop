import { faqs } from '../data.js';

export default function FAQ() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <span className="section-kicker">FAQ</span>
          <h2 className="section-title">Perguntas frequentes</h2>
          <p className="section-copy">
            Respostas simples para reduzir dúvidas antes do agendamento e deixar a experiência mais direta.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={faq.question}
              className="group rounded-[24px] border border-slate-100 bg-white p-5 shadow-card open:border-aqua-100"
              open={index === 0}
            >
              <summary className="cursor-pointer list-none text-base font-black text-ink">
                <span className="flex items-center justify-between gap-4">
                  {faq.question}
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-aqua-50 text-aqua-600 transition group-open:rotate-45">
                    +
                  </span>
                </span>
              </summary>
              <p className="mt-4 text-sm leading-6 text-slate-600">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
