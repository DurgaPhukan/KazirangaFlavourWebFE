import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import Header from '@/layout/Header';
import Footer from '@/layout/Footer';
import { Input, Button } from '@/components/common';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      details: ['+91 361-2XX-XXXX', '+91 9876-543-210'],
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['support@kazirangaflavours.com', 'orders@kazirangaflavours.com'],
    },
    {
      icon: MapPin,
      title: 'Address',
      details: [
        'Kaziranga Flavours',
        '123 Brahmaputra Street',
        'Guwahati, Assam 781001',
        'India',
      ],
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: [
        'Monday - Friday: 9:00 AM - 6:00 PM',
        'Saturday: 10:00 AM - 4:00 PM',
        'Sunday: Closed',
      ],
    },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setSubmitStatus('success');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    
    // Reset status after 5 seconds
    setTimeout(() => setSubmitStatus('idle'), 5000);
  };

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-16 md:py-24">
          <div className="max-w-5xl mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Get in Touch</h1>
            <p className="text-lg md:text-xl text-gray-100">
              We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className="max-w-6xl mx-auto px-4 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-light-text dark:text-dark-text mb-8">
                Contact Information
              </h2>

              <div className="space-y-8">
                {contactInfo.map((info, idx) => {
                  const Icon = info.icon;
                  return (
                    <div key={idx} className="flex gap-4">
                      <div className="flex-shrink-0">
                        <Icon size={24} className="text-primary mt-1" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-light-text dark:text-dark-text mb-2">
                          {info.title}
                        </h3>
                        {info.details.map((detail, detailIdx) => (
                          <p
                            key={detailIdx}
                            className="text-light-text-secondary dark:text-dark-text-secondary text-sm"
                          >
                            {detail}
                          </p>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Map Placeholder */}
              <div className="mt-8 rounded-lg overflow-hidden h-80 bg-light-surface dark:bg-dark-surface flex items-center justify-center">
                <div className="text-center">
                  <MapPin size={48} className="text-primary mx-auto mb-2 opacity-50" />
                  <p className="text-light-text-secondary dark:text-dark-text-secondary">
                    Guwahati, Assam, India
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-8">
              <h2 className="text-3xl font-bold text-light-text dark:text-dark-text mb-8">
                Send us a Message
              </h2>

              {submitStatus === 'success' && (
                <div className="mb-6 p-4 bg-success bg-opacity-20 text-success rounded-lg">
                  Thank you! We've received your message and will get back to you soon.
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="mb-6 p-4 bg-error bg-opacity-20 text-error rounded-lg">
                  Something went wrong. Please try again.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Full Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                  />
                  <Input
                    label="Email Address"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                  />
                </div>

                <Input
                  label="Phone Number"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 XXXX-XXX-XXX"
                />

                <Input
                  label="Subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="How can we help?"
                  required
                />

                <div>
                  <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your message..."
                    rows={6}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text placeholder-light-text-secondary dark:placeholder-dark-text-secondary focus:outline-none focus:border-primary transition-colors resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full"
                >
                  <Send size={18} />
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-light-surface dark:bg-dark-surface py-16">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-light-text dark:text-dark-text text-center mb-12">
              Frequently Asked Questions
            </h2>

            <div className="space-y-4">
              {[
                {
                  question: 'What are your shipping times?',
                  answer: 'We offer delivery within 3-5 business days for most locations in India. Express delivery (1-2 days) is also available.',
                },
                {
                  question: 'Do you ship internationally?',
                  answer: 'Yes! We currently ship to most countries. International orders may take 7-15 business days.',
                },
                {
                  question: 'What is your return policy?',
                  answer: 'We offer easy returns within 7 days of delivery for unopened products. Simply initiate a return through your account.',
                },
                {
                  question: 'How do I track my order?',
                  answer: 'Once your order ships, you\'ll receive a tracking link via email. You can also track it from your account dashboard.',
                },
                {
                  question: 'Do you offer bulk discounts?',
                  answer: 'Yes! For bulk orders, please contact our sales team at orders@kazirangaflavours.com for special pricing.',
                },
              ].map((faq, idx) => (
                <details
                  key={idx}
                  className="group border border-light-border dark:border-dark-border rounded-lg"
                >
                  <summary className="p-4 cursor-pointer flex items-center justify-between hover:bg-light-bg dark:hover:bg-dark-bg transition-colors">
                    <span className="font-semibold text-light-text dark:text-dark-text">
                      {faq.question}
                    </span>
                    <span className="text-primary group-open:rotate-180 transition-transform">▼</span>
                  </summary>
                  <div className="px-4 pb-4 text-light-text-secondary dark:text-dark-text-secondary">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
