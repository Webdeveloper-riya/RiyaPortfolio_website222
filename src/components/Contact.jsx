

// responsive code
import React, { useRef, useState } from "react";
import { FaEnvelope, FaMapMarkedAlt, FaPhone } from "react-icons/fa";
import emailjs from "emailjs-com";

const Contact = () => {
  const form = useRef();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        "service_f545gvj",   // Replace with your EmailJS service ID
        "template_vwygo37",  // Replace with your EmailJS template ID
        form.current,
        "y0ZXtX8HByP9DBjaj"    // Replace with your EmailJS public key
      )
      .then(
        () => {
          setMessage("✅ Message sent successfully!");
          setLoading(false);
          e.target.reset();
        },
        (error) => {
          setMessage("❌ Failed to send. Please try again later.");
          setLoading(false);
        }
      );
  };

  return (
    <div className="bg-black text-white py-20" id="contact">
      <div className="container mx-auto px-6 md:px-16 lg:px-24">
        <h2 className="text-4xl font-bold text-center mb-12">Contact Me</h2>

        <div className="flex flex-col md:flex-row items-center md:space-x-12">
          {/* Left Section */}
          <div className="flex-1 mb-10 md:mb-0">
            <h3 className="text-3xl font-bold bg-gradient-to-r from-[#a259ff] via-[#f86cf8] to-[#ff8d6c] bg-clip-text text-transparent mb-4">
              Let's Talk
            </h3>
            <p>
              I'm open to full-time job opportunities where I can learn, grow,
              and contribute as a Full-Stack Developer.
            </p>

            <div className="mb-4 mt-8">
              <FaEnvelope className="inline-block text-[#f86cf8] mr-2" />
              <a
                href="mailto:riyapuse9@gmail.com"
                className="hover:underline break-all"
              >
                riyapuse9@gmail.com
              </a>
            </div>
            <div className="mb-4">
              <FaPhone className="inline-block text-[#f86cf8] mr-2" />
              <span>+91 9876543210</span>
            </div>
            <div className="mb-4">
              <FaMapMarkedAlt className="inline-block text-[#f86cf8] mr-2" />
              <span>Bhopal, Madhya Pradesh</span>
            </div>
          </div>

          {/* Right Section (Form) */}
          <div className="flex-1 w-full">
            <form ref={form} onSubmit={sendEmail} className="space-y-4">
              <div>
                <label htmlFor="name" className="block mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  name="user_name"
                  required
                  className="w-full p-2 rounded bg-gray-800 border border-gray-600 focus:outline-none focus:border-green-400"
                  placeholder="Enter Your Name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="user_email"
                  required
                  className="w-full p-2 rounded bg-gray-800 border border-gray-600 focus:outline-none focus:border-green-400"
                  placeholder="Enter Your Email"
                />
              </div>

              <div>
                <label htmlFor="message" className="block mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  rows="5"
                  required
                  className="w-full p-2 rounded bg-gray-800 border border-gray-600 focus:outline-none focus:border-green-400"
                  placeholder="Enter Your Message"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full md:w-auto bg-gradient-to-r from-[#a259ff] via-[#f86cf8] to-[#ff8d6c] hover:opacity-90 text-white transform transition-transform duration-300 hover:scale-105 px-8 py-2 rounded-full"
              >
                {loading ? "Sending..." : "Send"}
              </button>
            </form>

            {/* Success/Failure Message */}
            {message && (
              <p className="mt-4 text-center text-sm text-green-400">
                {message}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
