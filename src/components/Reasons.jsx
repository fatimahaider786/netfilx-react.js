import React from 'react';

function Reasons() {
  const reasonData = [
    { title: "Enjoy on your TV", desc: "Watch on Smart TVs, Playstation, Xbox, Chromecast, Apple TV, Blu-ray players, and more." },
    { title: "Download to watch offline", desc: "Save your favorites easily and always have something to watch." },
    { title: "Watch everywhere", desc: "Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV." },
    { title: "Create profiles for kids", desc: "Send kids on adventures with their favorite characters in a space made just for them." }
  ];

  return (
    <div className="bg-black text-white px-12 py-10">
      <h2 className="text-2xl font-bold mb-6">More Reasons to Join</h2>
      
      {/* Grid Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {reasonData.map((item, index) => (
          <div key={index} className="bg-gradient-to-br from-[#192247] to-[#210e17] p-6 rounded-xl min-h-[200px] flex flex-col justify-between">
            <h3 className="text-xl font-bold mb-4">{item.title}</h3>
            <p className="text-gray-300 text-sm">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Reasons;