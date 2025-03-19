import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";
import React from "react";

interface ButtonSettingProps {
  IconLeft?: React.ReactNode;
  IconRight?: boolean;
  title?: string;
  classNameBnt?: string;
  classNameTitle?: string;
  classNameIcon?: string;
}
const ButtonSetting = ({
  IconLeft,
  IconRight = true,
  title,
  classNameBnt,
  classNameTitle,
  classNameIcon,
}: ButtonSettingProps) => {
  return (
    <Button
      className={cn("bg-white w-full justify-baseline h-12 mt-3", classNameBnt)}
    >
      <span className={cn("p-1 rounded-md text-white", classNameIcon)}>
        {IconLeft}
      </span>
      <span className={cn("text-black ml-1", classNameTitle)}>{title}</span>
      {IconRight && (
        <span className="ml-auto ">
          <ChevronRight color="#86858a" />
        </span>
      )}
    </Button>
  );
};

export default ButtonSetting;
