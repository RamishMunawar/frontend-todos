function AppName() {
  return (
    <div className="text-center mb-8 animate-fadeInDown">
      <div className="inline-block mb-4">
        <div className="relative">
          <h1 className="text-6xl font-extrabold bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2 drop-shadow-sm">
            ✨ Todo App
          </h1>
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full"></div>
        </div>
      </div>
      <p className="text-gray-600 text-lg font-medium mt-4">Stay organized, stay productive</p>
    </div>
  );
}

export default AppName;
