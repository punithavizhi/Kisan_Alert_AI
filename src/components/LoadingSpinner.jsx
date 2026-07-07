function LoadingSpinner() {
  return (
    <div className="flex flex-col justify-center items-center py-16">

      <div className="w-20 h-20 border-8 border-green-200 border-t-green-600 rounded-full animate-spin"></div>

      <h2 className="mt-6 text-2xl font-bold text-green-700">
        🤖 Gemini AI is analyzing your farm...
      </h2>

      <p className="text-gray-500 mt-2">
        This may take a few seconds.
      </p>

    </div>
  );
}

export default LoadingSpinner;