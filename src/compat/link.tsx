'use client';
import NextLink from 'next/link';
import { usePathname } from 'next/navigation';
import { forwardRef, type AnchorHTMLAttributes } from 'react';
import { buildPath } from './path';
import { cn } from '@/lib/utils';

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  to: string;
  params?: Record<string, string> | undefined;
  activeOptions?: { exact?: boolean };
  activeProps?: { className?: string };
  replace?: boolean;
  prefetch?: boolean;
};

// Lien interne : même API que celle utilisée dans les pages (to + params), rendu par next/link.
export const Link = forwardRef<HTMLAnchorElement, Props>(function Link(
  { to, params, activeOptions, activeProps, className, ...rest }, ref,
) {
  const pathname = usePathname();
  const href = buildPath(to, params);
  const active = activeProps
    ? (activeOptions?.exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`))
    : false;
  return <NextLink ref={ref} href={href} className={cn(className, active && activeProps?.className)} {...(rest as object)} />;
});
