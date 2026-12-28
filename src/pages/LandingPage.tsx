import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  CalendarCheck,
  FolderCheck,
  BellRing,
  ArrowRight,
  Phone,
  MessageCircle,
  Search,
  CheckCircle2,
  Clock,
  AlertTriangle,
} from 'lucide-react';
import { Navbar } from '../components/landing/Navbar';
import { Hero } from '../components/landing/Hero';
import { AIShowcase } from '../components/landing/AIShowcase';
import { SchedulingShowcase } from '../components/landing/SchedulingShowcase';
import { Footer } from '../components/landing/Footer';
import { EQUIPMENT_IMAGES } from '../data/seedData';
import { EquipmentImage } from '../components/common/EquipmentImage';
import { Badge } from '../components/common/Badge';

const LANDING_EQUIPMENT = [
  { name: 'Pool Pump', category: 'Garden', location: 'Pool area', next: '22 Jan 2027', status: 'Due soon', img: EQUIPMENT_IMAGES.poolPump },
  { name: 'Water Filter', category: 'Kitchen', location: 'Kitchen', next: '30 Jan 2027', status: 'Up to date', img: EQUIPMENT_IMAGES.waterFilter },
  { name: 'Refrigerator', category: 'Home appliances', location: 'Kitchen', next: '18 May 2027', status: 'Up to date', img: EQUIPMENT_IMAGES.fridge },
  { name: 'Bedroom AC', category: 'Cooling', location: 'Room 12', next: '10 Apr 2027', status: 'Up to date', img: EQUIPMENT_IMAGES.ac },
  { name: 'Family SUV', category: 'Vehicle', location: 'Driveway', next: '15 Mar 2027', status: 'Up to date', img: EQUIPMENT_IMAGES.suv },
  { name: 'Portable Generator', category: 'Power', location: 'Garage', next: '10 Apr 2027', status: 'Up to date', img: EQUIPMENT_IMAGES.generator },
];

export const LandingPage: React.FC = () => {
  const [eqSearch, setEqSearch] = useState('');
  const [eqCat, setEqCat] = useState('All');
  const [serviceTab, setServiceTab] = useState<'upcoming' | 'history'>('upcoming');

  const filteredEq = LANDING_EQUIPMENT.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(eqSearch.toLowerCase()) ||
      item.location.toLowerCase().includes(eqSearch.toLowerCase());
    const matchesCat = eqCat === 'All' || item.category === eqCat;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="min-h-screen bg-[#F5F6F4] text-[#202C34]">
      <Navbar />
      <main>
        <Hero />

        {/* 6.3 Trust & Value Strip */}
        <section className="bg-white border-y border-[#E5E9E9] py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Sparkles, text: 'AI-assisted equipment recognition' },
              { icon: CalendarCheck, text: 'Smart service scheduling' },
              { icon: FolderCheck, text: 'One place for every service record' },
              { icon: BellRing, text: 'Reminders that keep you ahead' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.text} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#E3EEF3] text-[#426F87] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-medium text-[#172B38]">{item.text}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* 6.4 Problem & Solution */}
        <section id="product" className="py-20 sm:py-28 bg-[#F5F6F4]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl sm:text-[42px] font-bold text-[#172B38] leading-tight">
                Equipment is easy to forget. Maintenance shouldn&apos;t be.
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: 'Forgotten maintenance',
                  desc: 'Small maintenance tasks get overlooked until they become expensive problems.',
                },
                {
                  title: 'Scattered service records',
                  desc: 'Important service dates and maintenance history are spread across notes, messages and calendars.',
                },
                {
                  title: 'Manual tracking',
                  desc: 'Remembering different schedules for every piece of equipment becomes exhausting.',
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="bg-white rounded-2xl border border-[#E5E9E9] p-6"
                >
                  <h3 className="font-display font-bold text-lg text-[#172B38]">{card.title}</h3>
                  <p className="mt-2 text-sm text-[#73818A] leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-14 bg-[#172B38] text-white rounded-[24px] p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold">
                  One place. Every piece of equipment. Every service.
                </h3>
                <p className="mt-2 text-sm sm:text-base text-white/75 max-w-xl">
                  Connect every asset, schedule, provider, and service record in a calm, organized
                  workspace.
                </p>
              </div>
              <Link
                to="/app/services"
                className="inline-flex items-center gap-2 bg-white text-[#172B38] hover:bg-[#E3EEF3] font-semibold px-5 py-3 rounded-xl transition-colors shrink-0"
              >
                Open interactive app
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* 6.5 How It Works */}
        <section id="how-it-works" className="py-20 sm:py-28 bg-[#EEF2F3]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#426F87]">
                How It Works
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-[42px] font-bold text-[#172B38] leading-tight">
                Three simple steps. Complete peace of mind.
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  step: '01',
                  title: 'Photograph your equipment',
                  desc: 'Take a picture or upload an existing photo. RigMinder helps identify the equipment.',
                },
                {
                  step: '02',
                  title: 'Confirm and schedule',
                  desc: 'Review equipment details, explore suggested maintenance tasks and choose the schedules that work for you.',
                },
                {
                  step: '03',
                  title: 'Stay ahead',
                  desc: "Receive reminders, record completed services and automatically calculate what's due next.",
                },
              ].map((panel) => (
                <div
                  key={panel.step}
                  className="bg-white rounded-2xl border border-[#E5E9E9] p-6 flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-block text-xs font-bold tracking-widest text-[#426F87] bg-[#E3EEF3] px-3 py-1 rounded-full">
                      STEP {panel.step}
                    </span>
                    <h3 className="mt-4 font-display font-bold text-xl text-[#172B38]">
                      {panel.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#73818A] leading-relaxed">{panel.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6.6 AI Recognition Feature */}
        <AIShowcase />

        {/* 6.7 Equipment Management Preview */}
        <section className="py-20 sm:py-28 bg-white border-b border-[#E5E9E9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#426F87]">
                  Equipment Inventory
                </span>
                <h2 className="mt-3 font-display text-3xl sm:text-[42px] font-bold text-[#172B38] leading-tight">
                  Everything you own. Organized beautifully.
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-[#73818A] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search equipment..."
                    value={eqSearch}
                    onChange={(e) => setEqSearch(e.target.value)}
                    className="pl-9 pr-3.5 py-2 rounded-xl border border-[#E5E9E9] text-sm bg-[#F5F6F4] focus:bg-white focus:outline-none focus:border-[#426F87]"
                  />
                </div>
                <select
                  value={eqCat}
                  onChange={(e) => setEqCat(e.target.value)}
                  aria-label="Filter equipment by category"
                  className="px-3.5 py-2 rounded-xl border border-[#E5E9E9] text-sm bg-[#F5F6F4] focus:outline-none focus:border-[#426F87]"
                >
                  <option value="All">All categories</option>
                  <option value="Garden">Garden</option>
                  <option value="Kitchen">Kitchen</option>
                  <option value="Home appliances">Home appliances</option>
                  <option value="Cooling">Cooling</option>
                  <option value="Vehicle">Vehicle</option>
                  <option value="Power">Power</option>
                </select>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredEq.map((item) => (
                <div
                  key={item.name}
                  className="bg-[#F5F6F4] rounded-2xl border border-[#E5E9E9] overflow-hidden hover:border-[#6E91A3] transition-colors"
                >
                  <div className="h-40 overflow-hidden">
                    <EquipmentImage src={item.img} alt={item.name} className="w-full h-full" />
                  </div>
                  <div className="p-4 flex items-center justify-between">
                    <div>
                      <h3 className="font-display font-bold text-[#172B38]">{item.name}</h3>
                      <p className="text-xs text-[#73818A]">
                        {item.category} · {item.location}
                      </p>
                      <p className="text-xs text-[#426F87] font-medium mt-1">
                        Next service: {item.next}
                      </p>
                    </div>
                    <Badge variant={item.status === 'Due soon' ? 'warning' : 'success'}>
                      {item.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6.8 Smart Scheduling */}
        <SchedulingShowcase />

        {/* 6.9 Services & Reminders + 6.10 Contact & Calendar */}
        <section id="businesses" className="py-20 sm:py-28 bg-white border-t border-[#E5E9E9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Services & Reminders */}
            <div>
              <h2 className="font-display text-3xl font-bold text-[#172B38]">
                Never lose track of what&apos;s due.
              </h2>
              <div className="mt-5 inline-flex p-1 rounded-xl bg-[#EEF2F3]">
                <button
                  type="button"
                  onClick={() => setServiceTab('upcoming')}
                  className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
                    serviceTab === 'upcoming' ? 'bg-white text-[#172B38] shadow-xs' : 'text-[#73818A]'
                  }`}
                >
                  Upcoming
                </button>
                <button
                  type="button"
                  onClick={() => setServiceTab('history')}
                  className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
                    serviceTab === 'history' ? 'bg-white text-[#172B38] shadow-xs' : 'text-[#73818A]'
                  }`}
                >
                  History
                </button>
              </div>

              <div className="mt-5 space-y-3">
                {serviceTab === 'upcoming' ? (
                  <>
                    {[
                      { name: 'Range hood', task: 'Clean grease filter', due: 'Overdue', variant: 'overdue' as const },
                      { name: 'Washing machine', task: 'Clean drain filter', due: 'Today', variant: 'warning' as const },
                      { name: 'Lawn mower', task: 'Sharpen blades', due: '15 January', variant: 'info' as const },
                      { name: 'Bedroom AC', task: 'Filter cleaning', due: '10 April', variant: 'neutral' as const },
                    ].map((s) => (
                      <div
                        key={s.name}
                        className="p-4 rounded-2xl bg-[#F5F6F4] border border-[#E5E9E9] flex items-center justify-between"
                      >
                        <div className="flex items-center gap-3">
                          {s.variant === 'overdue' ? (
                            <AlertTriangle className="w-4 h-4 text-[#B75B57]" />
                          ) : (
                            <Clock className="w-4 h-4 text-[#426F87]" />
                          )}
                          <div>
                            <p className="font-semibold text-sm text-[#172B38]">{s.name}</p>
                            <p className="text-xs text-[#73818A]">{s.task}</p>
                          </div>
                        </div>
                        <Badge variant={s.variant}>{s.due}</Badge>
                      </div>
                    ))}
                  </>
                ) : (
                  <>
                    {[
                      { name: 'Coffee machine', task: 'Descaled', date: '20 Dec 2026' },
                      { name: 'Solar panels', task: 'Cleaned', date: '5 Dec 2026' },
                      { name: 'Refrigerator', task: 'Coil cleaning', date: '18 Nov 2026' },
                    ].map((h) => (
                      <div
                        key={h.name}
                        className="p-4 rounded-2xl bg-[#F5F6F4] border border-[#E5E9E9] flex items-center justify-between"
                      >
                        <div className="flex items-center gap-3">
                          <CheckCircle2 className="w-4 h-4 text-[#27765D]" />
                          <div>
                            <p className="font-semibold text-sm text-[#172B38]">{h.name}</p>
                            <p className="text-xs text-[#73818A]">{h.task}</p>
                          </div>
                        </div>
                        <span className="text-xs text-[#73818A]">{h.date}</span>
                      </div>
                    ))}
                  </>
                )}
              </div>
            </div>

            {/* Contact & Calendar */}
            <div>
              <h2 className="font-display text-3xl font-bold text-[#172B38]">
                Maintenance should be easy to arrange.
              </h2>
              <div className="mt-6 bg-[#F5F6F4] rounded-2xl border border-[#E5E9E9] p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-[#73818A]">Saved service provider</p>
                    <p className="font-display font-bold text-[#172B38]">Island Auto — Service Centre</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#E5E9E9] text-xs font-semibold text-[#172B38]">
                      <Phone className="w-3.5 h-3.5 text-[#426F87]" /> Call
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#E3F2EB] text-[#27765D] text-xs font-semibold">
                      <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                    </span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white border border-[#E5E9E9] text-xs text-[#202C34] italic">
                  &ldquo;Hi Island Auto, I&apos;d like to arrange an oil change for my SUV. When are
                  you available?&rdquo;
                </div>

                <div className="p-3.5 rounded-xl bg-white border border-[#E5E9E9] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-8 rounded-full bg-[#426F87]" />
                    <div>
                      <p className="text-xs font-bold text-[#172B38]">
                        Google Calendar · Bedroom AC — Filter cleaning
                      </p>
                      <p className="text-[11px] text-[#73818A]">10 April 2027 · 9:00 AM</p>
                    </div>
                  </div>
                  <Badge variant="info">Synced</Badge>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6.11 Final CTA */}
        <section className="py-20 sm:py-24 bg-[#EEF2F3] text-center">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#172B38]">
              Give every piece of equipment the attention it deserves.
            </h2>
            <p className="mt-4 text-base text-[#73818A]">
              Start organizing your equipment, building service schedules and staying ahead of
              maintenance.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/app/services"
                className="inline-flex items-center gap-2 bg-[#426F87] hover:bg-[#355A6E] text-white font-semibold px-6 py-3.5 rounded-xl transition-all active:scale-[0.98]"
              >
                Explore the interactive demo
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#top"
                className="inline-flex items-center gap-2 bg-white hover:bg-[#F5F6F4] text-[#172B38] font-semibold px-6 py-3.5 rounded-xl border border-[#E5E9E9]"
              >
                Back to top
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};
