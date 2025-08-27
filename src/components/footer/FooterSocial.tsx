import { Linkedin } from 'lucide-react';
import { companyInfo } from '../../data/company';

export default function FooterSocial() {
  return (
    <div>
      <h3 className="text-lg font-semibold mb-4">Connect With Us</h3>
      <div className="flex space-x-4">
        <a
          href={companyInfo.contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-blue-600 p-2 rounded-full hover:bg-blue-700 transition-colors"
        >
          <Linkedin className="w-5 h-5" />
        </a>
      </div>
    </div>
  );
}