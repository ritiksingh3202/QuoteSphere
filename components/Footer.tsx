
export default function Footer() {
    return (
        <footer className="relative w-full h-[482px] text-white pt-50 overflow-hidden " style={{
            backgroundImage: "url('/assets/mountain.png')",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat"
        }}>

            {/* Footer Content */}
            <div className="justify-between max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-10">

                {/* Logo + Description */}

                <div>
                    <div className="flex items-center mb-2">
                        <img src="/assets/logo.png" alt="QuoteSphere" width={40} height={40} />
                        <span className="ml-2 font-bold text-xl">QuoteSphere</span>
                    </div>
                    <p className="text-gray-300 text-sm">
                        QuoteSphere offers a fast, reliable, and professional way to generate custom quotations. With smart templates, easy sharing, and real-time editing, it simplifies your workflow making quote creation efficient, accurate, and impressively client-ready every time.
                    </p>
                </div>

                {/* Important Links */}
                <div>
                    <h3 className="font-semibold mb-3">Important Links</h3>
                    <ul className="space-y-2 text-gray-300">
                        <li><a href="#" className="hover:text-white">Home</a></li>
                        <li><a href="#" className="hover:text-white">Blog</a></li>
                        <li><a href="#" className="hover:text-white">About Us</a></li>
                        <li><a href="#" className="hover:text-white">Contact Us</a></li>
                    </ul>
                </div>

                {/* Other Products */}
                <div>
                    <h3 className="font-semibold mb-3">Other Products</h3>
                    <ul className="space-y-2 text-gray-300">
                        <li><a href="#" className="hover:text-white">TechTimes.ai</a></li>
                        <li><a href="#" className="hover:text-white">TechTimes.co.in</a></li>
                        <li><a href="#" className="hover:text-white">Toolsbuzz.com</a></li>
                    </ul>
                </div>

                {/* Newsletter */}
                <div>
                    <h3 className="font-semibold mb-3">Never Miss an Update</h3>
                    <p className="text-gray-300 text-sm mb-4">
                        Join our newsletter for fresh insights, feature releases, and special offers just once a week.
                    </p>
                    <form className="flex border-2 rounded-md">
                        <input
                            type="email"
                            placeholder="Shoot an Email"
                            className="w-full rounded-l-lg px-4 py-2 text-gray-900 focus:outline-none"
                        />
                        <button className="bg-[#1a73e8] hover:bg-[#155ab6] px-4 rounded-r-md flex items-center justify-center transition-colors duration-300">
                            {/* <IoSend size={20} /> */}
                        </button>
                    </form>
                </div>
            </div>

            {/* Bottom Row */}
            <div className="max-w-6xl mx-auto mt-10 my-2 border-t border-gray-700 pt-4 flex flex-col md:flex-row justify-between text-gray-400 text-sm px-6">
                <span>All Rights Reserved</span>
                <div className="flex space-x-4 mt-2 md:mt-0">
                    <a href="#" className="hover:text-white">Disclaimer</a>
                    <a href="#" className="hover:text-white">Terms & Condition</a>
                    <a href="#" className="hover:text-white">Privacy Policy</a>
                </div>
            </div>

        </footer>
    );
}


