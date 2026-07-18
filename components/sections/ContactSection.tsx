"use client";

import { useState } from "react";
import { Calendar, Clock, Phone, CheckCircle2, MessageCircle, AlertCircle } from "lucide-react";
import Button from "../ui/Button";

interface FormState {
  name: string;
  businessName: string;
  email: string;
  phone: string;
  helpType: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  helpType?: string;
}

export default function ContactSection() {
  // ----------------------------------------------------
  // CONTACT FORM STATE & VALIDATION
  // ----------------------------------------------------
  const [formValues, setFormValues] = useState<FormState>({
    name: "",
    businessName: "",
    email: "",
    phone: "",
    helpType: "",
    message: "",
  });

  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });
    // Clear error on change
    if (formErrors[name as keyof FormErrors]) {
      setFormErrors({ ...formErrors, [name]: undefined });
    }
  };

  const validateForm = (): boolean => {
    const errors: FormErrors = {};
    let isValid = true;

    if (!formValues.name.trim()) {
      errors.name = "Full name is required.";
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formValues.email.trim()) {
      errors.email = "Email address is required.";
      isValid = false;
    } else if (!emailRegex.test(formValues.email)) {
      errors.email = "Please enter a valid email address.";
      isValid = false;
    }

    // Phone is highly critical for local businesses
    const phoneRegex = /^\+?[0-9\s\-()]{7,15}$/;
    if (!formValues.phone.trim()) {
      errors.phone = "Phone number is required.";
      isValid = false;
    } else if (!phoneRegex.test(formValues.phone)) {
      errors.phone = "Please enter a valid phone number.";
      isValid = false;
    }

    if (!formValues.helpType) {
      errors.helpType = "Please select what you need help with.";
      isValid = false;
    }

    setFormErrors(errors);
    return isValid;
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!accessKey) {
      setSubmitError("API Configuration error: Web3Forms access key is missing. Please restart your dev server ('npm run dev') to load environment variables.");
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formValues.name,
          email: formValues.email,
          phone: formValues.phone,
          subject: `New TECDIT Lead: ${formValues.name} (${formValues.businessName || "No Business"})`,
          from_name: "TECDIT Contact Form",
          message: `
Contact Lead Form Details:
----------------------------------------
Name: ${formValues.name}
Business: ${formValues.businessName || "Not provided"}
Email: ${formValues.email}
Phone: ${formValues.phone}
Service Needed: ${formValues.helpType}

Message:
${formValues.message || "No custom message provided."}
          `,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setIsSubmitted(true);
        // Reset form
        setFormValues({
          name: "",
          businessName: "",
          email: "",
          phone: "",
          helpType: "",
          message: "",
        });
      } else {
        setSubmitError(data.message || "Failed to submit quote request. Please try again.");
      }
    } catch (err) {
      console.error("Form submit error:", err);
      setSubmitError("A connection error occurred. Please check your internet connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // ----------------------------------------------------
  // CALENDAR WIDGET SIMULATION STATE
  // ----------------------------------------------------
  const mockDays = [
    { dayName: "Today", dateString: "Mon, Jul 13" },
    { dayName: "Tomorrow", dateString: "Tue, Jul 14" },
    { dayName: "Wednesday", dateString: "Wed, Jul 15" },
  ];

  const mockTimeSlots = [
    "9:00 AM",
    "10:30 AM",
    "1:00 PM",
    "3:30 PM"
  ];

  const [selectedDay, setSelectedDay] = useState(0);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const handleConfirmMockBooking = () => {
    if (!selectedTime) return;
    setBookingConfirmed(true);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight mb-4">
            Let's Build Something Great Together
          </h2>
          <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Choose the path that works best for you: book an instant 15-minute consultation calendar call below, or fill out the form for a free quote.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">

          {/* LEFT COLUMN: Calendar Scheduler Embed Placeholder */}
          <div className="lg:col-span-6 flex flex-col justify-between p-6 sm:p-8 bg-slate-50 dark:bg-slate-900/40 rounded-3xl border border-slate-200/50 dark:border-slate-800/80 shadow-sm relative">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Calendar className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white">
                  Path 1: Book a Free Call
                </h3>
              </div>
              <p className="font-sans text-xs text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
                Choose a date and time slot from our live calendar below. We will call you at the selected time to discuss your site goals.
              </p>

              {/* CALENDLY EMBED CODE PLACEHOLDER:
                  To swap this simulation with your actual Calendly widget, uncomment the block below and remove the simulator HTML.
                  
                  {/*
                  <div className="w-full h-[360px] border-0">
                    <iframe
                      src="https://calendly.com/YOUR_CALENDLY_USERNAME/15min"
                      width="100%"
                      height="100%"
                      frameBorder="0"
                    ></iframe>
                  </div>
                  */}

              {/* CALENDAR SIMULATOR */}
              {!bookingConfirmed ? (
                <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm">
                  {/* Simulation Badge */}
                  <div className="mb-4 text-[9px] font-sans font-bold text-teal-700 bg-teal-50 dark:text-teal-400 dark:bg-teal-950/50 px-2 py-0.5 rounded w-max">
                    ⚙️ Mock Scheduler Simulator (Calendly Ready)
                  </div>

                  {/* Select Day */}
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-350 mb-2 font-heading">
                    1. Select Date
                  </label>
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    {mockDays.map((day, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => { setSelectedDay(i); setSelectedTime(null); }}
                        className={`p-2 rounded-lg text-center border cursor-pointer text-xs font-sans font-medium transition-colors ${selectedDay === i
                            ? "bg-teal-600 border-teal-600 text-white font-bold"
                            : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 dark:bg-slate-800 dark:border-slate-750 dark:text-slate-300 dark:hover:bg-slate-750"
                          }`}
                      >
                        <span className="block text-[10px] opacity-75">{day.dayName}</span>
                        <span className="block mt-0.5">{day.dateString.split(", ")[1]}</span>
                      </button>
                    ))}
                  </div>

                  {/* Select Time */}
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-350 mb-2 font-heading">
                    2. Select Time (15-min phone call)
                  </label>
                  <div className="grid grid-cols-2 gap-2 mb-6">
                    {mockTimeSlots.map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setSelectedTime(time)}
                        className={`p-2.5 rounded-lg border text-center cursor-pointer text-xs font-sans transition-colors ${selectedTime === time
                            ? "border-teal-600 bg-teal-50 dark:bg-teal-950/30 text-teal-700 dark:text-teal-400 font-bold"
                            : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50 dark:bg-slate-900 dark:border-slate-850 dark:text-slate-300 dark:hover:bg-slate-850"
                          }`}
                      >
                        <span className="flex items-center justify-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 opacity-60" />
                          {time}
                        </span>
                      </button>
                    ))}
                  </div>

                  <Button
                    variant="primary"
                    className="w-full"
                    disabled={!selectedTime}
                    onClick={handleConfirmMockBooking}
                  >
                    Confirm Consultation Appointment
                  </Button>
                </div>
              ) : (
                /* SIMULATOR SUCCESS STATE */
                <div className="bg-teal-50/50 dark:bg-teal-950/20 border border-teal-200/50 dark:border-teal-900/40 p-6 rounded-2xl text-center flex flex-col items-center py-10 shadow-inner">
                  <CheckCircle2 className="w-12 h-12 text-teal-600 dark:text-teal-400 mb-4" />
                  <h4 className="font-heading font-bold text-slate-900 dark:text-white text-base mb-2">
                    Consultation Call Confirmed!
                  </h4>
                  <p className="font-sans text-xs text-slate-600 dark:text-slate-350 leading-relaxed mb-6">
                    We will call you on <strong className="text-slate-900 dark:text-white">{mockDays[selectedDay].dateString}</strong> at <strong className="text-slate-900 dark:text-white">{selectedTime}</strong>. A calendar invite placeholder has been simulated.
                  </p>
                  <button
                    onClick={() => { setBookingConfirmed(false); setSelectedTime(null); }}
                    className="text-xs text-teal-600 dark:text-teal-400 underline font-semibold hover:text-teal-700 cursor-pointer"
                  >
                    Book another slot
                  </button>
                </div>
              )}
            </div>

            {/* Quick direct communication buttons */}
            <div className="mt-8 border-t border-slate-250/60 dark:border-slate-800/80 pt-6">
              <span className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-3">
                Need immediate response?
              </span>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="tel:+1234567890" // PLACEHOLDER PHONE: Swap with your real telephone number
                  className="flex-1 flex items-center justify-center gap-2 p-2.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 dark:bg-slate-900 dark:border-slate-800 dark:hover:bg-slate-850 text-slate-700 dark:text-slate-300 font-sans text-xs font-semibold transition-colors"
                >
                  <Phone className="w-4 h-4 text-teal-600" />
                  Call: +1 (123) 456-7890
                </a>
                <a
                  href="https://wa.me/11234567890" // PLACEHOLDER WHATSAPP: Swap with your real WhatsApp API link
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 p-2.5 rounded-lg bg-emerald-50 border border-emerald-100 hover:bg-emerald-100/50 dark:bg-emerald-950/20 dark:border-emerald-900/30 dark:hover:bg-emerald-950/40 text-emerald-800 dark:text-emerald-400 font-sans text-xs font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  WhatsApp Message
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Contact Form with Validation */}
          <div className="lg:col-span-6 flex flex-col justify-between p-6 sm:p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/50 dark:border-slate-800/80 shadow-sm">
            {!isSubmitted ? (
              <form onSubmit={handleFormSubmit} className="space-y-4" noValidate>
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white">
                    Path 2: Get a Free Quote
                  </h3>
                </div>

                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 font-heading">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formValues.name}
                    onChange={handleInputChange}
                    className={`w-full p-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 border rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-600 ${formErrors.name ? "border-red-500 bg-red-50/20" : "border-slate-250 dark:border-slate-800"
                      }`}
                    placeholder="John Doe"
                    disabled={isSubmitting}
                  />
                  {formErrors.name && (
                    <p className="flex items-center gap-1 text-[10px] text-red-500 mt-1 font-sans">
                      <AlertCircle className="w-3 h-3" />
                      {formErrors.name}
                    </p>
                  )}
                </div>

                {/* Business Name */}
                <div>
                  <label htmlFor="businessName" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 font-heading">
                    Business Name
                  </label>
                  <input
                    type="text"
                    id="businessName"
                    name="businessName"
                    value={formValues.businessName}
                    onChange={handleInputChange}
                    className="w-full p-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-800 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-600"
                    placeholder="e.g. Oakwood Dental Clinic"
                    disabled={isSubmitting}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 font-heading">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formValues.email}
                      onChange={handleInputChange}
                      className={`w-full p-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 border rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-600 ${formErrors.email ? "border-red-500 bg-red-50/20" : "border-slate-250 dark:border-slate-800"
                        }`}
                      placeholder="name@business.com"
                      disabled={isSubmitting}
                    />
                    {formErrors.email && (
                      <p className="flex items-center gap-1 text-[10px] text-red-500 mt-1 font-sans">
                        <AlertCircle className="w-3 h-3" />
                        {formErrors.email}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 font-heading">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formValues.phone}
                      onChange={handleInputChange}
                      className={`w-full p-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 border rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-600 ${formErrors.phone ? "border-red-500 bg-red-50/20" : "border-slate-250 dark:border-slate-800"
                        }`}
                      placeholder="(123) 456-7890"
                      disabled={isSubmitting}
                    />
                    {formErrors.phone && (
                      <p className="flex items-center gap-1 text-[10px] text-red-500 mt-1 font-sans">
                        <AlertCircle className="w-3 h-3" />
                        {formErrors.phone}
                      </p>
                    )}
                  </div>
                </div>

                {/* Dropdown Type */}
                <div>
                  <label htmlFor="helpType" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 font-heading">
                    What service do you need? <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="helpType"
                    name="helpType"
                    value={formValues.helpType}
                    onChange={handleInputChange}
                    className={`w-full p-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 border rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-600 ${formErrors.helpType ? "border-red-500 bg-red-50/20" : "border-slate-250 dark:border-slate-800"
                      }`}
                    disabled={isSubmitting}
                  >
                    <option value="">-- Select Service Option --</option>
                    <option value="new-design">New Website Design</option>
                    <option value="redesign">Website Redesign & Refresh</option>
                    <option value="seo">Local SEO Optimization</option>
                    <option value="maintenance">Ongoing Maintenance & Support</option>
                    <option value="unsure">Unsure (Request honest review)</option>
                  </select>
                  {formErrors.helpType && (
                    <p className="flex items-center gap-1 text-[10px] text-red-500 mt-1 font-sans">
                      <AlertCircle className="w-3 h-3" />
                      {formErrors.helpType}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 font-heading">
                    Tell us about your project
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formValues.message}
                    onChange={handleInputChange}
                    className="w-full p-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-800 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-600"
                    placeholder="Describe your services, website objectives, or questions..."
                    disabled={isSubmitting}
                  />
                </div>

                {submitError && (
                  <div className="p-3.5 rounded-lg bg-red-50 dark:bg-red-950/20 border border-red-200/50 dark:border-red-900/30 text-red-600 dark:text-red-400 text-xs font-sans flex items-start gap-2 mb-2 animate-fade-in">
                    <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}

                <Button
                  type="submit"
                  variant="primary"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting Request..." : "Submit Quote Request"}
                </Button>
              </form>
            ) : (
              /* FORM SUBMITTED SUCCESS STATE */
              <div className="flex-1 flex flex-col items-center justify-center text-center py-12 px-4">
                <div className="w-16 h-16 rounded-full bg-teal-50 dark:bg-teal-950 text-teal-600 dark:text-teal-400 border border-teal-100 dark:border-teal-900/50 flex items-center justify-center mb-6 shadow-md shadow-teal-500/5">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white mb-3">
                  Quote Request Received!
                </h3>
                <p className="font-sans text-xs sm:text-sm text-slate-650 dark:text-slate-350 leading-relaxed max-w-sm mb-8">
                  Thank you for reaching out. We have logged your request and we will review your business presence. You can expect a personalized quote response in your inbox within <strong>24 hours</strong>.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="text-xs font-heading font-bold text-teal-600 dark:text-teal-400 hover:text-teal-700 underline cursor-pointer"
                >
                  Submit another inquiry
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
