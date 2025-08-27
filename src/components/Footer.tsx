import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Linkedin } from 'lucide-react';
import { companyInfo } from '../data/company';
import FooterLogo from './footer/FooterLogo';
import FooterLinks from './footer/FooterLinks';
import FooterContact from './footer/FooterContact';
import FooterSocial from './footer/FooterSocial';
import Container from './layout/Container';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <Container className="py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <FooterLogo />
            <p className="text-gray-400">
              Leading pipeline and infrastructure solutions provider since {companyInfo.established}.
            </p>
          </div>

          {/* Quick Links */}
          <FooterLinks />

          {/* Contact Info */}
          <FooterContact />

          {/* Social Links */}
          <FooterSocial />
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} {companyInfo.name}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}