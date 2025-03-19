"use client";
import { Button } from "@/components/ui/button";
import HeaderApp from "@/src/components/header";
import { CircleFadingPlus, SquarePen } from "lucide-react";
import { useTheme } from "next-themes";
import React from "react";

const ChatPage = () => {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };
  console.log(theme);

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
        <Button onClick={toggleTheme}>dark</Button>

        <div className="h-screen dark:bg-slate-800">chat</div>
        <div className="h-screen">chat</div>
      </div>
    </>
  );
};

export default ChatPage;
