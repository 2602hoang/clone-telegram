import { Chat } from '../data/dataChats';
import { userInfo } from '../../settings/data/data';

export const useLogicChat = ({ chat }: { chat: Chat }) => {
  const getAvatar = (senderId: string) => {
    const user =
      senderId === userInfo.id
        ? chat?.members.find((user) => user.id !== userInfo.id)
        : chat?.members.find((user) => user.id === senderId);
    return user?.avatar || '';
  };

  const getInitials = (senderId: string) => {
    const user =
      senderId === userInfo.id
        ? chat?.members.find((user) => user.id !== userInfo.id)
        : chat?.members.find((user) => user.id === senderId);
    return user ? `${user.firstName[0]}${user.lastName[0]}` : '';
  };
  return {
    chat,
    getAvatar,
    getInitials,
  };
};
