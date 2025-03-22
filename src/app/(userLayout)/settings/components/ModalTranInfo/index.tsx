import { Button } from "@/components/ui/button";
import {
  Form,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { ChevronLeft } from "lucide-react";
import React from "react";
import { useForm } from "react-hook-form";
import { userInfo } from "../../data/data";

const ModalTranInfo = ({
  open,
  setOpen,
  title,
}: {
  open: boolean | null;
  setOpen: React.Dispatch<React.SetStateAction<boolean | null>>;
  title?: string;
}) => {
  const formUserName = useForm();
  const formPhone = useForm();
  const renderModal = () => {
    switch (title) {
      case "Username":
        return (
          <div>
            <Form {...formUserName}>
              <form className="pt-10 px-4">
                <FormField
                  control={formUserName.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="uppercase">UserName</FormLabel>
                      <Input
                        {...field}
                        placeholder="User Name"
                        className="w-full"
                        value={`@` + userInfo.username}
                        clear
                      />
                      <FormDescription />
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="space-y-3 mt-3 font-normal text-zinc-400 text-[10px] px-4">
                  <p>
                    You can choose a username on{" "}
                    <span className="font-black">Telegram</span>. If you do,
                    people will be able to find you by this username and contact
                    you without needing your phone number.
                  </p>
                  <p>
                    You can use <span className="font-black">a-z</span>,{" "}
                    <span className="font-black">0-9</span> and underscoures.
                    Minimum lenght in <span className="font-black">5</span>{" "}
                    characters.
                  </p>
                  <p>This link opens a chat with you:</p>
                  <p>https://t.me/+username</p>
                </div>
              </form>
            </Form>
          </div>
        );
      case "color":
        return <>color</>;
      default:
        return (
          <div>
            <Form {...formPhone}>
              <form className="pt-10 px-4">
                <FormField
                  control={formPhone.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="uppercase">
                        Your Phone Number
                      </FormLabel>
                      <Input
                        {...field}
                        placeholder="User Name"
                        className="w-full"
                        value={`@` + userInfo.phone}
                        clear
                      />
                      <FormDescription />
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="space-y-3 mt-3 font-normal text-zinc-400 text-[10px] px-4">
                  <p>
                    You can choose a username on{" "}
                    <span className="font-black">Telegram</span>. If you do,
                    people will be able to find you by this username and contact
                    you without needing your phone number.
                  </p>
                  <p>
                    You can use <span className="font-black">a-z</span>,{" "}
                    <span className="font-black">0-9</span> and underscoures.
                    Minimum lenght in <span className="font-black">5</span>{" "}
                    characters.
                  </p>
                  <p>This link opens a chat with you:</p>
                  <p>https://t.me/+username</p>
                </div>
              </form>
            </Form>
          </div>
        );
    }
  };
  return (
    <Sheet open={open !== null && open} onOpenChange={setOpen}>
      <SheetTrigger asChild />
      <SheetContent className="p-0">
        <SheetTitle />
        <>
          <div className="absolute top-0 left-0 right-0 h-20 w-full flex justify-between items-center ">
            <Button
              onClick={() => {
                setOpen(false);
              }}
              className={cn(
                "dark:hover:bg-transparent",
                "inline-flex items-center justify-baseline gap-0 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[0px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
                "justify-baseline h-12  shadow-none hover:bg-transparent hover:cursor-pointer text-blue-500"
              )}
            >
              <ChevronLeft className="size-8 px-0" />
              Back
            </Button>
            <div>
              Change{" "}
              {title ? title.charAt(0).toUpperCase() + title.slice(1) : ""}
            </div>
            <Button
              onClick={() => {
                setOpen(false);
              }}
              className="font-black"
            >
              Done
            </Button>
          </div>
          <div className="bg-[#f4f4f4] dark:bg-[#1c1c1c]  h-[calc(100vh-80px)] overflow-y-auto mt-20">
            {renderModal()}
          </div>
        </>
        <SheetDescription />
      </SheetContent>
    </Sheet>
  );
};

export default ModalTranInfo;
