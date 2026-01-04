'use client';

import Navigation from '../components/Navigation';
import SignupMenu from '../components/SignupMenu';

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'AI-Powered Analytics Dashboard',
      founder: 'John Smith',
      description: 'Real-time analytics platform using machine learning',
      category: 'AI/ML',
      status: 'Series A',
      image: '📊',
    },
    {
      id: 2,
      title: 'Sustainable E-Commerce Platform',
      founder: 'Sarah Johnson',
      description: 'Eco-friendly marketplace connecting conscious consumers',
      category: 'E-Commerce',
      status: 'Seed',
      image: '🛍️',
    },
    {
      id: 3,
      title: 'HealthTech Mobile App',
      founder: 'Dr. Michael Chen',
      description: 'Telemedicine platform for remote patient care',
      category: 'HealthTech',
      status: 'Series B',
      image: '🏥',
    },
    {
      id: 4,
      title: 'Blockchain Supply Chain',
      founder: 'Emma Wilson',
      description: 'Transparent supply chain tracking with blockchain',
      category: 'Blockchain',
      status: 'Funded',
      image: '⛓️',
    },
    {
      id: 5,
      title: 'EdTech Learning Platform',
      founder: 'Robert Lee',
      description: 'Personalized learning powered by AI',
      category: 'EdTech',
      status: 'Seed',
      image: '📚',
    },
    {
      id: 6,
      title: 'FinTech Investment App',
      founder: 'Lisa Anderson',
      description: 'Democratizing investment opportunities for millennials',
      category: 'FinTech',
      status: 'Series A',
      image: '💳',
    },
  ];

  return (
    <>
      <Navigation />
      <SignupMenu />
      <main className="ml-64">
        {/* Header */}
        <section className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-12 px-12">
          <h1 className="text-4xl font-bold mb-2">Featured Projects</h1>
          <p className="text-purple-100">Discover innovative startups looking for support, investors, and team members</p>
        </section>

        {/* Projects Grid */}
        <section className="py-16 px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div key={project.id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden">
                <div className="h-40 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-6xl">
                  {project.image}
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                    <span className="bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full">
                      {project.status}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{project.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{project.description}</p>
                  <p className="text-gray-700 font-semibold text-sm mb-4">By {project.founder}</p>
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition">
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
