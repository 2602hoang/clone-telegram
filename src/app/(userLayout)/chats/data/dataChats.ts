interface User {
  id: string;
  avatar: string;
  username: string;
  firstName: string;
  lastName: string;
  bio?: string | null;
  dateOfBirth?: string | null;
  phone: string;
  email?: string | null;
  location?: string | null;
  dateLogin?: string | null;
  isOnline?: boolean;
  isContact?: boolean;
  isBlock?: boolean;
}
interface Icon {
  id: string;
  icon: string;
  senderId: string;
  createdAt: string;
  updatedAt: string;
}
interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  chatId: string;
  dateSeen: string | null;
  content: string;
  createdAt: string;
  updatedAt: string;
  isType: boolean;
  isSeen: boolean;
  isEdit: boolean;
  iconIn: Icon[];
}

interface Chat {
  id: string;
  nameChat: string;
  isMute: boolean;
  isGroup: boolean;
  messages: Message[];
  members: User[];
  createdAt: string;
  updatedAt: string;
}

export const users: User[] = [
  {
    id: "user1",
    avatar: "avatar1.png",
    username: "john_doe",
    firstName: "John",
    lastName: "Doe",
    bio: "Lover of coffee and technology.",
    dateOfBirth: "1990-05-10",
    phone: "123-456-7890",
    email: "john.doe@example.com",
    location: "New York, USA",
    dateLogin: "2025-03-21T08:30:00Z",
    isOnline: true,
    isContact: true,
    isBlock: false,
  },
  {
    id: "user2",
    avatar: "avatar2.png",
    username: "jane_smith",
    firstName: "Jane",
    lastName: "Smith",
    bio: "Adventurer and software engineer.",
    dateOfBirth: "1988-08-15",
    phone: "987-654-3210",
    email: "jane.smith@example.com",
    location: "San Francisco, USA",
    dateLogin: "2025-03-21T09:00:00Z",
    isOnline: false,
    isContact: true,
    isBlock: false,
  },
  {
    id: "user3",
    avatar: "avatar3.png",
    username: "alex_jones",
    firstName: "Alex",
    lastName: "Jones",
    bio: "Music lover and tech enthusiast.",
    dateOfBirth: "1992-11-20",
    phone: "555-123-4567",
    email: "alex.jones@example.com",
    location: "Los Angeles, USA",
    dateLogin: "2025-03-20T15:00:00Z",
    isOnline: true,
    isContact: false,
    isBlock: true,
  },
];
export const icons: Icon[] = [
  {
    id: "icon1",
    icon: "smiley_face.png",
    senderId: "user1",
    createdAt: "2025-03-21T08:30:00Z",
    updatedAt: "2025-03-21T08:35:00Z",
  },
  {
    id: "icon2",
    icon: "heart_icon.png",
    senderId: "user2",
    createdAt: "2025-03-21T09:00:00Z",
    updatedAt: "2025-03-21T09:05:00Z",
  },
  {
    id: "icon3",
    icon: "thumb_up.png",
    senderId: "user3",
    createdAt: "2025-03-21T09:10:00Z",
    updatedAt: "2025-03-21T09:15:00Z",
  },
];
export const messages: Message[] = [
  {
    id: "msg1",
    senderId: "user1",
    receiverId: "user2",
    chatId: "chat123",
    dateSeen: "2025-03-21T09:00:00Z",
    content: "Hey, how's it going?",
    createdAt: "2025-03-21T08:30:00Z",
    updatedAt: "2025-03-21T08:30:00Z",
    isType: false,
    isSeen: true,
    isEdit: false,
    iconIn: [icons[0]],
  },
  {
    id: "msg2",
    senderId: "user2",
    receiverId: "user1",
    chatId: "chat123",
    dateSeen: null,
    content: "I'm doing well, thanks for asking!",
    createdAt: "2025-03-21T08:35:00Z",
    updatedAt: "2025-03-21T08:35:00Z",
    isType: false,
    isSeen: false,
    isEdit: false,
    iconIn: [icons[1]],
  },
  {
    id: "msg3",
    senderId: "user1",
    receiverId: "user2",
    chatId: "chat123",
    dateSeen: "2025-03-21T09:05:00Z",
    content: "Great to hear! Let's catch up soon.",
    createdAt: "2025-03-21T08:40:00Z",
    updatedAt: "2025-03-21T08:40:00Z",
    isType: false,
    isSeen: true,
    isEdit: false,
    iconIn: [icons[2]],
  },
];
export const chats: Chat[] = [
  {
    id: "chat123",
    nameChat: "Work Chat",
    isMute: false,
    isGroup: false,
    messages: [
      {
        id: "msg1",
        senderId: "user1",
        receiverId: "user2",
        chatId: "chat123",
        dateSeen: "2025-03-21T09:00:00Z",
        content: "Hey, how's it going?",
        createdAt: "2025-03-21T08:30:00Z",
        updatedAt: "2025-03-21T08:30:00Z",
        isType: false,
        isSeen: true,
        isEdit: false,
        iconIn: [
          {
            id: "icon1",
            icon: "smiley_face.png",
            senderId: "user1",
            createdAt: "2025-03-21T08:30:00Z",
            updatedAt: "2025-03-21T08:35:00Z",
          },
        ],
      },
      {
        id: "msg2",
        senderId: "user2",
        receiverId: "user1",
        chatId: "chat123",
        dateSeen: null,
        content: "I'm doing well, thanks for asking!",
        createdAt: "2025-03-21T08:35:00Z",
        updatedAt: "2025-03-21T08:35:00Z",
        isType: false,
        isSeen: false,
        isEdit: false,
        iconIn: [
          {
            id: "icon2",
            icon: "heart_icon.png",
            senderId: "user2",
            createdAt: "2025-03-21T09:00:00Z",
            updatedAt: "2025-03-21T09:05:00Z",
          },
        ],
      },
    ],
    members: [users[0], users[1]],
    createdAt: "2025-03-20T12:00:00Z",
    updatedAt: "2025-03-21T09:15:00Z",
  },
  {
    id: "chat124",
    nameChat: "Project Discussion",
    isMute: true,
    isGroup: true,
    messages: [
      {
        id: "msg3",
        senderId: "user2",
        receiverId: "user1",
        chatId: "chat124",
        dateSeen: null,
        content: "We need to finalize the report by tomorrow.",
        createdAt: "2025-03-19T14:00:00Z",
        updatedAt: "2025-03-19T14:00:00Z",
        isType: false,
        isSeen: false,
        isEdit: false,
        iconIn: [
          {
            id: "icon3",
            icon: "thumb_up.png",
            senderId: "user2",
            createdAt: "2025-03-19T14:00:00Z",
            updatedAt: "2025-03-19T14:05:00Z",
          },
        ],
      },
      {
        id: "msg4",
        senderId: "user1",
        receiverId: "user2",
        chatId: "chat124",
        dateSeen: "2025-03-19T14:10:00Z",
        content: "I'll send you the draft by the end of the day.",
        createdAt: "2025-03-19T14:05:00Z",
        updatedAt: "2025-03-19T14:05:00Z",
        isType: false,
        isSeen: true,
        isEdit: false,
        iconIn: [],
      },
      {
        id: "msg5",
        senderId: "user2",
        receiverId: "user1",
        chatId: "chat124",
        dateSeen: null,
        content: "Great, looking forward to it!",
        createdAt: "2025-03-19T14:15:00Z",
        updatedAt: "2025-03-19T14:15:00Z",
        isType: false,
        isSeen: false,
        isEdit: false,
        iconIn: [],
      },
    ],
    members: [users[0], users[1], users[2]],
    createdAt: "2025-03-19T10:00:00Z",
    updatedAt: "2025-03-19T14:20:00Z",
  },
  {
    id: "chat125",
    nameChat: "Family Chat",
    isMute: false,
    isGroup: true,
    messages: [
      {
        id: "msg6",
        senderId: "user1",
        receiverId: "user2",
        chatId: "chat125",
        dateSeen: null,
        content: "Hey, let's plan for the weekend.",
        createdAt: "2025-03-21T10:00:00Z",
        updatedAt: "2025-03-21T10:00:00Z",
        isType: false,
        isSeen: false,
        isEdit: false,
        iconIn: [],
      },
      {
        id: "msg7",
        senderId: "user3",
        receiverId: "user1",
        chatId: "chat125",
        dateSeen: null,
        content: "Sure! I'm free on Saturday.",
        createdAt: "2025-03-21T10:10:00Z",
        updatedAt: "2025-03-21T10:10:00Z",
        isType: false,
        isSeen: false,
        isEdit: false,
        iconIn: [],
      },
      {
        id: "msg8",
        senderId: "user1",
        receiverId: "user3",
        chatId: "chat125",
        dateSeen: null,
        content: "Let's do it! What time works best for you?",
        createdAt: "2025-03-21T10:15:00Z",
        updatedAt: "2025-03-21T10:15:00Z",
        isType: false,
        isSeen: false,
        isEdit: false,
        iconIn: [],
      },
    ],
    members: [users[0], users[1], users[2]],
    createdAt: "2025-03-18T12:00:00Z",
    updatedAt: "2025-03-21T10:20:00Z",
  },
];
