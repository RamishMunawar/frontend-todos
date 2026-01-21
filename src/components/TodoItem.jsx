import { useState, useEffect } from 'react';

function TodoItem({ todoName, todoDate, onDeleteClick, onCompleteClick, onEditClick, id, completed }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTask, setEditTask] = useState(todoName);
  const [editDate, setEditDate] = useState(todoDate ? new Date(todoDate).toISOString().split('T')[0] : '');

  // Sync state when props change
  useEffect(() => {
    setEditTask(todoName);
    setEditDate(todoDate ? new Date(todoDate).toISOString().split('T')[0] : '');
  }, [todoName, todoDate]);
  const formatDate = (dateString) => {
    if (!dateString) return 'No date';
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    }
    
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const isOverdue = (dateString) => {
    if (!dateString) return false;
    const date = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    date.setHours(0, 0, 0, 0);
    return date < today;
  };

  const overdue = isOverdue(todoDate);

  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (editTask.trim()) {
      onEditClick(id, editTask.trim(), editDate || null);
      setIsEditing(false);
    }
  };

  const handleCancelEdit = () => {
    setEditTask(todoName);
    setEditDate(todoDate ? new Date(todoDate).toISOString().split('T')[0] : '');
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="group bg-white/95 backdrop-blur-sm rounded-xl shadow-lg border border-purple-200 overflow-hidden animate-slideIn">
        <form onSubmit={handleEditSubmit} className="p-5">
          <div className="space-y-4">
            <div>
              <label htmlFor={`edit-task-${id}`} className="block text-sm font-medium text-gray-700 mb-2">
                Task
              </label>
              <input
                type="text"
                id={`edit-task-${id}`}
                value={editTask}
                onChange={(e) => setEditTask(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                placeholder="Enter task name"
                autoFocus
              />
            </div>
            <div>
              <label htmlFor={`edit-date-${id}`} className="block text-sm font-medium text-gray-700 mb-2">
                Due Date
              </label>
              <input
                type="date"
                id={`edit-date-${id}`}
                value={editDate}
                onChange={(e) => setEditDate(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
              />
            </div>
            <div className="flex items-center gap-2 pt-2">
              <button
                type="submit"
                className="flex-1 px-4 py-2.5 bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-medium rounded-lg shadow-md hover:shadow-xl hover:from-purple-600 hover:to-indigo-600 transform hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Save</span>
              </button>
              <button
                type="button"
                onClick={handleCancelEdit}
                className="flex-1 px-4 py-2.5 bg-gray-200 text-gray-700 font-medium rounded-lg shadow-md hover:bg-gray-300 transform hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                <span>Cancel</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className={`group bg-white/95 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border overflow-hidden animate-slideIn ${
      completed 
        ? 'border-green-200 bg-green-50/50 opacity-75' 
        : 'border-gray-100 hover:border-purple-200'
    }`}>
      <div className="flex items-center justify-between p-5">
        <div className="flex items-start gap-4 flex-1 min-w-0">
          <button
            type="button"
            onClick={() => onCompleteClick(id)}
            className="mt-1 flex-shrink-0 focus:outline-none"
          >
            <div className={`w-6 h-6 rounded-full border-2 transition-all duration-200 flex items-center justify-center ${
              completed
                ? 'bg-green-500 border-green-500'
                : 'border-purple-400 group-hover:border-purple-600'
            }`}>
              {completed && (
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
          </button>
          <div className="flex-1 min-w-0">
            <h3 className={`text-lg font-semibold mb-2 transition-colors ${
              completed
                ? 'text-gray-500 line-through decoration-2'
                : 'text-gray-800 group-hover:text-purple-700'
            }`}>
              {todoName}
            </h3>
            <div className="flex items-center gap-2">
              <div className={`flex items-center gap-2 text-sm px-3 py-1 rounded-full ${
                completed
                  ? 'bg-green-100 text-green-700'
                  : overdue 
                    ? 'bg-red-100 text-red-700' 
                    : 'bg-blue-50 text-blue-700'
              }`}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="font-medium">{formatDate(todoDate)}</span>
                {completed && (
                  <span className="ml-1 text-xs font-bold">✅ Completed</span>
                )}
                {!completed && overdue && (
                  <span className="ml-1 text-xs font-bold">⚠️ Overdue</span>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="ml-4 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="px-4 py-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-medium rounded-lg shadow-md hover:shadow-xl hover:from-blue-600 hover:to-cyan-600 transform hover:scale-105 active:scale-95 transition-all duration-200 flex items-center gap-2 whitespace-nowrap"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            <span>Edit</span>
          </button>
          {!completed && (
            <button
              type="button"
              onClick={() => onCompleteClick(id)}
              className="px-4 py-2.5 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-medium rounded-lg shadow-md hover:shadow-xl hover:from-green-600 hover:to-emerald-600 transform hover:scale-105 active:scale-95 transition-all duration-200 flex items-center gap-2 whitespace-nowrap"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              <span>Complete</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => onDeleteClick(id)}
            className="px-5 py-2.5 bg-gradient-to-r from-red-500 to-rose-500 text-white font-medium rounded-lg shadow-md hover:shadow-xl hover:from-red-600 hover:to-rose-600 transform hover:scale-110 active:scale-95 transition-all duration-200 flex items-center gap-2 whitespace-nowrap group/btn"
          >
            <svg className="w-4 h-4 group-hover/btn:rotate-90 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            <span>Delete</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default TodoItem;
