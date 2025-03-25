import { Button } from "@/components/ui/button";
import CopyableText from "@/components/ui/button-coppy";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { userInfo } from "@/src/app/(userLayout)/settings/data/data";
import { SquarePen } from "lucide-react";
import React from "react";

const InfoDetail = ({ handleOpenModal }: { handleOpenModal: () => void }) => {
  return (
    <>
      <Popover>
        <PopoverTrigger className="w-full flex flex-col items-start" asChild>
          <Button className="w-full flex flex-col items-start  h-14 ">
            <span className="text-black  text-xs dark:text-white ">mobile</span>
            <span className="border-b text-md w-full text-start pb-2">
              {userInfo.phone}
            </span>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="flex flex-col items-start justify-baseline w-42 p-2 ">
          <Button
            onClick={handleOpenModal}
            className="!p-0 text-black dark:text-white border-b w-full rounded-b-none dark:border-white"
          >
            Change Number
            <SquarePen />
          </Button>
          <CopyableText title="Coppy Number" text={userInfo.phone} />
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger asChild className="w-full flex flex-col items-start ">
          <Button className="w-full flex flex-col items-start h-14">
            <span className="text-black text-xs dark:text-white pt-2">
              date of birth
            </span>
            <span className="border-b text-md w-full text-start text-black dark:text-white pb-2">
              {userInfo.dateOfBirth}
            </span>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="flex flex-col items-start justify-baseline w-42 p-2">
          <Button
            onClick={handleOpenModal}
            className="!p-0 text-black dark:text-white border-b w-full rounded-b-none dark:border-white"
          >
            Edit Birtthday <SquarePen />
          </Button>
          <CopyableText title="Coppy" text={userInfo.dateOfBirth as string} />
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger
          asChild
          className="w-full flex flex-col items-start max-h-20 min-h-14"
        >
          <Button className="w-full flex flex-col items-start h-fit ">
            <p className=" text-xs dark:text-white text-black ">bio</p>
            <p className="w-full text-md text-start text-black dark:text-white text-wrap ">
              {userInfo.bio}
            </p>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="flex flex-col items-start justify-baseline w-42 p-2">
          <Button
            onClick={handleOpenModal}
            className="!p-0 text-black dark:text-white border-b w-full rounded-b-none dark:border-white"
          >
            Edit Bio
            <SquarePen />
          </Button>
          <CopyableText title="Coppy bio" text={userInfo.bio as string} />
        </PopoverContent>
      </Popover>
    </>
  );
};

export default InfoDetail;
