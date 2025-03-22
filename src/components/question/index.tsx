import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
interface Props {
  title?: string;
  warring?: string;
  noti?: string;
  handleOK?: () => void;
  handleCancel?: () => void;
  link?: string;
  className?: string;
}
const Question = ({
  title,
  warring,
  noti,
  handleOK,
  handleCancel,
  className,
  link,
}: Props) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <div
          className={cn(
            " border-2 focus-in rounded-lg space-y-3 cursor-pointer py-2  bg-white dark:bg-black mt-4",
            className
          )}
        >
          <Button className="text-red-400 ">{title}</Button>
        </div>
      </DialogTrigger>
      <DialogContent className="text-center">
        <DialogTitle className="text-center">Log out?</DialogTitle>
        <DialogHeader className="text-[10px] text-zinc-500 px-5">
          {warring}
        </DialogHeader>
        <p className="text-[10px] text-zinc-500 px-5">{noti}</p>
        <div className="flex justify-around">
          {handleCancel ? (
            <Button
              className="font-normal cursor-pointer"
              onClick={handleCancel}
            >
              Cancel
            </Button>
          ) : (
            <DialogClose className="font-normal cursor-pointer">
              Cancel
            </DialogClose>
          )}
          {handleOK ? (
            <Button className="font-black" onClick={handleOK}>
              OK
            </Button>
          ) : (
            <Link href={link as string} className="font-black ">
              OK
            </Link>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default Question;
