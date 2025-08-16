import React from "react";

const Location = () => {
  return (
    <div>
      <div className="max-w-2xl mx-auto mt-6 px-4">
        {" "}
        <h2 className="text-center font-bold text-[20px] m-5">
          Get in touch we us.
        </h2>
        <div className="flex flex-col items-center justify-center bg-gray-100 py-6 px-6 border border-gray-300 rounded-lg shadow-md">
          <form className="flex flex-col gap-5 w-full">
            {/* Full Name Field */}
            <div className="flex items-center gap-4 w-full">
              <label htmlFor="name" className="w-32 text-right font-medium">
                Full Name:
              </label>
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                className="flex-1 border border-gray-300 rounded px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>

            {/* Email Field */}
            <div className="flex items-center gap-4 w-full">
              <label htmlFor="email" className="w-32 text-right font-medium">
                Email:
              </label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                className="flex-1 border border-gray-300 rounded px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>

            {/* Submit Button */}
            <div className="flex justify-end">
              <input
                type="submit"
                value="Submit"
                className="bg-blue-500 text-white font-semibold px-6 py-2 rounded hover:bg-blue-600 transition-colors cursor-pointer"
              />
            </div>
          </form>
        </div>
      </div>

      <div className="flex justify-center mt-6 ">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7065.958010999153!2d85.30852979307986!3d27.687043755175733!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19b4ad7096dd%3A0x29fa3d73b99dcc97!2sKupondole%2C%20Lalitpur%2044600!5e0!3m2!1sen!2snp!4v1748857025802!5m2!1sen!2snp"
          width={1000}
          height={450}
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
};

export default Location;
