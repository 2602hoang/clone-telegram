'use client';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  Bell,
  BellOff,
  ChevronLeft,
  Ellipsis,
  Phone,
  QrCode,
  Search,
} from 'lucide-react';
import React from 'react';
import { Chat } from '../../../data/dataChats';
import { useLogicChat } from '../../useLogic';
import { Button } from '@/components/ui/button';
import { userInfo } from '@/src/app/(userLayout)/settings/data/data';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const ModalDetailChat = ({ chat }: { chat: Chat }) => {
  const { getAvatar, getInitials } = useLogicChat({ chat } as {
    chat: Chat;
  });
  const dataList = [
    {
      id: 1,
      title: 'call',
      icon: <Phone className="size-5" />,
    },
    {
      id: 2,
      title: 'mute',
      icon: <Bell className="size-5" />,
      // <BellOff />
    },
    {
      id: 3,
      title: 'search',
      icon: <Search className="size-5" />,
    },
    {
      id: 4,
      title: 'more',
      icon: <Ellipsis className="size-5" />,
    },
  ];
  return (
    <>
      <Sheet>
        <SheetTrigger>
          <Avatar className="size-10 rounded-full border cursor-pointer ">
            <AvatarImage
              className="size-10 rounded-full object-cover"
              src={
                chat?.isGroup
                  ? chat?.avatar
                  : chat?.messages?.[0]?.senderId
                  ? getAvatar(chat.messages[0].senderId)
                  : ''
              }
            />
            <AvatarFallback className="size-10 rounded-full object-cover">
              {chat && chat.messages?.[0]
                ? getInitials(chat.messages[0].senderId)
                : ''}
            </AvatarFallback>
          </Avatar>
        </SheetTrigger>
        <SheetContent side="right" className="w-full h-full p-0 ">
          <SheetTitle />
          <div className="absolute px-2 pt-2 top-0 left-0 w-full h-20 flex justify-between bg-[#51a8a7]">
            <div>
              <SheetClose className="p-2 bg-[#7bbdbb] rounded-full">
                <ChevronLeft className="text-white" />
              </SheetClose>
            </div>
            <div>
              <Button className="p-2 bg-[#7bbdbb] rounded-full text-white">
                Edit
              </Button>
            </div>
          </div>

          <div className="grid place-content-center place-items-center pt-20 bg-[#51a8a7] text-white">
            <Avatar className="size-20 top-to-bot rounded-full border cursor-pointer">
              <AvatarImage
                className="size-20 rounded-full object-cover"
                src={
                  chat?.isGroup
                    ? chat?.avatar
                    : chat?.messages?.[0]?.senderId
                    ? getAvatar(chat.messages[0].senderId)
                    : ''
                }
              />
              <AvatarFallback className="size-20 rounded-full object-cover">
                {chat && chat.messages?.[0]
                  ? getInitials(chat.messages[0].senderId)
                  : ''}
              </AvatarFallback>
            </Avatar>
            <div className="mt-2">
              {chat.isGroup
                ? chat.nameChat
                : chat.members[0].firstName + ' ' + chat.members[0].lastName}
            </div>
            <p className="text-xs font-thin">last seen recenntly</p>
            <div className="grid grid-cols-4 w-full top-to-bot gap-2 mb-4 mt-3">
              {dataList.map((item) => (
                <Button
                  key={item.id}
                  className=" bg-[#7bbdbb]  h-14 col-span-1  rounded-xl text-white"
                >
                  <span className="flex flex-col   justify-center items-center ">
                    {item.id === 2 && chat?.isMute ? (
                      <BellOff className="size-5" />
                    ) : (
                      item.icon
                    )}
                    {item.title}
                  </span>
                </Button>
              ))}
            </div>
          </div>
          {!chat?.isGroup && (
            <div className="p-4 bg-[#f4f4f4] top-to-bot dark:bg-[#1c1c1c]">
              <div className="flex justify-between items-center border-2 rounded-xl p-3 dark:bg-black bg-white">
                <p className="flex flex-col">
                  <span>username</span>
                  <span className="text-blue-500">
                    {'@' +
                      chat.members.find((user) => user.id !== userInfo.id)
                        ?.username}
                  </span>
                </p>
                <QrCode className="text-blue-500" />
              </div>
            </div>
          )}
          <div className="w-full top-to-bot">
            <Tabs defaultValue="media" className="w-full ">
              <TabsList className="w-full">
                <TabsTrigger value="media">Media</TabsTrigger>
                <TabsTrigger value="links">Links</TabsTrigger>
                <TabsTrigger value="groups">Groups</TabsTrigger>
              </TabsList>
              <TabsContent className="px-2" value="media">
                Media
              </TabsContent>
              <TabsContent className="px-2" value="links">
                links
              </TabsContent>
              <TabsContent className="px-2" value="groups">
                Groups
              </TabsContent>
            </Tabs>
          </div>
          <SheetDescription />
        </SheetContent>
      </Sheet>
    </>
  );
};

export default ModalDetailChat;
