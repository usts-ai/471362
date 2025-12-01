import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    phase: 'Phase 1',
    title: 'Installer & sécuriser',
    description:
      'Déployer WordPress sur Infomaniak, verrouiller les accès, configurer les sauvegardes et le HTTPS.',
    details: [
      'Hébergement souverain et respectueux des données',
      'Configuration HTTPS & sécurité de base durcie',
      'Choix d’un thème léger et mobile-first',
    ],
  },
  {
    phase: 'Phase 2',
    title: 'Auditer & optimiser le SEO',
    description:
      'Analyser le contenu, les intentions de recherche et les performances techniques du site.',
    details: [
      'Audit sémantique orienté actions citoyennes',
      'Mise en place de Yoast SEO ou équivalent',
      'Connexion à Google Search Console & Analytics',
    ],
  },
  {
    phase: 'Phase 3',
    title: 'Activer la monétisation éthique',
    description:
      'Structurer un modèle économique qui soutient le projet sans trahir sa ligne éditoriale.',
    details: [
      'Création de parcours d’emailing engagés',
      'Offres de coaching alignées sur les valeurs',
      'Tableau de bord pour suivre les conversions',
    ],
  },
];

export const WorkflowSection: React.FC = () => {
  return (
    <section className="relative py-12 sm:py-16 lg:py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,219,88,0.08)_0,transparent_55%)]" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-12">
          <motion.div
            className="max-w-xl space-y-4 sm:space-y-5"
            initial={{ opacity: 0, x: -26 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#FFDB58]">
              Flux de travail
            </p>
            <h2 className="text-balance text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Une feuille de route lisible, de la technique à la stratégie
            </h2>
            <p className="text-sm leading-relaxed text-[#FAF3E0]/80 sm:text-base">
              La plateforme sert autant les lecteurs que l&apos;équipe éditoriale.
              Les coulisses sont pensées comme un véritable cockpit&nbsp;:
              tableaux de bord, repères SEO, suivi des campagnes et des sessions
              de coaching.
            </p>
          </motion.div>

          <motion.div
            className="flex-1 space-y-4 sm:space-y-5"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/40 p-3 sm:p-4">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(139,0,0,0.3)_0,transparent_55%),radial-gradient(circle_at_right,rgba(255,219,88,0.2)_0,transparent_55%)] opacity-70" />
              <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#FFDB58]/80">
                    Vue d&apos;ensemble
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white sm:text-base">
                    Blog public & back-office alignés autour des mêmes objectifs
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 text-[11px] text-[#FAF3E0]/80">
                  <span className="rounded-full bg-[#8B0000]/40 px-3 py-1">
                    Interface publique
                  </span>
                  <span className="rounded-full bg-[#FF6F00]/35 px-3 py-1">
                    Dashboard éditorial
                  </span>
                  <span className="rounded-full bg-[#FFDB58]/25 px-3 py-1">
                    Outils d&apos;analyse
                  </span>
                </div>
              </div>
            </div>

            <div className="relative grid grid-cols-1 gap-3 sm:grid-cols-3">
              {steps.map((step, index) => (
                <motion.div
                  key={step.phase}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-3 text-xs text-[#FAF3E0]/85 sm:p-4"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.15 + index * 0.08,
                    ease: 'easeOut',
                  }}
                  whileHover={{ y: -6, scale: 1.02 }}
                >
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-transparent via-[#8B0000]/15 to-[#FFDB58]/15 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="relative">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#1C1C1C]/80 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#FFDB58]">
                        {step.phase}
                      </span>
                      <div className="flex items-center gap-1 text-[10px] text-[#FAF3E0]/60">
                        <span className="inline-flex h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#8B0000] to-[#FF6F00]" />
                        <span>Étape clé</span>
                      </div>
                    </div>
                    <p className="mt-2 text-sm font-semibold text-white">
                      {step.title}
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed">
                      {step.description}
                    </p>
                    <ul className="mt-3 space-y-1.5 text-[11px] leading-relaxed">
                      {step.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex gap-1.5 text-[#FAF3E0]/80"
                        >
                          <span className="mt-[5px] h-1 w-3 rounded-full bg-gradient-to-r from-[#FF6F00] to-[#FFDB58]" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

