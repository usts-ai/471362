import React from 'react';
import { motion } from 'framer-motion';

const impactItems = [
  {
    label: 'Lecteurs impliqués',
    value: '12 400+',
    trend: '+38 %',
    tone: 'accent',
    description:
      'Un lectorat qui cherche moins l’info brute que des chemins d’action concrets et réalistes.',
  },
  {
    label: 'Guides pratiques',
    value: '54',
    trend: '+18',
    tone: 'red',
    description:
      'Des formats longs, documentés, pour décoder les mécanismes institutionnels et les leviers de pression.',
  },
  {
    label: 'Campagnes accompagnées',
    value: '27',
    trend: 'en cours',
    tone: 'gold',
    description:
      'Des collectifs accompagnés dans la structuration de leurs stratégies de mobilisation.',
  },
];

export const ImpactSection: React.FC = () => {
  return (
    <section className="relative border-y border-white/10 bg-black/20 py-12 sm:py-16 lg:py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(139,0,0,0.25)_0,transparent_55%),radial-gradient(circle_at_right,rgba(250,243,224,0.1)_0,transparent_55%)]" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:gap-14 lg:px-8">
        <motion.div
          className="max-w-xl space-y-4 sm:space-y-5"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#FFDB58]">
            Impact éditorial
          </p>
          <h2 className="text-balance text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Un blog pensé comme un tableau de bord de l&apos;action citoyenne
          </h2>
          <p className="text-sm leading-relaxed text-[#FAF3E0]/80 sm:text-base">
            L&apos;Effet de Levier Citoyen n&apos;est pas un simple blog
            d&apos;opinion. C&apos;est une cartographie vivante des stratégies
            d&apos;engagement possibles&nbsp;: comment interpeller, mesurer,
            documenter, négocier, faire alliance. Chaque contenu est relié à un
            objectif concret.
          </p>
          <p className="text-sm leading-relaxed text-[#FAF3E0]/70">
            L&apos;interface met en scène ces dynamiques&nbsp;: indicateurs
            d&apos;impact, mises en avant éditoriales, repères clairs entre
            temps long et actions rapides. L&apos;utilisateur voit immédiatement
            où placer son énergie.
          </p>
        </motion.div>

        <motion.div
          className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-3"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          {impactItems.map((item, index) => {
            let colorClasses =
              'from-[#8B0000] via-[#FF6F00] to-[#FFDB58] text-[#FFDB58]';
            if (item.tone === 'gold') {
              colorClasses =
                'from-[#FFDB58] via-[#FFDB58] to-[#FF6F00] text-[#FFDB58]';
            } else if (item.tone === 'accent') {
              colorClasses =
                'from-[#FF6F00] via-[#FFDB58] to-[#8B0000] text-[#FFDB58]';
            }
            return (
              <motion.div
                key={item.label}
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-[#FAF3E0]/85 shadow-[0_18px_45px_rgba(0,0,0,0.6)] sm:p-5"
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{
                  type: 'spring',
                  stiffness: 230,
                  damping: 18,
                  delay: index * 0.04,
                }}
              >
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${colorClasses} opacity-10`}
                />
                <div className="relative">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#FFDB58]/80">
                    {item.label}
                  </p>
                  <div className="mt-2 flex items-baseline gap-2">
                    <p className="text-2xl font-semibold text-white">
                      {item.value}
                    </p>
                    <span className="rounded-full bg-[#1C1C1C]/80 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#FFDB58]">
                      {item.trend}
                    </span>
                  </div>
                  <p className="mt-2 text-[11px] leading-relaxed">
                    {item.description}
                  </p>

                  <div className="mt-4 h-14 rounded-xl bg-black/40 p-1">
                    <div className="flex h-full items-end gap-1.5">
                      {[32, 56, 80, 64, 88, 52].map((height, idx) => (
                        <motion.div
                          key={idx}
                          className="flex-1 overflow-hidden rounded-full bg-gradient-to-t from-[#8B0000] via-[#FF6F00] to-[#FFDB58]"
                          style={{ height: `${height}%` }}
                          whileHover={{ scaleY: 1.08 }}
                          transition={{
                            type: 'spring',
                            stiffness: 260,
                            damping: 20,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

