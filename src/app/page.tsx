"use client";
import Image from "next/image";
import { useState } from "react";
import { BiSolidQuoteAltLeft, BiSolidQuoteAltRight } from "react-icons/bi";
import { FaFacebookF, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import AboutHistorySection from "./_components/AboutHistorySection";
import BackgroundImg from "./_components/BackgroundImg";
import CharityServices from "./_components/CharityServices";
import ContactSection from "./_components/ContactSection";
import CoreValuesSection from "./_components/CoreValuesSection";
import DiscoverSection from "./_components/DiscoverSection";
import Footer from "./_components/Footer";
import GallerySection from "./_components/GallerySection";
import GovernanceSection from "./_components/GovernanceSection";
import InfoCard from "./_components/InfoCard";
import MissionInfo from "./_components/MissionInfo";
import MissionVideoPlayer from "./_components/MissionVideoPlayer";
import Navbar from "./_components/Navbar";
import ProjectsSection from "./_components/ProjectsSection";
import Slider from "./_components/SliderComponent";

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main
  className="font-sans bg-cover bg-center  bg-no-repeat h-screen w-full "
  style={{
    backgroundImage: `url(/imgs/child-5.jpg)`,
    backgroundAttachment: "fixed"
  }}
>
    <BackgroundImg/>
      {/* Navbar */}
      {/* <nav className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
        <div className="max-w-7xl mx-auto px-12 py-10 flex justify-between items-center">
          <h1 className="text-3xl tracking-tighter font-amatic font-bold text-[#237338] uppercase">Center for Islam and culture</h1>
          <div className="md:hidden">
            <button onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
          <ul className="hidden md:flex space-x-6 font-medium">
            <li><a href="#" className="hover:text-[#237338]">Home</a></li>
            <li><a href="#mission" className="hover:text-[#237338]">Mission</a></li>
            <li><a href="#leadership" className="hover:text-[#237338]">Leadership</a></li>
            <li><a href="#blog" className="hover:text-[#237338]">Blog</a></li>
            <li><a href="#contact" className="hover:text-[#237338]">Contact</a></li>
          </ul>
        </div>
        {menuOpen && (
          <ul className="md:hidden bg-white px-4 pb-4 space-y-2">
            <li><a href="#">Home</a></li>
            <li><a href="#mission">Mission</a></li>
            <li><a href="#leadership">Leadership</a></li>
            <li><a href="#blog">Blog</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        )}
      </nav> */}

      {/* Hero Section */}
      {/* <section className="pt-28 bg-orange-100 text-center md:text-left ">
        <div className="bg-[url(/imgs/child-5.jpg)] bg-cover bg-center h-dvh flex flex-col justify-center items-center text-white">

        <div className="md:grid grid-cols-2 w-full h-full  px-8">
          <div className=" self-center">

          <h2 className="text-4xl md:text-7xl font-bold text-[#237338] font-archivo mb-2">Education</h2>
          <p className="text-2xl font-semibold font-caveat">for Brighter Future</p>
          </div>
          <div >

          </div>
          
        </div>
        </div>
      </section> */}
      <Navbar/>

      <Slider/>
      {/* Infocard section */}
      <div className="grid grid-cols-1 md:grid-cols-3 justify-center  ">
            <InfoCard
              title="Feed the Hungry"
              desc="Providing nutritious Ramadan Iftar meals and Zakat al-Fitr food parcels to families, elders, and vulnerable communities."
              style=" bg-[#AB274F]"
            />
            <InfoCard
              title="Rescue an Orphan"
              desc="Supporting orphaned and disadvantaged children with compassionate care, essential supplies, and community protection."
              style="bg-[#3D2B1F]"
            />
            <InfoCard
              title="Free Education"
              desc="Empowering students with classroom desks, textbooks, and cultural outreach to build brighter futures."
              style=" bg-[#5B3256] "
            />
            
          </div>
          

      <AboutHistorySection />

      {/* Mission Section */}
      <section id="mission" className="pt-16 md:pt-32 bg-[#EFDECD] text-center">
        <div className="grid grid-cols-1 md:grid-cols-2 mx-4 md:mx-10 gap-8 md:gap-0">

        <div className="px-2 md:px-8">
          <MissionVideoPlayer />
        </div>
        <div className="pt-4 md:pt-16 px-2 md:px-12 text-left">

        <h2 className="text-4xl md:text-7xl font-bold mb-4 font-bebas">OUR MISSION &amp; VISION</h2>
        <p className="text-gray-700 leading-7 mb-4">
          To serve and provide for the vulnerable and needy within our communities through impactful, compassionate, and sustainable initiatives, and to expand our reach to a national and global scale, bringing relief, hope, and positive change to humanity through Islamic and cultural values.
        </p>
        <p className="text-sm text-gray-600 leading-6">
          Legally registered, non-governmental, non-profit, and non-political organization adopted April 26, 2018.
        </p>
        
        
        </div>
        <div className="md:col-span-2 block w-full pb-12 pt-6 md:pt-12  ">

        <div className="grid  grid-cols-2 sm:grid-cols-4 gap-4 text-xl font-bold">
          
          <MissionInfo digit={15} desc="Years of service"/>
          <MissionInfo digit={392} desc="Volunteers"/>
          <MissionInfo digit={3298} desc="Children helped"/>
          <MissionInfo digit={1212} desc="Schools built"/>
          
        </div>
        </div>
        </div>
        
      </section>

      {/* Core Values */}
      <CoreValuesSection />

      {/* Discover Section */}
      <DiscoverSection/>
      {/* Donation Prompt */}
      <section className="py-16 md:py-12 px-4 bg-[#237338] flex items-center justify-center md:h-96 text-white text-center">
        <div className="grid grid-cols-1">

        <h3 className="text-2xl md:text-3xl px-4 md:px-32 font-anton font-bold">Make A Donation Now! <br /> You May Change Lives Forever</h3>
        <button className="mt-4 bg-white text-[#237338] font-bold px-6 mx-8 border rounded-sm border-gray-200 py-5 shadow">Donate Now</button>
        </div>
      </section>
      <section className="bg-white min-h-dvh md:h-dvh">
        <CharityServices/>

      </section>

      {/* Projects Showcase */}
      <ProjectsSection />

      {/* Leadership Section */}
      <section id="leadership" className="py-16 px-4 md:px-0 bg-white text-center">
        <h2 className="text-4xl md:text-6xl font-bebas font-bold mb-5">OUR LEADERSHIP</h2>
        <p className="mb-12 text-stone-700 max-w-2xl mx-auto ">Guided by our Board of Trustees, Executive Council, General Assembly, and Advisory Board to uphold transparency, accountability, and community impact.</p>
        <div className="grid sm:grid-cols-3 gap-6 max-w-5xl mx-auto ">
          {[1, 2, 3].map((id) => (
            <div key={id} className="p-4 flex flex-col justify-center items-center bg-white border border-gray-200 pt-5 rounded-lg">
              <div className="size-24 relative rounded-full overflow-hidden mb-10">

              <Image src="/imgs/prof-2.jpg" alt="Leader" fill  className="object-cover" />
              </div>
              <h4 className="mt-4 font-bold">John Doe</h4>
              <p className="text-xs font-bold font-karla text-gray-600 uppercase">Executive Director</p>
              <p className=" px-4 text-sm leading-5 mt-3 mb-4 font-karla">Lorem ipsum dolor sit amet consectetur adipisicing elit. Est, ex voluptatum repudiandae recusandae unde rem? Repellat, neque sapiente. Vitae asperiores ducimus quas delectus molestiae?</p>
              <div className="flex justify-center gap-3 mt-2 text-[#237338]">
                <FaFacebookF /><FaTwitter /><FaLinkedinIn />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 pb-24 px-6 bg-orange-200/70 text-center">
        <h2 className="text-5xl tracking-wide font-bebas font-bold mb-10">TESTIMONIALS</h2>
        <div className="grid sm:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {[
            {
              quote:
                "I would like to thank our community, elders, youth, brothers, and sisters for the beautiful effort you have made to make sure our Ramadan programs were very successful.",
              name: "Dr. Saeed Uthman Tahir",
              role: "Imam, Masjid Al-Salam (Los Angeles)",
              image: "/imgs/assets/comm-16.jpg",
            },
            {
              quote:
                "The new wooden desks and textbooks have transformed our classrooms. Our students now have proper seating and renewed excitement to learn every day.",
              name: "Partner School Administration",
              role: "Education & Desk Initiative",
              image: "/imgs/assets/school-105.jpg",
            },
            {
              quote:
                "Through the Community Iftar and Eid Rice distributions, families and elders in our neighborhood felt remembered, supported, and included in the celebrations.",
              name: "Community Elder",
              role: "Ramadan & Eid Relief Program",
              image: "/imgs/assets/food-8.jpg",
            },
          ].map((item) => (
            <div
              key={item.name}
              className="bg-white relative flex flex-col justify-between items-center p-8 h-full rounded-lg shadow"
            >
              <BiSolidQuoteAltLeft className="size-9 text-[#237338] absolute left-3 top-2" />
              <BiSolidQuoteAltRight className="size-9 text-[#237338] absolute right-3 bottom-2" />
              <p className="text-base px-3 pt-4 text-gray-600 leading-relaxed">
                {item.quote}
              </p>
              <div className="flex flex-col items-center justify-center mt-6">
                <div className="size-16 relative rounded-full overflow-hidden mb-2">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h4 className="text-center font-bold text-black">{item.name}</h4>
                <p className="text-xs text-gray-500">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Governance & Accountability */}
      <GovernanceSection />

      {/* Gallery Section */}
      <GallerySection/>
      
      {/* Contact Form */}
      <ContactSection />

      {/* Footer */}
      <Footer/>
    </main>
  );
}
