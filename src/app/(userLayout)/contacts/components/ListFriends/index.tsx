import React from "react";
import { dataFriends } from "../../data";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const ListFriends = ({
  sortType,
  groupedFriends,
  sortedFriends,
}: {
  sortType: "name" | "time";
  groupedFriends: { [key: string]: typeof dataFriends };
  sortedFriends: typeof dataFriends;
}) => {
  return (
    <div className="space-y-4">
      <div className="space-y-4">
        {sortType === "name"
          ? // Grouped view when sorting by name
            Object.keys(groupedFriends).map((letter, index) => (
              <div
                key={letter}
                className={`${
                  index % 2 === 0 ? "left-to-right" : "right-to-left"
                }`}
              >
                {/* <div className="h-screen" /> */}
                <h2 className="text-lg font-medium bg-[#e5e5e4] sticky z-20 top-0 dark:bg-[#1c1c1c] pl-3 dark:text-white text-[#86858a]">
                  {letter}
                </h2>
                {groupedFriends[letter].map((item) => (
                  <Button
                    key={item.id}
                    className="font-medium hover:bg-accent flex items-center border-b w-full py-6 dark:text-white text-black  justify-baseline "
                  >
                    <Avatar>
                      <AvatarImage
                        className="size-12"
                        src={item.avartar}
                        alt={item.username}
                        loading="lazy"
                      />
                      <AvatarFallback className="size-12 uppercase justify-center flex">
                        {item.username.slice(0, 1)}
                      </AvatarFallback>
                    </Avatar>

                    <p className="flex flex-col text-start">
                      <span>{item.username}</span>
                      <span className="font-extralight text-[10px]">
                        last seen recently
                      </span>
                    </p>
                  </Button>
                ))}
              </div>
            ))
          : sortedFriends.map((item, index) => (
              <Button
                key={item.id}
                className={`${
                  index % 2 === 0 ? "left-to-right" : "right-to-left"
                } font-medium hover:bg-accent flex items-center border-b w-full py-6 dark:text-white text-black justify-baseline `}
              >
                <Avatar>
                  <AvatarImage
                    className="size-12"
                    src={item.avartar}
                    alt={item.username}
                  />
                  <AvatarFallback className="size-12  uppercase">
                    {item.username.slice(0, 1)}
                  </AvatarFallback>
                </Avatar>

                <p className="flex flex-col text-start">
                  <span>{item.username}</span>
                  <span className="font-extralight text-[10px]">
                    last seen recently
                  </span>
                </p>
              </Button>
            ))}
      </div>
    </div>
  );
};

export default ListFriends;
