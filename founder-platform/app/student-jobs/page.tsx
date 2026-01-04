'use client';

import Navigation from '../components/Navigation';
import SignupMenu from '../components/SignupMenu';

export default function StudentJobs() {
  const jobs = [
    {
      id: 1,
      title: 'Full-Stack Developer Intern',
      company: 'TechStartup Inc',
      type: 'Internship',
      location: 'Remote',
      stipend: '$2,000/month',
      description: 'Join our growing startup and work on real-world projects',
    },
    {
      id: 2,
      title: 'UI/UX Designer',
      company: 'DesignCo',
      type: 'Part-time',
      location: 'On-site',
      stipend: '$25/hour',
      description: 'Create beautiful interfaces for our mobile applications',
    },
    {
      id: 3,
      title: 'Data Science Intern',
      company: 'AI Labs',
      type: 'Internship',
      location: 'Hybrid',
      stipend: '$2,500/month',
      description: 'Work on machine learning projects and data analysis',
    },
    {
      id: 4,
      title: 'Content Marketing Specialist',
      company: 'GrowthHQ',
      type: 'Part-time',
      location: 'Remote',
      stipend: '$20/hour',
      description: 'Create engaging content for our growing audience',
    },
    {
      id: 5,
      title: 'Product Manager Intern',
      company: 'FinTech Pro',
      type: 'Internship',
      location: 'On-site',
      stipend: '$2,200/month',
      description: 'Help shape the future of fintech products',
    },
    {
      id: 6,
      title: 'Backend Developer',
      company: 'CloudScale',
      type: 'Part-time',
      location: 'Remote',
      stipend: '$30/hour',
      description: 'Build scalable backend systems for enterprise clients',
    },
  ];

  return (
    <>
      <Navigation />
      <SignupMenu />
      <main className="ml-64">
        {/* Header */}
        <section className="bg-gradient-to-r from-green-600 to-green-800 text-white py-12 px-12">
          <h1 className="text-4xl font-bold mb-2">Student Opportunities</h1>
          <p className="text-green-100">Internships, part-time jobs, and work experience at amazing startups</p>
        </section>

        {/* Jobs Grid */}
        <section className="py-16 px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {jobs.map((job) => (
              <div key={job.id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition p-6">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{job.title}</h3>
                    <p className="text-gray-600 font-semibold">{job.company}</p>
                  </div>
                  <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full">
                    {job.type}
                  </span>
                </div>

                <p className="text-gray-600 text-sm mb-4">{job.description}</p>

                <div className="space-y-2 mb-6 text-sm text-gray-600">
                  <p>📍 {job.location}</p>
                  <p>💰 {job.stipend}</p>
                </div>

                <button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition">
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
