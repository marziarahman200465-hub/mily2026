import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MRMonogram } from './MRMonogram';

interface PreloaderProps {
  brandName: string;
  subtitle: string;
}

export function Preloader({ brandName, subtitle }: PreloaderProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => setVisible(false), prefersReduced ? 120 : 2850);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0D1E37] overflow-hidden"
          aria-hidden="true"
        >
          {/* Warm Satin Champagne-Gold Ambient Glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.72 }}
            animate={{ opacity: [0, 0.45, 0.3], scale: [0.72, 1.12, 1] }}
            transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute w-[480px] h-[340px] rounded-full bg-[#E9BC82]/22 blur-[120px]"
          />

          {/* 3D Perspective Visiting-Card Entrance Stage */}
          <div style={{ perspective: '1500px' }} className="relative flex flex-col items-center px-6">
            <motion.div
              initial={{
                opacity: 0,
                rotateX: 30,
                rotateY: -42,
                rotateZ: -4,
                scale: 0.7,
                y: 22,
              }}
              animate={{
                opacity: 1,
                rotateX: [30, -4, 0],
                rotateY: [-42, 8, 0],
                rotateZ: [-4, 1, 0],
                scale: [0.7, 1.04, 1],
                y: [22, -4, 0],
              }}
              transition={{
                duration: 1.55,
                times: [0, 0.62, 1],
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative"
            >
              {/* Recessed 3D Navy Depth Plate */}
              <div
                style={{ transform: 'translateZ(-18px)' }}
                className="absolute inset-0 rounded-[18px] bg-[#081324] border border-[#D9A96D]/35 blur-[1px]"
              />

              {/* Visiting Card MR Gold Emblem */}
              <div
                style={{ transform: 'translateZ(10px)' }}
                className="relative rounded-[18px] overflow-hidden shadow-[0_32px_84px_-16px_rgba(233,188,130,0.42)]"
              >
                <MRMonogram variant="card" size={300} />

                {/* Silky Diagonal Satin-Gold Foil Sweep */}
                <motion.div
                  initial={{ x: '-145%', opacity: 0 }}
                  animate={{ x: '165%', opacity: [0, 0.85, 0] }}
                  transition={{
                    duration: 1.25,
                    delay: 0.72,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="pointer-events-none absolute inset-0 w-2/3 skew-x-[-22deg] bg-gradient-to-r from-transparent via-[#FDECBE]/35 to-transparent"
                />
              </div>
            </motion.div>

            {/* Name & Visiting Card Diamond Rule */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-center"
            >
              <div className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8F6F5]">
                {brandName}
              </div>

              <div className="mt-2 text-xs sm:text-sm tracking-wide text-[#F2D396]">
                {subtitle}
              </div>
            </motion.div>

            {/* Continuous Satin-Gold Progress Hairline */}
            <div className="mt-6 w-52 h-[2px] bg-[#1E3B63] overflow-hidden rounded-full">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 2.35, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left bg-gradient-to-r from-[#B1884E] via-[#E9BC82] to-[#FDECBE]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
