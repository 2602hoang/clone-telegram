import LayoutDetail from "@/src/layouts/layout-detail";
import React from "react";
import {
  Setting1,
  Setting2,
  Setting3,
  Setting4,
  Setting5,
} from "../dataSeting";
import { notFound } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ChevronLeft } from "lucide-react";

type Params = Promise<{
  id: string;
}>;

const SettingDetail = async ({ params }: { params: Params }) => {
  const { id } = await params;

  const allSettings = [
    ...Setting1,
    ...Setting2,
    ...Setting3,
    ...Setting4,
    ...Setting5,
  ];

  const renderSetting = (settingId: string) => {
    const setting = allSettings.find(
      (item) => item.id.toString() === settingId
    );
    const renderConten = () => {
      return <>12</>;
    };
    if (setting) {
      return (
        <LayoutDetail open={true}>
          <div className="absolute top-0 left-0 right-0 h-20 w-full flex items-center justify-between px-3">
            <div>
              <Link
                href={"/settings"}
                className={cn(
                  "dark:hover:bg-transparent",
                  "inline-flex items-center justify-baseline gap-0 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[0px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
                  "justify-baseline h-12  shadow-none hover:bg-transparent hover:cursor-pointer text-blue-500"
                )}
              >
                <ChevronLeft className="size-8" />
                Back
              </Link>
            </div>
            <div className="absolute top-1/2 max-w-fit w-full text-md left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              {setting.title}
            </div>
            <div></div>
          </div>
          <div className="bg-[#f4f4f4] dark:bg-[#1c1c1c]  h-[calc(100vh-80px)] overflow-y-auto mt-20">
            <div className="flex justify-center">{renderConten()}</div>
            <div className="h-screen" />
          </div>
        </LayoutDetail>
      );
    } else {
      return notFound();
    }
  };
  return renderSetting(id);
};

export default SettingDetail;
