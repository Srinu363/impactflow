import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import ProjectCard from '../components/features/ProjectCard';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Loader from '../components/common/Loader';
import { mockProjects } from '../data/mockData';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 9;

  // simulate fetch
  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => {
      setProjects(mockProjects);
      setLoading(false);
    }, 500);
    return () => clearTimeout(t);
  }, []);

  // filter & search
  useEffect(() => {
    let result = projects.slice();

    if (category !== 'all') {
      result = result.filter((p) => p.category.toLowerCase() === category.toLowerCase());
    }

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
      );
    }

    setFiltered(result);
    setPage(1);
  }, [projects, search, category]);

  if (loading) return <Loader fullScreen />;

  const visible = filtered.slice(0, PAGE_SIZE * page);

  return (
    <div className="container mx-auto px-6 py-10">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="mb-4">
          <h1 className="text-2xl font-semibold">Environmental Projects</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Browse and support verified environmental projects
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <Input
              placeholder="Search projects..."
              icon={<Search className="w-5 h-5" />}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search projects"
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800"
              aria-label="Filter by category"
            >
              <option value="all">All Categories</option>
              <option value="Trees">Trees</option>
              <option value="Plastic">Plastic</option>
              <option value="Carbon">Carbon</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <p className="text-sm text-gray-500">{filtered.length} projects</p>
          </div>
        </div>

        {/* Results */}
        {visible.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {visible.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>

            {filtered.length > visible.length && (
              <div className="flex justify-center mt-6">
                <Button
                  variant="outline"
                  onClick={() => setPage((p) => p + 1)}
                >
                  Load More Projects
                </Button>
              </div>
            )}
          </>
        ) : (
          <div className="py-20 text-center">
            <p className="text-gray-600">No projects found. Try adjusting your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
