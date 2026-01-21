const WelcomeMessage = () => {
  return (
    <div className="text-center py-20 px-4 animate-fadeIn">
      <div className="inline-block p-10 bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-200/50 max-w-md">
        <div className="text-7xl mb-6 animate-bounce-slow">🎉</div>
        <p className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-3">
          Enjoy Your Day!
        </p>
        <p className="text-gray-600 text-lg mb-6">No tasks yet. Add your first todo to get started.</p>
        <div className="flex justify-center gap-2">
          <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
          <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse animation-delay-200"></div>
          <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse animation-delay-400"></div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeMessage;
