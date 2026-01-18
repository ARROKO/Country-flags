export const Loader = () => {
  return (
    <div className="flex justify-center items-center h-64">
      <div className="relative w-20 h-20">
        <div className="absolute inset-0 border-4 border-indigo-500/30 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-cyan-400 rounded-full border-t-transparent animate-spin"></div>
        <div className="absolute inset-4 bg-indigo-500/20 rounded-full blur-xl animate-pulse"></div>
      </div>
    </div>
  );
};