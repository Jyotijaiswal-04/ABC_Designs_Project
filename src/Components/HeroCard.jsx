import React from "react";
import img from "../assets/images/image-bg.png";

export default function HeroCard() {
  return (
    <div className="w-full max-w-7xl mx-auto mt-5 HeroCard">
      <div className="relative overflow-hidden rounded-xl">
        <img
          src={img}
          alt="People using app"
          className="w-full h-[320px] md:h-[400px] object-cover cardImage"
        />

        <div className="absolute inset-0 bg-black/40" />

        <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-16 text-white">
          <h2 className="text-2xl md:text-4xl font-semibold mb-4">
            Join over <span className="font-bold">400,000</span> accounts
          </h2>

          <p className="text-sm md:text-base text-gray-200 max-w-lg mb-6">
            Download Sable: effortless, borderless banking for a more connected
            world.
          </p>

          <div className="flex flex-wrap items-center justify-end gap-4">
            <button className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-md hover:bg-gray-900">
              <svg
                width="20"
                height="20"
                viewBox="0 0 512 512"
                fill="currentColor"
              >
                <path d="M325.3 234.3L104.6 5.7c-3.1-3.1-7.2-4.7-11.3-4.7-4.1 0-8.2 1.6-11.3 4.7C76 11.7 76 21.6 82 27.6l206.5 206.5L82 440.7c-6 6-6 15.9 0 21.9 6 6 15.9 6 21.9 0l220.7-228.6c6-6.1 6-16 0-22z" />
              </svg>
              <span className="text-sm font-medium">Get it on Google Play</span>
            </button>

            <button className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-md hover:bg-gray-100">
              <svg
                width="20"
                height="20"
                viewBox="0 0 384 512"
                fill="currentColor"
              >
                <path d="M318.7 268.6c-.2-44.2 36.1-65.4 37.7-66.4-20.5-30-52.4-34.1-63.6-34.6-27.1-2.7-52.9 16.1-66.6 16.1-13.7 0-34.8-15.7-57.2-15.3-29.4.4-56.6 17.1-71.8 43.4-30.6 53-7.8 131.3 22 174.2 14.6 21 32 44.6 54.9 43.8 22-.9 30.3-14.2 56.8-14.2s34 14.2 57.2 13.8c23.6-.4 38.5-21.5 53-42.5 16.8-24.6 23.7-48.4 23.9-49.6-.5-.2-45.7-17.5-45.9-69.7z" />
              </svg>
              <span className="text-sm font-medium">
                Download on the App Store
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
