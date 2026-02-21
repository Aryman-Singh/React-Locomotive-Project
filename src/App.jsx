import React, { useRef, useState, useEffect } from "react";
import Canvs from "./Canvs";
import data from "./data";
import LocomotiveScroll from "locomotive-scroll";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Circ, Expo } from "gsap/all";

const App = () => {
  const [ShowCanvas, setShowCanvas] = useState(false);
  const headingref = useRef(null);
  const growingSpan = useRef(null);

  const locomotiveScroll = new LocomotiveScroll();

  useEffect(() => {
    const handleClick = (e) => {
      setShowCanvas((prevShowCanvas) => {
        if (!prevShowCanvas) {
          gsap.set(growingSpan.current, {
            top: e.clientY,
            left: e.clientX,
          });

          gsap.to("body", {
            color: "#000",
            backgroundColor: "#fd2c2a",
            duration: 1.2,
            ease: "power2.inOut",
          });

          gsap.to(growingSpan.current, {
            scale: 1000,
            duration: 2,
            ease: "power2.inOut",
            onComplete: () => {
              gsap.set(growingSpan.current, {
                scale: 0,
                clearProps: "all",
              });
            },
          });
        } else {
          gsap.to("body", {
            color: "#fff",
            backgroundColor: "#000",
            duration: 1.2,
            ease: "power2.inOut",
          });
        }

        return !prevShowCanvas;
      });
    };

    const headingElement = headingref.current;
    headingElement.addEventListener("click", handleClick);
    return () => headingElement.removeEventListener("click", handleClick);
  }, []);

  return (
    <>
      <span
        ref={growingSpan}
        className="growing rounded-full block fixed top-[-20px] left-[-20px] w-5 h-5"
      ></span>

      <div className="w-full h-screen relative font-[Helvetica Now Display]">
        {ShowCanvas &&
          data[0].map((canvasdets, index) => (
            <Canvs key={index} details={canvasdets} />
          ))}

        <div className="w-full relative z-[1] h-screen">
          <nav className="w-full p-8 flex justify-between z-50">
            <div className="brand text-2xl font-md cursor-pointer">
              Thirtysixstudios
            </div>

            <div className="links flex gap-10">
              {[
                { label: "What we do", id: "whatwedo" },
                { label: "Who we are", id: "whoweare" },
                { label: "How we give back", id: "howwegiveback" },
                { label: "Talk to us", id: "talktous" },
              ].map((link, index) => (
                <button
                  key={index}
                  onClick={() => {
                    const section = document.getElementById(link.id);
                    if (section) {
                      section.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="text-md hover:opacity-70 transition-opacity"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </nav>

          <div className="textcontainer px-[20%] w-full">
            <div className="text w-[60%]">
              <h3 className="text-3xl">
                At Thirtysixstudio, we build digital assets and immersive
                experiences for purposeful brands.
              </h3>
              <p className="text-md w-[80%] mt-10 font-normal">
                We're a boutique production studio focused on design, animation,
                and technology, constantly rethinking what digital craft can do
                for present-day ads and campaigns.
              </p>
              <p className="text-md w-[80%] mt-10 font-normal">Scroll down</p>
            </div>
          </div>

          <div className="w-full absolute bottom-10 left-0">
            <h1 ref={headingref} className="text-[13rem] font-normal">
              Thirtysixstudio
            </h1>
          </div>
        </div>
      </div>

      <div id="whatwedo" className="w-full h-screen relative z-50 mt-32 p-10">
        {ShowCanvas &&
          data[1].map((canvasdets, index) => (
            <Canvs key={index} details={canvasdets} />
          ))}
        <div className="relative z-[1]">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
            <div className="mb-12 md:mb-0 flex flex-col gap-6">
              <h1 className="text-2xl font-semibold tracking-widest">
                01 — WHAT WE DO
              </h1>
              
            </div>

            <div className="max-w-xl">
              <h1 className="text-3xl md:text-5xl font-medium mb-8 leading-snug">
                We aim to elevate digital production in the advertising space,
                bringing your ideas to life.
              </h1>
              <p className="mb-4 text-sm md:text-base leading-relaxed">
                As a contemporary studio, we use cutting-edge design practices
                and the latest technologies to deliver current digital work.
              </p>
              <p className="text-sm md:text-base leading-relaxed">
                Our commitment to innovation and simplicity, paired with our
                agile approach, ensures your journey with us is smooth and
                enjoyable from start to finish.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div id="whoweare" className="w-full h-screen relative z-50 mt-32 p-10">
        {ShowCanvas &&
          data[2].map((canvasdets, index) => (
            <Canvs key={index} details={canvasdets} />
          ))}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
          <div className="mb-12 md:mb-0 flex flex-col gap-6">
            <h1 className="text-2xl font-semibold tracking-widest">
              02 — WHO WE ARE
            </h1>
           
          </div>

          <div className="max-w-xl">
            <h1 className="text-3xl md:text-5xl font-medium mb-8 leading-snug">
              Our vision is to refine digital production while creating social
              impact and opportunity.
            </h1>
          </div>
        </div>
      </div>

      <div id="howwegiveback" className="w-full h-screen relative z-50 mt-32 p-10">
        {ShowCanvas &&
          data[3].map((canvasdets, index) => (
            <Canvs key={index} details={canvasdets} />
          ))}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
          <div className="mb-12 md:mb-0 flex flex-col gap-6">
            <h1 className="text-2xl font-semibold tracking-widest">
              03 — HOW WE GIVE BACK
            </h1>
            
          </div>

          <div className="max-w-xl space-y-4">
            <p className="text-xl md:text-2xl font-medium leading-snug">
              At Thirtysix Studio, we recognize that our industry can perpetuate
              harm. We believe we have to try and reverse some of these
              imbalances. That’s why we’re launching SS36, our local social
              sustainability hub.
            </p>
            <p className="leading-relaxed">
              Through SS36, we reinvest some of our revenue and expertise into
              the communities that shape the culture and trends our field so
              heavily relies on. Our main focus is on bridging gaps for those
              affected by systemic obstacles related to race, sexuality, wealth,
              and gender identity.
            </p>
          </div>
        </div>
      </div>

      <div id="talktous" className="w-full h-screen relative z-50 mt-32 p-10">
        {ShowCanvas &&
          data[4].map((canvasdets, index) => (
            <Canvs key={index} details={canvasdets} />
          ))}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
          <div className="mb-12 md:mb-0 flex flex-col gap-6">
            <h1 className="text-2xl font-semibold tracking-widest">
              04 — TALK TO US
            </h1>
            
          </div>

          <div className="max-w-xl space-y-6">
            <h2 className="text-2xl md:text-4xl font-medium leading-snug">
              TALENT
            </h2>

            <p className="leading-relaxed">
              Thirtysixstudio is seeking talented collaborators. If you are a
              multi-talented individual with exceptional communication skills,
              eager to elevate your digital craft together with us, we want to
              hear from you.
            </p>

            <p className="leading-relaxed">
              We specifically welcome progressive people who value high-quality
              work and workplace well-being equally. At Thirtysixstudio, we
              believe that one can only exist in the presence of the other.
            </p>
          </div>
        </div>
        <div className="fixed bottom-4 right-4 text-xs z-50 select-none">
    Made by Aryman
  </div>
      </div>
    </>
  );
};

export default App;
