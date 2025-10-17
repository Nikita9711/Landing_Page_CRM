import { Star } from 'lucide-react';
import hubspotLogo from "../assets/hubspot.png";
import pipedriveLogo from "../assets/pipedrive.png";
import salesforceLogo from "../assets/salesforce.png";
import chromeWebStoreImage from "../assets/chrome.png";
import freeTrialImage from "../assets/chrome-1.png";
import contactsIcon from '../assets/image1.png';
import pushIcon from '../assets/image2.png';
import customFieldIcon from '../assets/image3.png';
import waterfallIcon from '../assets/image4.png';
import heroImage from "../assets/hero.png"; 

export function Hero() {
  return (
    <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-cyan-50 to-white">
      <div className="max-w-7xl mx-auto text-center">

        {/* ====== Hero Image ====== */}
        <div className="mb-8">
          <img
            src={heroImage}
            alt="Hero"
            className="mx-auto  rounded-lg object-contain"
          />
        </div>

        {/* ====== Heading ====== */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-4">
          LinkedIn CRM Integration <br />
          Capture, Sync and Enrich in{' '}
          <span className="text-cyan-500">Both Ways</span>
        </h1>

        {/* ====== Subheading ====== */}
        <p
          className="mx-auto max-w-[862px] text-[19px] font-semibold text-gray-600 leading-[28px] text-center mb-8"
          style={{ fontFamily: "'Exo 2', sans-serif" }}
        >
          Automatically sync LinkedIn prospects to your CRM and overlay existing CRM contacts on LinkedIn profiles.
          Complete bi-directional integration with HubSpot, Salesforce, and Pipedrive.
        </p>

        {/* ====== Works With Section ====== */}
        <div
          className="flex justify-center items-center gap-4 mb-10 flex-wrap rounded-[20px] px-[22px] py-[19px] mx-auto w-fit max-w-[90%]"
          style={{
            background:
              "linear-gradient(90.37deg, #5ED3FF -12.35%, #6EC6FE 0.67%, #EB65F4 100.24%, #FD58F2 114.28%)",
          }}
        >
          <span className="text-white font-semibold">Works with</span>

          <div className="flex items-center gap-2">
            <img src={hubspotLogo} alt="HubSpot" className="w-10 h-10" />
          </div>

          <div className="flex items-center gap-2">
            <img src={pipedriveLogo} alt="Pipedrive" className="w-10 h-10" />
          </div>

          <div className="flex items-center gap-2">
            <img src={salesforceLogo} alt="Salesforce" className="w-10 h-10" />
          </div>
        </div>

        {/* ====== Rating Section ====== */}
        <div className="flex justify-center items-center gap-8 mb-8 flex-wrap">
          {[1, 2].map((_, index) => (
            <div key={index} className="flex items-center gap-2">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} fill="currentColor" />
                ))}
              </div>
              <span className="font-semibold">5/5</span>
            </div>
          ))}
        </div>

        {/* ====== CTA Buttons ====== */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          <img
            src={chromeWebStoreImage}
            alt="Chrome Web Store"
            className="w-40 h-12 cursor-pointer hover:opacity-90 transition-all duration-300"
          />
          <img
            src={freeTrialImage}
            alt="Free Trial"
            className="w-40 h-12 cursor-pointer hover:opacity-90 transition-all duration-300"
          />
        </div>

        {/* ====== Features Row ====== */}
        <div className="flex justify-center flex-wrap gap-8 px-4 sm:px-8">
          {[
            { icon: contactsIcon, text: "Access to 700M+ Contacts" },
            { icon: pushIcon, text: "One Click Push to CRM" },
            { icon: customFieldIcon, text: "Custom Field Mapping" },
            { icon: waterfallIcon, text: "Advanced Waterfall Enrichment" },
          ].map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              <img src={item.icon} alt={item.text} className="w-8 h-8" />
              <span className="text-base font-bold text-gray-900">
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
