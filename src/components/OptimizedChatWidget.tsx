'use client';

import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaComments, FaTimes, FaPaperPlane, FaRobot, FaWhatsapp, FaCalendarAlt, FaEnvelope, FaPhone } from 'react-icons/fa';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  options?: string[];
}

const IMMIGRATION_RESPONSES = {
  eligibility: "🎯 Let me check your eligibility! I need:\n\n1️⃣ Target country?\n2️⃣ Age?\n3️⃣ Education level?\n4️⃣ Work experience?\n5️⃣ Language scores?\n\n🚀 Or use our instant AI calculator!",
  canada: "🇨🇦 CANADA IMMIGRATION:\n\n⏱️ Processing: 6-8 months\n📊 Min Score: 67 points\n📋 Programs: Express Entry, PNP, CEC\n\n🎁 SPECIAL: Free assessment + 30% off consultation!",
  pricing: "💰 TRANSPARENT PRICING:\n\n🆓 FREE: Consultation, Assessment, Checklist\n💼 SERVICES: $2,500-$5,000 CAD\n🎉 CURRENT: 50% off first consultation\n🏆 SUCCESS GUARANTEE included",
  consultation: "📅 BOOK FREE CONSULTATION:\n\n✨ 30-minute expert session\n• Personalized pathway analysis\n• Document requirements\n• Timeline & cost breakdown\n🎁 BONUS: Free $200 eligibility report!"
};

const OptimizedChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: '👋 Welcome to VANHSYA! I\'m your AI Immigration Assistant.\n\n🎯 Eligibility Assessment\n💰 Service Pricing\n📅 Free Consultation\n🌍 Country Information\n\nHow can I help you today?',
      sender: 'bot',
      timestamp: new Date(),
      options: ['Check Eligibility', 'Service Pricing', 'Book Consultation', 'Country Info']
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  const generateResponse = useCallback((input: string): Message => {
    const lowerInput = input.toLowerCase();
    
    let responseText = IMMIGRATION_RESPONSES.consultation;
    let options: string[] = ['Book Free Call', 'Get Quote', 'Country Info', 'Success Stories'];

    if (lowerInput.includes('eligibility') || lowerInput.includes('qualify')) {
      responseText = IMMIGRATION_RESPONSES.eligibility;
      options = ['🇨🇦 Canada', '🇦🇺 Australia', '🇬🇧 UK', '🇺🇸 USA', '🧮 AI Calculator'];
    } else if (lowerInput.includes('canada')) {
      responseText = IMMIGRATION_RESPONSES.canada;
      options = ['Check My Score', 'Book Free Call', 'View Programs', 'Get Discount'];
    } else if (lowerInput.includes('price') || lowerInput.includes('cost')) {
      responseText = IMMIGRATION_RESPONSES.pricing;
      options = ['Get Quote', 'Payment Plans', 'Book Free Call', 'Success Guarantee'];
    }

    return {
      id: Date.now().toString(),
      text: responseText,
      sender: 'bot',
      timestamp: new Date(),
      options
    };
  }, []);

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: text.trim(),
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const response = generateResponse(text.trim());
      setMessages(prev => [...prev, response]);
      setIsTyping(false);
    }, 1000);
  }, [generateResponse]);

  const handleOptionClick = useCallback((option: string) => {
    sendMessage(option);
  }, [sendMessage]);

  const contactMethods = useMemo(() => [
    { icon: FaWhatsapp, label: 'WhatsApp', href: 'https://wa.me/18007826479', color: 'text-green-600' },
    { icon: FaCalendarAlt, label: 'Book Call', href: '/consultation', color: 'text-blue-600' },
    { icon: FaPhone, label: 'Call Now', href: 'tel:+18007826479', color: 'text-purple-600' },
    { icon: FaEnvelope, label: 'Email', href: 'mailto:support@vanhsya.com', color: 'text-orange-600' }
  ], []);

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className={`fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center transition-all ${
          isOpen 
            ? 'bg-red-500 hover:bg-red-600' 
            : 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700'
        }`}
      >
        {isOpen ? (
          <FaTimes className="text-2xl text-white" />
        ) : (
          <>
            <FaComments className="text-2xl text-white" />
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-xs text-white font-bold">AI</span>
            </div>
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 animate-ping opacity-20" />
          </>
        )}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 w-96 h-[600px] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col z-50 overflow-hidden"
          >
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mr-3">
                    <FaRobot className="text-lg" />
                  </div>
                  <div>
                    <h3 className="font-bold">VANHSYA AI Assistant</h3>
                    <p className="text-xs opacity-90 flex items-center">
                      <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse" />
                      Online • Instant Responses
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-white hover:text-gray-200 p-1"
                >
                  <FaTimes />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                      message.sender === 'user'
                        ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
                        : 'bg-white text-gray-800 shadow-md border'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-line">{message.text}</p>
                    
                    {message.options && (
                      <div className="mt-3 space-y-2">
                        {message.options.map((option, index) => (
                          <button
                            key={index}
                            onClick={() => handleOptionClick(option)}
                            className="block w-full text-left text-xs bg-purple-50 hover:bg-purple-100 text-purple-700 px-3 py-2 rounded-lg transition-colors border border-purple-200"
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    )}
                    
                    <p className={`text-xs mt-2 ${
                      message.sender === 'user' ? 'text-purple-100' : 'text-gray-500'
                    }`}>
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white px-4 py-3 rounded-2xl shadow-md border">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                      <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            <div className="p-4 bg-white border-t border-gray-200">
              <div className="flex space-x-2 mb-3">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage(inputValue)}
                  placeholder="Ask about immigration, visas, eligibility..."
                  className="flex-1 border border-gray-300 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <motion.button
                  onClick={() => sendMessage(inputValue)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  disabled={!inputValue.trim()}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-2 rounded-xl hover:from-purple-700 hover:to-blue-700 disabled:opacity-50"
                >
                  <FaPaperPlane className="text-sm" />
                </motion.button>
              </div>
              
              <div className="flex justify-between text-xs">
                {contactMethods.map((method, index) => (
                  <a
                    key={index}
                    href={method.href}
                    target={method.href.startsWith('http') ? '_blank' : undefined}
                    rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className={`flex items-center ${method.color} hover:opacity-70`}
                  >
                    <method.icon className="mr-1" /> {method.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default OptimizedChatWidget;