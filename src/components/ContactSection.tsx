import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { HMA_CONTACT_NUMBER } from '../data/hmaData';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const INQUIRY_TOPICS = ['Sizing & Fit Advice', 'Order Support', '15-Day Exchange', 'General Inquiry'];

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(INQUIRY_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 8) {
      nextErrors.message = 'Please share a brief note (at least 8 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setTopic(INQUIRY_TOPICS[0]);
    setMessage('');
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#C8B28E] mb-2">
              Client Concierge
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold tracking-tight text-[#F3F1EC] mb-4">
              Need fit guidance or order support?
            </h2>
            <p className="text-base text-[#A19E97] leading-relaxed mb-8">
              Reach our styling desk directly for garment measurements, Pakistan-wide delivery status, or 15-day exchange requests.
            </p>

            <div className="pt-6 border-t border-[#222428] space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-[#A19E97]">Contact Number</span>
                <a
                  href={`tel:${HMA_CONTACT_NUMBER}`}
                  className="font-sans tabular-nums tracking-wide font-semibold text-[#C8B28E] hover:text-[#F3F1EC] transition-colors"
                >
                  {HMA_CONTACT_NUMBER}
                </a>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#A19E97]">Concierge Email</span>
                <a
                  href="mailto:concierge@hmaclothing.com"
                  className="font-medium text-[#F3F1EC] hover:text-[#C8B28E] transition-colors"
                >
                  concierge@hmaclothing.com
                </a>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#A19E97]">Delivery Coverage</span>
                <span className="font-medium text-[#F3F1EC]">
                  Across Pakistan
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#131416] border border-[#24262B] rounded-xl p-6 sm:p-8">
            {submitted ? (
              <div className="py-10 text-center max-w-md mx-auto">
                <CheckCircle2 className="w-10 h-10 text-[#C8B28E] mx-auto mb-4" />
                <h3 className="font-serif text-2xl font-semibold text-[#F3F1EC] mb-2">
                  Inquiry Received
                </h3>
                <p className="text-sm text-[#A19E97] leading-relaxed mb-6">
                  Thank you, <span className="text-[#F3F1EC] font-medium">{name}</span>. Our concierge will reply regarding <span className="text-[#F3F1EC] font-medium">{topic}</span> shortly.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-5 py-2.5 text-xs font-semibold text-[#F3F1EC] bg-[#1B1C20] hover:bg-[#24262B] border border-[#2C2E34] rounded-lg transition-colors duration-150 min-h-[40px]"
                >
                  Send Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="hma-name" className="block text-xs font-semibold text-[#F3F1EC] mb-1.5">
                      Full Name
                    </label>
                    <input
                      id="hma-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Areeb Jalbani"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#18191C] border border-[#2A2C32] rounded-lg text-[#F3F1EC] placeholder:text-[#6E6C66] focus:outline-none focus:border-[#C8B28E] transition-colors"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs font-medium text-red-400">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="hma-email" className="block text-xs font-semibold text-[#F3F1EC] mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="hma-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#18191C] border border-[#2A2C32] rounded-lg text-[#F3F1EC] placeholder:text-[#6E6C66] focus:outline-none focus:border-[#C8B28E] transition-colors"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs font-medium text-red-400">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="hma-topic" className="block text-xs font-semibold text-[#F3F1EC] mb-1.5">
                    Subject
                  </label>
                  <select
                    id="hma-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#18191C] border border-[#2A2C32] rounded-lg text-[#F3F1EC] focus:outline-none focus:border-[#C8B28E] transition-colors"
                  >
                    {INQUIRY_TOPICS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="hma-message" className="block text-xs font-semibold text-[#F3F1EC] mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="hma-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Ask about chest/waist measurements, fabric care, or upcoming drops..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#18191C] border border-[#2A2C32] rounded-lg text-[#F3F1EC] placeholder:text-[#6E6C66] focus:outline-none focus:border-[#C8B28E] transition-colors resize-y"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs font-medium text-red-400">{errors.message}</p>
                  )}
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[#0B0B0C] bg-[#F3F1EC] hover:bg-[#E2DFD7] rounded-lg transition-colors duration-150 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8B28E]"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
