import { QRCodeMe } from "@/components/ui/qr-code";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import React from "react";
import { userInfo } from "../../data";

const DrawerQRcode = ({
  openQR,
  setOpenQR,
}: {
  openQR: boolean;
  setOpenQR: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  return (
    <Sheet open={openQR} onOpenChange={setOpenQR}>
      <SheetTrigger asChild />
      <SheetContent side={"left"} className="w-full h-full">
        <SheetTitle />
        <div className="flex justify-center items-center h-full">
          <QRCodeMe
            value="https://profile-hoang.vercel.app/"
            size={300}
            themeName="royal"
            logo="./images/telegram.png"
            use3DLogo={false}
            avatar={userInfo.avatar}
          />
        </div>
        <SheetDescription />
      </SheetContent>
    </Sheet>
  );
};

export default DrawerQRcode;
