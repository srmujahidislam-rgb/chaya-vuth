
import React, { useState, useEffect, useRef } from 'react';
import { Message, Sender } from './types';
import { sendMessageToBot, initializeChat } from './services/geminiService';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import TypingIndicator from './components/TypingIndicator';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    initializeChat();
    // Initial creepy message from the bot
    setTimeout(() => {
      setMessages([
        {
          text: 'আমি অপেক্ষা করছিলাম...',
          sender: Sender.Bot,
        },
      ]);
      setIsLoading(false);
    }, 2000);
  }, []);

  useEffect(() => {
    // Scroll to the bottom of the chat on new message
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async (userInput: string) => {
    if (!userInput.trim()) return;

    const userMessage: Message = { text: userInput, sender: Sender.User };
    setMessages((prevMessages) => [...prevMessages, userMessage]);
    setIsLoading(true);

    try {
      // Add a random delay for suspense before getting the bot's response
      await new Promise(resolve => setTimeout(resolve, Math.random() * 1500 + 500));
      
      const botResponseText = await sendMessageToBot(userInput);
      const botMessage: Message = { text: botResponseText, sender: Sender.Bot };
      setMessages((prevMessages) => [...prevMessages, botMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: Message = {
        text: 'অন্ধকারে কিছু একটা ভুল হয়েছে...',
        sender: Sender.Bot,
      };
      setMessages((prevMessages) => [...prevMessages, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-black text-white h-screen flex flex-col font-['Tiro_Bangla']">
       <header className="p-4 border-b border-red-900/50 text-center shadow-lg shadow-red-900/20">
        <h1 className="text-2xl font-bold text-red-500 animate-pulse">ভৌতিক চ্যাটবট</h1>
        <p className="text-sm text-gray-500">ছায়া থেকে কেউ কথা বলছে...</p>
      </header>

      <main ref={chatContainerRef} className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
        {messages.map((msg, index) => (
          <ChatMessage key={index} message={msg} />
        ))}
        {isLoading && <TypingIndicator />}
      </main>

      <footer className="p-4 border-t border-red-900/50">
        <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </footer>
    </div>
  );
};

export default App;
