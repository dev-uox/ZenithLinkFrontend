import { useState } from "react";

export default function BandwidthModal({ onClose }) {
  const [users, setUsers] = useState(5);
  const [usage, setUsage] = useState(10);

  const speed = users * usage;

  return (
    <Modal onClose={onClose}>
      <h2 className="text-2xl font-bold mb-4">Bandwidth Calculator</h2>

      <div className="space-y-4">
        <div>
          <label className="block font-semibold">
            Number of Users
          </label>
          <input
            type="number"
            value={users}
            onChange={(e) => setUsers(+e.target.value)}
            className="border w-full p-2 rounded"
          />
        </div>

        <div>
          <label className="block font-semibold">
            Avg Mbps per User
          </label>
          <input
            type="number"
            value={usage}
            onChange={(e) => setUsage(+e.target.value)}
            className="border w-full p-2 rounded"
          />
        </div>

        <div className="bg-gray-100 p-4 rounded text-center">
          <p className="text-lg font-bold">
            Recommended Speed
          </p>
          <p className="text-3xl font-bold text-red-600">
            {speed} Mbps
          </p>
        </div>
      </div>

      <button
        onClick={onClose}
        className="mt-6 w-full bg-gray-800 text-white py-2 rounded"
      >
        Close
      </button>
    </Modal>
  );
}

function Modal({ children, onClose }) {
  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center px-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-xl p-6 max-w-md w-full"
      >
        {children}
      </div>
    </div>
  );
}
