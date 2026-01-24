import React from "react";
import FileInput from "./FileInput";
import SecretsInput from "./SecretsInput";

export default function ConfigurationalInput() {
  return (
    <div>
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-4">
          Configuration & Upload
        </h3>
        {/* <SecretsInput /> */}

        {/* <div className="h-px bg-slate-800 my-6" /> */}

        <FileInput />
      </div>
    </div>
  );
}
