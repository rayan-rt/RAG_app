"use client";

import React, { useState } from "react";
import FileList from "./FileList";
import ConfigurationalInput from "./ConfigurationalInput";
import { IFile } from "./FileList";
import ChatArea from "./ChatArea";

export default function LandingPage() {
  const [selectedFile, setSelectedFile] = useState<IFile | null>(null);

  return (
    <div className="min-h-screen pt-24 px-6 max-w-5xl mx-auto">
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Chat Area */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-12 flex flex-col items-center justify-center text-center min-h-100">
            {selectedFile ? (
              <ChatArea selectedFile={selectedFile} />
            ) : (
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">
                  Ready to Chat?
                </h2>

                <p className="text-slate-400 max-w-sm">
                  Select a file from the right to start a conversation, or
                  upload a new document to your knowledge base.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar / Files */}
        <div className="space-y-8">
          <ConfigurationalInput />

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl min-h-75">
            <FileList
              selectedFile={selectedFile}
              onSelectFile={setSelectedFile}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
