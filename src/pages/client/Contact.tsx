import { useState, useMemo, useCallback } from 'react';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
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

  const contactInfo = useMemo(() => [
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
  ], []);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setSubmitStatus('success');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    
    // Reset status after 5 seconds
    setTimeout(() => setSubmitStatus('idle'), 5000);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground py-12 sm:py-16 md:py-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">Get in Touch</h1>
            <p className="text-base sm:text-lg md:text-xl text-primary-foreground/80">
              We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6 sm:mb-8">
                Contact Information
              </h2>

              <div className="space-y-6 sm:space-y-8">
                {contactInfo.map((info, idx) => {
                  const Icon = info.icon;
                  return (
                    <div key={idx} className="flex gap-3 sm:gap-4">
                      <div className="flex-shrink-0">
                        <Icon size={20} className="sm:w-6 sm:h-6 text-primary mt-1" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-semibold text-sm sm:text-base text-foreground mb-1.5 sm:mb-2">
                          {info.title}
                        </h3>
                        {info.details.map((detail, detailIdx) => (
                          <p
                            key={detailIdx}
                            className="text-muted-foreground text-xs sm:text-sm"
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
              <div className="mt-6 sm:mt-8 rounded-lg overflow-hidden h-64 sm:h-80 bg-muted/30 dark:bg-muted/10 border border-border dark:border-border/50 flex items-center justify-center">
                <div className="text-center">
                  <MapPin size={40} className="sm:w-12 sm:h-12 text-primary mx-auto mb-2 opacity-50" />
                  <p className="text-muted-foreground text-sm sm:text-base">
                    Guwahati, Assam, India
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-card dark:bg-card border border-border dark:border-border/50 rounded-lg p-4 sm:p-6 lg:p-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6 sm:mb-8">
                Send us a Message
              </h2>

              {submitStatus === 'success' && (
                <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-green-100 dark:bg-green-950/30 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800/50 rounded-lg text-sm sm:text-base">
                  Thank you! We've received your message and will get back to you soon.
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-red-100 dark:bg-red-950/30 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-800/50 rounded-lg text-sm sm:text-base">
                  Something went wrong. Please try again.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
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
                  <label className="block text-xs sm:text-sm font-medium text-foreground mb-1.5 sm:mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your message..."
                    rows={6}
                    required
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base rounded-lg border border-border dark:border-border/50 bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-12 sm:h-auto touch-manipulation"
                >
                  <Send size={16} className="sm:w-[18px] sm:h-[18px] mr-2" />
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-muted/30 dark:bg-muted/10 py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground text-center mb-8 sm:mb-12">
              Frequently Asked Questions
            </h2>

            <div className="space-y-3 sm:space-y-4">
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
                  className="group border border-border dark:border-border/50 bg-card dark:bg-card rounded-lg"
                >
                  <summary className="p-3 sm:p-4 cursor-pointer flex items-center justify-between hover:bg-muted/50 dark:hover:bg-muted/20 transition-colors touch-manipulation">
                    <span className="font-semibold text-sm sm:text-base text-foreground pr-2">
                      {faq.question}
                    </span>
                    <span className="text-primary group-open:rotate-180 transition-transform flex-shrink-0">▼</span>
                  </summary>
                  <div className="px-3 sm:px-4 pb-3 sm:pb-4 text-xs sm:text-sm text-muted-foreground">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
