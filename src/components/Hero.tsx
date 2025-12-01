import React from 'react';
import { motion } from 'framer-motion';

const heroImageUrl =
  'https://images.pexels.com/photos/4668357/pexels-photo-4668357.jpeg?auto=compress&cs=tinysrgb&w=1600';

const containerVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
    },
  },
};

const badgeVariants = {
  hidden: { opacity: 0, y: -10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay: 0.2, duration: 0.5 },
  },
};

const cards = [
  {
    label: 'Phase 1',
    title: 'Installation & sécurisation',
    description:
      'Un socle WordPress blindé, hébergé chez Infomaniak, pensé pour la performance et la sérénité.',
    tone: 'red',
  },
  {
    label: 'Phase 2',
    title: 'SEO & visibilité',
    description:
      'Audit éditorial et SEO complet pour faire émerger les voix citoyennes dans les moteurs de recherche.',
    tone: 'gold',
  },
  {
    label: 'Phase 3',
    title: 'Monétisation éthique',
    description:
      'Newsletter, coaching et outils d’emailing pensés comme des leviers au service du bien commun.',
    tone: 'accent',
  },
];

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden pb-16 pt-10 sm:pt-16 lg:pb-24 lg:pt-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,219,88,0.12)_0,transparent_55%),radial-gradient(circle_at_bottom,rgba(139,0,0,0.18)_0,transparent_50%)]" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-4 sm:px-6 lg:flex-row lg:items-center lg:gap-16 lg:px-8">
        <motion.div
          className="flex-1 space-y-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            className="inline-flex items-center gap-2 rounded-full border border-[#FFDB58]/30 bg-black/40 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-[#FFDB58]"
            variants={badgeVariants}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#8B0000] to-[#FF6F00]" />
            Blog d&apos;engagement citoyen
            <span className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-[#FAF3E0]/70">
              Version démo
            </span>
          </motion.div>
          <motion.h1
            className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7 }}
          >
            L&apos;Effet de Levier Citoyen&nbsp;:
            <span className="block bg-gradient-to-r from-[#FFDB58] via-[#FF6F00] to-[#8B0000] bg-clip-text text-transparent">
              transformer l&apos;indignation en stratégie d&apos;action
            </span>
          </motion.h1>

          <motion.p
            className="max-w-xl text-sm leading-relaxed text-[#FAF3E0]/80 sm:text-base"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
          >
            Une plateforme éditoriale conçue pour amplifier les voix citoyennes,
            clarifier les méthodes d&apos;action et aligner la monétisation sur
            les valeurs du projet. Ici, chaque article est pensé comme un
            levier concret pour passer de la colère à l&apos;impact.
          </motion.p>

          <motion.div
            className="flex flex-wrap items-center gap-3 sm:gap-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
          >
            <motion.button
              type="button"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#8B0000] via-[#FF6F00] to-[#FFDB58] px-6 py-2.5 text-sm font-semibold text-[#1C1C1C] shadow-xl shadow-[#8B0000]/40 sm:px-7"
              whileHover={{ y: -2, boxShadow: '0 24px 60px rgba(0,0,0,0.6)' }}
              whileTap={{ scale: 0.96 }}
            >
              Explorer les leviers citoyens
            </motion.button>
            <motion.button
              type="button"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[#FAF3E0]/80"
              whileHover={{ y: -2, borderColor: '#FFDB58', backgroundColor: 'rgba(0,0,0,0.3)' }}
              whileTap={{ scale: 0.97 }}
            >
              Voir la feuille de route
            </motion.button>
          </motion.div>

          <motion.div
            className="mt-4 grid grid-cols-2 gap-3 text-xs text-[#FAF3E0]/80 sm:mt-6 sm:grid-cols-3 sm:gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3 sm:p-4">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#FFDB58]/80">
                SEO engagé
              </p>
              <p className="mt-1 text-sm font-semibold text-white">
                Visibilité pensée pour les luttes citoyennes
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3 sm:p-4">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#FFDB58]/80">
                Monétisation éthique
              </p>
              <p className="mt-1 text-sm font-semibold text-white">
                Coaching & emailings alignés sur les valeurs
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3 sm:p-4 col-span-2 sm:col-span-1">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#FFDB58]/80">
                Plateforme solide
              </p>
              <p className="mt-1 text-sm font-semibold text-white">
                WordPress sécurisé sur Infomaniak
              </p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative flex-1"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.7, ease: 'easeOut' }}
        >
          <div className="relative mx-auto max-w-md rounded-[32px] border border-white/10 bg-white/5 p-2 shadow-[0_40px_120px_rgba(0,0,0,0.8)] backdrop-blur-2xl sm:max-w-lg lg:mx-0">
            <div className="relative overflow-hidden rounded-[26px] bg-black/60">
              <div className="absolute inset-0 bg-gradient-to-tr from-black/70 via-transparent to-[#8B0000]/40" />
              <img
                src={heroImageUrl}
                alt="Citoyens engagés lors d&apos;une action collective"
                className="h-64 w-full object-cover sm:h-80 lg:h-[360px]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black via-black/70 to-transparent" />
              <div className="absolute inset-0 mix-blend-overlay bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.16)_0,transparent_55%)]" />

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#FFDB58]">
                  Carnet de terrain
                </p>
                <p className="mt-1 text-sm font-semibold text-white sm:text-base">
                  Comment passer d&apos;une émotion brute à une stratégie
                  d&apos;action collective&nbsp;?
                </p>
                <p className="mt-2 text-[11px] leading-relaxed text-[#FAF3E0]/80 sm:text-xs">
                  Une série d&apos;articles nourris d&apos;expériences de
                  terrain, d&apos;outils concrets et de retours d&apos;usage
                  pour structurer l&apos;action citoyenne dans la durée.
                </p>
              </div>
            </div>

            <div className="absolute -bottom-10 left-4 right-4 hidden gap-3 sm:flex">
              {cards.map((card) => {
                let gradientClass = 'from-[#8B0000] to-[#FF6F00]';
                if (card.tone === 'gold') {
                  gradientClass = 'from-[#FFDB58] to-[#FF6F00]';
                } else if (card.tone === 'accent') {
                  gradientClass = 'from-[#FF6F00] to-[#FFDB58]';
                }
                return (
                  <motion.div
                    key={card.label}
                    className="relative flex-1 rounded-2xl border border-white/10 bg-black/60 p-3 text-xs text-[#FAF3E0]/85 backdrop-blur-xl"
                    whileHover={{ y: -4, scale: 1.02 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                  >
                    <div
                      className={`inline-flex items-center gap-1 rounded-full bg-gradient-to-r ${gradientClass} px-2 py-0.5 text-[10px] font-semibold text-[#1C1C1C]`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-black/40" />
                      {card.label}
                    </div>
                    <p className="mt-1 text-xs font-semibold text-white">
                      {card.title}
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed">
                      {card.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

