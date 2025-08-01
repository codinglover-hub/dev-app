import React from "react";
import UploadPanel from "./components/UploadPanel";
import ChatPanel from "./components/ChatPanel";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-purple-50 p-6">
      <header className="text-3xl font-bold text-purple-700 mb-8 text-center">
        🧠 RepoSense — Chat with Your Code
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-7xl mx-auto">
        <UploadPanel />
        <ChatPanel />
      </div>

      <footer className="mt-12 text-center text-sm text-gray-500">
        Built with ❤️ using React, LangChain, FastAPI, and GPT-4
      </footer>
    </div>
  );
}
