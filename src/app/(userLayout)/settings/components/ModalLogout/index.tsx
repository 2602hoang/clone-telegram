import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import HeaderApp from "@/src/components/header";
import React from "react";
import {
  ChevronRight,
  ContactRound,
  KeyRound,
  MessageCircleMore,
  Trash2,
  UserPlus,
} from "lucide-react";
import clsx from "clsx";
import Question from "@/src/components/question";

const ModalLogout = ({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean | null>>;
}) => {
  const dataLogout = [
    {
      icon: <UserPlus className="size-7 text-white" />,
      title: "Add Annother Account",
      decepticon: "Connect order Telegram accounts and sesily swicth between",
      bg: "bg-blue-500",
    },
    {
      icon: <KeyRound className="size-7 text-white" />,
      title: "Set a Passcode",
      decepticon: "Lock the app with a passcode so that orders cant't open it",
      bg: "bg-neutral-500",
    },
    {
      icon: <Trash2 className="size-7 text-white" />,
      title: "Clear Cache",
      decepticon:
        "Free up disk on your device yout media will stay in th clound",
      bg: "bg-green-500",
    },
    {
      icon: <ContactRound className="size-7 text-white" />,
      title: "change Phone Number",
      decepticon: "Move your account, charts and media to a new number",
      bg: "bg-blue-500",
    },
    {
      icon: <MessageCircleMore className="size-7 text-white" />,
      title: "Contact Support",
      decepticon: "Tell us any issuse; logging out donesn't usualyy help",
      bg: "bg-orange-400",
    },
  ];
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild />
      <SheetContent
        side={"bottom"}
        className="w-full h-[96%] p-0 px-3 bg-[#f4f4f4] dark:bg-[#1c1c1c]"
      >
        <SheetTitle />
        <>
          <div className="absolute top-0 left-0 right-0 h-20 ">
            <HeaderApp
              bntLeft={
                <Button
                  onClick={() => {
                    setOpen(false);
                  }}
                >
                  Cancel
                </Button>
              }
              title={"Log out"}
            />
          </div>
          <h2 className="mt-28 uppercase text-zinc-500 pl-3 mb-2 font-medium text-xs">
            Alternative Options
          </h2>
          <div className=" border-2 rounded-lg space-y-3 py-4 bg-white dark:bg-black ">
            {dataLogout.map((item, index) => (
              <Button
                key={index}
                className="w-full bg-gra h-12  flex justify-between items-center hover:opacity-50"
              >
                <p
                  className={clsx(
                    " p-1 border rounded-lg  ",
                    `${item.bg}`,
                    item.title === "Add Annother Account" && "-rotate-y-180"
                  )}
                >
                  {item.icon}
                </p>
                <p className=" flex flex-col text-start border-b pb-2 w-full">
                  <span className="text-nowrap text-black dark:text-white font-normal">
                    {item.title}
                  </span>
                  <span className="w-full max-w-56 text-wrap text-[10px] text-zinc-500 ">
                    {item.decepticon}
                  </span>
                </p>
                <p className="ml-auto flex items-center ">
                  <ChevronRight color="#86858a" className="size-5" />
                </p>
              </Button>
            ))}
          </div>

          <Question
            title="Log Out"
            warring="This will cancel all yout Secret Chats"
            noti="You can use Telegram on all your devices at once and ues
                  serveral accounts in th same app"
            link="/"
          />

          <p className="mt-1  text-zinc-500 pl-3 mb-2 font-medium text-[10px]">
            Logging out deactivates all Secret Charts.
          </p>
        </>
        <SheetDescription />
      </SheetContent>
    </Sheet>
  );
};

export default ModalLogout;
