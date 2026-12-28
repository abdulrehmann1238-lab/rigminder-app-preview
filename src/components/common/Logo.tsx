import React from 'react';

interface LogoProps {
  variant?: 'dark' | 'light';
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const RigMinderLogo: React.FC<LogoProps> = ({
  variant = 'dark',
  showWordmark = true,
  size = 'md',
}) => {
  const iconSize = size === 'sm' ? 26 : size === 'lg' ? 40 : 32;
  const textClass =
    size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';
  const strokeColor = variant === 'light' ? '#FFFFFF' : '#172B38';
  const accentColor = variant === 'light' ? '#E3EEF3' : '#426F87';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Hexagonal outline */}
        <path
          d="M18 2.5L31.42 10.25V25.75L18 33.5L4.58 25.75V10.25L18 2.5Z"
          stroke={strokeColor}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Clock / Check symbol inside */}
        <path
          d="M18 10.5V18L22.5 21.5"
          stroke={accentColor}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="18" cy="18" r="1.5" fill={strokeColor} />
      </svg>
      {showWordmark && (
        <span
          className={`font-display font-bold tracking-tight ${textClass} ${
            variant === 'light' ? 'text-white' : 'text-[#172B38]'
          }`}
        >
          RigMinder
        </span>
      )}
    </div>
  );
};
