'use client';

import Navigation from '../components/Navigation';
import SignupMenu from '../components/SignupMenu';

export default function Ideas() {
  const ideas = [
    {
      id: 1,
      title: 'AI Personal Finance Coach',
      founder: 'Alex Kumar',
      description: 'An AI-powered chatbot that helps users manage finances and investments',
      stage: 'Idea',
      votes: 342,
      comments: 28,
    },
    {
      id: 2,
      title: 'Virtual Office Spaces',
      founder: 'Maria Rodriguez',
      description: 'Metaverse-based virtual offices for remote teams',
      stage: 'Idea',
      votes: 215,
      comments: 16,
    },
    {
      id: 3,
      title: 'Green Delivery Network',
      founder: 'Tom Wilson',
      description: 'Electric vehicle delivery system for local communities',
      stage: 'Early Stage',
      votes: 489,
      comments: 45,
    },
    {
      id: 4,
      title: 'Mental Health Support Platform',
      founder: 'Dr. Sarah Kim',
      description: 'Peer support network connecting users with similar challenges',
      stage: 'Idea',
      votes: 567,
      comments: 62,
    },
    {
      id: 5,
      title: 'Skill Marketplace for Teens',
      founder: 'James Chen',
      description: 'Platform for teenagers to monetize their skills and talents',
      stage: 'Early Stage',
      votes: 298,
      comments: 34,
    },
    {
      id: 6,
      title: 'Smart City Infrastructure',
      founder: 'Prof. Lisa Anderson',
      description: 'IoT sensors for optimizing city infrastructure and utilities',
      stage: 'Research',
      votes: 156,
      comments: 12,
    },
  ];

  return (
    <>
      <Navigation />
      <SignupMenu />
      <main className="ml-64">
        {/* Header */}
        <section className="bg-gradient-to-r from-pink-600 to-pink-800 text-white py-12 px-12">
          <h1 className="text-4xl font-bold mb-2">Startup Ideas</h1>
          <p className="text-pink-100">Vote, discuss, and collaborate on the best startup ideas from our community</p>
        </section>

        {/* Ideas Grid */}
        <section className="py-16 px-12">
          <div className="space-y-6">
            {ideas.map((idea) => (
              <div key={idea.id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">{idea.title}</h3>
                    <p className="text-gray-600 mb-3">{idea.description}</p>
                    <p className="text-gray-500 font-semibold">By {idea.founder}</p>
                  </div>
                  <span className="bg-purple-100 text-purple-800 text-sm font-semibold px-4 py-2 rounded-full whitespace-nowrap ml-4">
                    {idea.stage}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex gap-6">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">👍</span>
                      <span className="font-semibold text-gray-700">{idea.votes} votes</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">💬</span>
                      <span className="font-semibold text-gray-700">{idea.comments} comments</span>
                    </div>
                  </div>
                  <button className="bg-pink-600 hover:bg-pink-700 text-white font-semibold py-2 px-6 rounded-lg transition">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Submit Idea CTA */}
        <section className="bg-gray-100 py-16 px-12">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Have Your Own Startup Idea?</h2>
            <p className="text-gray-600 mb-8 text-lg">Share it with our community and get feedback from experienced founders</p>
            <button className="bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 px-10 rounded-lg transition">
              Submit Your Idea
            </button>
          </div>
        </section>
      </main>
    </>
  );
}
