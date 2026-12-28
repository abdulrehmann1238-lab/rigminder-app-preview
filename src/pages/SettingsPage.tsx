import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { RotateCcw, CreditCard, HelpCircle, Shield } from 'lucide-react';
import { useAppStore } from '../store/appStore';
import { LAUNCH_LANGUAGES, SUBSCRIPTION_PLANS } from '../data/seedData';
import { Modal } from '../components/common/Modal';

export const SettingsPage: React.FC = () => {
  const { settings, subscriptionTier, updateProfile, updateSettings, resetDemoData } = useAppStore();
  const [name, setName] = useState(settings.profile.name);
  const [email, setEmail] = useState(settings.profile.email);
  const [phone, setPhone] = useState(settings.profile.phone);
  const [resetOpen, setResetOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(false);

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#172B38]">Settings</h1>
        <p className="text-sm text-[#73818A] mt-0.5">
          Manage your profile, reminders, language, and demo data.
        </p>
      </div>

      {/* Profile */}
      <section className="bg-white rounded-2xl border border-[#E5E9E9] p-5 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-[#172B38] text-white font-bold flex items-center justify-center">
            {settings.profile.initials}
          </div>
          <div>
            <h2 className="font-display font-bold text-lg text-[#172B38]">Profile</h2>
            <p className="text-xs text-[#73818A]">Demo account details</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-semibold mb-1">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[#E5E9E9] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[#E5E9E9] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Phone</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[#E5E9E9] text-sm"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => updateProfile({ name, email, phone })}
          className="px-4 py-2 rounded-xl bg-[#426F87] text-white text-xs font-semibold hover:bg-[#355A6E]"
        >
          Save profile
        </button>
      </section>

      {/* Notifications */}
      <section className="bg-white rounded-2xl border border-[#E5E9E9] p-5 space-y-4">
        <h2 className="font-display font-bold text-lg text-[#172B38]">Notifications</h2>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-[#172B38]">Push notifications</p>
            <p className="text-xs text-[#73818A]">Receive mobile reminders for due services</p>
          </div>
          <input
            type="checkbox"
            checked={settings.pushNotifications}
            onChange={(e) => updateSettings({ pushNotifications: e.target.checked })}
            className="w-4 h-4 accent-[#426F87]"
          />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-[#172B38]">Email reminders</p>
            <p className="text-xs text-[#73818A]">Daily digest of upcoming maintenance</p>
          </div>
          <input
            type="checkbox"
            checked={settings.emailReminders}
            onChange={(e) => updateSettings({ emailReminders: e.target.checked })}
            className="w-4 h-4 accent-[#426F87]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <div>
            <label className="block text-xs font-semibold mb-1">Reminder timing</label>
            <select
              value={settings.reminderTiming}
              onChange={(e) =>
                updateSettings({
                  reminderTiming: e.target.value as typeof settings.reminderTiming,
                })
              }
              className="w-full px-3 py-2 rounded-xl border border-[#E5E9E9] text-sm"
            >
              <option value="on_due_date">On due date</option>
              <option value="1_day_before">1 day before</option>
              <option value="3_days_before">3 days before</option>
              <option value="7_days_before">7 days before</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Default reminder time</label>
            <input
              type="time"
              value={settings.defaultReminderTime}
              onChange={(e) => updateSettings({ defaultReminderTime: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#E5E9E9] text-sm"
            />
          </div>
        </div>
      </section>

      {/* Language & Units */}
      <section className="bg-white rounded-2xl border border-[#E5E9E9] p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold mb-1">Language (10 launch languages)</label>
          <select
            value={settings.language}
            onChange={(e) => updateSettings({ language: e.target.value })}
            className="w-full px-3 py-2 rounded-xl border border-[#E5E9E9] text-sm"
          >
            {LAUNCH_LANGUAGES.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold mb-1">Distance units</label>
          <select
            value={settings.distanceUnit}
            onChange={(e) => updateSettings({ distanceUnit: e.target.value as 'km' | 'miles' })}
            className="w-full px-3 py-2 rounded-xl border border-[#E5E9E9] text-sm"
          >
            <option value="km">Kilometres (km)</option>
            <option value="miles">Miles</option>
          </select>
        </div>
      </section>

      {/* Subscription, Privacy, Help & Reset */}
      <section className="bg-white rounded-2xl border border-[#E5E9E9] divide-y divide-[#E5E9E9]">
        <Link
          to="/app/subscription"
          className="p-4 flex items-center justify-between hover:bg-[#F5F6F4] transition-colors"
        >
          <div className="flex items-center gap-3">
            <CreditCard className="w-4 h-4 text-[#426F87]" />
            <div>
              <p className="text-sm font-semibold text-[#172B38]">Subscription</p>
              <p className="text-xs text-[#73818A]">
                Current plan: {SUBSCRIPTION_PLANS[subscriptionTier].name}
              </p>
            </div>
          </div>
          <span className="text-xs font-semibold text-[#426F87]">Manage →</span>
        </Link>

        <button
          type="button"
          onClick={() => setFaqOpen(true)}
          className="w-full p-4 flex items-center justify-between hover:bg-[#F5F6F4] transition-colors text-left"
        >
          <div className="flex items-center gap-3">
            <HelpCircle className="w-4 h-4 text-[#426F87]" />
            <div>
              <p className="text-sm font-semibold text-[#172B38]">Help &amp; Support</p>
              <p className="text-xs text-[#73818A]">FAQ and demo documentation</p>
            </div>
          </div>
          <span className="text-xs font-semibold text-[#426F87]">Open</span>
        </button>

        <button
          type="button"
          onClick={() => setResetOpen(true)}
          className="w-full p-4 flex items-center justify-between hover:bg-[#F8E9E7]/40 transition-colors text-left"
        >
          <div className="flex items-center gap-3">
            <RotateCcw className="w-4 h-4 text-[#B75B57]" />
            <div>
              <p className="text-sm font-semibold text-[#B75B57]">Reset Demo Data</p>
              <p className="text-xs text-[#73818A]">Restore all sample equipment and schedules</p>
            </div>
          </div>
        </button>
      </section>

      <Modal
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        title="Reset Demo Data?"
        subtitle="This restores the original sample inventory, schedules, and settings."
      >
        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={() => setResetOpen(false)}
            className="px-4 py-2 rounded-xl text-sm text-[#73818A]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              resetDemoData();
              setResetOpen(false);
            }}
            className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#B75B57] text-white"
          >
            Reset data
          </button>
        </div>
      </Modal>

      <Modal open={faqOpen} onClose={() => setFaqOpen(false)} title="Help & FAQ">
        <div className="space-y-3 text-sm text-[#202C34]">
          <div className="p-3 rounded-xl bg-[#F5F6F4]">
            <p className="font-semibold text-[#172B38]">How does RigMinder calculate dates?</p>
            <p className="text-xs text-[#73818A] mt-1">
              Recurring time uses calendar intervals. Usage-based schedules divide remaining usage
              by average daily usage. When both exist, the earlier date is used.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#F5F6F4] flex items-start gap-2">
            <Shield className="w-4 h-4 text-[#426F87] shrink-0 mt-0.5" />
            <p className="text-xs text-[#73818A]">
              All data in this prototype is stored locally in your browser&apos;s LocalStorage.
            </p>
          </div>
        </div>
      </Modal>
    </div>
  );
};
