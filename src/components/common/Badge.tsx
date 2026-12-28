import React from 'react';

type BadgeVariant = 'overdue' | 'warning' | 'success' | 'info' | 'neutral';

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  overdue: 'bg-[#F8E9E7] text-[#B75B57] border-[#F0D2CE]',
  warning: 'bg-[#FBF1DD] text-[#B77D32] border-[#F2DFB8]',
  success: 'bg-[#E3F2EB] text-[#27765D] border-[#C5E4D6]',
  info: 'bg-[#E3EEF3] text-[#426F87] border-[#C7DCE6]',
  neutral: 'bg-[#EEF2F3] text-[#73818A] border-[#E5E9E9]',
};

export const Badge: React.FC<BadgeProps> = ({
  variant = 'neutral',
  children,
  className = '',
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
