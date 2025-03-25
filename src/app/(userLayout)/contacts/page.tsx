'use client';
import { Button } from '@/components/ui/button';
import { Check, Plus, Search, UserRoundPlus } from 'lucide-react';
import React, { useState } from 'react';
import HeaderApp from '@/src/components/header';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import ListFriends from './components/ListFriends';
import { useLogicContact } from './useLogic';
import ModalSearch from './components/ModalSearch';
import ModalAddContact from './components/ModalAddContact';
import FootterApp from '@/src/components/footter';

const ContactPage = () => {
  const {
    open,
    setOpen,
    search,
    handleSearch,
    sortType,
    setSortType,
    sortedFriends,
    groupedFriends,
  } = useLogicContact();
  const [open1, setOpen1] = useState<boolean>(false);
  return (
    <>
      <div className="absolute top-0 left-0 right-0 h-20 ">
        <HeaderApp
          title="Contacts"
          bntLeft={
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button>Sort</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="ml-10 ">
                <div className="pl-2 space-y-3 flex flex-col items-start w-full">
                  <button
                    onClick={() => setSortType('time')}
                    className="w-full min-w-[130px] flex gap-2"
                  >
                    By Last Seen {sortType === 'time' && <Check />}
                  </button>
                  <button
                    onClick={() => setSortType('name')}
                    className="w-full min-w-[130px] flex gap-2"
                  >
                    by Name{sortType === 'name' && <Check />}
                  </button>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          }
          bntRight={
            <Button onClick={() => setOpen1(true)}>
              <Plus />
            </Button>
          }
        />
      </div>
      <div className="border-b focus-in border-gray-400 h-[calc(100dvh-136px)] overflow-x-hidden overflow-y-auto">
        <ModalSearch
          open={open}
          setOpen={setOpen}
          search={search}
          handleSearch={handleSearch}
        />
        <div className="outline-b border-gray-400 p-2 bg-[#f4f4f4] dark:bg-[#1c1c1c]">
          {!open && (
            <button
              onClick={() => setOpen(!open)}
              className="w-full py-1 bg-[#e5e5e4] text-[#86858a] font-thin gap-1 flex rounded-xl justify-center items-center cursor-pointer"
            >
              <Search size={20} color="#86858a" />
              Search
            </button>
          )}
        </div>
        <div className="min-h-screen border-t  py-2">
          <Button className="font-normal hover:bg-accent py-6 w-full border-b justify-baseline">
            <UserRoundPlus />
            Invite Friends
          </Button>
          <ListFriends
            sortType={sortType}
            groupedFriends={groupedFriends}
            sortedFriends={sortedFriends}
          />
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-14 ">
        <FootterApp />
      </div>
      <ModalAddContact open1={open1} setOpen1={setOpen1} />
    </>
  );
};

export default ContactPage;
