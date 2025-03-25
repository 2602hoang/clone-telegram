'use client';

import type React from 'react';

import { useState, useEffect, useRef } from 'react';
import { Paperclip, Smile, Mic, Send } from 'lucide-react';

interface TelegramInputProps {
  onSendMessage?: (message: string) => void;
  placeholder?: string;
}

export default function InputChat({
  onSendMessage = () => {},
  placeholder = 'Message',
}: TelegramInputProps) {
  const [message, setMessage] = useState('');
  const textAreaRef = useRef<HTMLTextAreaElement | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message);
      setMessage('');
    }
  };

  const handleTextAreaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
  };

  useEffect(() => {
    if (textAreaRef.current) {
      textAreaRef.current.style.height = 'auto';
      const maxHeight =
        15 *
        parseInt(getComputedStyle(textAreaRef.current).lineHeight || '20', 10);

      textAreaRef.current.style.height = `${Math.min(
        textAreaRef.current.scrollHeight,
        maxHeight
      )}px`;
    }
  }, [message]);

  return (
    <div className="flex items-end justify-evenly gap-2 pt-2 px-2 ">
      <button
        type="button"
        className="text-gray-400 pb-1 hover:text-gray-300 transition-colors"
        aria-label="Attach file"
      >
        <Paperclip size={24} />
      </button>
      <div className="dark:bg-[#212121] bg-white p-1 rounded-lg flex items-end gap-2 w-full ">
        <form onSubmit={handleSubmit} className="flex-1 flex">
          <textarea
            ref={textAreaRef}
            value={message}
            onChange={handleTextAreaChange}
            placeholder={placeholder}
            className="bg-transparent border-none outline-none text:black dark:text-white placeholder-gray-500 w-full resize-none overflow-hidden"
            rows={1}
          />
        </form>

        <button
          type="button"
          className="text-gray-400 hover:text-gray-300 pb-1 transition-colors"
          aria-label="Schedule message"
        >
          <Smile size={24} />
        </button>
      </div>
      <button
        type="button"
        className="text-gray-400 hover:text-gray-300 pb-1 transition-colors"
        aria-label="Voice message"
      >
        {message && message.length > 0 ? <Send size={24} /> : <Mic size={24} />}
      </button>
    </div>
  );
}
