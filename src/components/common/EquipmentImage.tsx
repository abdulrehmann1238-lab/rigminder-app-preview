import React, { useState } from 'react';
import { Wrench } from 'lucide-react';

interface EquipmentImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export const EquipmentImage: React.FC<EquipmentImageProps> = ({
  src,
  alt,
  className = '',
  priority = false,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex items-center justify-center bg-[#EEF2F3] text-[#6E91A3] ${className}`}
        aria-label={alt}
      >
        <Wrench className="w-6 h-6 opacity-70" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className={`object-cover bg-[#EEF2F3] ${className}`}
    />
  );
};
