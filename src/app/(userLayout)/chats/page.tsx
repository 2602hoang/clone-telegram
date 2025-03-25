import { Button } from '@/components/ui/button';
import HeaderApp from '@/src/components/header';
import { CircleFadingPlus, SquarePen } from 'lucide-react';
import React from 'react';
import { chats } from './data/dataChats';
import FootterApp from '@/src/components/footter';
import ChatItem from './[id]/component/chat-item';

const ChatPage = () => (
  <>
    <div className="absolute top-0 left-0 right-0 h-20 ">
      <HeaderApp
        title="Chats"
        bntLeft={<Button variant={'text'}>Edit</Button>}
        bntRight={
          <div>
            <Button>
              <CircleFadingPlus />
            </Button>
            <Button>
              <SquarePen />
            </Button>
          </div>
        }
      />
    </div>
    <div className="h-[calc(100dvh-136px)] overflow-y-auto space-y-1 overflow-x-hidden">
      {chats
        .sort(
          (a, b) =>
            new Date(b.messages[b.messages.length - 1].createdAt).getTime() -
            new Date(a.messages[a.messages.length - 1].createdAt).getTime()
        )
        .map((chat, index) => (
          <ChatItem key={chat.id} chat={chat} index={index} />
        ))}
    </div>
    <div className="absolute bottom-0 left-0 right-0 h-14 ">
      <FootterApp />
    </div>
  </>
);

export default ChatPage;
