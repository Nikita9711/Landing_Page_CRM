import { Facebook, Twitter, Linkedin, Youtube, Mail, Phone, MessageCircle } from 'lucide-react';
import Lcrmlogo from '../assets/Leadcrm Logo.png'; 
import ChromeLogo from '../assets/chrome.png'; 

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        background: 'linear-gradient(277.75deg, rgba(1, 178, 216, 0.22) 0%, rgba(1, 178, 216, 0.07) 77%)',
      }}
      className="text-gray-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Top-left LC logo */}
          <div className="lg:col-span-1 flex flex-col">
            <div className="flex items-center gap-4 mb-4">
              <img src={Lcrmlogo} alt="LeadCRM Logo" className="w-24 h-24 object-contain" />
            </div>
            <p className="text-[#000000] mb-6">
              LeadCRM is LinkedIn Integration tool for your CRM.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 bg-[#01B2D8] rounded-full flex items-center justify-center transition-colors duration-300"
              >
                <Facebook size={18} className="text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#01B2D8] rounded-full flex items-center justify-center transition-colors duration-300"
              >
                <Twitter size={18} className="text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#01B2D8] rounded-full flex items-center justify-center transition-colors duration-300"
              >
                <Linkedin size={18} className="text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#01B2D8] rounded-full flex items-center justify-center transition-colors duration-300"
              >
                <Youtube size={18} className="text-white" />
              </a>
            </div>
          </div>

          {/* Integrations */}
          <div>
            <h3 className="text-[#090F4E] font-semibold mb-4 text-lg">Integrations</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-[#000000] transition-colors">Hubspot</a></li>
              <li><a href="#" className="text-[#000000] transition-colors">Salesforce</a></li>
              <li><a href="#" className="text-[#000000] transition-colors">Pipedrive</a></li>

              {/* close.io with Coming Soon */}
              <li className="flex items-center gap-2">
                <a href="#" className="text-[#000000] transition-colors">close.io</a>
                <span
                  style={{
                    width: '83.61px',
                    height: '30px',
                    borderRadius: '53px',
                    border: '1px solid #002A06',
                    background: 'linear-gradient(150.47deg, #D8FFDD 0%, #BDFFC6 100%)',
                    color: '#002A06',
                    fontWeight: '600',
                    fontSize: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Coming Soon
                </span>
              </li>

              {/* Insightly with Coming Soon */}
              <li className="flex items-center gap-2">
                <a href="#" className="text-[#000000] transition-colors">Insightly</a>
                <span
                  style={{
                    width: '83.61px',
                    height: '30px',
                    borderRadius: '53px',
                    border: '1px solid #002A06',
                    background: 'linear-gradient(150.47deg, #D8FFDD 0%, #BDFFC6 100%)',
                    color: '#002A06',
                    fontWeight: '600',
                    fontSize: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Coming Soon
                </span>
              </li>

              {/* <li><a href="#" className="text-[#000000] transition-colors">Zoho</a></li> */}
              {/* <li><a href="#" className="text-[#000000] transition-colors">Copper</a></li> */}
            </ul>
          </div>

          {/* Alternative */}
          <div>
            <h3 className="text-[#090F4E] font-semibold mb-4 text-lg">Alternative</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-[#000000] transition-colors">Suite of LeadCRM</a></li>
              <li><a href="#" className="text-[#000000] transition-colors">LeadCRM Alternative</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-[#090F4E] font-semibold mb-4 text-lg">Legal</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-[#000000] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-[#000000] transition-colors">Terms of Use</a></li>
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="text-[#090F4E] font-semibold mb-4 text-lg">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Mail size={18} color="#01B2D8" />
                <a href="mailto:support@leadcrm.io" className="text-[#000000] transition-colors">
                  support@leadcrm.io
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={18} color="#01B2D8" />
                <a href="tel:+12503387668" className="text-[#000000] transition-colors">
                  +1 250-338-7668
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle size={18} color="#01B2D8" />
                <a href="#" className="text-[#000000] transition-colors">
                  Help Center
                </a>
              </li>
            </ul>

            {/* Chrome logo button */}
            <a href="#" className="mt-4 inline-block">
              <img
                src={ChromeLogo}
                alt="Available in Chrome"
                className="h-12 w-auto hover:scale-105 transition-transform duration-300"
              />
            </a>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-[#54595F] text-sm mb-2">
            Disclaimer: LeadCRM is not endorsed by or affiliated with LinkedIn. All trademarks are
            the property of their respective owners.
          </p>
          <p className="text-[#54595F] text-sm">
            Copyright © {currentYear} LeadCRM.io. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
