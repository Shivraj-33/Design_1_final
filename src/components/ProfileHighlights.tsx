import { motion } from 'motion/react';
import { profileData } from '../data/profile';
import { AnimatedCounter } from './AnimatedCounter';
import { EASE_EDITORIAL, viewportOnce } from '../utils/motion';

export function ProfileHighlights() {
  return (
    <section
      aria-label="Academic Highlights"
      className="border-b border-[#0D221B]/12 bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 divide-y divide-[#0D221B]/12 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {profileData.highlights.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: EASE_EDITORIAL }}
              className={`group relative py-7 sm:px-7 ${idx === 0 ? 'lg:pl-0' : ''} ${
                idx === profileData.highlights.length - 1 ? 'lg:pr-0' : ''
              }`}
            >
              <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-[#2C6214] tabular-nums">
                0{idx + 1} · {item.label}
              </p>
              <p className="mt-2 font-serif text-2xl xl:text-[1.55rem] font-semibold text-[#0D221B] tabular-nums leading-tight sm:whitespace-nowrap">
                <AnimatedCounter value={item.value} />
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#4C5A54]">{item.detail}</p>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-0 bg-[#2C6214] transition-all duration-300 group-hover:w-full"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
