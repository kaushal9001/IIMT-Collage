import React, { useState } from "react";

import Slider from "react-slick";
import { Star } from "lucide-react"; // for star icon

import { BsArrowRight } from "react-icons/bs";
import bgImage from "../Images/bg_img.webp";
import ladki from "../Images/ladki.webp";
import ladkiBg from "../Images/ladki_ka_bg.webp";
import AdmissionForm from "../AdmissionForm";
import wasc from "../Images/wasc.webp";
import wes from "../Images/wes.webp";
import qs from "../Images/qs.webp";
import qaa from "../Images/qaa.webp";
import the from "../Images/the.webp";
import monthly_fee from "../Images/no_interest.webp";
import sem_fee from "../Images/per_sem_fee.webp";
import full_fee from "../Images/full_fee.webp";
import brandNames from "../Images/brands.jpg";
import logo from "../Images/iimt-logo.webp";
import {
  FaLaptop,
  FaRobot,
  FaClipboardCheck,
  FaWallet,
  FaLaptopCode,
  FaUsers,
} from "react-icons/fa";
import { MdLocationOn, MdCheck, MdMail } from "react-icons/md";
import { TfiDownload } from "react-icons/tfi";
import { IoIosArrowDown } from "react-icons/io";
import { GoArrowDown } from "react-icons/go";
import FaqAccordion from "../FAQAccordion/FaqAccordion";
import Carousel from "../Carousels/Carousel";
import Mentors from "../Carousels/Mentors";
import { LuFileSearch } from "react-icons/lu";

const highlight = [
  {
    image: wasc,
    heading: "NAAC Accredited Institution",
    paragraph:
      "Recognized by NAAC for academic quality, innovation, and excellence in computer education.",
    icon: null,
  },
  {
    image: wes,
    heading: "UGC-Entitled & AICTE Approved Program",
    paragraph:
      "The Online BCA degree is fully recognized, ensuring credibility for jobs and higher studies.",
    icon: null,
  },
  {
    image: qs,
    heading: "Industry-Relevant Curriculum",
    paragraph:
      "Courses designed with industry inputs, covering Programming, Web Development, Data Science, AI, Cyber Security, and more.",
    icon: null,
  },
  {
    image: qaa,
    heading: "Experienced Faculty & Mentors",
    paragraph:
      "Learn from highly qualified faculty and get personalized support from academic mentors.",
    icon: null,
  },
  {
    image: the,
    heading: "Learning On-the-Go",
    paragraph:
      "Access live classes, recorded sessions, e-materials, and assignments anytime through IIMT’s online platform.",
    icon: null,
  },
  {
    image: null,
    heading: "Hands-on Coding Practice",
    paragraph:
      "Regular coding labs, projects, and challenges to strengthen your problem-solving and technical skills.",
    icon: MdLocationOn,
  },
  {
    image: null,
    heading: "Internship Opportunities",
    paragraph:
      "Gain practical exposure with internships and industry projects that prepare you for real IT careers.",
    icon: FaLaptop,
  },
  {
    image: null,
    heading: "Career Guidance & Placement Support",
    paragraph:
      "Dedicated placement assistance, resume building, and interview prep to help you land jobs in top IT companies.",
    icon: FaRobot,
  },
  {
    image: null,
    heading: "Workshops & Hackathons",
    paragraph:
      "Participate in coding competitions, hackathons, and tech workshops to sharpen your skills.",
    icon: FaClipboardCheck,
  },
  {
    image: null,
    heading: "Pan-India Campus Access",
    paragraph:
      "Opportunities to attend orientation programs, workshops, and events at IIMT campuses across India.",
    icon: FaWallet,
  },
  {
    image: null,
    heading: "Strong Alumni & Industry Network",
    paragraph:
      "Connect with a wide network of IIMT graduates and industry professionals for career growth.",
    icon: FaLaptopCode,
  },
  {
    image: null,
    heading: "Active Student Community",
    paragraph:
      "Join online coding clubs, peer discussions, webinars, and collaborative projects as part of IIMT’s vibrant student ecosystem.",
    icon: FaUsers,
  },
];

const sem = [
  {
    head: "Semester 1",
    text: [
      "Mathematics Foundations to Computer Science - I  ",
      "Problem Solving Techniques  ",
      "Computer Architecture   ",
      "General English - I  ",
      "Indian Knowledge System ",
      "Indian Knowledge System",
      "Additional Course - Indian or Foreign Language Other than Mother Tongue and English (1- 1- 0)) [optional course]* ",
    ],
  },
  {
    head: "Semester 2",
    text: [
      "Mathematics Foundations to Computer Science - II ",
      "Data Structures ",
      "Operating Systems",
      " Object Oriented Programming using Java ",
      "Web Technologies ",
      "Indian Constitution",
      "Additional Course - Indian or Foreign Language Other than Mother Tongue and English (1-1-0)) [optional course]*",
    ],
  },
  {
    head: "Semester 3",
    text: [
      "Probability and Statistics ",
      "Data Base Management System",
      "Python Programming ",
      "Software Engineering",
      "Professional Elective - I ",
      "Yoga/Sports/NCC/NSS/Disaster Management ",
    ],
  },
  {
    head: "Semester 4",
    text: [
      "Entrepreneurship and Startup Ecosystem ",
      "Computer Networks",
      "Design and Analysis of Algorithm ",
      "Artificial Intelligence",
      "Professional Elective - II",
      "Design, Thinking and Innovation",
    ],
  },
  {
    head: "Semester 5",
    text: [
      "Professional Elective - III ",
      "Professional Elective - IV",
      "Professional Elective - V",
      "Quantitative Techniques",
      "Internship/capstone Project",
      "Major Project [evaluation in sixth semester] ",
    ],
  },
  {
    head: "Semester 6",
    text: [
      "Generative AI",
      "Professional Elective - VI ",
      "Professional Elective - VII",
      "Soft Skills",
      "Major Project [Initiated in 5th Semester]",
    ],
  },
];

const generalQA = [
  {
    head: "What is the admission process for IIMT BCA?",
    text: "The admission process involves selecting the BCA program, filling out the application form, uploading the required documents, and completing the fee payment. Once verified, students receive confirmation of enrollment.",
  },
  {
    head: "Is the BCA degree from IIMT recognized?",
    text: "YYes, the program is UGC-entitled and AICTE-approved, ensuring it holds the same value as a regular BCA degree.",
  },
  {
    head: "Can I pursue IIMT BCA while working or studying another course?",
    text: "Yes, the program is designed with flexibility, making it suitable for working professionals or students pursuing additional certifications.",
  },
  {
    head: "How do I access classes and study materials?",
    text: "All classes, assignments, and study resources are available through IIMT’s digital learning platform, accessible anytime, anywhere.",
  },
  {
    head: "Does IIMT provide placement support after the BCA?",
    text: "Yes, IIMT offers dedicated placement assistance, career counseling, and job fairs to help students secure opportunities in reputed IT companies.",
  },
];
const academicQA = [
  {
    head: "What subjects are covered in the BCA curriculum?",
    text: "The curriculum includes Programming (C, C++, Java, Python), Web Development, Database Management, Data Structures, Cloud Computing, Cyber Security, AI, and more.",
  },
  {
    head: "Are there practical coding sessions?",
    text: "Yes, students regularly participate in coding labs, projects, and hackathons to gain real-world technical experience.",
  },
  {
    head: "Will I get access to recorded lectures?",
    text: "Yes, all live sessions are recorded and available for later access, allowing you to learn at your own pace.",
  },
  {
    head: "Does the program include internships or projects?",
    text: "Yes, industry-based internships and capstone projects are an integral part of the course to ensure hands-on learning.",
  },
  {
    head: "What career paths can I pursue after BCA?",
    text: "Graduates can work as Software Developers, Web Designers, Data Analysts, Cyber Security Specialists, System Administrators, or pursue higher studies like MCA/MBA.",
  },
];
const admissionsQA = [
  {
    head: "What are the eligibility requirements for IIMT BCA?",
    text: "Applicants must have completed 10+2 (or equivalent) with Mathematics or Computer Science as a subject from a recognized board.",
  },
  {
    head: "What documents are required during the admission process?",
    text: "You need to upload scanned copies of your mark sheets, ID proof (Aadhaar/Passport), and passport-sized photographs.",
  },
  {
    head: "Is there an entrance exam for BCA?",
    text: "No entrance exam is required. Admission is merit-based, depending on your 10+2 performance.",
  },
  {
    head: "How can I pay the admission and semester fees?",
    text: "Fee payment can be done online via credit/debit card, net banking, or UPI through IIMT’s secure portal.",
  },
  {
    head: "Can international students apply for the BCA program?",
    text: "Yes, international students who meet the eligibility requirements can apply, provided they submit valid academic and identification documents.",
  },
];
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

const Home = () => {
  const [activeTab, setActiveTab] = useState("general");
  const [generalIndex, setGeneralIndex] = useState(0);
  const [admissionIndex, setAdmissionIndex] = useState(0);
  const [academicIndex, setAcademicIndex] = useState(0);
  const [semIndex, setSemIndex] = useState(0);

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
    <div className="w-full flex flex-col  items-center  ">
      <header className="mx-6 md:mx-[35px] w-full px-5 md:px-10 ">
        <nav className="h-[12vh] w-full flex bg-[#283956] justify-between px-6 items-center rounded-[20px]">
          <img
            src={logo}
            alt="icon"
            className="h-8 md:h-15 brightness-0  invert"
          />
          <button className="flex text-[#283956] bg-yellow-400 w-30 p-1 md:w-[150px]  md:h-[40px] rounded-full items-center justify-center cursor-pointer gap-1 font-medium text-xs md:text-sm">
            ENQUIRE NOW <BsArrowRight />
          </button>
        </nav>
        <button className="bg-yellow-400 h-[7vh] w-full mt-[15px] flex rounded-[10px] text-[#283956] items-center justify-center text-sm font-semibold md:font-bold">
          July'25 Session Admissions Open Now
        </button>
      </header>
      <section className="container  w-full  mt-[15px]  flex lg:flex-row flex-col rounded-tr-4xl rounded-tl-4xl   overflow-hidden relative items-center">
        <img
          src={bgImage}
          className="absolute top-0 left-0 w-full h-full object-cover"
          alt=""
        />
        <div className="w-full h-full bg-[#283956]/90 absolute z-10"></div>
        {/* <div className="relative border w-full h-50  flex-1 md:h-150 z-10  ">
          <img
            src={ladkiBg}
            className="h-30 md:h-60 lg:h-4/7 absolute rotate-z-180 lg:rotate-z-0  rotate-x-180 lg:rotate-x-0 bottom-0  -right-1 lg:left-0"
            alt=""
          />
          <img
            src={ladki}
            className="absolute h-40 md:h-80 bottom-0 rotate-z-180 lg:rotate-z-0  rotate-x-180 lg:rotate-x-0 right-0 lg:left-0 z-10 lg:h-2/3"
            alt=""
          />
        </div> */}
        <div className="relative z-10 flex-1 lg:ps-10 mt-10 overflow-hidden  ">
          <p className="text-yellow-400 text-lg lg:text-2xl font-medium">
            PG Program
          </p>
          <h1 className="text-white text-lg md:text-4xl lg:text-6xl">
            Empower your leadership <br />
            potential with a results- <br />
            driven BCA at IIMT
          </h1>
          <p className="text-white font-lg lg:text-2xl py-2">
            Duration: 2 years
          </p>
          <button className="bg-yellow-400 text-[#283956] cursor-pointer lg:text-lg font-semibold w-50 md:w-60 lg:w-70 lg:h-12 h-8 mt-2  rounded-2xl">
            DOWNLOAD BROCHURE
          </button>
        </div>
        <div className="w-70 md:w-150 lg:w-80 relative z-10 lg:me-10 ">
          <AdmissionForm className="py-5 w-full " />
        </div>
      </section>
      <section className="container  min-h-[120vh] w-full shadow-xl shadow-[#eee] mt-[40px] px-10 pt-[50px] rounded-[20px]">
        <h1 className="text-4xl text-[#283956]">
          Why Say Yes To BCA from IIMT
        </h1>
        <p className="mt-[10px] text-[#283956]">
          Globally recognised | Digitally advanced | Deeply personalised
        </p>
        <hr className="opacity-20 mt-10" />
        <div className="mt-5 grid grid-cols-1 md:grid-cols-3  lg:grid-cols-4   min-h-screen gap-10">
          {highlight.map((element) => (
            <div className=" rounded-xl">
              {element.image && (
                <img src={element.image} alt="" className="w-12 h-12" />
              )}
              {element.icon && <element.icon size={40} />}
              <h3 className=" text-xl text-black my-3">{element.heading}</h3>
              <p className="text-sm text-[#666]">{element.paragraph}</p>
            </div>
          ))}
        </div>
      </section>
      <section className=" overview md:mx-[35px] flex flex-col md:flex-row min-h-[100vh] mt-2 container rounded-[20px] pt-[50px] w-full px-10 gap-20">
        <div className=" w-full md:flex-3  container md:pr-10 md:border-r border-black/20">
          <div className=" flex  flex-col md:flex-row items-center justify-center gap-5">
            <h1 className="text-4xl xl:text-5xl text-[#283956]">
              Program Overview & Structure
            </h1>
            <button className="bg-[#283956] py-1 px-2 text-white   rounded-3xl flex items-center justify-center gap-2 font-medium text-[17px] cursor-pointer">
              EXPLORE CURRICULUM <GoArrowDown className="cursor-pointer" />
            </button>
          </div>
          <div className="">
            <ul className="mt-5 md:mt-10  text-[#283956]">
              <FaqAccordion
                arr={sem}
                openIndex={semIndex}
                setOpenIndex={setSemIndex}
                className="border"
              />
            </ul>
          </div>
        </div>
        <div className="flex-1 border">
          <img src="" alt="Certificate Image" className="border" />
        </div>
      </section>
      <section className="  min-h-[50vh] md:mx-[35px] container rounded-[20px] mt-15 flex flex-col px-7 shadow-lg shadow-[#ccc]">
        <h2 className="text-[#283956] text-3xl py-7">Fee Structure</h2>
        <hr className="text-black/10 mx-3" />{" "}
        <div className=" grid xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-2 grid-cols-1 gap-5 py-5">
          <div className="bg-[#283956] text-white flex-1 rounded-[20px] h-50 flex">
            <div className="flex-2 py-5 pl-5">
              <h3 className="text-xl">
                24 Months Zero <br />
                Cost EMI
              </h3>
              <p className="text-5xl font-bold mt-8">₹5,000</p>
              <p className="text-2xl">Interest free</p>
            </div>
            <div className="flex-1">
              <img className="mt-10" src={monthly_fee} alt="image" />
            </div>
          </div>
          <div className="flex-1 bg-white text-[#283956] hover:text-white hover:bg-[#283956] rounded-[20px] h-50 flex shadow-lg shadow-[#ccc]">
            <div className="flex-2 py-5 pl-5 gap-20 flex flex-col">
              <h3 className="text-xl">Per Semester Fee</h3>{" "}
              <p className="text-5xl font-bold">₹30,000</p>
            </div>
            <div>
              <img className="mt-8" src={sem_fee} alt="image" />
            </div>
          </div>
          <div className="flex-1 bg-white text-[#283956] hover:text-white hover:bg-[#283956] rounded-[20px] h-50 flex shadow-lg shadow-[#ccc] relative">
            <div className="flex-2 py-5 pl-5 gap-20 flex flex-col ">
              <h3 className="text-xl">Full Course Fee</h3>{" "}
              <p className="text-5xl font-bold">₹1,80,000</p>
            </div>
            <div>
              <img
                className="mt-20 h-25 absolute bottom-15 right-0"
                src={full_fee}
                alt="image"
              />
            </div>
          </div>
          <div className="flex-1 bg-white text-[#283956] hover:text-white hover:bg-[#283956] rounded-[20px] h-50 flex items-center text-xl shadow-lg shadow-[#ccc]">
            <h3 className="px-5">
              Attractive Scholarships <br />
              Available
            </h3>
          </div>
        </div>
      </section>
      <section className=" container  md:mx-[35px] min-h-[100vh] w-full mt-5 flex flex-col  items-center lg:flex-row gap-4">
        <div className=" left w-full lg:w-[60%] py-10 px-10 md:px-15 flex flex-col gap-5 shadow-lg shadow-#ccc rounded-[20px] ">
          <h2 className="text-[#283956] text-3xl">
            Frequently Asked Questions
          </h2>
          <div className="flex  flex-col md:flex-row gap-2 ">
            <button
              onClick={() => setActiveTab("general")}
              className={`${
                activeTab === "general"
                  ? "bg-[#283956] text-white"
                  : "text-[#283956] bg-white"
              } border w-35 rounded-[20px] flex items-center justify-center h-10`}
            >
              GENERAL
            </button>
            <button
              onClick={() => setActiveTab("academics")}
              className={`${
                activeTab === "academics"
                  ? "bg-[#283956] text-white"
                  : "text-[#283956] bg-white"
              } border w-35 rounded-[20px] flex items-center justify-center h-10`}
            >
              ACADEMICS
            </button>
            <button
              onClick={() => setActiveTab("admission")}
              className={`${
                activeTab === "admission"
                  ? "bg-[#283956] text-white"
                  : "text-[#283956] bg-white"
              } border w-35 rounded-[20px] flex items-center justify-center h-10`}
            >
              ADMISSION
            </button>
          </div>
          <div>
            {activeTab === "general" ? (
              <FaqAccordion
                arr={generalQA}
                openIndex={generalIndex}
                setOpenIndex={setGeneralIndex}
              />
            ) : activeTab === "academics" ? (
              <FaqAccordion
                arr={academicQA}
                openIndex={academicIndex}
                setOpenIndex={setAcademicIndex}
              />
            ) : (
              <FaqAccordion
                arr={admissionsQA}
                openIndex={admissionIndex}
                setOpenIndex={setAdmissionIndex}
              />
            )}
          </div>
        </div>
        <div className="right w-full lg:w-[40%] container bg-[#283956] rounded-[20px] flex  lg:h-120 ">
          <div className="w-full max-w-3xl mx-auto p-6  ">
            <Carousel />
          </div>
        </div>
      </section>
      <section className="  flex w-full mt-10 ">
        <div className=" flex flex-col lg:flex-row w-full  ">
          <div className=" px-6 lg:px-20 border-b pb-10 lg:pb-0 mb-10 lg:mb-0 lg:border-r border-black/10 w-full lg:w-[50%]">
            {" "}
            <div className=" text-3xl  w-full text-[#283956] flex justify-between pr-0 md:pr-0 mb-10 ">
              <h3 className="">Eligibility Criteria</h3>
              <LuFileSearch className="text-4xl" />
            </div>
            <ul className="flex flex-col gap-3 text-[#666]">
              <li className="flex items-center gap-5 text-sm">
                <MdCheck />
                Fresh graduates and working professionals.
              </li>
              <li className="flex items-center gap-5 text-sm">
                <MdCheck />
                Entrepreneurs looking to develop skills to manage critical
                business <br />
                projects.
              </li>
              <li className="flex items-center gap-5 text-sm">
                <MdCheck />
                Aspirants or working professionals seeking a global career in
                the <br />
                fields of Management, Finance, Marketing, Sales, Operations,{" "}
                <br />
                Logistics among many more.
              </li>
            </ul>
          </div>
          <div className="  px-6 lg:px-30 w-full  lg:w-[50%]">
            {" "}
            <h3 className="text-lg  lg:text-2xl xl:text-3xl bg-[#283956] text-white h-10 lg:h-15 xl:h-20 w-50 lg:w-90 xl:w-120 flex justify-start items-center px-5 rounded-[20px]">
              For Indian Students
            </h3>
            <ul className="text-[#666] flex flex-col gap-3">
              <li className="flex items-center gap-5 mt-5 text-sm">
                <MdCheck />
                Graduation in any discipline with 40% marks in the last <br />
                qualifying examination. Below 40% marks, a test is conducted{" "}
                <br />
                and if passed then the student is eligible for admission.
              </li>
              <li className="flex items-center gap-5 text-sm">
                <MdCheck />
                Applicants must possess sufficient knowledge and <br />
                understanding of the English Language.
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section className="border h-200  md:h-[130vh] w-full px-5 lg:px-15 py-10 bg-[#283956] rounded-[30px] mt-10  md:mt-10">
        <Mentors />
      </section>
      <section className=" h-130 md:h-160 lg:h-195 xl:h-220 bg-white  my-20 md:mt-25  flex flex-col rounded-[20px] container w-full shadow-lg shadow-[#ccc]">
        <h2 className="text-4xl text-[#283956] mx-10 mt-10">
          Employees From Leading Organizations Trust <b>IIMT</b> For Lifelong
          Learning
        </h2>
        <hr className="m-10 text-[#283956]/30" />
        <div className="relative  overflow-hidden w-full h-full ">
          <img
            src={brandNames}
            alt=""
            className="w-full mx-20 absolute top-0 -left-20"
          />
        </div>
      </section>
      <section className="flex flex-col mx-10 my-10 h-[60vh]">
        <h2 className="text-2xl text-[#283956]">
          Advance Your Career With A Flexible, UGC-Entitled Online BCA Program
        </h2>
        <p className="text-sm text-[#666] mt-3">
          Our 3-year, 6-semester Online BCA program is designed for aspiring IT
          professionals, tech enthusiasts, and recent school graduates who want
          to build a strong foundation in computer applications while balancing
          their personal and professional commitments. With in-demand
          specializations such as Web Development, Data Science, Artificial
          Intelligence, Cloud Computing, Cyber Security, and Software
          Engineering, this Online BCA from IIMT offers the flexibility to learn
          at your own pace from anywhere in the world. Delivered 100% online,
          the program includes interactive live sessions, real-world projects,
          coding practice, and virtual internships to ensure a hands-on learning
          experience. Guided by experienced faculty and industry experts, you
          will develop essential skills in programming, database management,
          software development, and problem-solving. Whether you’re aiming to
          start your IT career, upskill for better opportunities, or prepare for
          advanced studies like MCA or MBA, IIMT’s Online BCA equips you with
          the knowledge, skills, and network needed to succeed in today’s
          competitive tech-driven world — all without putting your life on hold.
        </p>
        <h3 className="flex justify-center text-[#283956] mt-20 font-medium ">
          For Admission Related Queries
        </h3>
        <a
          href=""
          className="cursor-pointer flex justify-center text-[#444] mt-2 items-center gap-2"
        >
          <MdMail className="text-black text-2xl" />
          iimtrohtak@gmail.com
        </a>
        <p className="text-[#666] flex justify-center mt-10">
          © 2025 IIMT Rohtak - All Right Reserved.
        </p>
      </section>
    </div>
  );
};

export default Home;
