"use client";

import MultiToolConverter from "@/components/multi-tool/MultiToolConverter";

export default function Page() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900 p-6">
      <div className="w-full max-w-4xl">
        <MultiToolConverter />
      </div>
    </div>
  );
}
