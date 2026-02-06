'use client'

export default function Blog() {
    return (
        <main className="max-w-6xl mx-auto px-6 py-12 mt-4">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Blog</h1>
            <p className="text-gray-600 mb-8">Welcome to the blog. Add posts in app/blog or fetch them from your CMS.</p>

            <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {/*Blog Hero Section*/}
                <article className="bg-white rounded-lg shadow p-5">
                    <h2 className="text-xl font-semibold mb-2">Sample Post</h2>
                    <p className="text-gray-600 text-sm">This is a placeholder post — replace with real content.</p>
                </article>
            </section>
            <section>
                {/*Cards*/}
            </section>
        </main>
    );
}