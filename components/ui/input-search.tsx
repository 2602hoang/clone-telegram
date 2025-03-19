import React from "react";
import { Input } from "./input";
import { Search } from "lucide-react";

const InputSearch = ({
  value,
  onChange,
}: {
  value?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}) => {
  return (
    <div className="relative ">
      <Input
        id="input-26"
        className="peer pe-9 ps-9 w-full"
        placeholder="Search..."
        value={value}
        onChange={onChange}
        clear={true}
      />
      <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 text-muted-foreground/80 peer-disabled:opacity-50">
        <Search size={16} strokeWidth={2} />
      </div>
    </div>
  );
};

export default InputSearch;
