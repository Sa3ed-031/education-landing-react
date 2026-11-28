const LoadingSpinner = () => {
  return (
    <div className="h-screen flex justify-center items-center bg-gradient-to-br from-blue-900 via-blue-900 to-blue-900">
      <div className="text-center">
        <div className="flex space-x-2 mb-4">
          <div className="w-6 h-6 rounded-full animate-bounce bg-blue-400" />
          <div
            className="w-6 h-6 rounded-full animate-bounce bg-blue-400"
            style={{ animationDelay: "0.1s" }}
          />
          <div
            className="w-6 h-6 rounded-full animate-bounce bg-blue-400"
            style={{ animationDelay: "0.2s" }}
          />
          <div
            className="w-6 h-6 rounded-full animate-bounce bg-blue-400"
            style={{ animationDelay: "0.6s" }}
          />
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinner;
