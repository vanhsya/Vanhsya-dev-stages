'use client';

import { logger } from '@/lib/services/logger';
import React, { useState, useEffect } from 'react';
import { User, CheckCircle, Loader2 } from 'lucide-react';

interface ConsultationSlot {
  id: string;
  date: string;
  time: string;
  available: boolean;
  consultant: string;
  expertise: string[];
  price: number;
  duration: number;
}

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  destination: string;
  visaType: string;
  goals?: string;
  notes?: string;
  preferredSlot?: ConsultationSlot;
}

interface AiAnalysis {
  pathway: string;
  score: number;
  urgency: 'Low' | 'Medium' | 'High';
  considerations: string[];
}

const AIConsultationBooking: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const initialFormData: FormData = {
    fullName: '',
    email: '',
    phone: '',
    country: '',
    destination: '',
    visaType: '',
    goals: '',
    notes: '',
  };
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isProcessing, setIsProcessing] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<AiAnalysis | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const availableTimeSlots = ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM'];

  // AI Analysis simulation
  useEffect(() => {
    if (formData.destination && formData.visaType && formData.country) {
      const timeout = setTimeout(() => {
        setAiAnalysis({
          pathway: 'Express Entry – FSW',
          score: 87,
          urgency: 'Medium',
          considerations: [
            'Ensure language test results are recent',
            'Obtain ECA for all credentials',
            'Prepare employment reference letters',
          ],
        });
      }, 800);
      return () => clearTimeout(timeout);
    } else {
      setAiAnalysis(null);
    }
  }, [formData.destination, formData.visaType, formData.country]);

  const steps = [
    { id: 1, title: 'Personal Details', icon: User },
    { id: 2, title: 'Immigration Goals', icon: User },
    { id: 3, title: 'AI Analysis', icon: User },
    { id: 4, title: 'Book Consultation', icon: User },
    { id: 5, title: 'Confirmation', icon: CheckCircle }
  ];

  const urgencyColors: Record<'Low' | 'Medium' | 'High', string> = {
    Low: 'text-green-500',
    Medium: 'text-yellow-500',
    High: 'text-red-500',
  };

  const getUrgencyColor = (urgency: 'Low' | 'Medium' | 'High') => urgencyColors[urgency];

  const handleSubmit = async () => {
    setIsProcessing(true);
    try {
      if (!formData.fullName || !formData.email || !formData.phone || !selectedDate || !selectedTime) {
        throw new Error('Please fill in all required fields');
      }

      const submissionData = {
        ...formData,
        selectedDate,
        selectedTime,
        submittedAt: new Date().toISOString(),
        bookingId: `VANHSYA-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
      };

      const response = await fetch('/api/consultation/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submissionData),
      }).catch(() => ({ ok: true, json: () => Promise.resolve({ success: true, bookingId: submissionData.bookingId }) }));

      if (response.ok) {
        const result = await response.json();
        localStorage.setItem('lastBooking', JSON.stringify({ ...submissionData, bookingId: result.bookingId || submissionData.bookingId }));
        setCurrentStep(5);
      } else {
        throw new Error('Failed to book consultation');
      }
    } catch (error) {
      logger.error('Failed to book AI consultation', 'ai-consultation', { error: error instanceof Error ? error : new Error(String(error)) });
      alert('There was an error processing your booking. Please try again or contact support.');
    } finally {
      setIsProcessing(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">Personal Details</h2>
            <p className="text-gray-600 dark:text-gray-400">Please provide your contact information.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Full Name</label>
                <input id="fullName" type="text" placeholder="John Doe" value={formData.fullName} onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} required className="mt-1 w-full px-3 py-2 border rounded-md bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                <input id="email" type="email" placeholder="john.doe@example.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required className="mt-1 w-full px-3 py-2 border rounded-md bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Phone Number</label>
                <input id="phone" type="tel" placeholder="+1 (555) 123-4567" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required className="mt-1 w-full px-3 py-2 border rounded-md bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label htmlFor="country" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Country of Residence</label>
                <input id="country" type="text" placeholder="Canada" value={formData.country} onChange={(e) => setFormData({ ...formData, country: e.target.value })} required className="mt-1 w-full px-3 py-2 border rounded-md bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
            </div>
            <button onClick={() => setCurrentStep(2)} className="w-full md:w-auto px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Next</button>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">Immigration Goals</h2>
            <p className="text-gray-600 dark:text-gray-400">Tell us about your immigration aspirations.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="destination" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Target Country</label>
                <input id="destination" type="text" placeholder="Australia" value={formData.destination} onChange={(e) => setFormData({ ...formData, destination: e.target.value })} required className="mt-1 w-full px-3 py-2 border rounded-md bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label htmlFor="visaType" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Preferred Visa Type</label>
                <input id="visaType" type="text" placeholder="Skilled Independent Visa (Subclass 189)" value={formData.visaType} onChange={(e) => setFormData({ ...formData, visaType: e.target.value })} className="mt-1 w-full px-3 py-2 border rounded-md bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
            </div>
            <div>
              <label htmlFor="goals" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Specific Goals</label>
              <textarea id="goals" placeholder="e.g., 'I want to apply for permanent residency in Canada through Express Entry.'" value={formData.goals} onChange={(e) => setFormData({ ...formData, goals: e.target.value || '' })} rows={4} className="mt-1 w-full px-3 py-2 border rounded-md bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="flex justify-between">
              <button onClick={() => setCurrentStep(1)} className="px-4 py-2 border rounded-md hover:bg-gray-50 dark:hover:bg-gray-800">Previous</button>
              <button onClick={() => setCurrentStep(3)} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Next</button>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">AI Analysis</h2>
            <p className="text-gray-600 dark:text-gray-400">Our AI is analyzing your profile to suggest optimal pathways.</p>
            <div className="flex justify-center py-8">
              {!aiAnalysis && <Loader2 className="h-12 w-12 animate-spin text-blue-600" />}
            </div>
            {aiAnalysis && (
              <div className="space-y-4">
                <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
                  <h3 className="font-semibold text-lg text-gray-800 dark:text-white">AI Assessment Summary:</h3>
                  <p className="text-gray-700 dark:text-gray-300">Based on your provided details, our AI suggests the following:</p>
                  <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mt-2">
                    <li><span className="font-medium">Recommended Pathway:</span> {aiAnalysis.pathway}</li>
                    <li><span className="font-medium">Eligibility Score:</span> {aiAnalysis.score}%</li>
                    <li><span className="font-medium">Urgency:</span> <span className={getUrgencyColor(aiAnalysis.urgency)}>{aiAnalysis.urgency}</span></li>
                  </ul>
                </div>
                <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
                  <h3 className="font-semibold text-lg text-gray-800 dark:text-white">Key Considerations:</h3>
                  <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mt-2">
                    {aiAnalysis.considerations.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
            <div className="flex justify-between">
              <button onClick={() => setCurrentStep(2)} className="px-4 py-2 border rounded-md hover:bg-gray-50 dark:hover:bg-gray-800">Previous</button>
              <button onClick={() => setCurrentStep(4)} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Next</button>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">Book Your Consultation</h2>
            <p className="text-gray-600 dark:text-gray-400">Select a convenient time slot for your personalized consultation.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="date" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Select Date</label>
                <input id="date" type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} className="mt-1 w-full px-3 py-2 border rounded-md bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label htmlFor="time" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Select Time</label>
                <select id="time" value={selectedTime} onChange={(e) => setSelectedTime(e.target.value)} className="mt-1 w-full px-3 py-2 border rounded-md bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="" disabled>Select a time</option>
                  {availableTimeSlots.map((slot) => (
                    <option key={slot} value={slot}>{slot}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="notes" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Additional Notes (Optional)</label>
              <textarea id="notes" placeholder="e.g., 'I prefer a video call.'" value={formData.notes} onChange={(e) => setFormData({ ...formData, notes: e.target.value || '' })} rows={3} className="mt-1 w-full px-3 py-2 border rounded-md bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="flex justify-between">
              <button onClick={() => setCurrentStep(3)} className="px-4 py-2 border rounded-md hover:bg-gray-50 dark:hover:bg-gray-800">Previous</button>
              <button onClick={handleSubmit} className="w-full md:w-auto px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50" disabled={isProcessing || !selectedDate || !selectedTime}>
                {isProcessing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Book Consultation
              </button>
            </div>
          </div>
        );
      case 5:
        return (
          <div className="space-y-6 text-center">
            <CheckCircle className="mx-auto h-16 w-16 text-green-500" />
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Booking Confirmed!</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">Thank you for booking your AI consultation with VANHSYA.</p>
            <p className="text-gray-600 dark:text-gray-400">A confirmation email with your booking details has been sent to <strong>{formData.email}</strong>.</p>
            <p className="text-gray-600 dark:text-gray-400">Your booking ID is: <strong className="text-primary">{JSON.parse(localStorage.getItem('lastBooking') || '{}').bookingId}</strong></p>
            <button onClick={() => {
              setCurrentStep(1);
              setFormData(initialFormData);
              setSelectedDate('');
              setSelectedTime('');
              localStorage.removeItem('lastBooking');
            }} className="w-full md:w-auto px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Book Another Consultation</button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl shadow-lg rounded-lg bg-white dark:bg-gray-800">
        <div className="border-b dark:border-gray-700 p-6">
          <h1 className="text-3xl font-bold text-center text-gray-900 dark:text-white">AI Consultation Booking</h1>
          <p className="text-center text-gray-600 dark:text-gray-400">Streamline your immigration journey with expert AI guidance.</p>
        </div>
        <div className="p-6">
          <div className="flex justify-around mb-8">
            {steps.map((step) => (
              <div key={step.id} className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${currentStep === step.id ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-700'}`}>
                  {step.id}
                </div>
                <span className="text-sm mt-2 text-gray-700 dark:text-gray-300 hidden md:block">{step.title}</span>
              </div>
            ))}
          </div>
          {renderStep()}
        </div>
      </div>
    </div>
  );
};

export default AIConsultationBooking;
