// components/dashboard/ConfigEditor.tsx

"use client";

import { useState } from "react";
import axios from "axios";

export default function ConfigEditor({ config, slug }: any) {
  const [value, setValue] = useState(
    JSON.stringify(config, null, 2)
  );

  const handleSave = async () => {
    try {
      await axios.post(`/api/${slug}/dashboard`, {
        config: JSON.parse(value),
      });

      alert("Saved!");
    } catch (err) {
      alert("Invalid JSON");
    }
  };

  return (
    <div className="p-4 border rounded-xl mt-8">
      <h2 className="font-bold mb-2">Edit Dashboard Config</h2>

      <textarea
        className="w-full h-64 border p-2 font-mono text-sm"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />

      <button
        onClick={handleSave}
        className="mt-2 px-4 py-2 bg-black text-white rounded"
      >
        Save Config
      </button>
    </div>
  );
}