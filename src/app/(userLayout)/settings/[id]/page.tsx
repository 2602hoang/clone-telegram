import LayoutDetail from "@/src/layouts/layout-detail";
import React from "react";
import {
  Setting1,
  Setting2,
  Setting3,
  Setting4,
  Setting5,
} from "../data/dataSeting";
import { notFound } from "next/navigation";
import * as SettingComponents from "./components";

type Params = Promise<{ id: string }>;

const SettingDetail = async ({ params }: { params: Params }) => {
  const { id } = await params;

  const allSettings = [
    ...Setting1,
    ...Setting2,
    ...Setting3,
    ...Setting4,
    ...Setting5,
  ];
  const setting = allSettings.find((item) => item.id.toString() === id);

  if (!setting) return notFound();

  const SettingComponent =
    SettingComponents[
      `ComponentSetting${setting.id}` as keyof typeof SettingComponents
    ];

  return (
    <LayoutDetail open={true}>
      <div
      //  className="bg-[#f4f4f4] dark:bg-[#1c1c1c] "
      >
        {SettingComponent && <SettingComponent />}
      </div>
    </LayoutDetail>
  );
};

export default SettingDetail;
