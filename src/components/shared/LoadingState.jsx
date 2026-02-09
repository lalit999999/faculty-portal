import React from "react";

const LoadingState = () => (
  <div className="animate-pulse space-y-8">
    <div className="h-64 bg-slate-200 rounded-2xl w-full" />
    <div className="space-y-4">
      <div className="h-8 bg-slate-200 rounded w-1/4" />
      <div className="h-32 bg-slate-100 rounded-xl" />
      <div className="h-32 bg-slate-100 rounded-xl" />
    </div>
  </div>
);

export default LoadingState;
