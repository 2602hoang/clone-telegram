import React from 'react';
import { Chat, chats } from '../data/dataChats';
import HeaderApp from '@/src/components/header';
import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import InputChat from '@/components/ui/input-chat';
import ChatBox from './component/chat-box';
import ModalDetailChat from './component/modal-detail-chat';
import { notFound } from 'next/navigation';

type Params = Promise<{ id: string }>;

const DetailChat = async ({ params }: { params: Params }) => {
  const { id } = await params;
  const chat = chats.find((chat) => chat.id === id);
  return (
    <>
      {!chat ? (
        notFound()
      ) : (
        <>
          <div className="absolute top-0 left-0 right-0 h-20">
            <HeaderApp
              title="Chats"
              className="px-1 top-to-bot"
              bntLeft={
                <Link
                  href="/chats"
                  className={cn('inline-flex items-center gap-0 text-blue-500')}
                >
                  <ChevronLeft className="size-8" /> Back
                </Link>
              }
              bntRight={<ModalDetailChat chat={chat as Chat} />}
            />
          </div>
          <div className="py-3 px-2 h-[calc(100dvh-144px)] overflow-y-auto w-full overflow-x-hidden">
            <ChatBox chat={chat as Chat} />
          </div>
          <div className="absolute bottom-0 h-16 left-0 right-0 min-h-fit pb-2 bg-[#f4f4f4]  dark:bg-[#1c1c1c]">
            <InputChat />
          </div>
        </>
      )}
    </>
  );
};

export default DetailChat;
