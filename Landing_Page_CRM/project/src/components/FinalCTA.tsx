import finalCtaImage from '../assets/banner.png';

export function FinalCTA() {
  const crmBadges = [''];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#EAEFFA] text-white">
      <div className="max-w-7xl mx-auto">
        {/* Heading aligned left */}
        <p className="text-2xl sm:text-3xl font-bold mb-8 text-[#090F4E] text-left">
          Join thousands of professionals using LeadCRM
        </p>

        {/* Image Centered */}
        <div className="max-w-4xl mx-auto mb-12">
          <img
            src={finalCtaImage}
            alt="LeadCRM dashboard preview"
            className="w-full rounded-2xl shadow-2xl object-contain"
          />
        </div>

        {/* CTA Button Centered */}
        <div className="text-center">
          <button className="px-10 py-5 bg-[#9EE25A] text-[#171717] rounded-lg transition-all duration-300 font-bold text-xl">
            Get Started Today
          </button>
        </div>
      </div>
    </section>
  );
}
