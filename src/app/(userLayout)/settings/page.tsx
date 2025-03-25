'use client';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import HeaderApp from '@/src/components/header';
import { ImageUp, MoonStar, QrCode, Sun } from 'lucide-react';
import React, { useRef } from 'react';
import { userInfo } from './data/data';
import ButtonSetting from './components/ButtonSetting';
import clsx from 'clsx';

import useInView from '@/src/hooks/useInView';
import DrawerQRcode from './components/ModalQRcode';
import ModalEditProfile from './components/ModalEditProfile';
import { Setting1, Setting2, Setting3, Setting4 } from './data/dataSeting';
import { useTheme } from 'next-themes';
import FootterApp from '@/src/components/footter';

const SettingPage = () => {
  const ref1 = useRef<HTMLDivElement>(null);
  const isView = useInView(ref1);
  const [openQR, setOpenQR] = React.useState(false);
  const [openEditProfile, setOpenEditProfile] = React.useState(false);
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };
  return (
    <>
      <div className="absolute top-0 left-0 right-0 h-20 ">
        <HeaderApp
          bntLeft={
            <Button onClick={() => setOpenQR(true)}>
              <QrCode />
            </Button>
          }
          bntRight={
            <Button onClick={() => setOpenEditProfile(true)}>Edit</Button>
          }
          title={!isView ? userInfo.firstName + ' ' + userInfo.lastName : ''}
        />
      </div>
      <div className="bg-[#f4f4f4] dark:bg-[#1c1c1c]  h-[calc(100dvh-136px)] overflow-y-auto overflow-x-hidden pb-3">
        <div
          ref={ref1}
          className="grid place-content-center place-items-center focus-in"
        >
          <Avatar className="size-28">
            <AvatarImage src={userInfo.avatar} />
            <AvatarFallback className="bg-white uppercase text-primary-foreground">
              {userInfo.firstName.slice(0, 1) + userInfo.lastName.slice(0, 1)}
            </AvatarFallback>
          </Avatar>
          <h3>{userInfo.firstName + ' ' + userInfo.lastName}</h3>
          <p className="flex items-center font-thin  text-xs gap-2">
            <span>{userInfo.phone}</span>
            <span>• @{userInfo.username}</span>
          </p>
          <Button onClick={toggleTheme} className="mt-3">
            {theme === 'dark' ? (
              <MoonStar className="-rotate-90 size-7 text-white" />
            ) : (
              <Sun className="size-7 text-black" />
            )}
          </Button>
        </div>
        <div className="px-3 mt-7">
          <Button className="bg-white left-to-right w-full justify-baseline h-12  dark:bg-[#121212] dark:hover:bg-transparent">
            <span className="p-2 ">
              <ImageUp />
            </span>
            <span>Change Profile Photo</span>
          </Button>

          <ButtonSetting
            classNameBnt="mb-4  dark:bg-[#121212] right-to-left"
            classNameIcon="bg-red-400 "
            IconLeft={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="white"
                className="size-7"
              >
                <path
                  fillRule="evenodd"
                  d="M18.685 19.097A9.723 9.723 0 0 0 21.75 12c0-5.385-4.365-9.75-9.75-9.75S2.25 6.615 2.25 12a9.723 9.723 0 0 0 3.065 7.097A9.716 9.716 0 0 0 12 21.75a9.716 9.716 0 0 0 6.685-2.653Zm-12.54-1.285A7.486 7.486 0 0 1 12 15a7.486 7.486 0 0 1 5.855 2.812A8.224 8.224 0 0 1 12 20.25a8.224 8.224 0 0 1-5.855-2.438ZM15.75 9a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
                  clipRule="evenodd"
                />
              </svg>
            }
            title="My Profile"
            IconRight
            link={'/settings/18'}
          />
          <div className="mb-4">
            {Setting1.map((item, index) => (
              <ButtonSetting
                link={'/settings/' + item.id}
                key={index}
                classNameBnt={clsx(
                  'mt-0 rounded-none border-b dark:bg-[#121212] ',
                  index === 0 && 'rounded-t-md',
                  index === Setting1.length - 1 && 'rounded-b-md',
                  index % 2 === 0 ? 'left-to-right' : 'right-to-left'
                )}
                IconLeft={item.IconLeft}
                title={item.title}
                classNameIcon={`bg-white ${item.bg} text-white`}
              />
            ))}
          </div>
          <div className="mb-4">
            {Setting2.map((item, index) => (
              <ButtonSetting
                key={index}
                link={'/settings/' + item.id}
                classNameBnt={clsx(
                  'mt-0 rounded-none border-b dark:bg-[#121212] ',
                  index === 0 && 'rounded-t-md',
                  index === Setting2.length - 1 && 'rounded-b-md',
                  index % 2 === 0 ? 'left-to-right' : 'right-to-left'
                )}
                IconLeft={item.IconLeft}
                title={item.title}
                classNameIcon={`bg-white ${item.bg} text-white`}
              />
            ))}
          </div>
          <div className="mb-4">
            {Setting3.map((item, index) => (
              <ButtonSetting
                key={index}
                link={'/settings/' + item.id}
                classNameBnt={clsx(
                  'mt-0 rounded-none border-b dark:bg-[#121212] ',
                  index === 0 && 'rounded-t-md',
                  index === Setting3.length - 1 && 'rounded-b-md',
                  index % 2 === 0 ? 'left-to-right' : 'right-to-left'
                )}
                IconLeft={item.IconLeft}
                title={item.title}
                classNameIcon={`bg-white ${item.bg} text-white`}
              />
            ))}
          </div>
          <div>
            {Setting4.map((item, index) => (
              <ButtonSetting
                key={index}
                link={'/settings/' + item.id}
                classNameBnt={clsx(
                  'mt-0 rounded-none border-b  dark:bg-[#121212]',
                  index === 0 && 'rounded-t-md',
                  index === Setting4.length - 1 && 'rounded-b-md',
                  index % 2 === 0 ? 'left-to-right' : 'right-to-left'
                )}
                IconLeft={item.IconLeft}
                title={item.title}
                classNameIcon={`bg-white ${item.bg} text-white`}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-14 ">
        <FootterApp />
      </div>
      <DrawerQRcode openQR={openQR} setOpenQR={setOpenQR} />
      <ModalEditProfile
        openEditProfile={openEditProfile}
        setOpenEditProfile={setOpenEditProfile}
      />
    </>
  );
};

export default SettingPage;
