'use client'

export default function Contact() {
  return (
    <main className="w-full min-h-screen mt-7">
      {/* Full-width hero section */}
      <section className="w-screen relative left-1/2 -translate-x-1/2">
        <img
          src="/assets/contact_hero.png"
          alt="Contact hero"
          className="w-full h-[40vh] sm:h-[60vh] md:h-[80vh] object-cover"
        />
      </section>

      {/* Contact Form Section */}
      <section
        className="w-full px-4 sm:px-8 md:px-16 py-10 bg-cover bg-center rounded-2xl mt-10"
        style={{
          backgroundImage: "url('/assets/contact_form.png')",
        }}
      >
        <div className="max-w-2xlpx-[20px] mx-auto">
          <h2 className="text-[#0C056D] text-3xl sm:text-4xl font-bold text-center md:text-left">
            Get In Touch
          </h2>
          <p className="text-base sm:text-lg font-semibold mt-6 text-center md:text-left">
            We're here to answer any questions and explore how we can <br className="hidden sm:block" />
            collaborate.
          </p>

          {/* Form */}
          <form className="mt-8 flex flex-col gap-4">
            <div>
              <h4 className="font-semibold text-sm sm:text-base">Name</h4>
              <input
                type="text"
                placeholder="Enter your name"
                className="mt-2.5 w-full max-w-md h-10 border rounded-md px-3"
              />
            </div>

            <div>
              <h4 className="font-semibold text-sm sm:text-base">Email</h4>
              <input
                type="email"
                placeholder="Enter your email"
                className="mt-2.5 w-full max-w-md h-10 border rounded-md px-3"
              />
            </div>

            <div>
              <h4 className="font-semibold text-sm sm:text-base">Subject</h4>
              <input
                type="text"
                placeholder="Enter the subject"
                className="mt-2.5 w-full max-w-md h-10 border rounded-md px-3"
              />
            </div>

            <div>
              <h4 className="font-semibold text-sm sm:text-base">Message</h4>
              <textarea
                placeholder="Write your message..."
                className="mt-2.5 w-full max-w-md h-28 border rounded-md px-3 py-2 resize-none"
              />
            </div>

            <button
              type="submit"
              className="mt-4 w-32 h-10 bg-[#0c056d] text-white rounded-lg font-semibold text-base hover:bg-[#1a0fb8] transition-all duration-300"
            >
              Submit
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}
