import React from 'react';
import { Message } from '../types';

interface MessageBubbleProps {
  message: Message;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.role === 'user';

  return (
    <div className={`flex w-full mb-4 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <div className="w-10 h-10 rounded-lg bg-indigo-100 mr-3 flex-shrink-0 flex items-center justify-center shadow-sm overflow-hidden">
          <img src="https://picsum.photos/100/100" alt="AI Avatar" className="w-full h-full object-cover opacity-80" />
        </div>
      )}
      
      <div className={`relative max-w-[75%] px-4 py-3 rounded-xl shadow-sm text-[15px] leading-relaxed break-words
        ${isUser 
          ? 'bg-[#95EC69] text-black rounded-tr-none' 
          : 'bg-white text-gray-800 rounded-tl-none border border-gray-100'
        }`}
      >
        {/* Triangle for bubble tail */}
        <div 
            className={`absolute top-3 w-0 h-0 border-t-[6px] border-t-transparent 
            ${isUser 
                ? '-right-[6px] border-l-[6px] border-l-[#95EC69] border-b-[6px] border-b-transparent' 
                : '-left-[6px] border-r-[6px] border-r-white border-b-[6px] border-b-transparent'
            }`}
        ></div>

        <div className="whitespace-pre-wrap">
            {message.content}
        </div>
      </div>

      {isUser && (
        <div className="w-10 h-10 rounded-lg bg-gray-300 ml-3 flex-shrink-0 overflow-hidden shadow-sm">
           <img src="https://picsum.photos/101/101" alt="User Avatar" className="w-full h-full object-cover" />
        </div>
      )}
    </div>
  );
};

export default MessageBubble;