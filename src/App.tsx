import React, { useState } from 'react';

export function App() {
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const [chatTitle, setChatTitle] = useState('Chatnav Gemini Prototype');

  const handleSend = () => {
    if (!input.trim()) return;

    if (messages.length === 0) {
      const cleanTitle = input
        .replace(/^(hey|can you|how to|please)\s+/i, '')
        .slice(0, 30);
      setChatTitle(cleanTitle.charAt(0).toUpperCase() + cleanTitle.slice(1));
    }

    const newMessage = {
      id: Date.now(),
      text: input,
      timestamp: new Date().toLocaleTimeString([], { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, newMessage]);
    setInput('');
  };

  return (
    <div className="flex flex-col h-screen w-full bg-slate-900 text-white">
      <header className="p-4 border-b border-slate-700 font-bold flex justify-between items-center">
        <span>{chatTitle}</span>
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className="bg-slate-800 p-3 rounded-lg max-w-[80%]">
            <p>{msg.text}</p>
            <span className="text-xs text-slate-400 mt-1 block">{msg.timestamp}</span>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-slate-700 bg-slate-900">
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Gemini..."
            className="flex-1 p-2 bg-slate-800 border border-slate-700 rounded-md text-white focus:outline-none"
          />
          <button onClick={handleSend} className="bg-blue-600 text-white px-4 py-2 rounded-md">
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
