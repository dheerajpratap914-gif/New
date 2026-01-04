'use client';

import Navigation from './components/Navigation';
import SignupMenu from './components/SignupMenu';

export default function Home() {
  return (
    <>
      <Navigation />
      <SignupMenu />
      <main className="ml-64">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20 px-12">
          <div className="max-w-4xl">
            <h1 className="text-5xl font-bold mb-4">Build Your Startup Here</h1>
            <p className="text-xl text-blue-100 mb-8">
              Connect with co-founders, secure funding, find investors, and discover opportunities to grow your idea.
            </p>
            <div className="flex gap-4">
              <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-lg transition">
                Start Your Journey
              </button>
              <button className="bg-white text-blue-600 hover:bg-blue-50 font-bold py-3 px-8 rounded-lg transition">
                Learn More
              </button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 px-12">
          <h2 className="text-4xl font-bold mb-12 text-gray-800">What We Offer</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition">
              <div className="text-4xl mb-4">💡</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Share Ideas</h3>
              <p className="text-gray-600">Post your startup ideas and get feedback from experienced founders and investors.</p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition">
              <div className="text-4xl mb-4">💰</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Funding Opportunities</h3>
              <p className="text-gray-600">Connect with investors looking to fund the next big idea in tech and innovation.</p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition">
              <div className="text-4xl mb-4">👥</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Find Co-founders</h3>
              <p className="text-gray-600">Discover talented individuals to build your dream team and co-found your startup.</p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Showcase Projects</h3>
              <p className="text-gray-600">Display your projects and attract talent, partners, and investors to your venture.</p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition">
              <div className="text-4xl mb-4">📰</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Latest News</h3>
              <p className="text-gray-600">Stay updated with startup news, funding announcements, and industry trends.</p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition">
              <div className="text-4xl mb-4">🎓</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Student Opportunities</h3>
              <p className="text-gray-600">Find internships and job opportunities at exciting startups and established companies.</p>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-gray-100 py-16 px-12">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Ready to start something great?</h2>
            <p className="text-gray-600 mb-8 text-lg">Join thousands of founders, students, and investors on FounderHub.</p>
            <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-10 rounded-lg transition">
              Get Started Today
            </button>
          </div>
        </section>

        {/* Contact Section */}
        <section className="bg-white py-20 px-12">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-12">Get In Touch</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-6">Contact Information</h3>
                <div className="space-y-4">
                  <div>
                    <p className="font-semibold text-gray-700">Email</p>
                    <p className="text-gray-600">contact@founderhub.com</p>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-700">Phone</p>
                    <p className="text-gray-600">+1 (555) 123-4567</p>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-700">Address</p>
                    <p className="text-gray-600">123 Innovation Street<br />Silicon Valley, CA 94025</p>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-700">Social Media</p>
                    <div className="flex gap-4 mt-2">
                      <a href="#" className="text-blue-600 hover:text-blue-800">Twitter</a>
                      <a href="#" className="text-blue-600 hover:text-blue-800">LinkedIn</a>
                      <a href="#" className="text-blue-600 hover:text-blue-800">Instagram</a>
                    </div>
                  </div>
                </div>
              </div>

              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <textarea
                  placeholder="Your Message"
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                ></textarea>
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
