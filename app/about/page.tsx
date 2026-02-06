'use client'

import React, { useState, useEffect } from 'react';

const cards = [
    {
        iconImg: '/assets/icon_1_about.svg',
        title: 'Free First 10 Quotations',
        description:
            'We believe in earning your trust first. That’s why your first 10 professional-grade quotations are completely free no hidden charges, no credit card required.',
    },
    {
        iconImg: '/assets/icon_2_about.svg',
        title: 'Instant & Intuitive',
        description:
            'Our user-friendly platform is designed for speed and simplicity. Create and send a polished, branded quote in less than 2 minutes.',
    },
    {
        iconImg: '/assets/icon_3_about.svg',
        title: 'Fully Customizable Templates',
        description:
            'From freelancers to large businesses, our flexible templates let you customize layouts, currency, taxes, payment terms, and branding effortlessly.',
    },
    {
        iconImg: '/assets/icon_4_about.svg',
        title: 'Secure & Reliable',
        description:
            'Your data is encrypted and stored safely, with regular backups and industry-grade security standards.',
    },
    {
        iconImg: '/assets/icon_5_about.svg',
        title: 'Sharing & PDF Export',
        description:
            'Download, print, or share your quotations directly with clients all in one click.',
    },
];

const ServiceCard: React.FC<{ iconImg: string; title: string; description: string }> = ({
    iconImg,
    title,
    description,
}) => {
    return (
        <article className="w-full h-[280px] items-start bg-white rounded-xl p-5 flex flex-col gap-3 shadow-md hover:shadow-xl transition-all duration-300 ring-1 ring-gray-100">
            <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-[#F6F7FF]">
                <img src={iconImg} alt={title} className="w-7 h-7" />
            </div>
            <div>
                <h3 className="text-[#0C056D] font-semibold text-lg">{title}</h3>
                <p className="text-sm text-gray-900 mt-2">{description}</p>
            </div>
        </article>
    );
};

const otherProducts = [
    {
        iconImg: "/assets/ai_logo.png",
        title: "TechTimes.ai",
        button: "Read More"
    },
    {
        iconImg: "/assets/co_logo.png",
        title: "TechTimes.co.in",
        button: "Read More"
    },
    {
        iconImg: "/assets/tool_logo.png",
        title: "ToolsBuzz.com",
        button: "Read More"
    }
];

const ProductCard: React.FC<{ iconImg: string; title: string; button: string; isCenter?: boolean }> = ({
    iconImg,
    title,
    button,
    isCenter = false,
}) => {
    return (
        <article
            className={`
        flex flex-col items-center text-center bg-white rounded-xl transition-transform duration-300
        border border-black shadow-[0_0_5px_rgba(0,0,0,0.12)]
        ${isCenter ? 'sm:scale-90' : 'sm:scale-80'}
        w-[90vw] sm:w-56 md:w-64 lg:w-72
        max-w-[320px]
        p-3 sm:p-6
        h-auto sm:h-70
        hover:scale-100
      `}
        >
            <div className={`${isCenter ? 'w-24 h-24 sm:w-28 sm:h-28' : 'w-16 h-16 sm:w-20 sm:h-20'} flex items-center justify-center mb-3 sm:mb-4`}>
                <img src={iconImg} alt={title} className="max-w-full max-h-full object-contain" />
            </div>

            <h3 className="text-[#0C056D] font-semibold text-base sm:text-lg mb-2 sm:mb-3">{title}</h3>

            <button className="mt-auto text-[#0C056D] underline underline-offset-2">
                {button}
            </button>
        </article>
    )
}

const ProductsCarousel: React.FC<{ items: { iconImg: string; title: string; button: string }[] }> = ({ items }) => {
    const [centerIndex, setCenterIndex] = useState(0)
    const [visibleCount, setVisibleCount] = useState(3)

    useEffect(() => {
        const update = () => {
            setVisibleCount(window.innerWidth <= 640 ? 1 : 3)
        }
        update()
        window.addEventListener('resize', update)
        return () => window.removeEventListener('resize', update)
    }, [])

    const prev = () => setCenterIndex((p) => (p - 1 + items.length) % items.length)
    const next = () => setCenterIndex((p) => (p + 1) % items.length)

    const visibleIndices = (() => {
        if (visibleCount === 1) return [centerIndex]
        const left = (centerIndex - 1 + items.length) % items.length
        const right = (centerIndex + 1) % items.length
        return [left, centerIndex, right]
    })()

    return (
        <div className="w-full flex flex-col items-center">
            <div className="w-full flex items-center justify-between mb-4">
                <button
                    onClick={prev}
                    className="px-3 py-2 rounded-md bg-white border border-gray-200 shadow-sm hover:bg-gray-50"
                    aria-label="Previous"
                >
                    ‹
                </button>

                <div className="flex-1 mx-4 flex justify-center overflow-hidden">
                    <div className="flex gap-4 items-center">
                        {visibleIndices.map((idx, pos) => {
                            const item = items[idx]
                            const isCenter = visibleCount === 1 ? true : pos === 1
                            return <ProductCard key={idx} iconImg={item.iconImg} title={item.title} button={item.button} isCenter={isCenter} />
                        })}
                    </div>
                </div>

                <button
                    onClick={next}
                    className="px-3 py-2 rounded-md bg-white border border-gray-200 shadow-sm hover:bg-gray-50"
                    aria-label="Next"
                >
                    ›
                </button>
            </div>

            {/* small indicators */}
            <div className="flex gap-2 mt-2">
                {items.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setCenterIndex(i)}
                        className={`w-3 h-3 rounded-full ${i === centerIndex ? 'bg-[#0C056D]' : 'bg-gray-300'}`}
                        aria-label={`Go to ${i + 1}`}
                    />
                ))}
            </div>
        </div>
    )
}


export default function About() {
    return (
        <main className="flex flex-col justify-center mt-10 px-4 py-12">
            {/* Section 1 About + 4 Images */}
            <section className="w-full max-w-[1100px] bg-white rounded-2xl shadow-[0_4px_20px_-5px_rgba(0,0,0,0.08)] p-6 mx-auto">
                {/* Text + Main Image */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                    <div className="space-y-4">
                        <h1 className="text-3xl sm:text-4xl font-bold text-[#0C056D] leading-tight">
                            Discover Our Journey and <br /> what drives us
                        </h1>
                        <p className="text-gray-900 text-justify font-medium">
                            <b>At QuoteSphere</b>, we simplify the way businesses and professionals create accurate, well-formatted quotations.
                            Whether you're a freelancer, agency, service provider, or vendor, our platform helps you generate professional
                            quotations in just a few clicks saving you time, effort, and stress.
                        </p>
                    </div>

                    <div className="w-full">
                        <img
                            src="/assets/blog_1.png"
                            alt="QuoteSphere preview"
                            className="w-full h-[250px] sm:h-72 md:h-80 lg:h-[380px] object-cover rounded-xl"
                        />
                    </div>
                </div>

                {/* 3 Sub Images*/}
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <img
                        src="/assets/blog_2.png"
                        alt="feature 1"
                        className="w-full h-[200px] sm:h-[250px] object-cover rounded-md"
                    />
                    <img
                        src="/assets/blog_3.png"
                        alt="feature 2"
                        className="w-full h-[200px] sm:h-[250px] object-cover rounded-md"
                    />
                    <img
                        src="/assets/blog_4.png"
                        alt="feature 3"
                        className="w-full h-[200px] sm:h-[250px] object-cover rounded-md"
                    />
                </div>
            </section>

            {/* Section 2 — Cards */}
            <section className="mt-10 max-w-[1100px] w-full bg-white rounded-2xl shadow-[0_4px_20px_-5px_rgba(0,0,0,0.08)] p-6 mx-auto">
                <div className="flex flex-col justify-center items-center mb-10 space-y-4 text-center">
                    <h1 className="text-[#0C056D] text-4xl font-bold leading-tight">
                        What Makes us different?
                    </h1>
                    <p className="font-medium text-gray-700">
                        At QuotationSphere, we're not just another quoting tool — we're your smart <br />
                        quoting assistant. Here's how we stand out:
                    </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
                    {cards.map((card, idx) => (
                        <div key={idx} className="w-full max-w-[300px]">
                            <ServiceCard iconImg={card.iconImg} title={card.title} description={card.description} />
                        </div>
                    ))}
                </div>
            </section>
            {/* section-3 why */}
            <section className="w-full max-w-[1100px] mt-10 bg-white rounded-2xl shadow-[0_4px_20px_-5px_rgba(0,0,0,0.08)] p-6 mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                    <div className="order-2 md:order-1 flex items-center">
                        <img
                            src="/assets/contact_3.png"
                            alt="Why QuoteSphere"
                            className="w-full h-auto max-h-[360px] object-cover rounded-lg mx-auto"
                        />
                    </div>
                    <div className="order-2 md:order-1 flex flex-col gap-4 justify-center max-w-xl mx-auto">
                        <h1 className="text-3xl md:text-4xl font-bold text-[#0C056D]">
                            Why QuoteSphere?
                        </h1>

                        <ul className="space-y-3 list-disc list-inside text-justify text-gray-900 marker:text-black md:text-sm">
                            <li>
                                <b>First 10 Quotations Free</b> – Get started without any commitment. Explore our full feature set and see the value before paying a single rupee.
                            </li>
                            <li>
                                <b>User-Friendly Interface</b> – Generate and customize quotes in minutes with a clean, no-clutter dashboard.
                            </li>
                            <li>
                                <b>Custom Branding</b> – Add your logo, company details, and payment terms with ease.
                            </li>
                            <li>
                                <b>Smart Templates</b> – Choose from a variety of ready-made layouts suited for different services and business types.
                            </li>
                            <li>
                                <b>Cloud-Saved History</b> – Never lose a quote. Your past quotations are saved and accessible anytime.
                            </li>
                            <li>
                                <b>Instant PDF Export & Sharing</b> – Generate print-ready files or share directly with clients via link or email.
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* other products  */}
            <section className="w-full max-w-[1100px] mx-auto mt-20">
                <ProductsCarousel items={otherProducts} />
            </section>
        </main>
    );
}
