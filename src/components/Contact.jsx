const Contact = () => {
  return (
    <section id="contact" className="w-full bg-white py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Contact Us
          </h2>
          <p className="text-gray-600 mt-3">
            Get in touch with us for your next project
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* LEFT */}
          <div className="text-center lg:text-left">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Let’s Build Something Together
            </h3>

            <p className="text-gray-600 mb-6 max-w-md mx-auto lg:mx-0">
              Have a project in mind or need expert construction services?
              Reach out to us and our team will respond shortly.
            </p>

            <div className="space-y-3 text-gray-700">
              <p><strong>📍 Address:</strong> Greater Noida, Uttar Pradesh</p>
              <p><strong>📞 Phone:</strong> +91 9310022007</p>
              <p><strong>✉️ Email:</strong> contact@balajiconstruction.org</p>
            </div>
          </div>

          {/* RIGHT – FORM */}
          <div className="w-full max-w-md mx-auto">

            {/* 🔴 IMPORTANT CHANGES START HERE */}
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              className="space-y-5"
            >
              {/* REQUIRED hidden inputs */}
              <input type="hidden" name="form-name" value="contact" />
              <input type="hidden" name="bot-field" />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3
                             focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email" 
                  placeholder="Enter your email"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3
                             focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <textarea
                  rows="4"
                  name="message"
                  placeholder="Write your message..."
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3
                             focus:outline-none focus:ring-2 focus:ring-blue-500"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg
                           hover:bg-blue-700 transition font-medium"
              >
                Send Message
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
