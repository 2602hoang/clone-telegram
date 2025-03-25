import React from 'react';
import { Chat } from '../../../data/dataChats';
import { userInfo } from '@/src/app/(userLayout)/settings/data/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import clsx from 'clsx';
import Link from 'next/link';
import { Check, CheckCheck } from 'lucide-react';
import { formattedTimestamp } from '@/src/utils/formattedTimestamp';
import { formatNotificationCount } from '@/src/utils/formatNoti';

const ChatItem = ({ chat, index }: { chat: Chat; index: number }) => {
  const lastMessage = chat.messages[chat.messages.length - 1];
  const isLastMessageFromUser = lastMessage.senderId === userInfo.id;
  const avatarContent = chat.isGroup
    ? chat?.nameChat.slice(0, 1).toUpperCase()
    : (chat?.members
        .find((user) => user.id !== userInfo.id)
        ?.firstName?.[0]?.toUpperCase() ?? '') +
      chat?.members
        .find((user) => user.id !== userInfo.id)
        ?.lastName[0].toUpperCase();

  return (
    <Link
      href={`/chats/${chat.id}`}
      key={chat.id}
      className={clsx(
        'flex px-2 gap-2 hover:opacity-50 hover:cursor-pointer ',
        index % 2 === 0 ? 'left-to-right' : 'right-to-left'
      )}
    >
      <Avatar className="size-10 rounded-full border">
        <AvatarImage
          className="size-10 rounded-full object-cover"
          src={
            chat.isGroup
              ? chat.avatar
              : chat.members.find((user) => user.id !== userInfo.id)?.avatar
          }
          alt={chat.nameChat}
        />
        <AvatarFallback className="size-10 rounded-full object-cover">
          {avatarContent}
        </AvatarFallback>
      </Avatar>
      <div className="flex justify-between border-b-2 w-full">
        <div className="mr-auto">
          <h1>{chat.nameChat}</h1>
          <p className="line-clamp-1 overflow-hidden text-xs font-normal text-zinc-500">
            {lastMessage.content}
          </p>
        </div>
        <div className="ml-auto justify-start flex flex-col items-end">
          <p className="flex items-center gap-1">
            {!chat.isGroup && isLastMessageFromUser && (
              <span>
                {!lastMessage.isSeen ? (
                  <Check className=" size-3" />
                ) : (
                  <CheckCheck className="text-green-400 size-3" />
                )}
              </span>
            )}
            <span className="text-xs font-normal text-zinc-500">
              {formattedTimestamp(lastMessage.createdAt)}
            </span>
          </p>
          <p className="py-1 px-2 bg-zinc-500 text-white text-[8px] rounded-full">
            {formatNotificationCount(chat.id === 'chat123' ? 10 : 132312)}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default ChatItem;
