import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import React from "react";

interface ButtonSettingProps {
  IconLeft?: React.ReactNode;
  IconRight?: boolean;
  title?: string;
  valueDetail?: string;
  classNameBnt?: string;
  classNameTitle?: string;
  classNameIcon?: string;
  classNameValueDetail?: string;
  link?: string;
  handle?: () => void;
}

const ButtonSetting = ({
  IconLeft,
  IconRight = true,
  title,
  valueDetail,
  classNameBnt,
  classNameTitle,
  classNameIcon,
  classNameValueDetail,
  link = "",
  handle,
}: ButtonSettingProps) => {
  const isLink = link !== "";
  const commonClassNames = cn(
    "dark:hover:bg-transparent px-3 py-1",
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
    "bg-white w-full justify-baseline h-12 mt-3 shadow-none hover:bg-transparent hover:cursor-pointer text-blue-500",
    classNameBnt
  );

  const buttonContent = (
    <>
      <span className={cn("p-1 rounded-md text-white", classNameIcon)}>
        {IconLeft}
      </span>
      <span className={cn("text-black ml-1 dark:text-white", classNameTitle)}>
        {title}
      </span>

      {IconRight && (
        <p className="ml-auto flex items-center">
          {valueDetail && (
            <span
              className={cn(
                "mr-1 text-zinc-400 text-[10px]",
                classNameValueDetail
              )}
            >
              {valueDetail}
            </span>
          )}
          <ChevronRight color="#86858a" />
        </p>
      )}
    </>
  );

  return isLink ? (
    <Link href={link} className={commonClassNames}>
      {buttonContent}
    </Link>
  ) : (
    <Button onClick={handle} className={commonClassNames}>
      {buttonContent}
    </Button>
  );
};

export default ButtonSetting;
