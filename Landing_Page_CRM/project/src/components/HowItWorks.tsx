import step1Img from '../assets/Group1.png';
import step2Img from '../assets/Group2.png';
import step3Img from '../assets/Group3.png';
import step4Img from '../assets/Group4.png';
import arrowRight from '../assets/Union-1.png';

export function HowItWorks() {
  const steps = [
    {
      number: '1',
      title: 'Install the Extension',
      description:
        'Add LeadCRM to Chrome and connect your CRM in 2 minutes—secure and seamless.',
      image: step1Img,
    },
    {
      number: '2',
      title: 'Browse LinkedIn',
      description:
        'Use LinkedIn normally, our extension auto-captures data and reveals CRM contacts instantly.',
      image: step2Img,
    },
    {
      number: '3',
      title: 'Get Enriched Data',
      description:
        'Enrich profiles with verified emails, phones, and company data with 95%+ accuracy guaranteed.',
      image: step3Img,
    },
    {
      number: '4',
      title: 'Sync to CRM Instantly',
      description:
        'Prospect data syncs to your CRM instantly with history, tracking, and AI-powered insights for better follow-ups.',
      image: step4Img,
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-100 to-gray-200">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <h2 className="text-3xl sm:text-3xl font-bold text-[#090F4E] mb-2">
          How it Works
        </h2>
        <p className="text-gray-600 mb-16 text-lg">
          From setup to success in{' '}
          <span className="font-semibold text-gray-900">4 simple steps</span>
        </p>

        {/* Step Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-white rounded-3xl p-8 shadow-lg h-full flex flex-col items-center text-center">
                {/* Step Number */}
                <div
                  className="text-8xl font-bold text-cyan-500 mb-6 leading-none"
                  style={{ fontStyle: 'italic' }}
                >
                  {step.number}
                </div>

                {/* Step Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {step.description}
                </p>

                {/* Step Image */}
                <div className="w-full flex justify-center">
                  <img
                    src={step.image}
                    alt={`Step ${step.number}`}
                    className="rounded-xl shadow-md w-full max-w-[220px] object-contain"
                  />
                </div>
              </div>

              {/* Arrow Connector (Desktop Only) */}
              {index < 3 && (
                <div className="hidden lg:block absolute top-1/4 -right-12 transform -translate-y-1/2">
                  <img
                    src={arrowRight}
                    alt="arrow"
                    className="w-20 h-auto object-contain"
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-16">
          <button className="px-8 py-4 bg-[#B3FC6A] text-gray-900 rounded-xl  transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl inline-flex items-center gap-2">
            Try LeadCRM Now
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
