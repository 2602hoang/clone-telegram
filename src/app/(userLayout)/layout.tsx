import React from 'react';

const UserLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className=" h-[100dvh] ">
      <div className="pt-20 pb-14">{children}</div>
    </div>
  );
};

export default UserLayout;
