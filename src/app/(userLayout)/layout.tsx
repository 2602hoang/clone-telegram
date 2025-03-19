import FootterApp from "@/src/components/footter";
import React from "react";

const UserLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className=" h-screen ">
      <div className="pt-20 pb-14">{children}</div>
      <div className="absolute bottom-0 left-0 right-0 h-14 border-t">
        <FootterApp />
      </div>
    </div>
  );
};

export default UserLayout;
