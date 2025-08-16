interface LogoProps {
  className?: string;
}

export function Logo({ className = 'w-9 h-9' }: LogoProps) {
  return (
    <svg
      className={className}
      viewBox='0 0 1024 1024'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M0,0 L0,0 L1023,1023 L1023,1023 Z'
        fill='currentColor'
      />
    </svg>
  );
}
