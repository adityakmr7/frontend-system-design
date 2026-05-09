import React from 'react';

interface IconProps {
  name: string;
  size?: number;
  className?: string;
  'aria-hidden'?: boolean;
}

/**
 * Icon
 *
 * Generic icon wrapper. Extend with your preferred icon library
 * (e.g. lucide-react, react-icons, heroicons).
 */
const Icon: React.FC<IconProps> = ({
  name,
  size = 16,
  className,
  'aria-hidden': ariaHidden = true,
}) => {
  // Placeholder — swap with your icon library of choice.
  return (
    <span
      className={className}
      style={{ fontSize: size, lineHeight: 1 }}
      aria-hidden={ariaHidden}
      data-icon={name}
    >
      {/* Icon: {name} */}
    </span>
  );
};

export default Icon;
