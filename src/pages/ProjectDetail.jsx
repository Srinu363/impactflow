import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, Share2 } from 'lucide-react';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import { mockProjects } from '../data/mockData';

export default function ProjectDetail() {
  const { id } = useParams();
  const project = mockProjects.find((p) => p.id === Number(id));
  const [liked, setLiked] = useState(false);

  if (!project) {
    return (
      <div className="container mx-auto px-6 py-20">
        <p className="text-center text-gray-600">Project not found.</p>
        <div className="text-center mt-4">
          <Link to="/projects" className="text-primary hover:underline">
            Back to projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-10">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Hero */}
        <div className="relative rounded-lg overflow-hidden bg-white dark:bg-gray-900 shadow">
          <img
            src={project.image}
            alt={project.name}
            className="w-full h-64 object-cover"
            loading="lazy"
          />

          <div className="p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h1 className="text-2xl font-semibold">{project.name}</h1>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-3 items-center">
                  <span className="text-sm px-2 py-1 rounded bg-primary/10 text-primary">{project.category}</span>
                  {project.verified && (
                    <span className="text-sm px-2 py-1 rounded bg-green-50 text-green-700">Verified</span>
                  )}
                </div>
              </div>

              <div className="flex flex-col items-end gap-4">
                <button
                  type="button"
                  onClick={() => setLiked((s) => !s)}
                  aria-pressed={liked}
                  className={`p-3 rounded-full transition-colors focus:outline-none ${
                    liked ? 'bg-red-100 text-red-600' : 'bg-gray-100 dark:bg-gray-800 text-gray-700'
                  }`}
                  title={liked ? 'Unlike' : 'Like'}
                >
                  <Heart className={`w-6 h-6 ${liked ? 'fill-current' : ''}`} />
                </button>

                <div className="flex gap-3">
                  <Button size="md" className="gap-2" onClick={() => {/* implement support action */}}>
                    <Heart className="w-4 h-4" />
                    Support This Project
                  </Button>

                  <Button variant="outline" size="md" className="gap-2" onClick={() => {/* implement share */}}>
                    <Share2 className="w-4 h-4" />
                    Share
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold">{project.impact}</div>
            <p className="text-sm text-gray-500 mt-1">Impact Created</p>
          </Card>

          <Card className="p-6 text-center">
            <div className="text-2xl font-bold">{project.supporters.toLocaleString()}</div>
            <p className="text-sm text-gray-500 mt-1">Supporters</p>
          </Card>

          <Card className="p-6 text-center">
            <div className="text-2xl font-bold">{project.location}</div>
            <p className="text-sm text-gray-500 mt-1">Location</p>
          </Card>
        </div>

        {/* About */}
        <Card className="p-8 bg-gray-50 dark:bg-gray-800/50">
          <h2 className="text-xl font-semibold mb-3">About This Project</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-3">
            This verified project is making a real impact on our environment. Every supporter
            helps scale this initiative to reach more communities.
          </p>
          <p className="text-gray-700 dark:text-gray-300">
            Our rigorous verification process ensures that every claim is backed by data and
            tracked transparently.
          </p>
        </Card>
      </div>
    </div>
  );
}
