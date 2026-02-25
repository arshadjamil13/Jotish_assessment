import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom';

function Preview() {
    const navigate = useNavigate()
    const location = useLocation();
    const image = location.state?.image;

    if (!image) return <p>No image captured</p>;
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] gap-6">
      <h2 className="text-2xl font-bold">Captured Photo</h2>

      <img
        src={image}
        alt="Captured"
        className="w-500px rounded-2xl shadow-xl border"
      />

      <button
        onClick={() => navigate(-1)}
        className="bg-gray-600 text-white px-6 py-3 rounded-xl"
      >
        Go Back
      </button>
    </div>
  )
}

export default Preview
