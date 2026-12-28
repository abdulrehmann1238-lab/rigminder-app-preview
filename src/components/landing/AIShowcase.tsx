import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, Sparkles, CheckCircle2, AlertCircle, Clock } from 'lucide-react';
import { EQUIPMENT_IMAGES } from '../../data/seedData';
import { EquipmentImage } from '../common/EquipmentImage';

type Stage = 1 | 2 | 3;

export const AIShowcase: React.FC = () => {
  const [stage, setStage] = useState<Stage>(1);

  return (
    <section id="features" className="py-20 sm:py-28 bg-white border-y border-[#E5E9E9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#426F87]">
            AI-Assisted Recognition
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-[42px] font-bold text-[#172B38] leading-tight">
            A photograph is all it takes to get started.
          </h2>
          <p className="mt-4 text-base text-[#73818A] leading-relaxed">
            RigMinder identifies equipment type, brand, model, suggested maintenance tasks, and
            recommended intervals — so you spend seconds setting up instead of searching manuals.
          </p>
        </div>

        {/* Stage selector */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-3">
            {[
              {
                id: 1 as Stage,
                title: 'Stage 1 — Photo',
                desc: 'Capture or upload a photo of any equipment.',
                icon: Camera,
              },
              {
                id: 2 as Stage,
                title: 'Stage 2 — Identification',
                desc: 'Equipment type, brand, and model match are revealed.',
                icon: Sparkles,
              },
              {
                id: 3 as Stage,
                title: 'Stage 3 — Recommendations',
                desc: 'Tailored maintenance tasks and intervals are prepared.',
                icon: CheckCircle2,
              },
            ].map((item) => {
              const Icon = item.icon;
              const active = stage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setStage(item.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start gap-3.5 ${
                    active
                      ? 'bg-[#E3EEF3]/60 border-[#426F87] shadow-xs'
                      : 'bg-[#F5F6F4] border-[#E5E9E9] hover:border-[#6E91A3]'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      active ? 'bg-[#426F87] text-white' : 'bg-white text-[#426F87]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-[#172B38] text-base">{item.title}</p>
                    <p className="text-sm text-[#73818A] mt-0.5">{item.desc}</p>
                  </div>
                </button>
              );
            })}

            <p className="text-xs text-[#73818A] pt-2">
              AI suggestions can be reviewed and adjusted before saving.
            </p>
          </div>

          {/* Interactive Stage Preview */}
          <div className="lg:col-span-7">
            <div className="bg-[#F5F6F4] rounded-[24px] border border-[#E5E9E9] p-5 sm:p-8 min-h-[360px] flex flex-col justify-center">
              {stage === 1 && (
                <motion.div
                  key="stage-1"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="relative rounded-2xl overflow-hidden bg-[#172B38] h-64 sm:h-72"
                >
                  <EquipmentImage
                    src={EQUIPMENT_IMAGES.generator}
                    alt="Generator photo"
                    className="w-full h-full opacity-90"
                  />
                  {/* Framing corners */}
                  <div className="absolute inset-6 border-2 border-white/40 rounded-xl pointer-events-none" />
                  <motion.div
                    animate={{ y: ['0%', '100%', '0%'] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute inset-x-6 top-6 h-0.5 bg-[#E3EEF3] shadow-[0_0_8px_rgba(227,238,243,0.9)]"
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between bg-[#172B38]/85 backdrop-blur-xs text-white px-4 py-2.5 rounded-xl text-xs font-medium">
                    <span>Scanning equipment photo…</span>
                    <button
                      type="button"
                      onClick={() => setStage(2)}
                      className="text-[#E3EEF3] underline font-semibold"
                    >
                      View result →
                    </button>
                  </div>
                </motion.div>
              )}

              {stage === 2 && (
                <motion.div
                  key="stage-2"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl border border-[#E5E9E9] p-5 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#27765D] bg-[#E3F2EB] px-2.5 py-1 rounded-full">
                      <Sparkles className="w-3.5 h-3.5" />
                      AI filled this in
                    </span>
                    <button
                      type="button"
                      onClick={() => setStage(3)}
                      className="text-xs font-semibold text-[#426F87] hover:underline"
                    >
                      Next: Recommendations →
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="p-3 rounded-xl bg-[#F5F6F4]">
                      <p className="text-xs text-[#73818A]">Equipment</p>
                      <p className="font-semibold text-[#172B38] mt-0.5">Portable generator</p>
                    </div>
                    <div className="p-3 rounded-xl bg-[#F5F6F4]">
                      <p className="text-xs text-[#73818A]">Type</p>
                      <p className="font-semibold text-[#172B38] mt-0.5">Petrol generator</p>
                    </div>
                    <div className="p-3 rounded-xl bg-[#F5F6F4]">
                      <p className="text-xs text-[#73818A]">Brand</p>
                      <p className="font-semibold text-[#172B38] mt-0.5">Voltvale</p>
                    </div>
                    <div className="p-3 rounded-xl bg-[#F5F6F4]">
                      <p className="text-xs text-[#73818A]">Model</p>
                      <p className="font-semibold text-[#172B38] mt-0.5">V3500</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 p-3 rounded-xl bg-[#FBF1DD] border border-[#F2DFB8] text-xs text-[#B77D32]">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>
                      <strong>Possible model match:</strong> Confirm the model or leave it blank. A
                      manufacturer label photo is optional.
                    </span>
                  </div>
                </motion.div>
              )}

              {stage === 3 && (
                <motion.div
                  key="stage-3"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-3"
                >
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-semibold text-[#172B38]">
                      Suggested schedules for Voltvale V3500
                    </p>
                    <span className="text-xs text-[#73818A]">Starting 10 Jan 2027</span>
                  </div>
                  {[
                    { task: 'Change engine oil', interval: 'Every 3 months', next: '10 April 2027' },
                    { task: 'Replace air filter', interval: 'Every 6 months', next: '10 July 2027' },
                    { task: 'Replace spark plug', interval: 'Every 12 months', next: '10 January 2028' },
                  ].map((rec) => (
                    <div
                      key={rec.task}
                      className="bg-white rounded-xl border border-[#E5E9E9] p-4 flex items-center justify-between"
                    >
                      <div>
                        <p className="font-semibold text-sm text-[#172B38]">{rec.task}</p>
                        <p className="text-xs text-[#73818A] flex items-center gap-1 mt-0.5">
                          <Clock className="w-3.5 h-3.5" /> {rec.interval}
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-[#426F87] bg-[#E3EEF3] px-3 py-1 rounded-full">
                        Next: {rec.next}
                      </span>
                    </div>
                  ))}
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
