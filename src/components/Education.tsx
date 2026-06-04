"use client";

import React, { useState } from "react";
import { educationalVideos } from "@/data/education";

export default function Education() {
  const [visibleCount, setVisibleCount] = useState(6);

  const loadMore = () => {
    setVisibleCount(prev => Math.min(prev + 6, educationalVideos.length));
  };

  return (
    <section id="education" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 left-0 w-1/2 h-full bg-blue-50/30 skew-x-12 transform origin-bottom -translate-x-20 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">Patient Education</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6">
            Learn About Your <span className="text-primary">Dental Health</span>
          </h2>
          <p className="text-lg text-gray-600">
            Explore our library of educational videos to understand various dental procedures, oral hygiene tips, and how we care for your smile.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {educationalVideos.slice(0, visibleCount).map((video) => (
            <a 
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              key={video.id} 
              className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 block"
            >
              <div className="relative aspect-video bg-gray-100 overflow-hidden">
                <img 
                  src={video.imageUrl}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                  <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-red-600 ml-1">
                      <path fillRule="evenodd" d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <span className="inline-block px-3 py-1 bg-blue-50 text-primary text-xs font-bold rounded-full mb-3 uppercase tracking-wide">
                  {video.category}
                </span>
                <h3 className="text-xl font-bold text-gray-900 mb-2 leading-tight group-hover:text-primary transition-colors">
                  {video.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {video.description}
                </p>
              </div>
            </a>
          ))}
        </div>

        {visibleCount < educationalVideos.length && (
          <div className="mt-16 text-center">
            <button 
              onClick={loadMore}
              className="btn-primary inline-flex items-center gap-2"
            >
              Load More Videos
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </button>
            <p className="text-gray-500 text-sm mt-4">
              Showing {visibleCount} of {educationalVideos.length} videos
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
