import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import React from "react";
import { userInfo } from "../../data";
import { Form, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import ButtonSetting from "../ButtonSetting";

const ModalEditProfile = ({
  openEditProfile,
  setOpenEditProfile,
}: {
  openEditProfile: boolean;
  setOpenEditProfile: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const form = useForm();
  return (
    <Sheet open={openEditProfile} onOpenChange={setOpenEditProfile}>
      <SheetTrigger asChild />
      <SheetContent side={"left"} className="w-full h-full p-0 flex flex-col">
        <SheetTitle />
        <div className="absolute top-0 left-0 right-0 h-20 w-full flex justify-between">
          <Button>Cancel</Button>
          <Button
            className="font-black"
            onClick={() => setOpenEditProfile(false)}
          >
            Done
          </Button>
        </div>
        <div className="pt-20 grid place-content-center place-items-center">
          <Avatar className="size-28">
            <AvatarImage src={userInfo.avatar} />
            <AvatarFallback className="bg-white uppercase text-primary-foreground">
              {userInfo.firstName.slice(0, 1) + userInfo.lastName.slice(0, 1)}
            </AvatarFallback>
          </Avatar>
          <Button>Set New Photo</Button>
        </div>
        <Form {...form}>
          <form className="w-full px-4 ">
            <div className="w-full">
              <FormField
                control={form.control}
                name="firstName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel />
                    <Input
                      {...field}
                      placeholder="First Name"
                      className="w-full"
                      type="text"
                      // value={userInfo.firstName}
                      clear
                    />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="lastName"
                render={({ field }) => (
                  <FormItem>
                    <Input
                      {...field}
                      placeholder="Last Name"
                      className="w-full"
                      type="text"
                      // value={userInfo.firstName}
                      clear
                    />
                  </FormItem>
                )}
              />
              <p className="font-normal text-xs text-zinc-600 mt-2 pl-4">
                Enter your name and an optional profile photo
              </p>
            </div>
            <div>
              <FormField
                control={form.control}
                name="bio"
                render={({ field }) => (
                  <FormItem>
                    <Input
                      {...field}
                      placeholder="Bio"
                      className="w-full mt-4"
                      type="text"
                      // value={userInfo.firstName}
                      clear
                    />
                  </FormItem>
                )}
              />
              <p className="font-normal text-xs text-zinc-600 mt-2 pl-4">
                You can add a few lines about yourself. Choose who can see your
                bio in
                <span className="text-blue-500">Setings.</span>
              </p>
            </div>
            <div>
              <FormField
                control={form.control}
                name="dateOfBirth"
                render={({ field }) => (
                  <FormItem>
                    <Input
                      {...field}
                      placeholder="Bio"
                      className="w-full mt-4"
                      type="text"
                      // value={userInfo.firstName}
                      clear
                    />
                  </FormItem>
                )}
              />
              <p className="font-normal text-xs text-zinc-600 mt-2 pl-4">
                Only your contacts can see your birthday.
                <span className="text-blue-500">Change {`>`} </span>
              </p>
            </div>
          </form>
        </Form>
        <div className="px-4">
          <ButtonSetting
            classNameBnt="  dark:bg-[#121212] mt-0"
            title="Change Number "
            classNameTitle="ml-0"
            valueDetail={userInfo.phone}
          />
          <ButtonSetting
            classNameBnt="  dark:bg-[#121212] mt-0"
            title="Username"
            classNameTitle="ml-0"
            valueDetail={"@" + userInfo.username}
          />
          <ButtonSetting
            classNameBnt="  dark:bg-[#121212] mt-0"
            title="Your Color "
            classNameTitle="ml-0"
          />
        </div>
        <SheetDescription />
      </SheetContent>
    </Sheet>
  );
};

export default ModalEditProfile;
