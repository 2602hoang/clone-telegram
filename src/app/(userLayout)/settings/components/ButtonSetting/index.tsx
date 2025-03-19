import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";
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
}: ButtonSettingProps) => {
  return (
    <Button
      className={cn("bg-white w-full justify-baseline h-12 mt-3", classNameBnt)}
    >
      <span className={cn("p-1 rounded-md text-white", classNameIcon)}>
        {IconLeft}
      </span>
      <span className={cn("text-black  ml-1 dark:text-white", classNameTitle)}>
        {title}
      </span>

      {IconRight && (
        <p className="ml-auto flex items-center">
          {valueDetail && (
            <span
              className={cn(
                "  mr-1 text-zinc-600 text-xs",
                classNameValueDetail
              )}
            >
              {valueDetail}
            </span>
          )}
          <ChevronRight color="#86858a" />
        </p>
      )}
    </Button>
  );
};

export default ButtonSetting;
