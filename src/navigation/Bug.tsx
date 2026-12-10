import { useState } from "react";

function Bug() {
  const [bug, setBug] = useState(false);
  if (bug) {
    throw new Error("This is a bug!");
  }
  return <button onClick={() => setBug(true)} className="bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600">
    Throw Bug
  </button>;
}

export default Bug;
