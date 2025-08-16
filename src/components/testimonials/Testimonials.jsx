import React, { useRef } from "react";
import { GrFormNextLink } from "react-icons/gr";
import { IoMdArrowBack } from "react-icons/io";
import user_1 from "../../assets/user-1.jpg";
import user_2 from "../../assets/user_2.jpg";
import user_3 from "../../assets/user_3.avif";
import user_4 from "../../assets/user_4.jpg";
const Testimonials = () => {
  const slider = useRef();
  let translateX = 0;

  const handleSlideNext = () => {
    if (translateX > -50) {
      translateX -= 25;
      slider.current.style.transform = `translateX(${translateX}%)`;
    }
  };
  const handleSlidePrev = () => {
    if (translateX < 0) {
      translateX += 25;
      slider.current.style.transform = `translateX(${translateX}%)`;
    }
  };

  return (
    <div className="my-[80px] mx-auto py-[0px] px-[80px] relative ">
      <h1 className="text-center mt-6 text-[40px] text-bold">
        Testimonials Sections.
      </h1>
      <div
        className="absolute right-[35px] top-[40%] -translate-y-1/2 w-[50px] h-[50px] rounded-full bg-green-500 flex items-center justify-center cursor-pointer hover:bg-green-400"
        onClick={handleSlideNext}
      >
        <GrFormNextLink className="text-white text-[20px]" />
      </div>
      <div
        className="absolute left-[35px] top-[40%] -translate-y-1/2 w-[50px] h-[50px] rounded-full bg-green-500 flex items-center justify-center cursor-pointer hover:bg-green-400"
        onClick={handleSlidePrev}
      >
        {" "}
        <IoMdArrowBack className="text-white text-[20px]" />
      </div>

      {/* testimonial section cart */}
      <div className="overflow-x-hidden ">
        <ul className="flex w-[200%] transition-o.5s" ref={slider}>
          <li className="w-[50%] p-[20px]">
            <div className="shadow shadow-lg padding-[40px] rounded-lg ">
              <div className="flex gap-3 items-center mb-[20px] text-[15px]">
                <img
                  src={user_1}
                  alt=""
                  className="w-[85px] rounded-full ml-[10px] border border-black h-[85px] object-cover"
                />
                <div>
                  <h3> Ramesh Adhikari</h3>
                  <span>Software Engineer, Kathmandu</span>
                </div>
              </div>
              <p>
                "I’ve been ordering tech gadgets and home accessories from this
                platform for the past few months, and I must say, I’m highly
                impressed with the service and product quality. What really
                stands out is the smooth user experience and fast delivery —
                even here in Kathmandu! It’s not easy to find genuine products
                online in Nepal, but this site has earned my trust. Everything
                I’ve ordered so far has been exactly as described, and the
                packaging is also secure. Keep up the great work!"
              </p>
            </div>
          </li>
          <li className="w-[50%] p-[20px]">
            <div className="shadow shadow-lg padding-[40px] rounded-lg ">
              <div className="flex gap-3 items-center mb-[20px] text-[15px]">
                <img
                  src={user_2}
                  alt=""
                  className="w-[85px] rounded-full ml-[10px] border border-black h-[85px] object-cover"
                />
                <div>
                  <h3> Suman Shrestha</h3>
                  <span>Civil Engineer, Pokhara</span>
                </div>
              </div>
              <p>
                "As someone who prefers online shopping due to a busy work
                schedule, this eCommerce site has been a game changer. I
                recently ordered power tools and some office furniture — both
                arrived on time and in perfect condition. I really appreciate
                their quick and helpful customer support. The detailed product
                descriptions and real customer reviews helped me make informed
                decisions. Definitely recommending it to my friends and family!"
              </p>
            </div>
          </li>
          <li className="w-[50%] p-[20px]">
            <div className="shadow shadow-lg padding-[40px] rounded-lg ">
              <div className="flex gap-3 items-center mb-[20px] text-[15px]">
                <img
                  src={user_3}
                  alt=""
                  className="w-[85px] rounded-full ml-[10px] border border-black h-[85px] object-cover"
                />
                <div>
                  <h3> Anisha Thapa</h3>
                  <span>Lecturer, Biratnagar</span>
                </div>
              </div>
              <p>
                "I love shopping for lifestyle and kitchen products, and this
                platform offers an amazing collection at very reasonable prices.
                As a working woman, I don’t have much time to browse physical
                stores, so this website has been a lifesaver. The interface is
                clean, mobile-friendly, and it’s easy to track orders. My recent
                order — a set of ceramic cookware — was delivered earlier than
                expected and the quality exceeded my expectations. So happy with
                the overall experience!"
              </p>
            </div>
          </li>

          <li className="w-[50%] p-[20px]">
            <div className="shadow shadow-lg padding-[40px] rounded-lg ">
              <div className="flex gap-3 items-center mb-[20px] text-[15px]">
                <img
                  src={user_4}
                  alt=""
                  className="w-[85px] rounded-full ml-[10px] border border-black h-[85px] object-cover"
                />
                <div>
                  <h3> Binod Karki</h3>
                  <span> Entrepreneur, Lalitpur</span>
                </div>
              </div>
              <p>
                "I run a small business, so I often need office supplies and
                bulk items. This eCommerce site not only provides variety but
                also great value for money. I’ve ordered items ranging from
                stationery to electronics and haven’t faced a single issue. The
                loyalty points system and occasional discounts are also a big
                plus! It’s great to finally have a reliable online shopping
                solution tailored to the Nepali market. Looking forward to more
                features in the future."
              </p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Testimonials;
