"use client";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import React from "react";

const LayoutDetail = ({
  open,
  children,
}: {
  open: boolean;
  children: React.ReactNode;
}) => {
  return (
    <Sheet open={open}>
      <SheetTrigger asChild />
      <SheetContent side={"right"} className="w-full h-full p-0">
        {children}
        <SheetTitle />
        <SheetDescription />
      </SheetContent>
    </Sheet>
  );
};

export default LayoutDetail;
