// components/Footer.tsx
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#333333] pt-16 md:pt-28 pb-16 md:pb-32 text-[#999999] font-bold font-karla px-6 md:px-24">
      {/* Main Content */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_1fr_2fr] gap-12">
        
        {/* About Us */}
        <div>
          <h3 className="text-white font-bold font-bebas tracking-wider text-xl mb-4">ABOUT US</h3>
          <p className="text-sm leading-relaxed ">
            The African Center for Islamic Culture is a legally registered,
            non-governmental, non-profit, and non-political organization founded
            on April 26, 2018 to promote relief services, cultural awareness,
            and sustainable development.
          </p>
        </div>

        {/* Features */}
        <div>
          <h3 className="text-white font-bold font-bebas tracking-wider text-xl mb-4">EXPLORE</h3>
          <ul className="space-y-2">
            <li><a href="#mission" className="hover:text-white">Mission &amp; Vision</a></li>
            <li><a href="#values" className="hover:text-white">Core Values</a></li>
            <li><a href="#programs" className="hover:text-white">Programs</a></li>
            <li><a href="#governance" className="hover:text-white">Governance</a></li>
            <li><a href="#contact" className="hover:text-white">Contact Us</a></li>
          </ul>
        </div>
<div className="md:pr-32">

        {/* Accountability */}
        <div>
          <h3 className="text-white font-bold font-bebas tracking-wider text-xl mb-4">ACCOUNTABILITY</h3>
          <p className="text-sm leading-relaxed mb-6">
            Financed through donations, grants, and endowments, our financial
            records are audited annually and all resources are dedicated solely
            to our mission and programs.
          </p>

          {/* Newsletter */}
          <h3 className="text-white font-bold font-bebas tracking-wider text-xl mb-3">
            SUBSCRIBE TO NEWSLETTER
          </h3>
          <form className="flex">
            <input
              type="email"
              placeholder="Enter Email"
              className="px-4 py-2 bg-white  rounded-l-md focus:outline-none w-full"
            />
            <button
              type="submit"
              className="bg-[#237338] hover:bg-[#237338]/90 text-white px-5 rounded-r-md"
              >
              Subscribe
            </button>
          </form>
        </div>

        {/* Follow Us */}
        <div className="pt-8">
          <h3 className="text-white font-bebas font-bold tracking-widest mb-4">FOLLOW US</h3>
          <div className="flex space-x-4 text-gray-400 text-lg">
            <a href="#" className="hover:text-white"><FaFacebookF /></a>
            <a href="#" className="hover:text-white"><FaTwitter /></a>
            <a href="#" className="hover:text-white"><FaInstagram /></a>
            <a href="#" className="hover:text-white"><FaLinkedinIn /></a>
          </div>
        </div>
      </div>

              </div>
      {/* Divider */}
      <div className="border-t border-[#999999] pt-12 mt-12 font-medium text-[#707070]  text-center ">
        Copyright ©{new Date().getFullYear()} All rights reserved | <a href="#" className="text-[#999999] hover:text-white">African Center for Islamic Culture</a>
      </div>
    </footer>
  );
}
