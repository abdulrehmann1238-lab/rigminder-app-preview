import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Sparkles, Calendar, Clock } from 'lucide-react';
import { EQUIPMENT_IMAGES } from '../../data/seedData';
import { EquipmentImage } from '../common/EquipmentImage';

export const Hero: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="top"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden bg-[#EEF2F3]"
    >
      {/* Subtle background image/video layer with neutral overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1600&q=80"
          alt=""
          className="w-full h-full object-cover opacity-15"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(245,246,244,0.92) 0%, rgba(238,242,243,0.88) 60%, rgba(245,246,244,1) 100%)',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Copy */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E3EEF3] text-[#426F87] text-xs font-semibold tracking-wider uppercase mb-5">
              SMART EQUIPMENT CARE
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[62px] font-bold text-[#172B38] tracking-tight leading-[1.08]">
              Take a photo. Set a schedule. Never miss a service again.
            </h1>
            <p className="mt-6 text-base sm:text-lg text-[#73818A] max-w-xl leading-relaxed">
              Your equipment has a life beyond the day you buy it. RigMinder helps you keep track
              of every service, every maintenance task and every important date — all in one simple
              place.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/app/services"
                className="inline-flex items-center gap-2 bg-[#426F87] hover:bg-[#355A6E] text-white font-semibold px-6 py-3.5 rounded-xl transition-all active:scale-[0.98] shadow-sm"
              >
                Explore RigMinder
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 bg-white hover:bg-[#EEF2F3] text-[#172B38] font-semibold px-6 py-3.5 rounded-xl border border-[#E5E9E9] transition-all active:scale-[0.98]"
              >
                See how it works
              </a>
            </div>

            <p className="mt-5 text-xs sm:text-sm text-[#73818A]">
              For homes, businesses, vehicles, machinery and everything in between.
            </p>
          </motion.div>

          {/* Right Floating App Preview */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: 'easeOut' }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[360px]">
              {/* Main mobile card */}
              <div className="bg-white rounded-[24px] border border-[#E5E9E9] shadow-xl p-4 sm:p-5">
                <div className="relative rounded-2xl overflow-hidden h-44 bg-[#EEF2F3]">
                  <EquipmentImage
                    src={EQUIPMENT_IMAGES.generator}
                    alt="Portable Generator Voltvale V3500"
                    className="w-full h-full"
                    priority
                  />
                  <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 bg-[#172B38]/85 backdrop-blur-xs text-white text-xs font-medium px-2.5 py-1 rounded-full">
                    <Sparkles className="w-3.5 h-3.5 text-[#E3EEF3]" />
                    AI Identified
                  </div>
                </div>

                <div className="mt-4 flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display font-bold text-lg text-[#172B38]">
                      Portable Generator
                    </h3>
                    <p className="text-sm text-[#73818A]">Voltvale · V3500</p>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-[#E3F2EB] text-[#27765D]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Ready
                  </span>
                </div>

                <div className="mt-4 space-y-2.5">
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#F5F6F4] border border-[#E5E9E9]">
                    <div>
                      <p className="text-xs font-semibold text-[#202C34]">Change engine oil</p>
                      <p className="text-[11px] text-[#73818A] flex items-center gap-1 mt-0.5">
                        <Clock className="w-3 h-3" /> Every 3 months
                      </p>
                    </div>
                    <span className="text-xs font-medium text-[#426F87]">10 Apr</span>
                  </div>

                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#F5F6F4] border border-[#E5E9E9]">
                    <div>
                      <p className="text-xs font-semibold text-[#202C34]">Replace air filter</p>
                      <p className="text-[11px] text-[#73818A] flex items-center gap-1 mt-0.5">
                        <Clock className="w-3 h-3" /> Every 6 months
                      </p>
                    </div>
                    <span className="text-xs font-medium text-[#426F87]">10 Jul</span>
                  </div>

                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#F5F6F4] border border-[#E5E9E9]">
                    <div>
                      <p className="text-xs font-semibold text-[#202C34]">Replace spark plug</p>
                      <p className="text-[11px] text-[#73818A] flex items-center gap-1 mt-0.5">
                        <Clock className="w-3 h-3" /> Every 12 months
                      </p>
                    </div>
                    <span className="text-xs font-medium text-[#426F87]">10 Jan</span>
                  </div>
                </div>
              </div>

              {/* Subtle floating reminder pill */}
              <div className="hidden sm:flex items-center gap-2.5 bg-white rounded-2xl border border-[#E5E9E9] shadow-md px-3.5 py-2.5 absolute -bottom-4 -left-6">
                <div className="w-8 h-8 rounded-xl bg-[#E3EEF3] text-[#426F87] flex items-center justify-center">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#172B38]">3 schedules active</p>
                  <p className="text-[11px] text-[#73818A]">Next reminder: 10 April 2027</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
