import { Phone, Mail, MapPin } from 'lucide-react';
import { companyInfo } from '../../data/company';

export default function FooterContact() {
  return (
    <div>
      <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
      <ul className="space-y-4">
        <li className="flex items-center space-x-3">
          <Phone className="w-5 h-5 text-blue-400" />
          <div>
            {companyInfo.contact.phone.map((number, index) => (
              <p key={index} className="text-gray-400">{number}</p>
            ))}
          </div>
        </li>
        <li className="flex items-center space-x-3">
          <Mail className="w-5 h-5 text-blue-400" />
          <a href={`mailto:${companyInfo.contact.email}`} className="text-gray-400 hover:text-white transition-colors">
            {companyInfo.contact.email}
          </a>
        </li>
        <li className="flex items-start space-x-3">
          <MapPin className="w-5 h-5 text-blue-400" />
          <p className="text-gray-400">{companyInfo.headquarters}</p>
        </li>
      </ul>
    </div>
  );
}