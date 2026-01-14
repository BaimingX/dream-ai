import React, { useState, useRef, useEffect } from 'react';
import MessageBubble from './MessageBubble';
import StyleSelector from './StyleSelector';
import { Message, Role, ChatState, UserState, AnalysisStyle } from '../types';
import { analyzeDream } from '../services/geminiService';

const ChatInterface: React.FC = () => {
  // State
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  // Logic State
  const [userState, setUserState] = useState<UserState>({
    currentDream: null,
    selectedStyle: null,
    chatState: ChatState.IDLE,
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const hasInitialized = useRef(false);

  // Initial Greeting
  useEffect(() => {
    if (!hasInitialized.current && messages.length === 0) {
      hasInitialized.current = true;
      addMessage('ai', '你好！我是你的梦境解析师。昨晚做了什么有趣的梦？告诉我，我会为你解开潜意识的秘密。');
      setUserState(prev => ({ ...prev, chatState: ChatState.WAITING_FOR_DREAM }));
    }
  }, []);

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Helper to add message
  const addMessage = (role: Role, content: string) => {
    const newMessage: Message = {
      id: Date.now().toString() + Math.random().toString(),
      role,
      content,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, newMessage]);
  };

  // Handle User Input
  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const text = inputValue.trim();
    setInputValue('');
    addMessage('user', text);

    // State Machine
    if (userState.chatState === ChatState.WAITING_FOR_DREAM) {
      setUserState(prev => ({
        ...prev,
        currentDream: text,
        chatState: ChatState.WAITING_FOR_STYLE
      }));
      // Small delay to simulate reading
      setTimeout(() => {
         addMessage('ai', '收到。为了更准确地解析，请告诉我你希望我用什么角度来分析这个梦？');
      }, 600);
    } else if (userState.chatState === ChatState.IDLE) {
       // Reset flow if user types after finishing
       addMessage('ai', '如果你想解析新的梦境，请直接告诉我内容。');
       setUserState(prev => ({ ...prev, chatState: ChatState.WAITING_FOR_DREAM }));
    } else if (userState.chatState === ChatState.ANALYZING) {
        // User interrupted
    }
  };

  // Handle Style Selection
  const handleStyleSelect = async (style: AnalysisStyle) => {
    setUserState(prev => ({
      ...prev,
      selectedStyle: style,
      chatState: ChatState.ANALYZING
    }));

    // Add selection as a user action (optional, but looks good in chat)
    // We won't add a user message bubble for the click, but we trigger the AI immediately.
    
    setIsTyping(true);
    
    // Call Gemini
    const analysis = await analyzeDream(userState.currentDream || '', style);
    
    setIsTyping(false);
    addMessage('ai', analysis);
    
    // Reset state to allow new dream
    setUserState({
        currentDream: null,
        selectedStyle: null,
        chatState: ChatState.IDLE // Or WAITING_FOR_DREAM if we want immediate loop
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#f2f2f7]">
      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 no-scrollbar">
        {messages.map(msg => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
        
        {/* Style Selector rendered in the stream */}
        {userState.chatState === ChatState.WAITING_FOR_STYLE && messages.length > 0 && (
           <div className="flex justify-start mb-4 pl-[52px]">
               <StyleSelector onSelect={handleStyleSelect} />
           </div>
        )}

        {isTyping && (
           <div className="flex w-full mb-4 justify-start">
             <div className="w-10 h-10 rounded-lg bg-indigo-100 mr-3 flex items-center justify-center">
                <span className="text-xl">✨</span>
             </div>
             <div className="bg-white px-4 py-3 rounded-xl rounded-tl-none border border-gray-100 shadow-sm flex items-center space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
             </div>
           </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area - WeChat style sticky bottom */}
      <div className="bg-[#f7f7f7] border-t border-gray-300 p-2 safe-area-pb">
        <div className="flex items-end space-x-2 p-2">
          <button className="p-2 text-gray-500 hover:text-gray-700">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </button>
          
          <div className="flex-1 bg-white rounded-lg px-2 py-2 shadow-sm border border-gray-200">
            <textarea
              rows={1}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="输入你的梦境..."
              className="w-full bg-transparent border-none focus:ring-0 resize-none text-[16px] max-h-32 focus:outline-none"
              style={{ minHeight: '24px' }}
            />
          </div>

          <div className="flex items-center space-x-1">
             <button className="p-2 text-gray-500 hover:text-gray-700">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
             </button>
             {inputValue.trim() ? (
                <button 
                  onClick={handleSend}
                  className="bg-[#95EC69] text-green-900 px-4 py-1.5 rounded-lg font-medium text-sm transition-colors hover:bg-[#85d65c]"
                >
                  发送
                </button>
             ) : (
                <button className="p-2 text-gray-500 hover:text-gray-700">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;