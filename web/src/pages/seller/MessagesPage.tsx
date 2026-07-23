import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Send, Search } from 'lucide-react';

const chats = [
  { id: 'c1', name: 'John Doe', lastMessage: 'When will you arrive?', time: '2 min ago', unread: 2, online: true },
  { id: 'c2', name: 'Jane Smith', lastMessage: 'Thank you for the service!', time: '1 hour ago', unread: 0, online: false },
  { id: 'c3', name: 'Admin Support', lastMessage: 'Please check your schedule', time: '3 hours ago', unread: 0, online: true },
];

const messages = [
  { id: 'm1', from: 'them', text: 'Hi, when will you arrive?', time: '10:30 AM' },
  { id: 'm2', from: 'me', text: 'I\'m on my way, should be there in 15 min', time: '10:32 AM' },
  { id: 'm3', from: 'them', text: 'Perfect, see you soon!', time: '10:33 AM' },
];

export default function MessagesPage() {
  const [activeChat, setActiveChat] = useState('c1');
  const [newMessage, setNewMessage] = useState('');

  const handleSend = () => {
    if (!newMessage.trim()) return;
    setNewMessage('');
  };

  return (
    <div className="h-[calc(100vh-8rem)]">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="h-full">
        <div className="flex h-full rounded-2xl border border-secondary-200 dark:border-dark-border bg-white dark:bg-dark-card overflow-hidden">
          <div className="w-80 border-r border-secondary-200 dark:border-dark-border flex flex-col">
            <div className="p-4 border-b border-secondary-200 dark:border-dark-border">
              <Input placeholder="Search chats..." icon={<Search className="h-4 w-4" />} />
            </div>
            <div className="flex-1 overflow-y-auto">
              {chats.map((chat) => (
                <button
                  key={chat.id}
                  onClick={() => setActiveChat(chat.id)}
                  className={`w-full flex items-center gap-3 p-4 transition-colors ${activeChat === chat.id ? 'bg-primary-50 dark:bg-primary-500/10' : 'hover:bg-secondary-50 dark:hover:bg-secondary-800'}`}
                >
                  <Avatar name={chat.name} size="md" status={chat.online ? 'online' : 'offline'} />
                  <div className="flex-1 text-left min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-secondary-900 dark:text-white truncate">{chat.name}</p>
                      <span className="text-xs text-secondary-400 shrink-0">{chat.time}</span>
                    </div>
                    <p className="text-xs text-secondary-400 truncate">{chat.lastMessage}</p>
                  </div>
                  {chat.unread > 0 && (
                    <span className="h-5 w-5 rounded-full bg-primary-500 text-white text-[10px] font-bold flex items-center justify-center">
                      {chat.unread}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 flex flex-col">
            <div className="p-4 border-b border-secondary-200 dark:border-dark-border flex items-center gap-3">
              <Avatar name="John Doe" size="sm" status="online" />
              <div>
                <p className="text-sm font-semibold text-secondary-900 dark:text-white">John Doe</p>
                <p className="text-xs text-success">Online</p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.from === 'me' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[70%] p-3 rounded-2xl ${msg.from === 'me' ? 'bg-primary-500 text-white rounded-br-md' : 'bg-secondary-100 dark:bg-secondary-800 text-secondary-900 dark:text-white rounded-bl-md'}`}>
                    <p className="text-sm">{msg.text}</p>
                    <p className={`text-[10px] mt-1 ${msg.from === 'me' ? 'text-white/70' : 'text-secondary-400'}`}>{msg.time}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 border-t border-secondary-200 dark:border-dark-border flex gap-3">
              <Input
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type a message..."
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              />
              <Button onClick={handleSend} size="icon">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
