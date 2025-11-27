"use client";
import Link from "next/link";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { useState } from "react";
// import TermsModal from "./Terms";
// import PrivacyModal from "./Privacy";
import { MdOutlineMailOutline } from "react-icons/md";

const Footer = () => {
  const [isTermsModalOpen, setIsTermsModalOpen] = useState(false);
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    setError("");
  };

  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubscribe = () => {
    if (!isValidEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    console.log("Subscribed with email:", email);
    setEmail("");
    setError("");
  };

  return (
    <>
      <footer className="relative bg-[#aec597] text-black  pt-12">
        <div className="mx-auto  justify-center text-center md:text-start items-center px-4 sm:px-6 md:pl-12 md:pr-3 py-6 sm:py-8 2xl:pl-[12vh] 2xl:py-[8vh]">
          <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3 md:gap-4 lg:gap-8">
            {/* About Sniffari Section */}
            <div className="order-1 md:order-1">
              <h4 className="text-lg sm:text-xl md:text-[1.6vw] font-medium font-stretch-expanded text-black mb-3 md:mb-4">
                About AgriDoctor
              </h4>
              <ul className="space-y-2 sm:space-y-3">
                <li>
                  <Link href="/aboutus">
                    <span className="underline text-sm sm:text-base md:text-[1.38vw] font-normal text-black hover:text-[#2BDF88] cursor-pointer">
                      About Us
                    </span>
                  </Link>
                </li>
                <li>
                  <Link href="/contact">
                    <span className="underline text-black text-sm sm:text-base md:text-[1.38vw] font-normal hover:text-[#2BDF88] cursor-pointer">
                      Contact Us
                    </span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Learn More Section */}
            <div className="order-2 md:order-2">
              <h4 className="text-lg sm:text-xl md:text-[1.6vw] font-medium text-black mb-3 md:mb-4">
                Learn more
              </h4>
              <ul className="space-y-2 sm:space-y-3">
                <li>
                  <Link href="/faqs">
                    <span className="underline text-black text-sm sm:text-base md:text-[1.38vw] font-normal hover:text-[#2BDF88] cursor-pointer">
                      FAQs
                    </span>
                  </Link>
                </li>
                <li>
                  <Link href="/blogs">
                    <span className="underline text-black text-sm sm:text-base md:text-[1.38vw] font-normal hover:text-[#2BDF88] cursor-pointer">
                      Blogs
                    </span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Newsletter Section */}
            <div className="order-3 md:order-3 md:mx-0 md:ml-[4vh] mx-auto justify-center text-center md:text-start items-end">
              <h4 className="text-lg sm:text-xl md:text-[1.6vw] font-medium text-black mb-3 md:mb-4">
                Stay in the Loop!
              </h4>
              <p className="text-black text-sm sm:text-base md:text-[1vw] font-normal leading-relaxed md:leading-[3.5vh] mb-4 2xl:pb-[1vw]">
                Sign up to get updates on upcoming playdates,{" "}
                <br className="hidden sm:block md:hidden" /> events, and
                exclusive offers
              </p>

              {/* Email Subscription Form */}
              <div className="mb-4 md:mb-0">
                <div className="flex flex-col sm:flex-row gap-3 xl:gap-[0.8vw] items-start sm:items-center">
                  <div className="flex flex-col w-full sm:w-[70%] md:w-[63%]">
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 xl:pl-[0.9vw] flex items-center pointer-events-none text-[#606060]">
                        <MdOutlineMailOutline className="text-lg sm:text-xl xl:text-[1.4vw]" />
                      </span>
                      <input
                        type="email"
                        placeholder="E-mail address"
                        value={email}
                        onChange={handleEmailChange}
                        className={`pl-9 sm:pl-10 xl:pl-[2.8vw] text-sm sm:text-base font-medium xl:text-[0.9vw] bg-white text-[#606060] border ${
                          error
                            ? "border-red-500 focus:outline-none focus:ring-2 focus:ring-white"
                            : "border-[#CBCBCB]"
                        } rounded-lg xl:rounded-[0.8vw] py-2.5 sm:py-3 xl:py-[0.68vw] px-3 w-full placeholder:text-[#606060] focus:outline-none focus:ring-2 focus:ring-green-300`}
                      />
                    </div>

                    {/* Error Message */}
                    <div className="h-[18px] mt-1">
                      {error && (
                        <p className="text-red-500 text-xs sm:text-sm">
                          {error}
                        </p>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={handleSubscribe}
                    className="bg-white cursor-pointer -mt-5 xl:-mt-[3.3vh] rounded-lg xl:rounded-[0.8vw] text-sm sm:text-base xl:text-[1vw] hover:bg-green-500 hover:text-white hover:border-none text-black border-black border font-semibold py-2.5 sm:py-3 px-6 sm:px-8 xl:py-[0.65vw] xl:px-[1vw] focus:outline-none focus:border-green-300 w-full sm:w-auto"
                  >
                    Subscribe
                  </button>
                </div>
              </div>

              {/* Social Media Icons */}
              <div className="flex justify-center md:justify-end items-center space-x-4 sm:space-x-6 md:space-x-[1.6vh] mt-4 md:mt-0 md:px-8 xl:px-[2.7vw] 2xl:px-[4vw]">
                <Link
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaInstagram className="text-4xl xl:text-[2.4vw] text-[#2BDF88] hover:text-pink-500 cursor-pointer transition-colors duration-200" />
                </Link>
                <Link
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaLinkedinIn className="text-4xl xl:text-[2.2vw] bg-[#2BDF88] text-white hover:bg-blue-600 rounded-md p-1 cursor-pointer transition-colors duration-200" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Section */}
        <div className="mt-6 sm:mt-8 bg-[#3d9970] h-auto sm:h-[70px] xl:h-[10vh] flex flex-col sm:flex-row items-center justify-center sm:justify-start text-center sm:text-left text-xs sm:text-sm md:text-[1.2vw] text-white py-4 sm:py-0">
          <div className="px-4 sm:px-8 md:px-16 space-y-2 sm:space-y-0">
            <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-2 sm:space-y-0 sm:space-x-1">
              <span>&copy; {new Date().getFullYear()} AgriDoctor.com</span>
              <span className="hidden sm:inline">|</span>
              <button
                onClick={() => setIsTermsModalOpen(true)}
                className="hover:underline cursor-pointer transition-all duration-200"
              >
                Terms and Conditions
              </button>
              <span className="hidden sm:inline">|</span>
              <button
                onClick={() => setIsPrivacyModalOpen(true)}
                className="hover:underline cursor-pointer transition-all duration-200"
              >
                Privacy Policy
              </button>
            </div>
          </div>
        </div>
      </footer>
{/* 
      <TermsModal
        isOpen={isTermsModalOpen}
        onClose={() => setIsTermsModalOpen(false)}
      />

      <PrivacyModal
        isOpen={isPrivacyModalOpen}
        onClose={() => setIsPrivacyModalOpen(false)}
      /> */}
    </>
  );
};

export default Footer;

