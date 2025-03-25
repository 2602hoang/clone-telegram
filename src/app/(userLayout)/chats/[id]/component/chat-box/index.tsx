'use client';
import React from 'react';
import { Chat } from '../../../data/dataChats';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { formattedTimestamp } from '@/src/utils/formattedTimestamp';
import { Check, CheckCheck } from 'lucide-react';
import { userInfo } from '@/src/app/(userLayout)/settings/data/data';
import { useLogicChatBox } from './useLogic';

const ChatBox = ({ chat }: { chat: Chat }) => {
  const { messageEndRef, getInitials } = useLogicChatBox({ chat });

  if (!chat) return <div>Chat not found</div>;
  return (
    <>
      {chat.messages.map((message, index) => {
        const senderUser = chat.members.find(
          (user) => user.id === message.senderId
        );
        const isSender = message.senderId === userInfo.id;
        return (
          <div
            key={message.id}
            ref={index === chat.messages.length - 1 ? messageEndRef : null}
            className={`flex  ${
              isSender
                ? 'justify-end max-w-2/3 ml-auto '
                : 'justify-start max-w-2/3'
            } mb-5 overflow-x-hidden w-full`}
          >
            {!isSender && (
              <Avatar className="size-10 rounded-full border">
                <AvatarImage
                  className="size-10 rounded-full object-cover"
                  src={senderUser?.avatar || ''}
                />
                <AvatarFallback className="size-10 rounded-full object-cover">
                  {getInitials(message.senderId)}
                </AvatarFallback>
              </Avatar>
            )}
            <div
              className={`p-2 rounded-md ${
                isSender
                  ? 'bg-blue-400 text-black'
                  : 'bg-[#f4f4f4] dark:bg-[#1c1c1c] dark:text-white'
              }`}
            >
              <p>{message.content}</p>
              <p className="text-xs font-thin flex items-center justify-end gap-1">
                <span>{formattedTimestamp(message.createdAt)}</span>
                {isSender && (
                  <span>
                    {message.isSeen ? (
                      <CheckCheck className="size-3 text-green-400" />
                    ) : (
                      <Check className="size-3" />
                    )}
                  </span>
                )}
              </p>
            </div>
          </div>
        );
      })}
    </>
  );
};

export default ChatBox;
