import React, { useState } from "react";

const MentorDetails = [
  {
    name: "Ritu",
    img: "https://flowbite.com/docs/images/people/profile-picture-5.jpg",
    text: "Hi, I'm Saichaitanya Pindiprolu, currently in my first year of the MBA HR program at Amity University Online. I chose Amity Online because I needed flexibility without compromising on quality and it’s been a great decision so far. The learning experience has been engaging and practical. The course content is relevant, the faculty is supportive, and overall, it has exceeded my expectations.",
  },
  {
    name: "Riya",
    img: "https://flowbite.com/docs/images/people/profile-picture-2.jpg",
    text: "The online MBA program has been a wonderful experience. I was able to balance my work and studies effectively. The mentorship and real-world case studies made learning impactful.",
  },
  {
    name: "Aman",
    img: "https://flowbite.com/docs/images/people/profile-picture-3.jpg",
    text: "The flexibility, structured courses, and amazing faculty have made my journey enriching. I highly recommend this program to working professionals.",
  },
  {
    name: "Neha",
    img: "https://flowbite.com/docs/images/people/profile-picture-3.jpg",
    text: "The flexibility, structured courses, and amazing faculty have made my journey enriching. I highly recommend this program to working professionals.",
  },
];

const Mentors = () => {
  const [current, setCurrent] = useState(0);
  const [showMore, setShowMore] = useState(false);

  const handlePrev = () => {
    if (current > 0) {
      setCurrent((prev) => prev - 1);
      setShowMore(false);
    }
  };

  const handleNext = () => {
    if (current < MentorDetails.length - 1) {
      setCurrent((prev) => prev + 1);
      setShowMore(false);
    }
  };

  const handleDotClick = (index) => {
    setCurrent(index);
    setShowMore(false);
  };
  return (
    <div className="w-full  py-6">
      {/* Header */}
      <div className=" flex text-white justify-between p-4 mb-6 ">
        <h2 className="text-3xl font-semibold   ">
          Meet Our Top Ranked Faculty
        </h2>
        <p className="flex text-end text-sm">
          Learn from the best at IIMT Rohtak with <br />
          world-class education and leading international faculty.
        </p>
      </div>
      <hr className="text-white mx-4" />

      {/* Carousel Container */}
      <div className=" rounded-b-lg bg-[#283956] relative overflow-hidden">
        {/* Slide Wrapper */}
        <div
          className="flex  transition duration-700 ease-in-out"
          style={{
            transform: `translateX(-${current * 33.33}%)`,
          }}
        >
          {MentorDetails.map((MentorDetails, index) => {
            const text = MentorDetails.text;
            const shortText = text.slice(0, 150) + "...";

            return (
              <div
                className="px-6 flex-shrink-0 w-100 h-full  mt-5"
                key={index}
              >
                <div className=" bg-white rounded-[20px] mt-5 shadow-md overflow-hidden p-3 min-h-120 flex flex-col items-center text-center ">
                  <img
                    src={MentorDetails.img}
                    alt={MentorDetails.name}
                    className="w-80 h-70 mb-3  rounded-[20px] "
                  />
                  <h3 className="font-semibold text-gray-800 text-2xl my-4 flex ">
                    {MentorDetails.name}
                  </h3>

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
          {MentorDetails.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`w-3 h-3 rounded-full transition-colors duration-300 mt-5 ${
                current === index ? "bg-white" : "bg-gray-800"
              }`}
            ></button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Mentors;
