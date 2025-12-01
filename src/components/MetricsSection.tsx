import React from 'react';
import { motion } from 'framer-motion';

const segments = [
  {
    label: 'Articles pédagogiques',
    value: 52,
    color: '#FF6F00',
  },
  {
    label: 'Interviews & récits',
    value: 28,
    color: '#8B0000',
  },
  {
    label: 'Guides & fiches action',
    value: 20,
    color: '#FFDB58',
  },
];

const totals = segments.reduce((sum, item) => sum + item.value, 0);

const miniSparkValues = [14, 32, 24, 42, 38, 56, 48, 64, 52];

export const MetricsSection: React.FC = () => {
  return (
    <section className="relative py-12 sm:py-16 lg:py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(139,0,0,0.22)_0,transparent_55%)]" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <motion.div
            className="space-y-4 sm:space-y-5"
            initial={{ opacity: 0, x: -26 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#FFDB58]">
              Radar éditorial
            </p>
            <h2 className="text-balance text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Visualiser en un coup d&apos;œil les forces du blog
            </h2>
            <p className="text-sm leading-relaxed text-[#FAF3E0]/80 sm:text-base">
              Cette vue synthétique permet à l&apos;équipe de piloter la ligne
              éditoriale&nbsp;: équilibre entre décryptage, récits sensibles et
              modes d&apos;emploi concrets. Les chiffres sont des données
              fictives, mais la dynamique est réelle.
            </p>

            <motion.div
              className="mt-3 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-black/80 via-black/60 to-[#2b0505]/90 p-4 sm:p-5"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#FFDB58]/80">
                    Composition des contenus
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white sm:text-base">
                    {totals} pièces publiées (données fictives)
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 text-[11px] text-[#FAF3E0]/80">
                  {segments.map((segment) => (
                    <span
                      key={segment.label}
                      className="inline-flex items-center gap-1 rounded-full bg-white/5 px-3 py-1"
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: segment.color }}
                      />
                      {segment.label}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
                <div className="relative flex items-center justify-center">
                  <svg
                    viewBox="0 0 120 120"
                    className="h-40 w-40 text-white/10 sm:h-52 sm:w-52"
                  >
                    <circle
                      cx="60"
                      cy="60"
                      r="46"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="10"
                    />
                    {segments.reduce<React.ReactNode[]>((acc, segment, index) => {
                      const previousValue = segments
                        .slice(0, index)
                        .reduce((sum, item) => sum + item.value, 0);
                      const startAngle = (previousValue / totals) * Math.PI * 2;
                      const angle = (segment.value / totals) * Math.PI * 2;
                      const endAngle = startAngle + angle;

                      const radius = 46;
                      const center = 60;
                      const startX = center + radius * Math.cos(startAngle);
                      const startY = center + radius * Math.sin(startAngle);
                      const endX = center + radius * Math.cos(endAngle);
                      const endY = center + radius * Math.sin(endAngle);
                      const largeArcFlag = angle > Math.PI ? 1 : 0;

                      const pathData = [
                        `M ${center} ${center}`,
                        `L ${startX} ${startY}`,
                        `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${endX} ${endY}`,
                        'Z',
                      ].join(' ');

                      acc.push(
                        <motion.path
                          key={segment.label}
                          d={pathData}
                          fill={segment.color}
                          initial={{ scale: 0, opacity: 0 }}
                          whileInView={{ scale: 1, opacity: 0.9 }}
                          viewport={{ once: true, amount: 0.4 }}
                          transition={{
                            duration: 0.7,
                            delay: 0.2 + index * 0.12,
                            ease: 'easeOut',
                          }}
                          whileHover={{ scale: 1.04, opacity: 1 }}
                        />,
                      );

                      return acc;
                    }, [])}
                  </svg>
                  <div className="pointer-events-none absolute flex flex-col items-center justify-center text-center text-[11px] text-[#FAF3E0]/80">
                    <span className="text-[10px] uppercase tracking-[0.22em] text-[#FFDB58]">
                      Mix éditorial
                    </span>
                    <span className="mt-1 text-sm font-semibold text-white">
                      Blog engagé
                    </span>
                  </div>
                </div>

                <div className="space-y-3 text-[11px] text-[#FAF3E0]/85 sm:text-xs">
                  <div className="rounded-2xl border border-white/10 bg-black/40 p-3">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#FFDB58]/80">
                      Courbes d&apos;attention
                    </p>
                    <div className="mt-2 h-16 rounded-xl bg-black/60 p-1">
                      <div className="flex h-full items-end gap-1.5">
                        {miniSparkValues.map((value, index) => (
                          <motion.div
                            key={index}
                            className="flex-1 overflow-hidden rounded-full bg-gradient-to-t from-[#8B0000] via-[#FF6F00] to-[#FFDB58]"
                            style={{ height: `${value}%` }}
                            initial={{ scaleY: 0 }}
                            whileInView={{ scaleY: 1 }}
                            viewport={{ once: true, amount: 0.6 }}
                            transition={{
                              duration: 0.5,
                              delay: 0.2 + index * 0.05,
                            }}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="mt-2 leading-relaxed">
                      Une courbe fictive qui illustre la façon dont les
                      contenus de fond nourrissent une attention longue, au-delà
                      de l&apos;actualité chaude.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#FFDB58]/80">
                        Newsletter
                      </p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        4 300 abonnés
                      </p>
                      <p className="mt-1 text-[11px] text-[#FAF3E0]/80">
                        Parcours fictifs inspirés des meilleurs usages
                        d&apos;emailing éthique.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#FFDB58]/80">
                        Coaching
                      </p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        12 cycles / an
                      </p>
                      <p className="mt-1 text-[11px] text-[#FAF3E0]/80">
                        Accompagnement stratégique pour collectifs et
                        organisations citoyennes.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="space-y-4 rounded-3xl border border-white/10 bg-black/40 p-4 text-sm text-[#FAF3E0]/85 shadow-[0_24px_70px_rgba(0,0,0,0.7)] sm:p-5"
            initial={{ opacity: 0, x: 26 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#FFDB58]/80">
                  Interfaces connectées
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  Quand WordPress devient hub stratégique
                </p>
              </div>
              <div className="flex flex-col items-end text-[11px] text-[#FAF3E0]/70">
                <span className="rounded-full bg-[#1C1C1C]/80 px-2 py-1">
                  GSC • GA • Emailing
                </span>
              </div>
            </div>
            <p className="text-xs leading-relaxed sm:text-sm">
              Dans la réalité du projet, Google Search Console,
              l&apos;outil d&apos;analyse et la plateforme d&apos;emailing
              deviennent des alliés pour orienter la ligne éditoriale sans la
              dénaturer. La démo illustre ce dialogue permanent entre données et
              valeurs.
            </p>
            <div className="grid grid-cols-1 gap-3 text-[11px] sm:grid-cols-3 sm:text-xs">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#FFDB58]/80">
                  Google Search Console
                </p>
                <p className="mt-1 font-semibold text-white">
                  Suivre les requêtes citoyennes
                </p>
                <p className="mt-1 text-[#FAF3E0]/80">
                  Identifier les questions qui émergent, les sujets qui
                  disparaissent, les manques à combler.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#FFDB58]/80">
                  Google Analytics
                </p>
                <p className="mt-1 font-semibold text-white">
                  Comprendre les parcours
                </p>
                <p className="mt-1 text-[#FAF3E0]/80">
                  Observer les séquences de lecture et l&apos;engagement
                  autour des contenus.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#FFDB58]/80">
                  Plateforme d&apos;emailing
                </p>
                <p className="mt-1 font-semibold text-white">
                  Nourrir la relation
                </p>
                <p className="mt-1 text-[#FAF3E0]/80">
                  Scénarios d&apos;emailing conçus comme des outils de montée en
                  puissance collective.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

