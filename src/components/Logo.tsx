import { BUSINESS_NAME } from '../data/siteData';

interface LogoMarkProps {
  className?: string;
  tone?: 'lime-on-dark' | 'dark-on-lime' | 'dark-on-light';
}

export function LogoMark({ className = 'w-9 h-9', tone = 'lime-on-dark' }: LogoMarkProps) {
  const bgFill =
    tone === 'lime-on-dark'
      ? '#C8F26B'
      : tone === 'dark-on-lime'
        ? '#0F2A22'
        : '#0F2A22';
  const fgFill =
    tone === 'lime-on-dark'
      ? '#0F2A22'
      : tone === 'dark-on-lime'
        ? '#C8F26B'
        : '#C8F26B';

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="10" fill={bgFill} />
      <path
        d="M11 26V15.5C11 11.358 14.134 8 18 8C21.866 8 25 11.358 25 15.5V26H21.2V15.6C21.2 13.5 19.767 11.8 18 11.8C16.233 11.8 14.8 13.5 14.8 15.6V26H11Z"
        fill={fgFill}
      />
      <rect x="16.4" y="19" width="3.2" height="7" rx="1.6" fill={fgFill} />
    </svg>
  );
}

interface LogoProps {
  variant?: 'on-dark' | 'on-light';
}

export function Logo({ variant = 'on-dark' }: LogoProps) {
  const textColor = variant === 'on-dark' ? 'text-[#F4F2EC]' : 'text-[#0F2A22]';
  const markTone = variant === 'on-dark' ? 'lime-on-dark' : 'dark-on-light';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <LogoMark className="w-8 h-8" tone={markTone} />
      <span className={`font-heading text-xl font-bold tracking-tight ${textColor}`}>
        {BUSINESS_NAME}
      </span>
    </span>
  );
}
