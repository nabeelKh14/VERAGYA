import React from 'react';
import { Mail, Phone, Instagram } from 'lucide-react';
import ContactForm from '@/components/custom/ContactForm';

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-16 pt-32 min-h-screen">
      <h1 className="text-h1 text-center mb-12">Contact Us</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
        {/* Email Card */}
        <div className="flex flex-col items-center justify-center p-6 bg-card rounded-xl shadow-sm border border-card-border">
          <Mail className="h-12 w-12 text-primary mb-4" />
          <h2 className="text-h4 mb-2">Email</h2>
          <p className="text-body text-muted-foreground">info@veragya.com</p>
        </div>

        {/* Phone Card */}
        <div className="flex flex-col items-center justify-center p-6 bg-card rounded-xl shadow-sm border border-card-border">
          <Phone className="h-12 w-12 text-primary mb-4" />
          <h2 className="text-h4 mb-2">Phone</h2>
          <p className="text-body text-muted-foreground">+91 95992 23568</p>
        </div>

        {/* Instagram Card */}
        <div className="flex flex-col items-center justify-center p-6 bg-card rounded-xl shadow-sm border border-card-border">
          <Instagram className="h-12 w-12 text-primary mb-4" />
          <h2 className="text-h4 mb-2">Instagram</h2>
          <a
            href="https://instagram.com/veragyaofficial"
            target="_blank"
            rel="noopener noreferrer"
            className="text-body text-muted-foreground hover:text-primary transition-colors"
          >
            @veragyaofficial
          </a>
        </div>
      </div>

      {/* Contact Form */}
      <div className="mt-16 max-w-lg mx-auto">
        <h2 className="text-h3 text-center mb-8">Send us a message</h2>
        <ContactForm />
      </div>
    </div>
  );
}