import React from 'react';
import { motion } from 'framer-motion';

const articles = [
  {
    category: 'Méthodes d’action',
    title: 'Cartographier les pouvoirs avant d’agir : 5 questions pour clarifier le rapport de force',
    image:
      'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1600',
    readingTime: '12 min',
    tag: 'Guide long',
  },
  {
    category: 'Stratégie',
    title: 'Passer d’un coup de colère à une campagne structurée en 30 jours',
    image:
      'https://images.pexels.com/photos/3861964/pexels-photo-3861964.jpeg?auto=compress&cs=tinysrgb&w=1600',
    readingTime: '9 min',
    tag: 'Feuille de route',
  },
  {
    category: 'Monétisation éthique',
    title: 'Construire une newsletter qui respecte l’attention sans renoncer à vivre de son travail',
    image:
      'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=1600',
    readingTime: '7 min',
    tag: 'Emailing engagé',
  },
];

export const ArticlesSection: React.FC = () => {
  return (
    <section className="relative pb-16 pt-6 sm:pb-20 sm:pt-10 lg:pb-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,219,88,0.12)_0,transparent_55%)]" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-2 sm:space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#FFDB58]">
              Derniers articles fictifs
            </p>
            <h2 className="text-balance text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Un blog pour passer à l&apos;action, pas pour s&apos;épuiser
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-[#FAF3E0]/80 sm:text-base">
              Les contenus mis en avant sont de simples exemples, mais la
              structure reflète l&apos;ambition du projet&nbsp;: clarifier, outiller
              et accompagner les citoyens dans leurs choix stratégiques.
            </p>
          </div>
          <motion.button
            type="button"
            className="hidden rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF3E0]/80 sm:inline-flex"
            whileHover={{ y: -2, borderColor: '#FFDB58' }}
            whileTap={{ scale: 0.97 }}
          >
            Voir tous les dossiers
          </motion.button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-3">
          {articles.map((article, index) => (
            <motion.article
              key={article.title}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-black/40 text-xs text-[#FAF3E0]/85 shadow-[0_22px_70px_rgba(0,0,0,0.75)]"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.55,
                delay: 0.1 + index * 0.08,
                ease: 'easeOut',
              }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <div className="relative h-40 overflow-hidden sm:h-44">
                <img
                  src={article.image}
                  alt={article.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2 text-[10px] text-[#FAF3E0]/80">
                  <span className="rounded-full bg-black/70 px-2 py-1 uppercase tracking-[0.18em] text-[#FFDB58]">
                    {article.category}
                  </span>
                  <span className="rounded-full bg-white/10 px-2 py-1">
                    {article.readingTime} de lecture
                  </span>
                </div>
                <motion.span
                  className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-[#8B0000] via-[#FF6F00] to-[#FFDB58]"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.7, delay: 0.2 + index * 0.05 }}
                />
              </div>

              <div className="space-y-2 px-4 pb-4 pt-3 sm:px-4 sm:pb-5">
                <div className="flex items-center justify-between gap-2 text-[10px] text-[#FAF3E0]/70">
                  <span className="rounded-full bg-[#1C1C1C]/80 px-2 py-1 uppercase tracking-[0.18em] text-[#FFDB58]">
                    {article.tag}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#FF6F00] to-[#FFDB58]" />
                    <span>Lecture guidée</span>
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-white">
                  {article.title}
                </h3>
                <p className="text-[11px] leading-relaxed text-[#FAF3E0]/80">
                  Aperçu fictif d&apos;un article type&nbsp;: une situation concrète,
                  des leviers identifiés, un pas-à-pas pour agir avec d&apos;autres.
                </p>
                <button
                  type="button"
                  className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[#FFDB58]"
                >
                  Lire l&apos;aperçu
                  <span className="h-[1px] w-6 bg-gradient-to-r from-[#FFDB58] to-transparent" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-6 flex justify-center sm:hidden">
          <motion.button
            type="button"
            className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF3E0]/80"
            whileHover={{ y: -2, borderColor: '#FFDB58' }}
            whileTap={{ scale: 0.97 }}
          >
            Voir tous les dossiers
          </motion.button>
        </div>
      </div>
    </section>
  );
};

