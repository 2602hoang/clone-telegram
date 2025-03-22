import { QR_THEMES, QRCodeMe, QRThemeName } from "@/components/ui/qr-code";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import React from "react";
import { userInfo } from "../../data/data";
import { CircleX, MoonStar, QrCode, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import clsx from "clsx";

const DrawerQRcode = ({
  openQR,
  setOpenQR,
}: {
  openQR: boolean;
  setOpenQR: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const [themePicker, setThemePicker] = React.useState("classic");
  const [testTheme, setTestTheme] = React.useState<boolean>(false);
  const handleShareQRCode = async () => {
    const qrCodeUrl = "https://profile-hoang.vercel.app/";

    if (navigator.share) {
      try {
        await navigator.share({
          title: "My QR Code",
          text: "Check out my QR Code!",
          url: qrCodeUrl,
        });
      } catch (error) {
        console.error("Error sharing QR code:", error);
      }
    } else {
      try {
        await navigator.clipboard.writeText(qrCodeUrl);
        alert("QR Code URL copied to clipboard!");
      } catch (error) {
        console.error("Error copying QR code URL to clipboard:", error);
      }
    }
  };
  return (
    <Sheet open={openQR} onOpenChange={setOpenQR}>
      <SheetTrigger asChild />
      <SheetContent side={"left"} className="w-full h-full p-0">
        <SheetTitle />
        <div
          style={{
            backgroundColor: `${
              QR_THEMES[themePicker as QRThemeName].backgroundColor
            }`,
          }}
          className=" bg-red-300 flex flex-col items-center justify-between h-full"
        >
          <div className="pt-16  ">
            <QRCodeMe
              value="https://profile-hoang.vercel.app/"
              size={300}
              themeName={themePicker as QRThemeName}
              logo="./images/telegram.png"
              use3DLogo={false}
              avatar={userInfo.avatar}
            />
          </div>
          <div
            className={clsx(
              " z-10 w-full py-6  rounded-t-xl border-t-2",
              testTheme ? "bg-black" : "bg-white"
            )}
          >
            <div className="flex justify-between w-full px-4 ">
              <Button onClick={() => setTestTheme(!testTheme)}>
                {!testTheme ? (
                  <MoonStar
                    size={28}
                    strokeWidth={1}
                    className="-rotate-90 size-7"
                  />
                ) : (
                  <Sun
                    size={28}
                    strokeWidth={1}
                    className={`text-white size-7`}
                  />
                )}
              </Button>
              <div className={`${testTheme ? "text-white" : "text-black"}`}>
                QR Code
              </div>
              <div>
                <Button
                  onClick={() => setOpenQR(false)}
                  className={`${testTheme ? "text-white" : "text-black"}`}
                >
                  <CircleX
                    className={`${
                      testTheme ? "text-white" : "text-black"
                    } size-7`}
                    strokeWidth={1}
                  />
                </Button>
              </div>
            </div>
            <div className="px-4 pt-6">
              <div className="flex gap-5 w-full overflow-x-auto  ">
                {Object.values(QR_THEMES).map((theme, index) => (
                  <div key={index} className=" text-center px-6">
                    <Button
                      onClick={() =>
                        setThemePicker(theme.name.toLocaleLowerCase())
                      }
                      className={clsx(
                        "h-36 w-24 border-2 flex-shrink-0  flex justify-center items-center rounded-xl",
                        themePicker === theme.name.toLocaleLowerCase()
                          ? `${!testTheme ? "border-blue-600" : "border-white"}`
                          : "border-transparent"
                      )}
                      style={{
                        backgroundColor: `${theme.backgroundColor}`,
                      }}
                    >
                      <p className="text-center p-2 bg-white rounded-2xl">
                        <QrCode size={30} strokeWidth={1} />
                      </p>
                    </Button>
                    {theme.name}
                  </div>
                ))}
              </div>
              <Button
                variant={"secondary"}
                style={{
                  backgroundColor: `${
                    QR_THEMES[themePicker as QRThemeName].backgroundColor
                  }`,
                  color: `${
                    QR_THEMES[themePicker as QRThemeName].primaryColor
                  }`,
                }}
                className="w-full  mt-4  h-16  text-xl outline-2 text-sky-400"
                onClick={handleShareQRCode}
              >
                Share QR Code
              </Button>
            </div>
          </div>
        </div>
        <SheetDescription />
      </SheetContent>
    </Sheet>
  );
};

export default DrawerQRcode;
