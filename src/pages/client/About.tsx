import { Target, Award, Leaf, Heart } from 'lucide-react';
import Header from '@/layout/Header';
import Footer from '@/layout/Footer';
import { Button } from '@/components/common';

export default function About() {
  const values = [
    {
      icon: Leaf,
      title: 'Authentic & Pure',
      description: 'We source directly from farms in Assam to ensure the highest quality and authenticity of every product.',
    },
    {
      icon: Heart,
      title: 'Community First',
      description: 'Supporting local artisans and farmers is at the heart of our mission. We believe in fair trade practices.',
    },
    {
      icon: Target,
      title: 'Sustainable',
      description: 'Our eco-friendly packaging and sustainable sourcing practices minimize environmental impact.',
    },
  ];

  const team = [
    {
      name: 'Raj Kumar',
      role: 'Founder & CEO',
      image: 'https://via.placeholder.com/200',
    },
    {
      name: 'Priya Sharma',
      role: 'Operations Head',
      image: 'https://via.placeholder.com/200',
    },
    {
      name: 'Arjun Singh',
      role: 'Quality Manager',
      image: 'https://via.placeholder.com/200',
    },
    {
      name: 'Anjali Das',
      role: 'Customer Relations',
      image: 'https://via.placeholder.com/200',
    },
  ];

  const stats = [
    { number: '50K+', label: 'Happy Customers' },
    { number: '500+', label: 'Products' },
    { number: '200+', label: 'Vendors' },
    { number: '15+', label: 'Years Experience' },
  ];

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-16 md:py-24">
          <div className="max-w-5xl mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About Kaziranga Flavours</h1>
            <p className="text-lg md:text-xl text-gray-100 mb-8 max-w-2xl mx-auto">
              Bringing authentic ethnic flavors from the heart of Assam to your doorstep since 2009.
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="max-w-5xl mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold text-light-text dark:text-dark-text mb-6">Our Story</h2>
              <p className="text-light-text-secondary dark:text-dark-text-secondary mb-4 leading-relaxed">
                Kaziranga Flavours was born from a simple passion: to share the authentic tastes of Assam with the world.
                What started as a small family operation has grown into a trusted name in ethnic spices, tea, and handicrafts.
              </p>
              <p className="text-light-text-secondary dark:text-dark-text-secondary mb-4 leading-relaxed">
                We believe that every product tells a story – of the farmers who grow it, the artisans who craft it, and the
                traditions that shaped it. By sourcing directly from the communities of Assam, we ensure authenticity while
                supporting local livelihoods.
              </p>
              <p className="text-light-text-secondary dark:text-dark-text-secondary leading-relaxed">
                Today, we're proud to serve over 50,000 customers globally, connecting them to the rich cultural heritage of Assam.
              </p>
            </div>
            <div className="rounded-lg overflow-hidden shadow-lg h-96">
              <img
                src="https://via.placeholder.com/400x350"
                alt="Kaziranga Flavours Story"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="bg-light-surface dark:bg-dark-surface py-16">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-light-text dark:text-dark-text text-center mb-12">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((value, idx) => {
                const Icon = value.icon;
                return (
                  <div
                    key={idx}
                    className="bg-light-surface dark:bg-dark-surface rounded-lg p-8 text-center hover:shadow-lg transition-shadow"
                  >
                    <Icon size={40} className="text-primary mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-light-text dark:text-dark-text mb-3">
                      {value.title}
                    </h3>
                    <p className="text-light-text-secondary dark:text-dark-text-secondary">
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16">
          <div className="max-w-5xl mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, idx) => (
                <div key={idx} className="text-center">
                  <p className="text-4xl font-bold text-primary mb-2">{stat.number}</p>
                  <p className="text-light-text-secondary dark:text-dark-text-secondary">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="bg-light-surface dark:bg-dark-surface py-16">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-light-text dark:text-dark-text text-center mb-12">Meet Our Team</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, idx) => (
                <div key={idx} className="text-center">
                  <div className="rounded-lg overflow-hidden mb-4 h-48">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-light-text dark:text-dark-text">{member.name}</h3>
                  <p className="text-light-text-secondary dark:text-dark-text-secondary text-sm mt-1">
                    {member.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-16">
          <div className="max-w-5xl mx-auto px-4 text-center">
            <Target size={48} className="text-primary mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-light-text dark:text-dark-text mb-6">Our Mission</h2>
            <p className="text-xl text-light-text-secondary dark:text-dark-text-secondary max-w-2xl mx-auto mb-8">
              To become the world's leading marketplace for authentic Assamese products, preserving cultural heritage while
              empowering local communities through fair trade and sustainable practices.
            </p>
            <Award size={48} className="text-primary mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-light-text dark:text-dark-text mb-6">Our Vision</h2>
            <p className="text-xl text-light-text-secondary dark:text-dark-text-secondary max-w-2xl mx-auto">
              A world where traditional craftsmanship is celebrated, local farmers thrive, and customers everywhere can
              experience the genuine flavors and beauty of Assam.
            </p>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-16">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6">Experience Authenticity</h2>
            <p className="text-lg mb-8 text-gray-100">
              Join thousands of customers discovering the true taste of Assam with Kaziranga Flavours.
            </p>
            <Button className="bg-white text-primary hover:bg-gray-100">
              Start Shopping Now
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
