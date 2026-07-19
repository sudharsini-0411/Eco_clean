import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GlassCard, Input, GlassButton } from '../components/UIComponents';
import { Send, Bot } from 'lucide-react';

export default function AIAssistant() {
  const [messages, setMessages] = useState([
    { id: 1, sender: 'bot', text: 'Hello! I\'m CleanLoop AI. How can I help you today? 🤖' },
  ]);
  const [input, setInput] = useState('');

  const handleSendMessage = () => {
    if (!input.trim()) return;

    const userMessage = { id: messages.length + 1, sender: 'user', text: input };
    setMessages([...messages, userMessage]);

    // Simulate bot response
    setTimeout(() => {
      const botMessage = {
        id: messages.length + 2,
        sender: 'bot',
        text: 'That\'s a great question! 🌱 Here\'s what you should know...',
      };
      setMessages(prev => [...prev, botMessage]);
    }, 1000);

    setInput('');
  };

  return (
    <div className="min-h-screen bg-slate-900 ml-64 p-8">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">🤖 AI Assistant</h1>
        <p className="text-slate-400">Get instant answers about waste disposal, recycling, and more!</p>
      </motion.div>

      {/* Quick Questions */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-white mb-4">Popular Questions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            '♻️ How to recycle plastic?',
            '🔋 How to dispose E-waste?',
            '🌱 Where are recycling centers?',
            '📍 Report illegal dumping?',
          ].map((question, i) => (
            <motion.button
              key={i}
              whileHover={{ scale: 1.05 }}
              onClick={() => setInput(question)}
              className="bg-slate-700 hover:bg-slate-600 text-white rounded-lg p-4 text-left transition"
            >
              {question}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Chat Box */}
      <GlassCard className="h-[500px] flex flex-col">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto mb-4 pr-4 space-y-4">
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                  msg.sender === 'user'
                    ? 'bg-green-600 text-white rounded-br-none'
                    : 'bg-slate-700 text-slate-100 rounded-bl-none'
                }`}
              >
                {msg.text}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Input */}
        <div className="border-t border-slate-700 pt-4 flex gap-2">
          <input
            type="text"
            placeholder="Ask me anything..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            className="flex-1 bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:border-green-500 focus:outline-none"
          />
          <GlassButton onClick={handleSendMessage} className="flex items-center gap-2">
            <Send className="w-4 h-4" /> Send
          </GlassButton>
        </div>
      </GlassCard>
    </div>
  );
}
