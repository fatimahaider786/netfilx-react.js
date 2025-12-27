import React from "react";

function Subscription() {
  return (
    <section className="bg-black text-white py-16 flex flex-col items-center gap-6">
      <p className="text-center text-lg max-w-2xl">
        Ready to watch? Enter your email to create or restart your membership.
      </p>

      <div className="flex flex-col md:flex-row items-center gap-3">
        <input
          type="email"
          placeholder="Enter email address"
          className="w-[300px] md:w-[380px] p-4 text-black border border-gray-500 rounded text-white"
        />

        <button className="bg-red-600 hover:bg-red-700 text-white text-xl px-6 py-3 rounded">
          Get Started 
        </button>
      </div>
    </section>
  );
}

export default Subscription;