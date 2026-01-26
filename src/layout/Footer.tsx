import React, { useState, useCallback } from 'react';
import { FiFacebook, FiTwitter, FiInstagram, FiLinkedin, FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants';
import { Button } from '@/components/common/Button';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');

  const handleSubscribe = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    console.log('Subscribe:', email);
    setEmail('');
  }, [email]);

  return (
    <footer className="bg-card border-t border-border">
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to={ROUTES.HOME} className="flex items-center gap-2">
              <img
                src="https://images.unsplash.com/photo-1494253109108-2e30c049369b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8YnJhbmR8ZW58MHx8MHx8fDA%3D"
                alt="Kaziranga Flavours Logo"
                className="w-10 h-10 rounded-lg object-cover"
              />
              <div>
                <div className="font-bold text-foreground text-lg">Kaziranga</div>
                <div className="text-xs text-muted-foreground">Flavours</div>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Authentic ethnic products and traditional food from Assam, delivered to your doorstep with love.
            </p>
            <div className="flex gap-3">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-background hover:bg-primary hover:text-primary-foreground transition-all duration-300 border border-border"
                aria-label="Facebook"
              >
                <FiFacebook className="w-5 h-5" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-background hover:bg-primary hover:text-primary-foreground transition-all duration-300 border border-border"
                aria-label="Twitter"
              >
                <FiTwitter className="w-5 h-5" />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-background hover:bg-primary hover:text-primary-foreground transition-all duration-300 border border-border"
                aria-label="Instagram"
              >
                <FiInstagram className="w-5 h-5" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-background hover:bg-primary hover:text-primary-foreground transition-all duration-300 border border-border"
                aria-label="LinkedIn"
              >
                <FiLinkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-foreground mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link to={ROUTES.HOME} className="text-muted-foreground hover:text-primary transition-colors text-sm inline-flex items-center group">
                  <span className="group-hover:translate-x-1 transition-transform">Home</span>
                </Link>
              </li>
              <li>
                <Link to={ROUTES.PRODUCTS} className="text-muted-foreground hover:text-primary transition-colors text-sm inline-flex items-center group">
                  <span className="group-hover:translate-x-1 transition-transform">Products</span>
                </Link>
              </li>
              <li>
                <Link to={ROUTES.ABOUT} className="text-muted-foreground hover:text-primary transition-colors text-sm inline-flex items-center group">
                  <span className="group-hover:translate-x-1 transition-transform">About Us</span>
                </Link>
              </li>
              <li>
                <Link to={ROUTES.CONTACT} className="text-muted-foreground hover:text-primary transition-colors text-sm inline-flex items-center group">
                  <span className="group-hover:translate-x-1 transition-transform">Contact</span>
                </Link>
              </li>
              <li>
                <Link to={ROUTES.CART} className="text-muted-foreground hover:text-primary transition-colors text-sm inline-flex items-center group">
                  <span className="group-hover:translate-x-1 transition-transform">Shopping Cart</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-bold text-foreground mb-4 text-lg">Customer Service</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm inline-flex items-center group">
                  <span className="group-hover:translate-x-1 transition-transform">Help Center</span>
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm inline-flex items-center group">
                  <span className="group-hover:translate-x-1 transition-transform">Shipping Info</span>
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm inline-flex items-center group">
                  <span className="group-hover:translate-x-1 transition-transform">Returns & Refunds</span>
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm inline-flex items-center group">
                  <span className="group-hover:translate-x-1 transition-transform">Track Order</span>
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm inline-flex items-center group">
                  <span className="group-hover:translate-x-1 transition-transform">Size Guide</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h4 className="font-bold text-foreground mb-4 text-lg">Get In Touch</h4>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3">
                <FiPhone className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <a href="tel:+919876543210" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-start gap-3">
                <FiMail className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <a href="mailto:hello@kazirangaflavours.com" className="text-sm text-muted-foreground hover:text-primary transition-colors break-all">
                  hello@kazirangaflavours.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <FiMapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">
                  Guwahati, Assam, India
                </span>
              </li>
            </ul>
            
            <form onSubmit={handleSubscribe} className="space-y-2">
              <p className="text-sm font-medium text-foreground">Newsletter</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  required
                  className="flex-1 px-3 py-2 text-sm rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <Button 
                  type="submit"
                  size="sm"
                  className="px-3"
                  aria-label="Subscribe"
                >
                  <FiSend className="w-4 h-4" />
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border bg-background">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              &copy; {currentYear} Kaziranga Flavours. All rights reserved.
            </p>
            <div className="flex flex-wrap gap-6 text-sm">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
