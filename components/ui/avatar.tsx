'use client';

import * as React from 'react';
import * as AvatarPrimitive from '@radix-ui/react-avatar';

import { cn } from '@/lib/utils';
const letterToColorMap: Record<string, string> = {
  A: 'bg-red-500',
  B: 'bg-blue-500',
  C: 'bg-green-500',
  D: 'bg-yellow-500',
  E: 'bg-purple-500',
  F: 'bg-pink-500',
  G: 'bg-teal-500',
  H: 'bg-indigo-500',
  I: 'bg-gray-500',
  J: 'bg-orange-500',
  K: 'bg-rose-500',
  L: 'bg-lime-500',
  M: 'bg-emerald-500',
  N: 'bg-sky-500',
  O: 'bg-violet-500',
  P: 'bg-cyan-500',
  Q: 'bg-fuchsia-500',
  R: 'bg-pink-600',
  S: 'bg-yellow-600',
  T: 'bg-teal-600',
  U: 'bg-red-600',
  V: 'bg-blue-600',
  W: 'bg-green-600',
  X: 'bg-purple-600',
  Y: 'bg-indigo-600',
  Z: 'bg-gray-600',
};
function Avatar({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root>) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      className={cn(
        'relative flex size-8 shrink-0 overflow-hidden rounded-full',
        className
      )}
      {...props}
    />
  );
}

function AvatarImage({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn('aspect-square size-full', className)}
      {...props}
    />
  );
}

function AvatarFallback({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  const firstLetter =
    typeof children === 'string' && children.length > 0
      ? children[0].toUpperCase()
      : 'A';

  const colorClass = letterToColorMap[firstLetter] || 'bg-gray-500';

  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        `flex size-full items-center uppercase text-white font-black justify-center rounded-full ${colorClass}`,
        className
      )}
      {...props}
    >
      {children}
    </AvatarPrimitive.Fallback>
  );
}

export { Avatar, AvatarImage, AvatarFallback };
