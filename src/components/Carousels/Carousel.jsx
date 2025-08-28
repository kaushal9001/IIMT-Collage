import React, { useState } from "react";

const testimonials = [
  {
    name: "Saichaitanya Pindiprolu",
    img: "https://flowbite.com/docs/images/people/profile-picture-5.jpg",
    text: "Hi, I’m Saichaitanya Pindiprolu, currently in my first year of the MBA HR program at Amity University Online. I chose Amity Online because I needed flexibility without compromising on quality and it’s been a great decision so far. The learning experience has been engaging and practical. The course content is relevant, the faculty is supportive, and overall, it has exceeded my expectations.",
  },
  {
    name: "Riya Sharma",
    img: "https://flowbite.com/docs/images/people/profile-picture-2.jpg",
    text: "The online MBA program has been a wonderful experience. I was able to balance my work and studies effectively. The mentorship and real-world case studies made learning impactful.",
  },
  {
    name: "Aman Verma",
    img: "https://flowbite.com/docs/images/people/profile-picture-3.jpg",
    text: "The flexibility, structured courses, and amazing faculty have made my journey enriching. I highly recommend this program to working professionals.",
  },
];

const CarouselAnimation = () => {
  const [current, setCurrent] = useState(0);
  const [showMore, setShowMore] = useState(false);

  const handlePrev = () => {
    if (current > 0) {
      setCurrent((prev) => prev - 1);
      setShowMore(false);
    }
  };

  const handleNext = () => {
    if (current < testimonials.length - 1) {
      setCurrent((prev) => prev + 1);
      setShowMore(false);
    }
  };

  const handleDotClick = (index) => {
    setCurrent(index);
    setShowMore(false);
  };

  return (
    <div className="w-full max-w-3xl py-6 lg:p-6">
      {/* Header */}
      <h2 className=" text-2xl font-semibold text-center mb-6 text-white bg-[#283956] py-4 rounded-t-lg">
        Student Testimonials
      </h2>

      {/* Carousel Container */}
      <div className=" rounded-b-lg bg-[#283956] relative overflow-hidden">
        {/* Slide Wrapper */}
        <div
          className="flex transition duration-700 ease-in-out"
          style={{
            transform: `translateX(-${current * 100}%)`,
          }}
        >
          {testimonials.map((testimonial, index) => {
            const text = testimonial.text;
            const shortText = text.slice(0, 180) + "...";

            return (
              <div className="py-6 lg:p-6 flex-shrink-0 w-full" key={index}>
                <div className="bg-white rounded-lg shadow-md overflow-hidden p-6 flex flex-col items-center text-center">
                  <img
                    src={testimonial.img}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full mb-3"
                  />
                  <h3 className="font-semibold text-gray-800">
                    {testimonial.name}
                  </h3>
                  <div className="flex justify-center my-2 text-yellow-400">
                    {"★★★★★"}
                  </div>
                  <p className="text-gray-600 text-sm">
                    {showMore && current === index ? text : shortText}
                    {text.length > 180 && (
                      <button
                        onClick={() => setShowMore(!showMore)}
                        className="text-blue-600 ml-1 hover:underline"
                      >
                        {showMore && current === index
                          ? "Show less"
                          : "Show more"}
                      </button>
                    )}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Left Arrow */}

        {/* Right Arrow */}

        {/* Dots */}
        <div className="flex justify-center mb-4 space-x-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                current === index ? "bg-gray-400" : "bg-gray-800"
              }`}
            ></button>
          ))}
        </div>
      </div>
    </div>
  );
};
export default CarouselAnimation;
