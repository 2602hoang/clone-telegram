"use client";
import clsx from "clsx";
import { CircleUserRound, Cog, MessagesSquare } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const dataFootter = [
  {
    name: "Contacts",
    icon: <CircleUserRound />,
  },
  {
    name: "Chats",
    icon: <MessagesSquare />,
  },
  {
    name: "Settings",
    icon: <Cog />,
  },
];
const FootterApp = () => {
  const pathName = usePathname();
  return (
    <div className="flex  justify-between items-center h-full px-3 bg-[#f4f4f4] dark:bg-[#1c1c1c] ">
      {dataFootter.map((item, index) => {
        return (
          <Link
            href={`/${item.name.toLocaleLowerCase()}`}
            key={index}
            className="flex items-center w-full  justify-center h-full flex-col  "
          >
            <span
              className={clsx(
                "size-8  text-[#959595] flex justify-center ",
                pathName.split("/")[1] === item.name.toLocaleLowerCase()
                  ? "text-blue-500 "
                  : "text-[#959595]"
              )}
            >
              {item.icon}
            </span>
            <span
              className={clsx(
                "text-sm mx-auto",
                pathName.split("/")[1] === item.name.toLocaleLowerCase()
                  ? "text-blue-500 "
                  : "text-[#959595]"
              )}
            >
              {item.name}
            </span>
          </Link>
        );
      })}
    </div>
  );
};

export default FootterApp;
//
