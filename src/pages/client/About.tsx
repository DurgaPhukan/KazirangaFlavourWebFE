import { useMemo } from 'react';
import { Target, Award, Leaf, Heart } from 'lucide-react';
import { Button } from '@/components/common';

export default function About() {
  const values = useMemo(() => [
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
  ], []);

  const team = useMemo(() => [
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
  ], []);

  const stats = useMemo(() => [
    { number: '50K+', label: 'Happy Customers' },
    { number: '500+', label: 'Products' },
    { number: '200+', label: 'Vendors' },
    { number: '15+', label: 'Years Experience' },
  ], []);

  return (
    <div className="min-h-screen bg-background">
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground py-12 sm:py-16 md:py-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">About Kaziranga Flavours</h1>
            <p className="text-base sm:text-lg md:text-xl text-primary-foreground/80 mb-6 sm:mb-8 max-w-2xl mx-auto">
              Bringing authentic ethnic flavors from the heart of Assam to your doorstep since 2009.
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center mb-12 sm:mb-16">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4 sm:mb-6">Our Story</h2>
              <p className="text-muted-foreground text-sm sm:text-base mb-3 sm:mb-4 leading-relaxed">
                Kaziranga Flavours was born from a simple passion: to share the authentic tastes of Assam with the world.
                What started as a small family operation has grown into a trusted name in ethnic spices, tea, and handicrafts.
              </p>
              <p className="text-muted-foreground text-sm sm:text-base mb-3 sm:mb-4 leading-relaxed">
                We believe that every product tells a story – of the farmers who grow it, the artisans who craft it, and the
                traditions that shaped it. By sourcing directly from the communities of Assam, we ensure authenticity while
                supporting local livelihoods.
              </p>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                Today, we're proud to serve over 50,000 customers globally, connecting them to the rich cultural heritage of Assam.
              </p>
            </div>
            <div className="rounded-lg overflow-hidden shadow-lg h-64 sm:h-80 lg:h-96">
              <img
                src="https://via.placeholder.com/400x350"
                alt="Kaziranga Flavours Story"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="bg-muted/30 dark:bg-muted/10 py-12 sm:py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground text-center mb-8 sm:mb-12">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {values.map((value, idx) => {
                const Icon = value.icon;
                return (
                  <div
                    key={idx}
                    className="bg-card dark:bg-card border border-border dark:border-border/50 rounded-lg p-6 sm:p-8 text-center hover:shadow-lg transition-shadow"
                  >
                    <Icon size={32} className="sm:w-10 sm:h-10 text-primary mx-auto mb-3 sm:mb-4" />
                    <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-2 sm:mb-3">
                      {value.title}
                    </h3>
                    <p className="text-sm sm:text-base text-muted-foreground">
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 sm:py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
              {stats.map((stat, idx) => (
                <div key={idx} className="text-center">
                  <p className="text-3xl sm:text-4xl font-bold text-primary mb-1 sm:mb-2">{stat.number}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="bg-muted/30 dark:bg-muted/10 py-12 sm:py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground text-center mb-8 sm:mb-12">Meet Our Team</h2>
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
              {team.map((member, idx) => (
                <div key={idx} className="text-center">
                  <div className="rounded-lg overflow-hidden mb-3 sm:mb-4 h-40 sm:h-48 bg-muted dark:bg-muted/20">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-sm sm:text-base lg:text-lg font-semibold text-foreground">{member.name}</h3>
                  <p className="text-muted-foreground text-xs sm:text-sm mt-0.5 sm:mt-1">
                    {member.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-12 sm:py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
            <Target size={40} className="sm:w-12 sm:h-12 text-primary mx-auto mb-4 sm:mb-6" />
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4 sm:mb-6">Our Mission</h2>
            <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 sm:mb-12">
              To become the world's leading marketplace for authentic Assamese products, preserving cultural heritage while
              empowering local communities through fair trade and sustainable practices.
            </p>
            <Award size={40} className="sm:w-12 sm:h-12 text-primary mx-auto mb-4 sm:mb-6" />
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4 sm:mb-6">Our Vision</h2>
            <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto">
              A world where traditional craftsmanship is celebrated, local farmers thrive, and customers everywhere can
              experience the genuine flavors and beauty of Assam.
            </p>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">Experience Authenticity</h2>
            <p className="text-sm sm:text-base lg:text-lg mb-6 sm:mb-8 text-primary-foreground/80">
              Join thousands of customers discovering the true taste of Assam with Kaziranga Flavours.
            </p>
            <Button className="bg-background text-primary hover:bg-muted h-12 sm:h-auto touch-manipulation">
              Start Shopping Now
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
}
