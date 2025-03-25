import { cn } from '@/lib/utils';
import React from 'react';
interface Config {
  title?: string;
  bntLeft?: React.ReactNode;
  bntRight?: React.ReactNode;
  className?: string;
}
const HeaderApp = ({ bntLeft, title, bntRight, className }: Config) => {
  return (
    <div
      className={cn(
        'flex justify-between items-center h-full w-full bg-[#f4f4f4] dark:bg-[#1c1c1c]',
        className
      )}
    >
      <div>{bntLeft}</div>
      <div className="absolute font-bold top-1/2 max-w-fit w-full text-md left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        {title}
      </div>
      <div>{bntRight}</div>
    </div>
  );
};

export default HeaderApp;
