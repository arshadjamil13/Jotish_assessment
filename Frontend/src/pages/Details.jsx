import React, { useRef, useState , useEffect} from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import DP from "/DP.webp"
import { useEmployees } from '../context/employeeContext'


function Details() {
  const navigate = useNavigate()
   const {id} = useParams()
    const {employees} = useEmployees()
    const Data = employees.find((data) => data[3] == id)

  const [stream, setStream] = useState(null);
  const [cameraOn,setCameraOn] = useState(false)
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const startCamera = async () => {
    try{
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });

      setStream(mediaStream);
      setCameraOn(true);

      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    }catch(error){
      console.error("Error Starting the camera",error)
    }
};

const capturePhoto = () => {
  const canvas = canvasRef.current;
  const video = videoRef.current;

  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;

  const ctx = canvas.getContext("2d");
  ctx.drawImage(video, 0, 0);

  const imageData = canvas.toDataURL("image/png");

  // stop camera
  stream.getTracks().forEach((track) => track.stop());

  navigate("/preview", { state: { image: imageData } });
};

function closePhoto(){
   if (stream) {
    stream.getTracks().forEach(track => track.stop()); 
  }

  if (videoRef.current) {
    videoRef.current.srcObject = null;
  }

  setStream(null);
  setCameraOn(false);
}

useEffect(() => {
  if (videoRef.current && stream) {
    videoRef.current.srcObject = stream;
  }
}, [stream]);

    if (!Data) return <p>Employee not found</p>;

  return (
   <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-blue-100 py-10 px-4">

  <h1 className="text-3xl font-bold text-center text-gray-800 mb-8 tracking-wide">
    Employee Details
  </h1>
   

   {cameraOn && (
    <div className="max-w-4xl mx-auto mb-8 flex flex-col items-center gap-5">

      <video
    ref={videoRef}
    autoPlay
    playsInline
    className="w-full max-w-3xl h-420px object-cover rounded-3xl shadow-xl border-6 border-white bg-black"
  />

      <div className="flex gap-4">
        <button
          onClick={capturePhoto}
          className="bg-green-500 hover:bg-green-600 
                     text-white px-6 py-3 rounded-xl text-lg 
                     shadow-md hover:shadow-lg transition"
        >
          Capture Photo
        </button>

        <button
          onClick={closePhoto}
          className="bg-red-500 hover:bg-red-600 
                     text-white px-6 py-3 rounded-xl text-lg 
                     shadow-md hover:shadow-lg transition"
        >
          Close
        </button>
      </div>
    </div>
  )}

  <div className="max-w-xl mx-auto p-8 
                  bg-white/90 backdrop-blur-md 
                  rounded-3xl shadow-lg 
                  border border-gray-100">

    <div className="flex items-center gap-5 mb-6">
      <img
        src={DP}
        alt="image"
        className="w-24 h-24 rounded-full object-cover 
                   border-4 border-blue-100 shadow-sm"
      />
      <div>
        <h2 className="text-2xl font-bold text-gray-800 tracking-wide">
          {Data[0]}
        </h2>
        <p className="text-gray-500 font-medium">{Data[1]}</p>
      </div>
    </div>

    <div className="grid grid-cols-1 gap-3 text-gray-700">
      <p className="flex justify-between bg-gray-50 px-4 py-2 rounded-lg">
        <span className="font-semibold text-gray-600">Employee ID</span>
        <span className="font-medium">{Data[3]}</span>
      </p>
      <p className="flex justify-between bg-gray-50 px-4 py-2 rounded-lg">
        <span className="font-semibold text-gray-600">City</span>
        <span className="font-medium">{Data[2]}</span>
      </p>
      <p className="flex justify-between bg-gray-50 px-4 py-2 rounded-lg">
        <span className="font-semibold text-gray-600">Date of Joining</span>
        <span className="font-medium">{Data[4]}</span>
      </p>
      <p className="flex justify-between bg-gray-50 px-4 py-2 rounded-lg">
        <span className="font-semibold text-gray-600">Salary</span>
        <span className="font-semibold text-blue-600">{Data[5]}</span>
      </p>
    </div>
  </div>

  <div className="flex flex-col items-center justify-center mt-10 gap-5">

    {!cameraOn && (
      <button
        onClick={startCamera}
        className="bg-blue-500 hover:bg-blue-600 
                   text-white px-6 py-3 
                   rounded-xl text-lg 
                   shadow-md hover:shadow-lg 
                   transition duration-300"
      >
        Open Camera
      </button>
    )}


    <canvas ref={canvasRef} className="hidden" />
  </div>
</div>
  );
}

export default Details
