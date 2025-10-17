import { Star } from 'lucide-react';

export function Testimonials() {
  const testimonials = [
    {
      name: 'Michael Chen',
      role: 'Sales Director',
      company: 'TechCorp',
      initials: 'MC',
      text: "Reliable Data Sync: I've only had to refresh the extension a couple of times. The multi-contact enrichment is still a huge plus, and support is very responsive.",
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'Sales Director',
      company: 'TechCorp',
      initials: 'MC',
      text: "Reliable Data Sync: I've only had to refresh the extension a couple of times. The multi-contact enrichment is still a huge plus, and support is very responsive.",
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'Sales Director',
      company: 'TechCorp',
      initials: 'MC',
      text: "Reliable Data Sync: I've only had to refresh the extension a couple of times. The multi-contact enrichment is still a huge plus, and support is very responsive.",
      rating: 5,
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* ====== Heading ====== */}
        <h2 className="text-2xl sm:text-3xl lg:text-3xl font-bold mb-12 text-[#090F4E] text-left">
          What people are saying about LeadCRM
        </h2>

        {/* ====== Testimonials Grid ====== */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
              style={{ backgroundColor: '#F9F0F8' }}
            >
              {/* Testimonial Text */}
              <p className="text-gray-700 mb-6 leading-relaxed">{testimonial.text}</p>

              {/* Star Rating */}
              <div className="flex text-[#090F4E] mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={20} fill="currentColor" />
                ))}
              </div>

              {/* Divider Line */}
              <hr className="border-t border-gray-300 mb-4" />

              {/* Author Info */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#090F4E] rounded-full flex items-center justify-center text-white font-bold">
                  {testimonial.initials}
                </div>
                <div>
                  <div className="font-bold text-[#090F4E]">{testimonial.name}</div>
                  <div className="text-sm text-[#696969]">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
