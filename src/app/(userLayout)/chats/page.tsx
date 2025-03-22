"use client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import HeaderApp from "@/src/components/header";
import { CircleFadingPlus, SquarePen } from "lucide-react";
import React from "react";

const ChatPage = () => {
  // const { theme, setTheme } = useTheme();

  // const toggleTheme = () => {
  //   setTheme(theme === "dark" ? "light" : "dark");
  // };

  return (
    <>
      <div className="absolute top-0 left-0 right-0 h-20 ">
        <HeaderApp
          title="Chats"
          bntLeft={<Button variant={"text"}>Edit</Button>}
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
      <div className="h-[calc(100vh-160px)] overflow-y-auto">
        <div className="flex px-1">
          <div>
            <Avatar className="size-14">
              <AvatarImage />
              <AvatarFallback>F</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChatPage;
