'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  PhoneIcon, 
  EnvelopeIcon, 
  ChatBubbleLeftRightIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';

interface ContactSupportProps {
  variant?: 'floating' | 'inline' | 'modal';
  className?: string;
}

export default function ContactSupport({ variant = 'inline', className = '' }: ContactSupportProps) {
  const [isOpen, setIsOpen] = useState(false);

  const contactMethods = [
    {
      icon: PhoneIcon,
      title: 'Call Us',
      description: 'Speak with our experts',
      action: '+1-800-VANHSYA',
      href: 'tel:+18008264792'
    },
    {
      icon: EnvelopeIcon,
      title: 'Email Us',
      description: 'Get detailed assistance',
      action: 'support@vanhsya.com',
      href: 'mailto:support@vanhsya.com'
    },
    {
      icon: ChatBubbleLeftRightIcon,
      title: 'Live Chat',
      description: 'Instant support available',
      action: 'Start Chat',
      href: '#chat'
    }
  ];

  if (variant === 'floating') {
    return (
      <>
        <motion.button
          onClick={() => setIsOpen(true)}
          className={`fixed bottom-6 right-6 z-50 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 ${className}`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ChatBubbleLeftRightIcon className="w-6 h-6" />
        </motion.button>

        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 max-w-md w-full relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                title="Close support dialog"
                aria-label="Close support dialog"
              >
                <XMarkIcon className="w-6 h-6" />
              </button>

              <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Support</h3>
              
              <div className="space-y-4">
                {contactMethods.map((method, index) => (
                  <a
                    key={index}
                    href={method.href}
                    className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                  >
                    <method.icon className="w-8 h-8 text-blue-600 mr-4" />
                    <div>
                      <h4 className="font-semibold text-gray-900">{method.title}</h4>
                      <p className="text-sm text-gray-600">{method.description}</p>
                      <p className="text-sm font-medium text-blue-600">{method.action}</p>
                    </div>
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </>
    );
  }

  return (
    <div className={`bg-white rounded-2xl shadow-lg p-8 ${className}`}>
      <div className="text-center mb-8">
        <h3 className="text-3xl font-bold text-gray-900 mb-4">Need Help?</h3>
        <p className="text-gray-600">Our support team is here to assist you 24/7</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {contactMethods.map((method, index) => (
          <motion.a
            key={index}
            href={method.href}
            className="text-center p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all duration-300 group"
            whileHover={{ y: -5 }}
          >
            <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
              <method.icon className="w-8 h-8 text-white" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">{method.title}</h4>
            <p className="text-sm text-gray-600 mb-3">{method.description}</p>
            <p className="text-sm font-medium text-blue-600">{method.action}</p>
          </motion.a>
        ))}
      </div>
    </div>
  );
}
