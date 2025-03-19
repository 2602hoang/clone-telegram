import { Button } from "@/components/ui/button";
import InputSearch from "@/components/ui/input-search";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import React from "react";

const ModalSearch = ({
  open,
  setOpen,
  search,
  handleSearch,
}: {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  search: string;
  handleSearch: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) => {
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild />
      <SheetContent side={"top"} className="">
        <SheetTitle />
        <div className="grid grid-cols-12 w-full">
          <div className="col-span-10 ">
            <InputSearch onChange={handleSearch} value={search} />
          </div>
          <div className="p-0 col-span-1">
            <Button
              onClick={() => {
                setOpen(false);
              }}
            >
              Cancel
            </Button>
          </div>
        </div>
        {search.length > 0 && (
          <div className="min-h-[500px]"> đây là nội dung cần tìm {search}</div>
        )}
        <SheetDescription />
      </SheetContent>
    </Sheet>
  );
};

export default ModalSearch;
