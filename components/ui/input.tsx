"use client";
import { cn } from "@/lib/utils";
import { CircleX } from "lucide-react";
import Image from "next/image";
import * as React from "react";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  clear?: boolean;
};

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      type,
      className,
      clear = false,
      value: controlledValue,
      onChange,
      ...props
    },
    ref
  ) => {
    const handleClear = React.useCallback(() => {
      if (onChange) {
        const event = {
          target: { value: "" },
        } as React.ChangeEvent<HTMLInputElement>;
        onChange(event);
      }
    }, [onChange]);

    const handleChange = React.useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
        if (onChange) {
          onChange(e);
        }
      },
      [onChange]
    );

    const renderFileName = () => {
      if (
        type === "file" &&
        controlledValue &&
        controlledValue instanceof File
      ) {
        return (
          <span className="text-sm text-muted-foreground">
            {controlledValue.name}
          </span>
        );
      }
      return null;
    };

    const renderImagePreview = () => {
      if (
        type === "file" &&
        controlledValue &&
        controlledValue instanceof File &&
        controlledValue.type.startsWith("image/")
      ) {
        const imageURL = URL.createObjectURL(controlledValue);
        return (
          <Image
            src={imageURL}
            alt="Preview"
            className="w-auto h-44 object-cover rounded-md"
            width={200}
            height={400}
          />
        );
      }
      return null;
    };

    return (
      <div>
        <div className="relative flex w-full">
          <input
            type={type}
            onChange={handleChange}
            value={controlledValue}
            maxLength={200}
            className={cn(
              "flex h-9  rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
              className
            )}
            ref={ref}
            {...props}
          />

          {controlledValue && clear && (
            <button
              type="button"
              className="absolute inset-y-0 right-0 flex h-full w-9 items-center justify-center rounded-e-lg text-muted-foreground/80 outline-offset-2 transition-colors hover:text-foreground focus:z-10 focus-visible:outline  focus-visible:outline-ring/70 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
              aria-label="Clear input"
              onClick={handleClear}
            >
              <CircleX className="w-5 h-5 cursor-pointer" />
            </button>
          )}
        </div>
        {type === "file" && controlledValue instanceof File && (
          <div className="inset-y-0 flex items-center px-3 text-sm text-muted-foreground">
            {renderImagePreview()}
            {renderFileName()}
          </div>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export { Input };
