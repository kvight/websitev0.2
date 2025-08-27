import React, { useState } from 'react';
import { ArrowRight, X, CheckCircle, User, Mail, Building, MessageSquare } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface ContactFormProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactForm: React.FC<ContactFormProps> = ({ isOpen, onClose }) => {
  const { theme } = useTheme();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    selectedService: '',
    companyName: '',
    problems: '',
    additionalInfo: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const getThemeColors = () => {
    switch (theme) {
      case 'dark':
        return {
          overlay: 'bg-black/80',
          modal: 'bg-slate-900/95 border-violet-500/30',
          text: 'text-white',
          accent: 'text-violet-400',
          button: 'bg-violet-600 hover:bg-violet-500 text-white shadow-lg shadow-violet-500/25',
          input: 'bg-slate-800/50 border-violet-400/40 text-white placeholder-violet-300/70 focus:border-violet-400',
          closeButton: 'text-violet-400 hover:text-violet-300 hover:bg-violet-500/20',
          label: 'text-violet-300'
        };
      case 'light':
        return {
          overlay: 'bg-black/60',
          modal: 'bg-white/95 border-indigo-200/50',
          text: 'text-slate-900',
          accent: 'text-indigo-600',
          button: 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/25',
          input: 'bg-white/70 border-indigo-300/50 text-slate-900 placeholder-slate-500 focus:border-indigo-500',
          closeButton: 'text-indigo-600 hover:text-indigo-700 hover:bg-indigo-100',
          label: 'text-indigo-700'
        };
      case 'neon':
        return {
          overlay: 'bg-black/85',
          modal: 'bg-black/95 border-emerald-400/40',
          text: 'text-white',
          accent: 'text-emerald-400',
          button: 'bg-emerald-500 hover:bg-emerald-400 text-black shadow-lg shadow-emerald-500/50',
          input: 'bg-black/50 border-emerald-400/50 text-white placeholder-emerald-300/70 focus:border-emerald-400',
          closeButton: 'text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/20',
          label: 'text-emerald-300'
        };
    }
  };

  const colors = getThemeColors();

  const services = [
    'Customer Support Automation',
    'CRM Integration Automation',
    'Appointment Setting Automation'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds and close modal
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        selectedService: '',
        companyName: '',
        problems: '',
        additionalInfo: ''
      });
      onClose();
    }, 3000);
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 ${colors.overlay} backdrop-blur-sm`}
      onClick={handleOverlayClick}
    >
      <div className={`relative max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-2xl border backdrop-blur-sm ${colors.modal} shadow-2xl animate-in fade-in-0 zoom-in-95 duration-300`}>
        {/* Close button */}
        <button
          onClick={onClose}
          className={`absolute top-6 right-6 p-2 rounded-full transition-all duration-200 ${colors.closeButton} z-10`}
          aria-label="Close form"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Form content */}
        <div className="p-8 pt-16">
          {!isSubmitted ? (
            <>
              <div className="text-center mb-8">
                <h2 className={`text-3xl md:text-4xl font-bold ${colors.text} mb-4`}>
                  Let's Transform Your Business
                </h2>
                <p className={`${colors.text} opacity-90 text-lg`}>
                  Tell us about your needs and we'll create a custom AI automation solution for you.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label className={`block ${colors.label} font-semibold mb-2 flex items-center gap-2`}>
                    <User className="w-4 h-4" />
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-xl border backdrop-blur-sm ${colors.input} focus:outline-none focus:ring-2 focus:ring-opacity-50 transition-all duration-300`}
                    placeholder="Enter your full name"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className={`block ${colors.label} font-semibold mb-2 flex items-center gap-2`}>
                    <Mail className="w-4 h-4" />
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-xl border backdrop-blur-sm ${colors.input} focus:outline-none focus:ring-2 focus:ring-opacity-50 transition-all duration-300`}
                    placeholder="your@email.com"
                  />
                </div>

                {/* Selected Service */}
                <div>
                  <label className={`block ${colors.label} font-semibold mb-2 flex items-center gap-2`}>
                    <MessageSquare className="w-4 h-4" />
                    Service of Interest *
                  </label>
                  <select
                    name="selectedService"
                    required
                    value={formData.selectedService}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-xl border backdrop-blur-sm ${colors.input} focus:outline-none focus:ring-2 focus:ring-opacity-50 transition-all duration-300`}
                  >
                    <option value="">Select a service...</option>
                    {services.map((service, index) => (
                      <option key={index} value={service} className="bg-slate-800 text-white">
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Company Name */}
                <div>
                  <label className={`block ${colors.label} font-semibold mb-2 flex items-center gap-2`}>
                    <Building className="w-4 h-4" />
                    Company Name *
                  </label>
                  <input
                    type="text"
                    name="companyName"
                    required
                    value={formData.companyName}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-xl border backdrop-blur-sm ${colors.input} focus:outline-none focus:ring-2 focus:ring-opacity-50 transition-all duration-300`}
                    placeholder="Your company name"
                  />
                </div>

                {/* Problems to Solve */}
                <div>
                  <label className={`block ${colors.label} font-semibold mb-2`}>
                    What problems are you looking to solve? *
                  </label>
                  <textarea
                    name="problems"
                    required
                    rows={4}
                    value={formData.problems}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-xl border backdrop-blur-sm ${colors.input} focus:outline-none focus:ring-2 focus:ring-opacity-50 transition-all duration-300 resize-none`}
                    placeholder="Describe the challenges you're facing with customer support, CRM management, appointment scheduling, or other business processes..."
                  />
                </div>

                {/* Additional Information */}
                <div>
                  <label className={`block ${colors.label} font-semibold mb-2`}>
                    Additional Information
                  </label>
                  <textarea
                    name="additionalInfo"
                    rows={3}
                    value={formData.additionalInfo}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-xl border backdrop-blur-sm ${colors.input} focus:outline-none focus:ring-2 focus:ring-opacity-50 transition-all duration-300 resize-none`}
                    placeholder="Any additional details about your business, timeline, or specific requirements..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className={`w-full px-8 py-4 rounded-xl font-semibold text-lg ${colors.button} transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3 group`}
                >
                  Schedule My Free Consultation
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>

                <p className={`text-sm ${colors.text} opacity-70 text-center`}>
                  We'll respond within 24 hours with a custom automation strategy for your business.
                </p>
              </form>
            </>
          ) : (
            <div className="text-center py-12">
              <CheckCircle className={`w-20 h-20 ${colors.accent} mx-auto mb-6`} />
              <h3 className={`text-3xl font-bold ${colors.text} mb-4`}>
                Thank You!
              </h3>
              <p className={`${colors.text} opacity-90 text-lg mb-6`}>
                Your consultation request has been submitted successfully.
              </p>
              <p className={`${colors.text} opacity-80`}>
                We'll contact you within 24 hours to schedule your free consultation and discuss how we can transform your business with AI automation.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactForm;