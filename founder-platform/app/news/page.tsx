'use client';

import Navigation from '../components/Navigation';
import SignupMenu from '../components/SignupMenu';

export default function News() {
  const newsArticles = [
    {
      id: 1,
      title: 'Record Funding: Tech Startups Raise $50B in Q4',
      date: 'January 3, 2024',
      author: 'Sarah Chen',
      category: 'Funding',
      image: '📈',
      excerpt: 'Despite market challenges, technology startups achieved record-breaking funding rounds in the final quarter.',
    },
    {
      id: 2,
      title: 'AI Revolution: How Startups are Disrupting Industries',
      date: 'January 2, 2024',
      author: 'Michael Torres',
      category: 'Technology',
      image: '🤖',
      excerpt: 'Artificial intelligence is reshaping how startups approach product development and customer engagement.',
    },
    {
      id: 3,
      title: 'Young Founder Stories: From Idea to IPO',
      date: 'December 31, 2023',
      author: 'Emma Wilson',
      category: 'Success Stories',
      image: '⭐',
      excerpt: 'Learn how these five entrepreneurs turned their startup ideas into billion-dollar companies.',
    },
    {
      id: 4,
      title: 'The Rise of Remote Work: Impact on Startup Culture',
      date: 'December 28, 2023',
      author: 'David Kim',
      category: 'Trends',
      image: '🌐',
      excerpt: 'How distributed teams are changing the way startups operate and scale in the digital age.',
    },
    {
      id: 5,
      title: 'Women in Tech: Closing the Funding Gap',
      date: 'December 25, 2023',
      author: 'Lisa Anderson',
      category: 'Diversity',
      image: '👩‍💼',
      excerpt: 'Female founders are making waves, but significant disparities in funding still exist across the industry.',
    },
    {
      id: 6,
      title: 'Startup Resources: Essential Tools for 2024',
      date: 'December 20, 2023',
      author: 'Robert Lee',
      category: 'Resources',
      image: '🛠️',
      excerpt: 'Discover the must-have tools and platforms that successful startups are using to scale faster.',
    },
  ];

  const categoryColors: { [key: string]: string } = {
    Funding: 'bg-green-100 text-green-800',
    Technology: 'bg-blue-100 text-blue-800',
    'Success Stories': 'bg-yellow-100 text-yellow-800',
    Trends: 'bg-purple-100 text-purple-800',
    Diversity: 'bg-pink-100 text-pink-800',
    Resources: 'bg-indigo-100 text-indigo-800',
  };

  return (
    <>
      <Navigation />
      <SignupMenu />
      <main className="ml-64">
        {/* Header */}
        <section className="bg-gradient-to-r from-orange-600 to-orange-800 text-white py-12 px-12">
          <h1 className="text-4xl font-bold mb-2">Latest News & Updates</h1>
          <p className="text-orange-100">Stay informed with the latest startup trends, funding news, and industry insights</p>
        </section>

        {/* News Articles */}
        <section className="py-16 px-12">
          <div className="space-y-8">
            {newsArticles.map((article) => (
              <article key={article.id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition overflow-hidden flex">
                <div className="w-48 h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-6xl flex-shrink-0">
                  {article.image}
                </div>
                <div className="flex-1 p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${categoryColors[article.category]}`}>
                        {article.category}
                      </span>
                      <span className="text-gray-500 text-sm">{article.date}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">{article.title}</h3>
                    <p className="text-gray-600 text-base mb-4">{article.excerpt}</p>
                    <p className="text-gray-500 text-sm">By {article.author}</p>
                  </div>
                  <button className="text-orange-600 hover:text-orange-700 font-semibold text-sm w-fit">
                    Read More →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="bg-gray-100 py-16 px-12">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Subscribe to Our Newsletter</h2>
            <p className="text-gray-600 mb-6 text-lg">Get the latest startup news delivered to your inbox weekly</p>
            <div className="flex gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <button className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-8 rounded-lg transition">
                Subscribe
              </button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
