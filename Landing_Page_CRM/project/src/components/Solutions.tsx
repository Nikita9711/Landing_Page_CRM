import React from 'react';
import image1 from '../assets/vendor5.png';
import image2 from '../assets/vendor2.png';
import image3 from '../assets/vendor4.png'; 

export function Solutions() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h2 className="text-3xl sm:text-3xl lg:text-3xl font-bold mb-4 text-[#090F4E]">
          Complete LinkedIn Sales Solutions
        </h2>
        <p className="text-[#4D4D4D]">
          Everything you need for professional LinkedIn prospecting
        </p>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
        {/* First card with 2 images */}
        <div className="flex-1 flex flex-col justify-between  rounded-2xl  overflow-hidden">
          <div className="flex justify-center items-center gap-4 p-4">
            <img
              src={image1}
              alt="Solution Image 1"
              className="w-full h-150 object-cover rounded-xl"
            />
            {/* <img
              src={image3}
              alt="Solution Image 2"
              className="w-1/2 h-64 object-cover rounded-xl"
            /> */}
          </div>
        </div>

        {/* Second card */}
        <div className="flex-1 flex items-center justify-center  rounded-2xl  overflow-hidden">
          <img
            src={image2}
            alt="LinkedIn Sales Solution 2"
            className="w-full h-110 object-cover rounded-xl"
          />
        </div>
      </div>
    </section>
  );
}
