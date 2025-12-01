import React from 'react';
import { motion } from 'framer-motion';

export const Footer: React.FC = () => {
  return (
    <footer className="relative border-t border-white/10 bg-black/60 py-8 text-xs text-[#FAF3E0]/70 sm:py-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(255,219,88,0.18)_0,transparent_55%)] opacity-80" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-end sm:justify-between sm:px-6 lg:px-8">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-[#8B0000] via-[#FF6F00] to-[#FFDB58] shadow-lg shadow-[#8B0000]/40">
              <span className="text-[11px] font-extrabold tracking-tight text-[#FAF3E0]">
                LEC
              </span>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FFDB58]">
                L&apos;Effet de Levier Citoyen
              </p>
              <p className="text-xs text-[#FAF3E0]/80">
                Démo d&apos;interface pour un blog d&apos;action citoyenne
              </p>
            </div>
          </div>
          <p className="max-w-md text-[11px] leading-relaxed text-[#FAF3E0]/80">
            Cette interface est une démonstration visuelle sans logique
            fonctionnelle. Elle donne à voir l&apos;univers possible du projet&nbsp;:
            éditorial exigeant, monétisation éthique, outils d&apos;analyse au
            service des luttes citoyennes.
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:items-end">
          <div className="flex flex-wrap gap-3 text-[11px]">
            <motion.a
              href="https://unsplash.com"
              className="rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-[#FAF3E0]/80 transition-colors hover:border-[#FFDB58] hover:text-[#FFDB58]"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              Crédit photos Unsplash &amp; Pexels
            </motion.a>
            <motion.button
              type="button"
              className="rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-[#FAF3E0]/80 transition-colors hover:border-[#FFDB58] hover:text-[#FFDB58]"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              Mentions légales fictives
            </motion.button>
            <motion.button
              type="button"
              className="rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-[#FAF3E0]/80 transition-colors hover:border-[#FFDB58] hover:text-[#FFDB58]"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              Politique de confidentialité fictive
            </motion.button>
          </div>

          <div className="flex flex-wrap gap-2 text-[10px] text-[#FAF3E0]/60">
            <span className="rounded-full bg-white/5 px-2 py-1">
              Interface purement visuelle • Aucune donnée collectée
            </span>
            <span className="rounded-full bg-white/5 px-2 py-1">
              Responsivité pensée en priorité pour le mobile
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

