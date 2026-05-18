import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Quanto tempo dura o tratamento com facetas?',
    answer: 'Dependendo dos cuidados do paciente, facetas de porcelana podem durar entre 10 e 15 anos. Com manutenção adequada e visitas regulares ao dentista, esse tempo pode ser ainda maior.',
  },
  {
    question: 'O clareamento dental causa sensibilidade?',
    answer: 'Utilizamos técnicas modernas e géis dessensibilizantes que minimizam muito o desconforto. Caso ocorra, é temporário e tratável com produtos específicos que indicamos.',
  },
  {
    question: 'A clínica aceita convênios odontológicos?',
    answer: 'Trabalhamos no modelo de livre escolha (reembolso). Fornecemos toda a documentação necessária para que você possa solicitar o reembolso junto ao seu plano de saúde.',
  },
  {
    question: 'Como faço para agendar uma primeira avaliação?',
    answer: 'Você pode agendar pelo nosso WhatsApp ou através dos contatos abaixo. Nossa equipe entrará em contato para confirmar o melhor horário.',
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-premium-gray">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-bold tracking-[0.2em] text-brand-accent uppercase mb-4">Dúvidas Frequentes</h2>
          <p className="text-4xl font-bold text-gray-900">FAQ Lumina</p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              className="bg-white rounded-2xl overflow-hidden shadow-sm"
              initial={false}
            >
              <button
                className="w-full p-6 text-left flex items-center justify-between hover:bg-blue-50/50 transition-colors"
                onClick={() => setActiveIndex(activeIndex === i ? null : i)}
              >
                <span className="font-bold text-gray-800 text-lg">{faq.question}</span>
                <ChevronDown
                  className={`text-brand-accent transition-transform duration-300 ${
                    activeIndex === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <AnimatePresence>
                {activeIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="p-6 pt-0 text-gray-500 leading-relaxed border-t border-gray-50">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
