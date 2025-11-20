import React from 'react';
import { Message, Sender } from '../types';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isBot = message.sender === Sender.Bot;

  // Basic parsing for bold text (**text**) and lists (- item)
  // In a production app, use a proper Markdown library.
  const formatText = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, i) => {
      // Bold parsing
      const parts = line.split(/(\*\*.*?\*\*)/g);
      const renderedLine = parts.map((part, j) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={j} className="text-cyan-200 font-semibold">{part.slice(2, -2)}</strong>;
        }
        return part;
      });

      // List item detection
      if (line.trim().startsWith('- ')) {
        return (
          <div key={i} className="flex gap-2 ml-2 mb-1">
            <span className="text-cyan-500 mt-1.5">•</span>
            <span>{renderedLine.slice(1)}</span>
          </div>
        );
      }
       if (line.trim().match(/^\d+\./)) {
         const match = line.match(/^(\d+\.)\s(.*)/);
         if(match) {
            return (
                <div key={i} className="flex gap-2 ml-2 mb-1">
                    <span className="text-cyan-500 font-mono text-xs mt-1">{match[1]}</span>
                    <span>{match[2]}</span>
                </div>
            )
         }
      }

      return <p key={i} className={`min-h-[1.2em] ${line.trim() === '' ? 'h-2' : 'mb-1'}`}>{renderedLine}</p>;
    });
  };

  return (
    <div className={`flex w-full ${isBot ? 'justify-start' : 'justify-end'} animate-fade-in-up`}>
      <div className={`max-w-[85%] md:max-w-[75%] flex gap-3 ${isBot ? 'flex-row' : 'flex-row-reverse'}`}>
        
        {/* Avatar */}
        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
          isBot ? 'bg-gradient-to-br from-cyan-600 to-blue-700' : 'bg-slate-600'
        }`}>
          {isBot ? (
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          ) : (
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          )}
        </div>

        {/* Bubble */}
        <div className={`flex flex-col ${isBot ? 'items-start' : 'items-end'}`}>
          <div className={`px-4 py-3 rounded-2xl text-sm shadow-md ${
            isBot 
              ? 'bg-slate-800 border border-slate-700 text-slate-200 rounded-tl-none' 
              : 'bg-blue-600 text-white rounded-tr-none'
          }`}>
            {formatText(message.text)}
          </div>
          <span className="text-[10px] text-slate-500 mt-1 px-1">
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>

      </div>
    </div>
  );
};

export default ChatMessage;
