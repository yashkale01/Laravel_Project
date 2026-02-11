import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../Api/axios";
import TaskCard from "../Components/TaskCard";

const ProjectDetailsPage = () => {
  const { id } = useParams();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/projects/${id}/tasks`)
      .then(res => setTasks(res.data))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div className="py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8 fade-in-up">
          <button
            onClick={() => navigate("/")}
            className="mb-6 inline-flex items-center text-purple-600 hover:text-purple-800 font-semibold transition-colors duration-300"
          >
            ← Back to Projects
          </button>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">Project Tasks</h1>
          <p className="text-gray-600 text-base md:text-lg">Manage and track your tasks</p>
        </div>

        {/* Tasks List */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="text-lg text-gray-600">Loading tasks...</div>
          </div>
        ) : tasks.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-lg shadow-md">
            <p className="text-gray-500 text-lg">No tasks yet. Create one to get started!</p>
          </div>
        ) : (
          <div className="space-y-6">
            {tasks.map((task, index) => (
              <div
                key={task.id}
                style={{
                  animation: `fadeInUp 0.6s ease-out forwards`,
                  animationDelay: `${index * 0.1}s`
                }}
              >
                <TaskCard task={task} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectDetailsPage;
