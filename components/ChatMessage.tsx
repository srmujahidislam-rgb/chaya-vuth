
import React from 'react';
import { Message, Sender } from '../types';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isBot = message.sender === Sender.Bot;

  const wrapperClasses = `flex items-end gap-2 ${isBot ? 'justify-start' : 'justify-end'}`;
  const bubbleClasses = `max-w-xs md:max-w-md lg:max-w-lg px-4 py-3 rounded-2xl animate-fade-in`;
  const botBubbleClasses = `bg-gray-900 text-red-400 border border-red-900/50 shadow-md shadow-red-900/20 rounded-tl-none`;
  const userBubbleClasses = `bg-blue-900/40 text-gray-200 rounded-br-none`;

  return (
    <div className={wrapperClasses}>
       {isBot && <div className="w-8 h-8 rounded-full bg-red-900/50 flex items-center justify-center text-red-400 text-xs font-mono shadow-inner shadow-black">ছায়া</div>}
      <div className={`${bubbleClasses} ${isBot ? botBubbleClasses : userBubbleClasses}`}>
        <p className="whitespace-pre-wrap">{message.text}</p>
      </div>
    </div>
  );
};

export default ChatMessage;
