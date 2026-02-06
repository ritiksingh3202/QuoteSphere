"use client";

import React, { useState, useEffect, useCallback, useRef } from 'react';

// Component 1 ServiceCard 
interface ServiceCardProps {
  iconSrc: string;
  title: string;
  description: string;
  color: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ iconSrc, title, description, color }) => {
  return (
    <div className="relative bg-white rounded-2xl shadow-lg p-6 w-full overflow-hidden hover:shadow-xl transition-all duration-300">
      {/* Colored icon block */}
      <div
        className={`absolute top-0 left-0 w-[90px] h-[60px] rounded-br-[13px] flex items-center justify-center`}
        style={{ backgroundColor: color }}
      >
        <img src={iconSrc} alt="icon" className="w-12 h-12" />
      </div>

      {/* Text content */}
      <div className="mt-16 text-center px-2">
        <h2 className="text-lg md:text-xl font-bold text-[#0C056D] mb-2">{title}</h2>
        <p className="text-gray-900 text-sm md:text-base leading-relaxed">{description}</p>
      </div>
    </div>
  );
};


//Component 2 StarRating (Required for Carousel)
const StarRating = ({ rating = 1 }) => {
  const stars = Array(1).fill(null).map((_, i) => (
    <img src="/assets/star.png" alt="" className=" w-auto h-auto" />
  ));
  return <div className="flex items-center space-x-0.5">{stars}</div>;
};

// Sub-Component 3


const carouselTestimonials = [
  { id: 1, name: "Rohan Mehra", quote: "Quick, simple and effective! I no longer worry about formatting or errors in my business quotes. Highly recommended!", image: "/assets/rohan.png", stars: 5 },
  { id: 2, name: "Ananya Sharma", quote: "This platform made quotation generation super easy. It saved me hours every week and looks professional. My clients love the clarity!", image: "/assets/ananya.png", stars: 5 },
  { id: 3, name: "Priya Desai", quote: "Great experience! The interface is smooth and user-friendly. It's a must-have tool for anyone handling multiple client proposals.", image: "/assets/priya.png", stars: 5 },
  { id: 4, name: "Vikram Singh", quote: "Efficient and reliable. The customization options are extensive, allowing us to perfectly tailor our proposals to each client.", image: "https://placehold.co/64x64/e6e6fa/333333?text=VS", stars: 4 },
  { id: 5, name: "Zara Khan", quote: "User-friendly interface and excellent customer support. Highly recommend this for streamlining your sales process.", image: "https://placehold.co/64x64/f5fffa/333333?text=ZK", stars: 5 },
];

const TestimonialCarouselComponent = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const carouselRef = useRef(null);

  const getCardMetrics = useCallback(() => {
    const width = window.innerWidth;
    let cardsVisibleAtOnce;

    if (width >= 1024) { // Desktop (lg)
      cardsVisibleAtOnce = 3;
    } else if (width >= 768) { // Tablet (md)
      cardsVisibleAtOnce = 2;
    } else { // Mobile (sm)
      cardsVisibleAtOnce = 1;
    }

    const maxScrollableIndex = carouselTestimonials.length - cardsVisibleAtOnce;
    const cardWidthUnit = 100 / cardsVisibleAtOnce;

    return { cardWidthUnit, maxScrollableIndex: Math.max(0, maxScrollableIndex), cardsVisibleAtOnce };
  }, []);

  const handleNext = () => {
    const { maxScrollableIndex } = getCardMetrics();
    setCurrentIndex(prevIndex => Math.min(prevIndex + 1, maxScrollableIndex));
  };

  const handlePrev = () => {
    setCurrentIndex(prevIndex => Math.max(prevIndex - 1, 0));
  };

  useEffect(() => {
    const handleResize = () => {
      const { maxScrollableIndex } = getCardMetrics();
      setCurrentIndex(prevIndex => Math.min(prevIndex, maxScrollableIndex));
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, [getCardMetrics]);


  const { cardWidthUnit, maxScrollableIndex, cardsVisibleAtOnce } = getCardMetrics();

  const translateX = `translateX(${currentIndex * cardWidthUnit * -1}%)`;

  const isPrevDisabled = currentIndex === 0;
  const isNextDisabled = currentIndex === maxScrollableIndex;

  const getCenterCardIndexRelativeToCurrentView = useCallback(() => {
    if (cardsVisibleAtOnce === 3) return 1;
    if (cardsVisibleAtOnce === 2) return 0;
    return 0;
  }, [cardsVisibleAtOnce]);

  const centerCardActualIndex = currentIndex + getCenterCardIndexRelativeToCurrentView();

  return (
    <section className="py-12 px-4 md:px-8 w-full max-w-6xl mx-auto">
      <h2 className="text-4xl font-extrabold text-center mb-10 text-gray-900 tracking-tight">
        What Our <span className='text-[#0C056D]'>Clients</span> Say!
      </h2>

      {/* Carousel Wrapper */}
      <div className="relative overflow-hidden">
        <div
          ref={carouselRef}
          id="testimonial-carousel"
          className="flex items-stretch transition-transform duration-500 ease-in-out py-8"
          style={{ transform: translateX }}
        >
          {carouselTestimonials.map((testimonial, index) => {
            const isCentered = index === centerCardActualIndex;

            let cardContainerClasses = "flex-shrink-0 p-2 md:p-4 transition-all duration-300 ease-in-out flex";
            let innerCardClasses = "bg-white rounded-2xl h-full flex flex-col items-center justify-between text-center p-6 md:p-8 transform transition-all duration-300";

            if (cardsVisibleAtOnce === 3) cardContainerClasses += " w-1/3";
            else if (cardsVisibleAtOnce === 2) cardContainerClasses += " w-1/2";
            else cardContainerClasses += " w-full";

            if (isCentered) {
              innerCardClasses += " scale-100 shadow-2xl z-20 mx-2"; // Centered: normal scale, strong shadow
            } else {
              innerCardClasses += " scale-90 shadow-lg z-10 opacity-80 mx-2"; // Side cards: smaller, lighter shadow, reduced opacity
            }

            innerCardClasses += " hover:scale-[0.97] hover:shadow-xl cursor-pointer";

            return (
              <div key={testimonial.id} className={cardContainerClasses}>
                {/* Testimonial Card */}
                <div className={innerCardClasses}>
                  {/* Client Image - Uses local path or placeholder */}
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover ring-2 ring-gray-100 shadow-md mb-4"
                    // Fallback for missing local assets
                    onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/64x64/cccccc/333333?text=${testimonial.name.split(' ').map(n => n[0]).join('')}` }}
                  />
                  {/* Client Name */}
                  <p className="font-semibold text-xl text-gray-900 mb-2">
                    {testimonial.name}
                  </p>

                  {/* Paragraph Testimonial */}
                  <p className="text-gray-700 italic mb-4 text-sm flex-grow">
                    "{testimonial.quote}"
                  </p>

                  {/* 5 Stars Div */}
                  <StarRating rating={testimonial.stars} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation Buttons (Left/Prev) */}
        <button
          onClick={handlePrev}
          disabled={isPrevDisabled}
          aria-label="Previous Testimonial"
          className={`absolute top-1/2 left-0 transform -translate-y-1/2 p-2 w-10 h-10 bg-white rounded-full shadow-md transition-all duration-300 focus:outline-none z-30 flex items-center justify-center -ml-5
                        ${isPrevDisabled ? 'opacity-40 cursor-not-allowed' : 'hover:bg-gray-100 hover:shadow-lg'}`}
        >
          {/* Left Arrow SVG */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2.5"
            stroke="currentColor"
            className="w-5 h-5 text-gray-800"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 19.5L8.25 12l7.5-7.5"
            />
          </svg>
        </button>

        {/* Navigation Buttons (Right/Next) */}
        <button
          onClick={handleNext}
          disabled={isNextDisabled}
          aria-label="Next Testimonial"
          className={`absolute top-1/2 right-0 transform -translate-y-1/2 p-2 w-10 h-10 bg-white rounded-full shadow-md transition-all duration-300 focus:outline-none z-30 flex items-center justify-center -mr-5
                        ${isNextDisabled ? 'opacity-40 cursor-not-allowed' : 'hover:bg-gray-100 hover:shadow-lg'}`}
        >
          {/* Right Arrow SVG */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2.5"
            stroke="currentColor"
            className="w-5 h-5 text-gray-800"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8.25 4.5l7.5 7.5-7.5 7.5"
            />
          </svg>
        </button>
      </div>
    </section>
  );
};


// --- Main App Component (formerly Home) ---
const App: React.FC = () => {
  const services = [
    {
      iconSrc: "/assets/mdi_instant-cash.svg",
      title: "Instant Quote Generation",
      description:
        "Get real-time, accurate quotations in just a few clicks. No delays, no confusion just fast, reliable results tailored to your needs.",
      color: "#EFC414",
    },
    {
      iconSrc: "/assets/typcn_edit.svg",
      title: "Customizable Templates",
      description:
        "Add your branding, adjust taxes, currency, and terms effortlessly. Every quote looks professional and matches your business style.",
      color: "#00FFEA",
    },
    {
      iconSrc: "/assets/jam_share.svg",
      title: "Easy Sharing & Tracking",
      description:
        "Download, email, or share your quote link instantly. Keep track of when it's viewed or accepted with built-in tracking.",
      color: "#FB6036",
    },
    {
      iconSrc: "/assets/mdi_secure.svg",
      title: "Secure & Professional",
      description:
        "Your data is encrypted and protected. Our platform ensures your quotes are not only precise but also safe and client-ready.",
      color: "#27247B",
    },
  ];

  const steps = [
    {
      number: 1,
      title: "Enter Client Details",
      desc: "Add basic information like client name, company, contact details, and project title to personalize the quote.",
    },
    {
      number: 2,
      title: "Add Services or Products",
      desc: "Choose from predefined items or enter your own. Include quantity, price, and description for each item.",
    },
    {
      number: 3,
      title: "Customize Your Quote",
      desc: "Adjust layout, currency, tax rates, terms & conditions, or add a company logo for a professional and branded look.",
    },
    {
      number: 4,
      title: "Generate & Share",
      desc: "Instantly create a downloadable PDF or share the quote via email or link ready for client approval.",
    },
  ];

  // NOTE: The testimonials array from the original Home component is removed 
  // because the TestimonialCarouselComponent uses its own detailed data structure (carouselTestimonials).

  return (
    <main className="w-full bg-white font-sans">
      {/* Hero Section */}
      <section className=" mt-4 w-full min-h-screen flex flex-col md:flex-row items-center justify-between py-6 px-6 md:px-10 max-w-7xl mx-auto gap-10">
        {/* Left - Text + Button */}
        <div className="flex-1 text-center md:text-left space-y-6 py-4">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            We Create <br /><span className="text-[#0c056d]">Solutions</span> for <br /> your business
          </h1>
          <p className="text-gray-900 text-medium text-justify md:text-lg leading-relaxed md:text-left">
            We combine expertise, speed, and innovation to deliver tailored solutions. Our
            user-friendly platform, responsive support, and commitment to quality ensure
            reliable, efficient, and satisfying results every time.
          </p>
          <button className="px-8 py-3 bg-[#0c056d] text-white rounded-lg font-semibold text-lg hover:bg-[#1a0fb8] transition-all duration-300">
            Get Started
          </button>
        </div>

        {/* Right - Image */}
        <div className="flex-1 flex justify-center md:justify-end">
          <img
            src="/assets/herosection.png"
            alt="Hero Illustration"
            className="w-full max-w-[500px] h-auto object-contain"
          />
        </div>
      </section>

      {/* Services Section */}
      <section className=" py-6 px-6 mt-2 bg-white">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900">
            We Provide the Best <span className="text-[#0c056d]">Services</span>
          </h1>
          <p className="text-gray-900 text-base md:text-lg">
            Accurate quotes at your fingertips. <br />
            Simplifying your search for the best deal.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 mt-12 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              iconSrc={service.iconSrc}
              title={service.title}
              description={service.description}
              color={service.color}
            />
          ))}
        </div>
      </section>

      {/* Quotations */}
      <section className="py-10 px-6 max-w-7xl mx-auto bg-white">
        <div>
          <h1 className="text-4xl font-bold text-center text-gray-900 mb-6">Create <span className='text-[#0C056D]'>Quotations</span> in a Moment</h1>
          <div>

          </div>
          {/* Quotation form */}
          <div>

          </div>
        </div>
      </section>

      {/* Solutions */}

      <section className="w-screen min-h-screen pl-6 relative left-1/2 -translate-x-1/2  bg-[#FFF6D9] overflow-hidden md:h-[480px] py-10">
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-start md:items-stretch gap-10">
          {/* Left Side (content) */}
          <div className="flex-1 relative z-10">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Simple <span className="text-[#0C056D]">Solutions</span>
            </h1>
            <p className="text-[20px] md:text-lg mb-6">
              We understand that no businesses are alike.<br />
              That's why we take the time to understand.
            </p>

            <div className="relative py-4">
              {steps.map((step, index) => (
                <div key={index} className="flex items-start relative py-0.5">
                  <div className="flex flex-col items-center mr-4">
                    <div className="bg-[#0c056D] text-white w-8 h-8 flex items-center justify-center rounded-full font-bold">
                      {step.number}
                    </div>
                    {index < steps.length - 1 && (
                      <div className="w-px h-24 sm:h-16 bg-[#0C056D]"></div>
                    )}
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-black">{step.title}</h4>
                    <p className="text-sm text-black">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side (image) */}
          <div className="w-full md:w-1/2 order-last md:order-0 mt-6 md:mt-0 relative flex-1 flex justify-center md:justify-end">
            <img
              src="/assets/simplesolutions.png"
              alt="Simple solutions illustration"
              className="w-full max-w-[480px] h-auto object-contain
                   md:max-w-[520px] md:absolute md:bottom-0 md:right-0"
            />
          </div>
        </div>
      </section>


      {/* Agency */}
      <section className="h-full flex flex-col md:flex-row justify-between py-10 px-10 md:px-10 max-w-full gap-64 bg-white">
        {/* left side */}
        <div className="flex-1 flex-row">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Our <span className="text-[#0C056D]">Agency</span></h1>
          <p className="text-justify text-[18px]">
            At <b>QuoteSphere</b>, we simplify the way businesses handle quotations and billing. Our platform is designed to help professionals generate accurate, customized quotes and invoices in minutes saving time, reducing errors, and improving client trust. <br />
            We combine modern technology with a deep understanding of business needs to deliver fast, reliable, and professional quoting solutions. Whether you're a freelancer, small business, or growing enterprise, our tools adapt to your workflow and help you close deals with confidence.
            <br /><b>Smart. Simple. Seamless. </b>That's how we power your business growth.
          </p>
          <button className="px-8 py-3 mt-4 bg-[#0c056d] text-white rounded-lg font-semibold text-lg hover:bg-[#1a0fb8] transition-all duration-300">Read More</button>
        </div>

        {/* Right side */}
        <div className="flex-1 flex">
          <img src="/assets/agency.png" alt="Agency illustration" />
        </div>
      </section>

      {/* Testimonials*/}

      <TestimonialCarouselComponent />
    </main>
  );
};

export default App;
