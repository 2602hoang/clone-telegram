import { useEffect, useRef } from 'react';
import { Chat } from '../../../data/dataChats';
import { userInfo } from '@/src/app/(userLayout)/settings/data/data';

export const useLogicChatBox = ({ chat }: { chat: Chat }) => {
  const messageEndRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (messageEndRef.current) {
      messageEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chat?.messages]);
  const getInitials = (senderId: string) => {
    const user =
      senderId === userInfo.id
        ? chat?.members.find((user) => user.id !== userInfo.id)
        : chat?.members.find((user) => user.id === senderId);
    return user ? `${user.firstName[0]}${user.lastName[0]}` : '';
  };
  return { messageEndRef, getInitials };
};
