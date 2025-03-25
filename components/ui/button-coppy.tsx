"use client";
import { Files } from "lucide-react";
import React, { useCallback, useEffect, useState } from "react";
import { Button } from "./button";

const CopyableText = ({ text, title }: { text: string; title: string }) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch (error) {
      console.error("Failed to copy text: ", error);
    }
  }, [text]);
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (copied) {
      timer = setTimeout(() => setCopied(false), 2000);
    }
    return () => clearTimeout(timer);
  }, [copied]);
  return (
    <Button
      type="button"
      className="!p-0 text-black dark:text-white  w-full"
      onClick={handleCopy}
    >
      <p className="font-medium  text-Neutral-Color-09">
        {!copied ? (
          <span className="flex items-center gap-1 text-sm">
            {title}
            <Files className="size-5" />
          </span>
        ) : (
          <span className="ml-2 text-sm text-green-500">Copied!</span>
        )}
      </p>
    </Button>
  );
};
export default CopyableText;
