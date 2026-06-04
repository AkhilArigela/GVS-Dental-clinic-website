"use client";

import React, { useState } from "react";

export default function Scheduler() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    treatment: "",
    date: "",
    time: "",
  });

  // Generate time slots from 10:00 AM to 8:30 PM (since clinic closes at 9 PM)
  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 10; hour <= 20; hour++) {
      for (let minute of ["00", "30"]) {
        const ampm = hour >= 12 ? "PM" : "AM";
        const displayHour = hour > 12 ? hour - 12 : hour;
        slots.push(`${displayHour}:${minute} ${ampm}`);
      }
    }
    return slots;
  };

  const timeSlots = generateTimeSlots();

  // Get today's date in YYYY-MM-DD format for the date picker minimum
  const today = new Date().toISOString().split("T")[0];

  const treatments = [
    "Advanced Root Canal",
    "Cosmetic Smile Designing",
    "Teeth Straightening & Braces",
    "Preventive Checkup",
    "Pediatric Dentistry",
    "General Consultation",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setIsError(false);
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          // Replace this key with your actual Web3Forms Access Key
          access_key: "30251eca-9ae0-4829-92c0-28e8c731a004",
          subject: "New Appointment Request - GVS Dental Clinic",
          from_name: "GVS Dental Website",
          name: formData.name,
          mobile: formData.mobile,
          treatment: formData.treatment,
          date: formData.date,
          time: formData.time,
        }),
      });

      const result = await response.json();
      
      if (result.success) {
        setIsSuccess(true);
        // Reset after 5 seconds
        setTimeout(() => {
          setIsSuccess(false);
          setFormData({ name: "", mobile: "", treatment: "", date: "", time: "" });
        }, 5000);
      } else {
        setIsError(true);
      }
    } catch (error) {
      console.error("Form submission error", error);
      setIsError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="book" className="py-24 relative overflow-hidden">
      {/* Background with brand colors */}
      <div className="absolute inset-0 bg-primary -z-20" />
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2080&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay -z-10" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/20 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div className="text-white">
            <span className="text-accent-light font-bold tracking-wider uppercase text-sm mb-2 block">Quick Booking</span>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight">
              Ready to Transform Your Smile?
            </h2>
            <p className="text-blue-100 text-lg mb-8 leading-relaxed max-w-lg">
              Book your priority appointment in seconds. Our expert team at GVS Dental Clinic is ready to provide you with a painless, premium dental experience.
            </p>
            
            <div className="flex items-center gap-6 mt-10">
              <div className="flex -space-x-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className={`w-12 h-12 rounded-full border-2 border-primary bg-blue-200 overflow-hidden relative z-[${4-i}]`}>
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="Patient avatar" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <div className="flex gap-1 text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
                    </svg>
                  ))}
                </div>
                <p className="font-medium text-blue-50 mt-1">Trusted by 1000+ local families</p>
              </div>
            </div>
          </div>

          {/* Form Container */}
          <div className="relative z-10">
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden">
              
              {/* Success Overlay state */}
              <div className={`absolute inset-0 bg-white/95 backdrop-blur-sm z-20 flex flex-col items-center justify-center p-8 text-center transition-all duration-500 ease-in-out ${isSuccess ? 'opacity-100 visible scale-100' : 'opacity-0 invisible scale-95'}`}>
                <div className="w-20 h-20 rounded-full bg-green-100 text-green-500 flex items-center justify-center mb-6 animate-bounce">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-10 h-10">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Request Confirmed!</h3>
                <p className="text-gray-600">
                  Thank you, {formData.name || 'Patient'}. Our reception team will call you shortly on {formData.mobile} to confirm your {formData.date ? new Date(formData.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : ''} at {formData.time} slot.
                </p>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Schedule Your Visit</h3>
              
              {/* Error Message */}
              {isError && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm flex items-start gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 flex-shrink-0 mt-0.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>We couldn't send your request right now. Please call the clinic directly.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    required
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>

                <div>
                  <label htmlFor="mobile" className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
                  <input
                    type="tel"
                    id="mobile"
                    required
                    pattern="[0-9]{10}"
                    placeholder="9912588999"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    value={formData.mobile}
                    onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                  />
                </div>

                <div>
                  <label htmlFor="treatment" className="block text-sm font-medium text-gray-700 mb-1">Required Service</label>
                  <div className="relative">
                    <select
                      id="treatment"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none appearance-none transition-all bg-white"
                      value={formData.treatment}
                      onChange={(e) => setFormData({...formData, treatment: e.target.value})}
                    >
                      <option value="" disabled>Select a treatment...</option>
                      {treatments.map((t, i) => (
                        <option key={i} value={t}>{t}</option>
                      ))}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">Preferred Date</label>
                  <input
                    type="date"
                    id="date"
                    required
                    min={today}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                  />
                </div>

                <div>
                  <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-1">Preferred Time Slot</label>
                  <div className="relative">
                    <select
                      id="time"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none appearance-none transition-all bg-white"
                      value={formData.time}
                      onChange={(e) => setFormData({...formData, time: e.target.value})}
                    >
                      <option value="" disabled>Select a time (10 AM - 9 PM)</option>
                      {timeSlots.map((slot, i) => (
                        <option key={i} value={slot}>{slot}</option>
                      ))}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                      </svg>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-accent mt-2 flex items-center justify-center h-14"
                >
                  {isSubmitting ? (
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  ) : "Confirm Appointment"}
                </button>
                <p className="text-xs text-center text-gray-500 mt-4">
                  We will confirm your exact slot via a quick phone call.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
