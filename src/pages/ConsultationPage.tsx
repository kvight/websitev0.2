import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, X, CheckCircle, User, Mail, Building, MessageSquare } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { Link } from 'react-router-dom';
import { supabase, ConsultationRequest } from '../lib/supabase';

const ConsultationPage: React.FC = () => {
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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const getThemeColors = () => {
    switch (theme) {
      case 'dark':
        return {
          bg: 'bg-slate-900',
          text: 'text-white',
          accent: 'text-violet-400',
          card: 'bg-slate-800/50 border-violet-500/30',
          button: 'bg-violet-600 hover:bg-violet-500 text-white shadow-lg shadow-violet-500/25',
          input: 'bg-slate-700/50 border-violet-400/40 text-white placeholder-violet-300/70 focus:border-violet-400',
          backButton: 'text-violet-400 hover:text-violet-300 hover:bg-violet-500/20',
          label: 'text-violet-300'
        };
      case 'light':
        return {
          bg: 'bg-gray-50',
          text: 'text-slate-900',
          accent: 'text-indigo-600',
          card: 'bg-white/80 border-indigo-200/50',
          button: 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/25',
          input: 'bg-white/70 border-indigo-300/50 text-slate-900 placeholder-slate-500 focus:border-indigo-500',
          backButton: 'text-indigo-600 hover:text-indigo-700 hover:bg-indigo-100',
          label: 'text-indigo-700'
        };
      case 'neon':
        return {
          bg: 'bg-black',
          text: 'text-white',
          accent: 'text-emerald-400',
          card: 'bg-black/70 border-emerald-400/40',
          button: 'bg-emerald-500 hover:bg-emerald-400 text-black shadow-lg shadow-emerald-500/50',
          input: 'bg-black/50 border-emerald-400/50 text-white placeholder-emerald-300/70 focus:border-emerald-400',
          backButton: 'text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/20',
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      // Prepare data for Supabase
      const consultationData: ConsultationRequest = {
        name: formData.name,
        email: formData.email,
        selected_service: formData.selectedService,
        company_name: formData.companyName,
        problems: formData.problems,
        additional_info: formData.additionalInfo
      };

      // Insert into Supabase
      const { data, error } = await supabase
        .from('consultations')
        .insert([consultationData])
        .select();

      if (error) {
        throw error;
      }

      console.log('Consultation request saved:', data);
      setIsSubmitted(true);
      
      // Reset form after 3 seconds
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
      }, 3000);

    } catch (error) {
      console.error('Error submitting consultation request:', error);
      setSubmitError('Failed to submit your request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={`min-h-screen ${colors.bg} py-8 px-4`}>
      <div className="max-w-4xl mx-auto">
        {/* Back button */}
        <Link 
          to="/"
          className={`inline-flex items-center gap-2 p-3 rounded-full transition-all duration-200 ${colors.backButton} mb-8 hover:scale-105`}
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back to Home</span>
        </Link>

        <div className={`rounded-2xl border backdrop-blur-sm ${colors.card} shadow-2xl overflow-hidden`}>
          {!isSubmitted ? (
            <div className="p-8 md:p-12">
              <div className="text-center mb-12">
                <h1 className={`text-4xl md:text-5xl font-bold ${colors.text} mb-6`}>
                  Book Your Free Consultation
                </h1>
                <p className={`${colors.text} opacity-90 text-xl leading-relaxed max-w-3xl mx-auto`}>
                  Ready to transform your business with AI automation? Tell us about your needs and we'll create a custom solution that delivers measurable results.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Name */}
                  <div>
                    <label className={`block ${colors.label} font-semibold mb-3 flex items-center gap-2 text-lg`}>
                      <User className="w-5 h-5" />
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full px-6 py-4 rounded-xl border backdrop-blur-sm ${colors.input} focus:outline-none focus:ring-2 focus:ring-opacity-50 transition-all duration-300 text-lg`}
                      placeholder="Enter your full name"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className={`block ${colors.label} font-semibold mb-3 flex items-center gap-2 text-lg`}>
                      <Mail className="w-5 h-5" />
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full px-6 py-4 rounded-xl border backdrop-blur-sm ${colors.input} focus:outline-none focus:ring-2 focus:ring-opacity-50 transition-all duration-300 text-lg`}
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Selected Service */}
                  <div>
                    <label className={`block ${colors.label} font-semibold mb-3 flex items-center gap-2 text-lg`}>
                      <MessageSquare className="w-5 h-5" />
                      Service of Interest *
                    </label>
                    <select
                      name="selectedService"
                      required
                      value={formData.selectedService}
                      onChange={handleInputChange}
                      className={`w-full px-6 py-4 rounded-xl border backdrop-blur-sm ${colors.input} focus:outline-none focus:ring-2 focus:ring-opacity-50 transition-all duration-300 text-lg`}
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
                    <label className={`block ${colors.label} font-semibold mb-3 flex items-center gap-2 text-lg`}>
                      <Building className="w-5 h-5" />
                      Company Name *
                    </label>
                    <input
                      type="text"
                      name="companyName"
                      required
                      value={formData.companyName}
                      onChange={handleInputChange}
                      className={`w-full px-6 py-4 rounded-xl border backdrop-blur-sm ${colors.input} focus:outline-none focus:ring-2 focus:ring-opacity-50 transition-all duration-300 text-lg`}
                      placeholder="Your company name"
                    />
                  </div>
                </div>

                {/* Problems to Solve */}
                <div>
                  <label className={`block ${colors.label} font-semibold mb-3 text-lg`}>
                    What problems are you looking to solve? *
                  </label>
                  <textarea
                    name="problems"
                    required
                    rows={5}
                    value={formData.problems}
                    onChange={handleInputChange}
                    className={`w-full px-6 py-4 rounded-xl border backdrop-blur-sm ${colors.input} focus:outline-none focus:ring-2 focus:ring-opacity-50 transition-all duration-300 resize-none text-lg`}
                    placeholder="Describe the challenges you're facing with customer support, CRM management, appointment scheduling, or other business processes..."
                  />
                </div>

                {/* Additional Information */}
                <div>
                  <label className={`block ${colors.label} font-semibold mb-3 text-lg`}>
                    Additional Information
                  </label>
                  <textarea
                    name="additionalInfo"
                    rows={4}
                    value={formData.additionalInfo}
                    onChange={handleInputChange}
                    className={`w-full px-6 py-4 rounded-xl border backdrop-blur-sm ${colors.input} focus:outline-none focus:ring-2 focus:ring-opacity-50 transition-all duration-300 resize-none text-lg`}
                    placeholder="Any additional details about your business, timeline, or specific requirements..."
                  />
                </div>

                {/* Submit Button */}
                <div className="text-center pt-6">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`px-12 py-5 rounded-xl font-semibold text-xl ${colors.button} transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3 mx-auto group ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    {isSubmitting ? 'Submitting...' : 'Schedule My Free Consultation'}
                    {!isSubmitting && <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />}
                  </button>

                  {submitError && (
                    <p className="text-red-400 text-center mt-4">
                      {submitError}
                    </p>
                  )}

                  <p className={`text-sm ${colors.text} opacity-70 text-center mt-6`}>
                    We'll respond within 24 hours with a custom automation strategy for your business.
                  </p>
                </div>
              </form>
            </div>
          ) : (
            <div className="text-center py-16 px-8">
              <CheckCircle className={`w-24 h-24 ${colors.accent} mx-auto mb-8`} />
              <h2 className={`text-4xl font-bold ${colors.text} mb-6`}>
                Thank You!
              </h2>
              <p className={`${colors.text} opacity-90 text-xl mb-8 max-w-2xl mx-auto leading-relaxed`}>
                Your consultation request has been submitted successfully.
              </p>
              <p className={`${colors.text} opacity-80 text-lg max-w-2xl mx-auto leading-relaxed`}>
                We'll contact you within 24 hours to schedule your free consultation and discuss how we can transform your business with AI automation.
              </p>
              
              <Link 
                to="/"
                className={`inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-lg ${colors.button} transition-all duration-300 hover:scale-105 mt-8`}
              >
                <ArrowLeft className="w-5 h-5" />
                Return to Home
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ConsultationPage;