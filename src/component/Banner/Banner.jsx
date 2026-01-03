import React from 'react';

function Banner({ title, bgImage }) {
  return (
    <div
      className="h-[50vh] mt-20 flex justify-center items-center bg-center bg-cover relative overflow-hidden"
      style={{
        backgroundImage: `url(${bgImage})`
      }}
    >
      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-black/50 via-black/30 to-black/10 z-0"></div>

      {/* Glassmorphism title box */}
      <h2 className="
        text-5xl md:text-6xl font-extrabold text-white 
        px-10 py-5 rounded-3xl z-10
        backdrop-blur-md bg-white/20 
        border border-white/30 shadow-xl
        animate-fadeUp
      ">
        {title}
      </h2>

      {/* Smooth animation */}
      <style>{`
        @keyframes fadeUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeUp {
          animation: fadeUp 0.7s ease-out forwards;
        }
      `}</style>
    </div>
  );
}

export default Banner;
