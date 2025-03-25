import { useState } from "react";
import { dataFriends } from "./data";

export const useLogicContact = () => {
  const [open, setOpen] = useState<boolean>(false);
  const [search, setSearch] = useState<string>("");
  const [sortType, setSortType] = useState<"name" | "time">("time");
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (search.length < 50) {
      setSearch(e.target.value);
    }
    return null;
  };
  const sortedFriendsByName = [...dataFriends].sort((a, b) => {
    return a.username.localeCompare(b.username);
  });
  const sortedFriendsByTime = [...dataFriends].sort((a, b) => {
    return new Date(b.lastLogin!).getTime() - new Date(a.lastLogin!).getTime();
  });
  const sortedFriends =
    sortType === "time" ? sortedFriendsByTime : sortedFriendsByName;
  const groupedFriends =
    sortType === "name"
      ? sortedFriends.reduce((acc, friend) => {
          const firstLetter = friend.username.charAt(0).toUpperCase();
          if (!acc[firstLetter]) {
            acc[firstLetter] = [];
          }
          acc[firstLetter].push(friend);
          return acc;
        }, {} as { [key: string]: typeof dataFriends })
      : {};
  return {
    open,
    setOpen,
    search,
    handleSearch,
    sortType,
    setSortType,
    sortedFriends,
    groupedFriends,
  };
};
