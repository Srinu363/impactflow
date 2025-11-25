import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';

export default function ProjectCard({ project }) {
  return (
    <Link
      to={`/projects/${project.id}`}
      className="block bg-white dark:bg-gray-900 rounded-lg shadow hover:shadow-lg transition overflow-hidden"
    >
      <div className="relative">
        {/* Project Image */}
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-48 object-cover"
        />

        {/* Favorite Button */}
        <button
          className="absolute top-4 right-4 p-2 bg-white dark:bg-gray-800 rounded-full shadow hover:bg-gray-100 dark:hover:bg-gray-700 transition"
          onClick={(e) => e.preventDefault()} // prevents navigation when clicked
        >
          <Heart className="w-5 h-5 text-red-500" />
        </button>
      </div>

      {/* Card Content */}
      <div className="p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            {project.name}
          </h3>

          <span className="text-xs px-2 py-1 rounded bg-primary/10 text-primary font-medium">
            {project.category}
          </span>
        </div>

        <p className="text-sm text-gray-600 dark:text-gray-400">
          {project.description}
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mt-3">
          <div>
            <p className="text-xs text-gray-500">Impact</p>
            <p className="font-semibold text-gray-800 dark:text-gray-200">
              {project.impact}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Supporters</p>
            <p className="font-semibold text-gray-800 dark:text-gray-200">
              {project.supporters}
            </p>
          </div>
        </div>

        {/* View Details */}
        <div className="mt-4 flex items-center text-primary font-medium">
          View Details
          <ArrowRight className="w-4 h-4 ml-1" />
        </div>
      </div>
    </Link>
  );
}
