'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaComments, FaTimes, FaPaperPlane, FaUser, FaRobot, FaGift, FaStar, FaWhatsapp, FaCalendarAlt, FaEnvelope, FaPhone } from 'react-icons/fa';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  type?: 'text' | 'options' | 'form' | 'promotion';
  options?: string[];
  data?: any;
}

const IMMIGRATION_KNOWLEDGE = {
  countries: {
    canada: { processing: '6-8 months', minScore: 67, programs: ['Express Entry', 'PNP', 'CEC'] },
    australia: { processing: '8-12 months', minScore: 65, programs: ['SkillSelect', 'State Nomination'] },
    uk: { processing: '3-8 weeks', minScore: 70, programs: ['Skilled Worker', 'Global Talent'] },
    usa: { processing: '12-18 months', minScore: 'N/A', programs: ['EB-1', 'EB-2', 'EB-5'] }
  },
  services: {
    consultation: { price: 'Free', duration: '30 mins', includes: ['Eligibility Assessment', 'Pathway Planning'] },
    fullService: { price: '$2,000-8,000', duration: '6-18 months', includes: ['Document Prep', 'Application Filing', 'Follow-up'] }
  },
  promotions: [
    { title: '🎁 Free Consultation', desc: 'Book now and get expert guidance', cta: 'Book Free Call' },
    { title: '💰 50% Off Assessment', desc: 'Limited time offer for new clients', cta: 'Claim Discount' },
    { title: '🏆 Success Guarantee', desc: '99.2% success rate or money back', cta: 'Learn More' }
  ]
};

const EnhancedChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: '👋 Welcome to VANHSYA! I\'m your AI Immigration Assistant. I can help you with:\n\n🎯 Eligibility Assessment\n💰 Service Pricing\n⏱️ Processing Times\n📅 Free Consultation\n🌍 Country Information\n\nWhat would you like to know?',
      sender: 'bot',
      timestamp: new Date(),
      type: 'options',
      options: ['Check Eligibility', 'Service Pricing', 'Book Consultation', 'Country Info', 'Special Offers']
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [userProfile, setUserProfile] = useState<any>({});
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateIntelligentResponse = (input: string): Message => {
    const lowerInput = input.toLowerCase();
    
    // Eligibility Assessment
    if (lowerInput.includes('eligibility') || lowerInput.includes('qualify') || lowerInput.includes('eligible')) {
      return {
        id: Date.now().toString(),
        text: '🎯 Let me help you check your eligibility! I need a few details:\n\n1️⃣ Which country interests you most?\n2️⃣ What\'s your age?\n3️⃣ Education level?\n4️⃣ Work experience (years)?\n5️⃣ English proficiency?\n\nOr use our instant AI calculator for immediate results! 🚀',
        sender: 'bot',
        timestamp: new Date(),
        type: 'options',
        options: ['🇨🇦 Canada', '🇦🇺 Australia', '🇬🇧 UK', '🇺🇸 USA', '🧮 AI Calculator']
      };
    }

    // Country-specific information
    if (lowerInput.includes('canada')) {
      const info = IMMIGRATION_KNOWLEDGE.countries.canada;
      return {
        id: Date.now().toString(),
        text: `🇨🇦 CANADA IMMIGRATION:\n\n⏱️ Processing: ${info.processing}\n📊 Min Score: ${info.minScore} points\n📋 Programs: ${info.programs.join(', ')}\n\n💡 Did you know? Canada has over 100 immigration programs! Our AI can find the best match for you.\n\n🎁 SPECIAL OFFER: Free eligibility assessment + 30% off consultation!`,
        sender: 'bot',
        timestamp: new Date(),
        type: 'options',
        options: ['Check My Score', 'Book Free Call', 'View Programs', 'Get Discount']
      };
    }

    // Pricing information
    if (lowerInput.includes('price') || lowerInput.includes('cost') || lowerInput.includes('fee')) {
      return {
        id: Date.now().toString(),
        text: '💰 TRANSPARENT PRICING:\n\n🆓 FREE SERVICES:\n• Initial Consultation (30 mins)\n• Eligibility Assessment\n• Document Checklist\n\n💼 PROFESSIONAL SERVICES:\n• Express Entry: $2,500 CAD\n• PNP Applications: $3,500 CAD\n• Family Sponsorship: $2,000 CAD\n• Business Immigration: $5,000+ CAD\n\n🎉 CURRENT PROMOTIONS:\n• 50% off first consultation\n• Payment plans available\n• Success guarantee included',
        sender: 'bot',
        timestamp: new Date(),
        type: 'options',
        options: ['Get Quote', 'Payment Plans', 'Book Free Call', 'Success Guarantee']
      };
    }

    // Processing times
    if (lowerInput.includes('time') || lowerInput.includes('long') || lowerInput.includes('processing')) {
      return {
        id: Date.now().toString(),
        text: '⏱️ PROCESSING TIMES (2024):\n\n🇨🇦 Canada:\n• Express Entry: 6-8 months\n• PNP: 8-12 months\n• Family Class: 12-18 months\n\n🇦🇺 Australia:\n• Skilled Independent: 8-12 months\n• State Nomination: 10-14 months\n\n🇬🇧 UK:\n• Skilled Worker: 3-8 weeks\n• Global Talent: 2-3 weeks\n\n💡 Our premium service can reduce processing time by 30%!',
        sender: 'bot',
        timestamp: new Date(),
        type: 'options',
        options: ['Premium Service', 'Track Application', 'Country Comparison', 'Speed Up Process']
      };
    }

    // Consultation booking
    if (lowerInput.includes('consultation') || lowerInput.includes('book') || lowerInput.includes('appointment')) {
      return {
        id: Date.now().toString(),
        text: '📅 BOOK YOUR FREE CONSULTATION:\n\n✨ What you get:\n• 30-minute expert session\n• Personalized pathway analysis\n• Document requirements\n• Timeline & cost breakdown\n• Success probability assessment\n\n🎁 BONUS: Free eligibility report worth $200!\n\nChoose your preferred method:',
        sender: 'bot',
        timestamp: new Date(),
        type: 'options',
        options: ['📞 Phone Call', '💻 Video Call', '📱 WhatsApp', '📧 Email', '🏢 In-Person']
      };
    }

    // Special offers
    if (lowerInput.includes('offer') || lowerInput.includes('discount') || lowerInput.includes('promotion')) {
      const randomPromo = IMMIGRATION_KNOWLEDGE.promotions[Math.floor(Math.random() * IMMIGRATION_KNOWLEDGE.promotions.length)];
      return {
        id: Date.now().toString(),
        text: `🎉 EXCLUSIVE OFFERS FOR YOU:\n\n${randomPromo.title}\n${randomPromo.desc}\n\n🔥 MORE DEALS:\n• 🎯 Free AI Assessment (Save $200)\n• 💰 50% Off First Service\n• 🏆 Success Guarantee\n• 📱 24/7 AI Support\n• 🎁 Referral Rewards Program\n\nLimited time only! Claim now:`,
        sender: 'bot',
        timestamp: new Date(),
        type: 'options',
        options: [randomPromo.cta, 'All Offers', 'Referral Program', 'Success Stories']
      };
    }

    // Default intelligent response
    return {
      id: Date.now().toString(),
      text: `I understand you're asking about "${input}". Let me connect you with the right information!\n\n🎯 Popular topics:\n• Eligibility assessment\n• Country requirements\n• Service pricing\n• Processing times\n• Success stories\n\n💡 Or ask me anything specific about immigration!`,
      sender: 'bot',
      timestamp: new Date(),
      type: 'options',
      options: ['Check Eligibility', 'Country Info', 'Pricing', 'Success Stories', 'Speak to Expert']
    };
  };

  const sendMessage = async (text: string) => {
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

    // Simulate AI processing
    setTimeout(() => {
      const response = generateIntelligentResponse(text.trim());
      setMessages(prev => [...prev, response]);
      setIsTyping(false);
    }, 1000);
  };

  const handleOptionClick = (option: string) => {
    sendMessage(option);
  };

  return (
    <>
      {/* Enhanced Chat Toggle Button */}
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
            {/* Notification Badge */}
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-xs text-white font-bold">AI</span>
            </div>
            {/* Pulse Animation */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 animate-ping opacity-20" />
          </>
        )}
      </motion.button>

      {/* Enhanced Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 w-96 h-[600px] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col z-50 overflow-hidden"
          >
            {/* Enhanced Header */}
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

            {/* Messages */}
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
                    
                    {/* Option Buttons */}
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

              {/* Typing Indicator */}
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

            {/* Enhanced Input */}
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
              
              {/* Contact Methods */}
              <div className="flex justify-between text-xs">
                <a href="https://wa.me/18007826479" className="flex items-center text-green-600 hover:text-green-700">
                  <FaWhatsapp className="mr-1" /> WhatsApp
                </a>
                <button onClick={() => window.open('/consultation')} className="flex items-center text-blue-600 hover:text-blue-700">
                  <FaCalendarAlt className="mr-1" /> Book Call
                </button>
                <a href="tel:+18007826479" className="flex items-center text-purple-600 hover:text-purple-700">
                  <FaPhone className="mr-1" /> Call Now
                </a>
                <a href="mailto:support@vanhsya.com" className="flex items-center text-orange-600 hover:text-orange-700">
                  <FaEnvelope className="mr-1" /> Email
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default EnhancedChatbot;