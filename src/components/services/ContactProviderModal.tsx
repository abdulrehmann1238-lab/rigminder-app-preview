import React, { useState } from 'react';
import { Phone, MessageCircle, Mail, MessageSquare, Copy, Check } from 'lucide-react';
import { Modal } from '../common/Modal';
import { useAppStore } from '../../store/appStore';
import type { Equipment, ServiceProvider } from '../../types';

interface ContactProviderModalProps {
  open: boolean;
  onClose: () => void;
  equipment?: Equipment;
  taskName?: string;
}

export const ContactProviderModal: React.FC<ContactProviderModalProps> = ({
  open,
  onClose,
  equipment,
  taskName = 'maintenance service',
}) => {
  const { providers, addToast } = useAppStore();
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<ServiceProvider | undefined>(
    providers.find((p) => p.id === equipment?.providerId) || providers[0]
  );
  const [copied, setCopied] = useState(false);

  const filteredProviders = providers.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.role.toLowerCase().includes(search.toLowerCase())
  );

  const message = selected
    ? `Hi ${selected.name}, I'd like to arrange ${taskName.toLowerCase()} for my ${
        equipment?.name || 'equipment'
      }${equipment?.location ? ` (${equipment.location})` : ''}. When are you available?`
    : '';

  const handleCopy = () => {
    if (!message) return;
    navigator.clipboard?.writeText(message);
    setCopied(true);
    addToast('Message copied to clipboard', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Contact Service Provider"
      subtitle="Simulated provider outreach — no real messages are sent"
    >
      <div className="space-y-4">
        <input
          type="text"
          placeholder="Search contacts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E9E9] text-sm focus:outline-none focus:border-[#426F87]"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-44 overflow-y-auto">
          {filteredProviders.map((p) => {
            const active = selected?.id === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelected(p)}
                className={`text-left p-3 rounded-xl border transition-colors ${
                  active
                    ? 'bg-[#E3EEF3]/70 border-[#426F87]'
                    : 'bg-[#F5F6F4] border-[#E5E9E9] hover:border-[#6E91A3]'
                }`}
              >
                <p className="font-semibold text-sm text-[#172B38]">{p.name}</p>
                <p className="text-xs text-[#73818A]">{p.role}</p>
              </button>
            );
          })}
        </div>

        {selected && (
          <>
            <div className="p-3.5 rounded-xl bg-[#F5F6F4] border border-[#E5E9E9]">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-semibold text-[#73818A]">
                  Prewritten service message
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#426F87] hover:underline"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied' : 'Copy message'}
                </button>
              </div>
              <p className="text-sm text-[#202C34]">{message}</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <button
                type="button"
                onClick={() => addToast(`Simulated call to ${selected.name} (${selected.phone})`, 'info')}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#EEF2F3] hover:bg-[#E3EEF3] text-[#172B38] text-xs font-semibold"
              >
                <Phone className="w-3.5 h-3.5" /> Call
              </button>
              <button
                type="button"
                onClick={() => addToast(`Opened WhatsApp preview for ${selected.name} (demo)`, 'info')}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#E3F2EB] hover:bg-[#d1ebdf] text-[#27765D] text-xs font-semibold"
              >
                <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
              </button>
              <button
                type="button"
                onClick={() => addToast(`Opened SMS preview for ${selected.name} (demo)`, 'info')}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#EEF2F3] hover:bg-[#E3EEF3] text-[#172B38] text-xs font-semibold"
              >
                <MessageSquare className="w-3.5 h-3.5" /> SMS
              </button>
              <button
                type="button"
                onClick={() => addToast(`Opened Email draft to ${selected.email} (demo)`, 'info')}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#EEF2F3] hover:bg-[#E3EEF3] text-[#172B38] text-xs font-semibold"
              >
                <Mail className="w-3.5 h-3.5" /> Email
              </button>
            </div>
          </>
        )}

        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-sm font-medium text-[#73818A] hover:bg-[#EEF2F3]"
          >
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
};
