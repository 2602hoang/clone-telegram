import React from "react";
interface Config {
  title?: string;
  bntLeft?: React.ReactNode;
  bntRight?: React.ReactNode;
}
const HeaderApp = ({ bntLeft, title, bntRight }: Config) => {
  return (
    <div className="flex justify-between items-center h-full px-3 bg-[#f4f4f4]">
      <div>{bntLeft}</div>
      <div>{title}</div>
      <div>{bntRight} </div>
    </div>
  );
};

export default HeaderApp;
