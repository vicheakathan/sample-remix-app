

export default function About() {
    return (
        <div className="bg-gray-100 min-h-screen">
            {/* Hero Section */}
            <section className="shadow-md">
                <div className="container mx-auto px-4 py-16 md:py-24 text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
                        About Our Company
                    </h1>
                    <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
                        We are dedicated to building innovative solutions that solve real-world problems. Our mission is to empower businesses and individuals through technology.
                    </p>
                </div>
            </section>


            {/* Team Section */}
            <section className="bg-white py-16">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">
                        Meet the Team
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* Team Member 1 */}
                        <div className="p-6 rounded-lg shadow-md bg-gray-50">
                            <img
                                src="https://via.placeholder.com/150"
                                alt="John Doe"
                                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                            />
                            <h3 className="text-xl font-semibold text-gray-900">
                                John Doe
                            </h3>
                            <p className="text-sm text-indigo-600 mb-2">
                                CEO
                            </p>
                            <p className="text-gray-600 text-sm">
                                Passionate about technology and innovation.
                            </p>
                        </div>
                        {/* Team Member 2 */}
                        <div className="p-6 rounded-lg shadow-md bg-gray-50">
                            <img
                                src="https://via.placeholder.com/150"
                                alt="Jane Smith"
                                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                            />
                            <h3 className="text-xl font-semibold text-gray-900">
                                Jane Smith
                            </h3>
                            <p className="text-sm text-indigo-600 mb-2">
                                Lead Developer
                            </p>
                            <p className="text-gray-600 text-sm">
                                Expert in web development and software architecture.
                            </p>
                        </div>
                        {/* Team Member 3 */}
                        <div className="p-6 rounded-lg shadow-md bg-gray-50">
                            <img
                                src="https://via.placeholder.com/150"
                                alt="Alice Johnson"
                                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                            />
                            <h3 className="text-xl font-semibold text-gray-900">
                                Alice Johnson
                            </h3>
                            <p className="text-sm text-indigo-600 mb-2">
                                Head of Marketing
                            </p>
                            <p className="text-gray-600 text-sm">
                                Dedicated to building strong client relationships.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="container mx-auto px-4 py-16 text-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    Ready to Work with Us?
                </h2>
                <p className="text-gray-700 mb-6">
                    Get in touch to learn how we can help your business thrive.
                </p>
                <a
                    href="/contact"
                    className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors duration-300"
                >
                    Contact Us
                </a>
            </section>
        </div>
    );
}