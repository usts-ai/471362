import React from 'react';
import { motion } from 'framer-motion';

const navItems = [
  'Vision',
  'Impact',
  'Méthodologie',
  'Ressources',
  'Newsletter',
];

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#1C1C1C]/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <motion.div
          className="flex items-center gap-2"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-[#8B0000] via-[#FF6F00] to-[#FFDB58] shadow-lg shadow-[#8B0000]/40">
            <span className="text-xs font-extrabold tracking-tight text-[#FAF3E0]">
              LEC
            </span>
          </div>
          <div className="leading-tight">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#FFDB58]">
              L&apos;Effet de Levier Citoyen
            </p>
            <p className="text-sm text-[#FAF3E0]/80">
              Transformer l&apos;indignation en impact concret
            </p>
          </div>
        </motion.div>

        <nav className="hidden items-center gap-8 text-sm md:flex">
          {navItems.map((item) => (
            <motion.button
              key={item}
              type="button"
              className="relative text-sm text-[#FAF3E0]/80 transition-colors hover:text-[#FFDB58]"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              <span>{item}</span>
              <motion.span
                className="absolute inset-x-0 -bottom-1 h-[2px] origin-center rounded-full bg-gradient-to-r from-[#8B0000] via-[#FF6F00] to-[#FFDB58]"
                initial={{ scaleX: 0, opacity: 0 }}
                whileHover={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.25 }}
              />
            </motion.button>
          ))}
          <motion.button
            type="button"
            className="rounded-full bg-gradient-to-r from-[#8B0000] via-[#FF6F00] to-[#FFDB58] px-4 py-2 text-xs font-semibold uppercase tracking-wide text-[#1C1C1C] shadow-lg shadow-[#8B0000]/40"
            whileHover={{ y: -2, boxShadow: '0 18px 45px rgba(0,0,0,0.45)' }}
            whileTap={{ scale: 0.96 }}
          >
            Découvrir le manifeste
          </motion.button>
        </nav>

        <div className="flex items-center md:hidden">
          <motion.button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white"
            whileTap={{ scale: 0.94 }}
          >
            <span className="sr-only">Ouvrir la navigation</span>
            <motion.span
              className="absolute h-[2px] w-4 rounded-full bg-white"
              animate={{
                rotate: isOpen ? 45 : 0,
                y: isOpen ? 0 : -4,
              }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            />
            <motion.span
              className="absolute h-[2px] w-4 rounded-full bg-white"
              animate={{
                opacity: isOpen ? 0 : 1,
              }}
              transition={{ duration: 0.15 }}
            />
            <motion.span
              className="absolute h-[2px] w-4 rounded-full bg-white"
              animate={{
                rotate: isOpen ? -45 : 0,
                y: isOpen ? 0 : 4,
              }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            />
          </motion.button>
        </div>
      </div>

      <motion.div
        className="border-t border-white/10 bg-[#1C1C1C]/95 backdrop-blur-xl md:hidden"
        initial={false}
        animate={{
          height: isOpen ? 'auto' : 0,
          opacity: isOpen ? 1 : 0,
        }}
        transition={{ duration: 0.25, ease: 'easeInOut' }}
      >
        <div className="mx-auto flex max-w-6xl flex-col space-y-2 px-4 pb-4 pt-2 text-sm">
          {navItems.map((item) => (
            <button
              key={item}
              type="button"
              className="w-full rounded-lg px-3 py-2 text-left text-[#FAF3E0]/90 transition-colors hover:bg-white/5 hover:text-[#FFDB58]"
            >
              {item}
            </button>
          ))}
          <button
            type="button"
            className="mt-2 w-full rounded-full bg-gradient-to-r from-[#8B0000] via-[#FF6F00] to-[#FFDB58] px-4 py-2 text-xs font-semibold uppercase tracking-wide text-[#1C1C1C]"
          >
            Manifeste citoyen
          </button>
        </div>
      </motion.div>
    </header>
  );
};

