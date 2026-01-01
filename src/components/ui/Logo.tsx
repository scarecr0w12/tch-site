import Link from 'next/link';
import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark';
}

export function Logo({ className, variant = 'dark' }: LogoProps) {
  return (
    <Link href="/" className={cn('flex items-center gap-2', className)}>
      <div className="flex items-center">
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="flex-shrink-0"
        >
          <rect width="40" height="40" rx="8" fill={variant === 'light' ? '#ffffff' : '#1e73be'} />
          <path
            d="M12 20C12 15.5817 15.5817 12 20 12C24.4183 12 28 15.5817 28 20C28 24.4183 24.4183 28 20 28"
            stroke={variant === 'light' ? '#1e73be' : '#ffffff'}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle
            cx="20"
            cy="20"
            r="4"
            fill={variant === 'light' ? '#1e73be' : '#ffffff'}
          />
        </svg>
        <span
          className={cn(
            'ml-2 text-xl font-bold',
            variant === 'light' ? 'text-white' : 'text-gray-900'
          )}
        >
          The Core Hosting
        </span>
      </div>
    </Link>
  );
}

