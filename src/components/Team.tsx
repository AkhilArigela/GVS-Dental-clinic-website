import React from "react";

export default function Team() {
  return (
    <section id="team" className="py-24 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">Our Lead Doctor</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6">
            Meet <span className="text-primary">Dr. G. V. Seshu</span>
          </h2>
          <p className="text-lg text-gray-600">
            A highly experienced and respected dentist in Kukatpally, known for his patient-first approach and precision in complex dental procedures.
          </p>
        </div>

        <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 max-w-5xl mx-auto flex flex-col md:flex-row">
          {/* Doctor Image */}
          <div className="md:w-2/5 relative h-80 md:h-auto">
            <img 
              src="/dr-seshu.jpg" 
              alt="Dr. G. V. Seshu" 
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
               <div className="text-white">
                 <h3 className="text-2xl font-bold">Dr. G. V. Seshu</h3>
                 <p className="text-blue-200 font-medium">Chief Dental Surgeon</p>
               </div>
            </div>
          </div>

          {/* Doctor Info */}
          <div className="md:w-3/5 p-8 md:p-12">
            <h4 className="text-xl font-bold text-gray-900 mb-4">A Legacy of Smiles</h4>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Dr. Seshu has built a reputation in Hyderabad for delivering exceptional dental care with a gentle touch. Patients consistently commend his ability to thoroughly explain procedures, answer questions with patience, and make even the most anxious patients feel completely at ease.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center text-accent flex-shrink-0 mt-1">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                    <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-gray-700 font-medium">Expertise in complex restorative procedures like caps and crowns.</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center text-accent flex-shrink-0 mt-1">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                    <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-gray-700 font-medium">Highly rated by patients for his professional and respectful approach.</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center text-accent flex-shrink-0 mt-1">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                    <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-gray-700 font-medium">Committed to providing pain-free treatments in a strictly hygienic environment.</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-2xl border border-blue-100">
              <div className="flex -space-x-2">
                <img className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1064&auto=format&fit=crop" alt="Patient review" />
                <img className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=987&auto=format&fit=crop" alt="Patient review" />
                <div className="w-10 h-10 rounded-full border-2 border-white bg-primary flex items-center justify-center text-xs text-white font-bold">+76</div>
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">Loved by patients</p>
                <div className="flex text-yellow-400 text-xs mt-0.5">
                  ★ ★ ★ ★ ★ <span className="text-gray-500 ml-1">5.0 Rating</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
