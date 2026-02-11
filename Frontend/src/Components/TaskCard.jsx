import React from "react";
import { useState } from "react";
import api from "../Api/axios";

const TaskCard = ({ task }) => {
  const [loading, setLoading] = useState(false);

  const getStatusColor = (status) => {
    switch(status) {
      case 'DONE':
        return 'bg-green-100 text-green-800';
      case 'IN_PROGRESS':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const updateStatus = async (status) => {
    try {
      setLoading(true);
      await api.put(`/tasks/${task.id}/status`, { status });
      window.location.reload();
    } catch (err) {
      alert(err.response?.data?.message || "Error updating task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 p-6 border-l-4 border-purple-500 hover:border-purple-700 scale-in">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-gray-800 flex-1 break-words">{task.title}</h3>
        <span className={`ml-2 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${getStatusColor(task.status)}`}>
          {task.status}
        </span>
      </div>

      {task.description && (
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{task.description}</p>
      )}

      <div className="flex items-center justify-between mb-6 py-3 border-y border-gray-200">
        <div className="flex items-center text-sm text-gray-600">
          <span className="font-semibold">Due:</span>
          <span className="ml-2">{new Date(task.due_date).toLocaleDateString()}</span>
        </div>
      </div>

      <div className="flex gap-3 flex-wrap">
        <button
          onClick={() => updateStatus("IN_PROGRESS")}
          disabled={loading || task.status === 'IN_PROGRESS'}
          className="flex-1 md:flex-none bg-blue-500 hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm"
        >
          ▶ In Progress
        </button>
        <button
          onClick={() => updateStatus("DONE")}
          disabled={loading || task.status === 'DONE'}
          className="flex-1 md:flex-none bg-green-500 hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm"
        >
          ✓ Complete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
