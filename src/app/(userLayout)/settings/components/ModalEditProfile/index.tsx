import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import React, { useState } from 'react';
import { userInfo } from '../../data/data';
import { Form, FormField, FormItem, FormLabel } from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import ButtonSetting from '../ButtonSetting';
import ModalTranInfo from '../ModalTranInfo';
import ModalLogout from '../ModalLogout';

const ModalEditProfile = ({
  openEditProfile,
  setOpenEditProfile,
}: {
  openEditProfile: boolean;
  setOpenEditProfile: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const form = useForm();

  const [open, setOpen] = useState<boolean | null>(null);
  const [openLogout, setOpenLogout] = useState<boolean | null>(null);
  const [title, setTitle] = useState<'phone' | 'Username' | 'color'>('phone');
  return (
    <>
      <Sheet open={openEditProfile} onOpenChange={setOpenEditProfile}>
        <SheetTrigger asChild />
        <SheetContent
          side={'right'}
          className="w-full h-full p-0 flex flex-col overflow-x-hidden"
        >
          <SheetTitle />
          <div className="absolute top-0 left-0 right-0 h-14 w-full items-center flex justify-between border-b bg-[#fff] dark:bg-black z-20 ">
            <Button onClick={() => setOpenEditProfile(false)}>Cancel</Button>
            <Button
              className="font-black"
              onClick={() => setOpenEditProfile(false)}
            >
              Done
            </Button>
          </div>
          <div className="pt-20 overflow-y-auto overflow-x-hidden">
            <div className=" grid place-content-center place-items-center focus-in">
              <Avatar className="size-28">
                <AvatarImage src={userInfo.avatar} />
                <AvatarFallback className="bg-white uppercase text-primary-foreground">
                  {userInfo.firstName.slice(0, 1) +
                    userInfo.lastName.slice(0, 1)}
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
                      <FormItem className="left-to-right">
                        <FormLabel />
                        <Input
                          {...field}
                          placeholder="First Name"
                          className="w-full dark:bg-[#121212]  rounded-none rounded-t-lg"
                          type="text"
                          value={userInfo.firstName}
                          clear
                        />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="lastName"
                    render={({ field }) => (
                      <FormItem className="right-to-left">
                        <Input
                          {...field}
                          placeholder="Last Name"
                          className="w-full dark:bg-[#121212]  rounded-none rounded-b-lg"
                          type="text"
                          value={userInfo.firstName}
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
                      <FormItem className="left-to-right">
                        <Input
                          {...field}
                          placeholder="Bio"
                          className="w-full mt-4 rounded-lg dark:bg-[#121212]"
                          type="text"
                          // value={userInfo.bio}
                          clear
                        />
                      </FormItem>
                    )}
                  />
                  <p className="font-normal text-xs text-zinc-600 mt-2 pl-4">
                    You can add a few lines about yourself. Choose who can see
                    your bio in
                    <span className="text-blue-500"> Setings.</span>
                  </p>
                </div>
                <div>
                  <FormField
                    control={form.control}
                    name="dateOfBirth"
                    render={({ field }) => (
                      <FormItem className="right-to-left">
                        <Input
                          {...field}
                          placeholder="Date of Birth"
                          className="w-full mt-4 rounded-lg dark:bg-[#121212]"
                          type="text"
                          // value={userInfo.dateOfBirth}
                          clear
                        />
                      </FormItem>
                    )}
                  />
                  <p className="font-normal text-xs text-zinc-600 mt-2 pl-4">
                    Only your contacts can see your birthday.
                    <span className="text-blue-500"> Change {`>`} </span>
                  </p>
                </div>
              </form>
            </Form>
            <div className="px-4 ">
              <div className="  border rounded-lg bot-to-top">
                <ButtonSetting
                  classNameBnt=" dark:bg-[#121212] mt-0  px-3 "
                  classNameTitle="ml-0"
                  title="Change Number"
                  valueDetail={userInfo.phone}
                  handle={() => {
                    setOpen(true);
                    setTitle('phone');
                  }}
                />
                <ButtonSetting
                  classNameBnt="  dark:bg-[#121212] mt-0 border-t border-b rounded-none"
                  title="Username"
                  classNameTitle="ml-0"
                  valueDetail={'@' + userInfo.username}
                  handle={() => {
                    setOpen(true);
                    setTitle('Username');
                  }}
                />
                <ButtonSetting
                  classNameBnt="  dark:bg-[#121212] mt-0  "
                  title="Your Color "
                  classNameTitle="ml-0"
                  handle={() => {
                    setOpen(true);
                    setTitle('color');
                  }}
                />
              </div>
            </div>
            <div className="px-4 mt-4 mb-8">
              <Button className="bg-white border bot-to-top w-full rounded-lg dark:bg-[#121212] hover:bg-transparent">
                Add Another Account
              </Button>
              <p className="font-normal focus-in text-xs text-zinc-600 mt-2 pl-4 text-center">
                You can cennect multiple accounts with diffenrent phone numbers
              </p>
            </div>
            <div className="px-4 focus-in">
              <Button
                onClick={() => {
                  setOpenLogout(true);
                }}
                className="bg-white border  w-full text-red-500 rounded-lg hover:bg-transparent"
              >
                Log Out
              </Button>
            </div>
          </div>
          <SheetDescription />
        </SheetContent>
      </Sheet>
      <ModalTranInfo open={open} setOpen={setOpen} title={title} />
      <ModalLogout open={openLogout as boolean} setOpen={setOpenLogout} />
    </>
  );
};

export default ModalEditProfile;
