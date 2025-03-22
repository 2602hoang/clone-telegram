"use client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import HeaderApp from "@/src/components/header";
import { ChevronLeft, CircleFadingPlus } from "lucide-react";
import Link from "next/link";
import React, { useCallback, useRef, useState } from "react";
import { userInfo } from "../../../data/data";
import useInView from "@/src/hooks/useInView";
import ModalEditProfile from "../../../components/ModalEditProfile";
import InfoDetail from "./components/info-detail";

const ComponentSetting18 = () => {
  const ref1 = useRef<HTMLDivElement>(null);
  const ref2 = useRef<HTMLDivElement>(null);
  const isView = useInView(ref1);
  const isView1 = useInView(ref2);
  const [open, setOpen] = useState<boolean>(false);
  const handleOpenModal = useCallback(() => {
    setOpen(true);
  }, []);

  return (
    <>
      <div className="absolute top-0 left-0 right-0 h-20 ">
        <HeaderApp
          bntLeft={
            <Link
              href={"/settings"}
              className={cn(
                "dark:hover:bg-transparent",
                "inline-flex items-center justify-baseline gap-0 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[0px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
                "justify-baseline h-12 shadow-none hover:bg-transparent hover:cursor-pointer text-blue-500"
              )}
            >
              <ChevronLeft className="size-8" />
              Back
            </Link>
          }
          bntRight={
            isView1 && (
              <div className="flex ">
                <Button className="p-0">
                  <CircleFadingPlus />
                </Button>
                <Button onClick={handleOpenModal} className="pl-0">
                  Edit
                </Button>
              </div>
            )
          }
          title={!isView ? userInfo.firstName + " " + userInfo.lastName : ""}
        />
      </div>
      <div className="bg-[#f4f4f4] mt-20 dark:bg-[#1c1c1c] h-[calc(100vh-80px)] overflow-y-auto ">
        <div ref={ref2} className="px-4">
          <div
            ref={ref1}
            className="grid place-content-center place-items-center mb-8"
          >
            <Avatar className="size-28">
              <AvatarImage src={userInfo.avatar} />
              <AvatarFallback className="bg-white uppercase text-primary-foreground">
                {userInfo.firstName.slice(0, 1) + userInfo.lastName.slice(0, 1)}
              </AvatarFallback>
            </Avatar>
            <h3>{userInfo.firstName + " " + userInfo.lastName}</h3>
            <p className="flex items-center font-thin  text-xs gap-2">
              <span>{userInfo.phone}</span>
              <span>{userInfo.isOnline ? "Online" : "Offline"}</span>
            </p>
          </div>

          <div className="bg-white dark:bg-black  rounded-lg py-2 ">
            <InfoDetail handleOpenModal={handleOpenModal} />
          </div>
        </div>
        <div className="bg-white dark:bg-black  rounded-lg py-2 mt-5 sticky top-0 h-screen"></div>
      </div>

      <ModalEditProfile openEditProfile={open} setOpenEditProfile={setOpen} />
    </>
  );
};

export default ComponentSetting18;
