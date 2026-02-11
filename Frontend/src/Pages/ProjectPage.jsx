import React from "react";
import { useEffect, useState } from "react";
import api from "../Api/axios";
import { Link } from "react-router-dom";

const ProjectsPage = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/projects")
      .then(res => setProjects(res.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">Projects</h1>
          <p className="text-gray-600 text-base md:text-lg">Manage and track your projects</p>
        </div>

        {/* Projects Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="text-lg text-gray-600">Loading projects...</div>
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No projects yet. Create one to get started!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p, index) => (
              <Link
                key={p.id}
                to={`/projects/${p.id}`}
                className="group transform transition-all duration-300 hover:scale-105"
                style={{
                  animation: `fadeInUp 0.6s ease-out forwards`,
                  animationDelay: `${index * 0.1}s`
                }}
              >
                <div className="bg-white rounded-lg shadow-md hover:shadow-2xl p-6 md:p-8 h-full transition-all duration-300 border-l-4 border-purple-600 hover:border-purple-800">
                  <div className="flex items-start justify-between mb-4">
                    <h2 className="text-2xl font-bold text-gray-800 group-hover:text-purple-600 transition-colors duration-300 break-words flex-1">
                      {p.name}
                    </h2>
                    <span className="ml-2 inline-flex items-center justify-center w-8 h-8 rounded-full bg-purple-100 text-purple-600 font-bold text-sm">
                      →
                    </span>
                  </div>
                  {p.description && (
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">{p.description}</p>
                  )}
                  <div className="pt-4 border-t border-gray-200 text-sm text-gray-500">
                    Click to view tasks
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
export default ProjectsPage;
