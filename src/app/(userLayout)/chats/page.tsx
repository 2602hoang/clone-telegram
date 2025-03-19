import { Button } from "@/components/ui/button";
import HeaderApp from "@/src/components/header";
import { CircleFadingPlus, SquarePen } from "lucide-react";
import React from "react";

const ChatPage = () => {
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
        <div className="h-screen">chat</div>
        <div className="h-screen">chat</div>
        <div className="h-screen">chat</div>
      </div>
    </>
  );
};

export default ChatPage;
