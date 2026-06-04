import React from "react";

const reviews = [
  {
    id: 1,
    name: "Sandeep Re",
    date: "September 2023",
    rating: 5,
    text: "I've undergone dental caps replacement under Dr. G. V. Seshu. I can't speak highly enough of the exceptional care I received. He took time to thoroughly explain the procedure & clarify my queries. The caps looked natural and have significantly improved my smile.",
  },
  {
    id: 2,
    name: "A. Kumar",
    date: "August 2023",
    rating: 5,
    text: "The clinic is exceptionally clean and hygienic. The state-of-the-art facilities and positive ambiance made my visit very comfortable. The treatment costs are also very affordable compared to other clinics.",
  },
  {
    id: 3,
    name: "M. Reddy",
    date: "November 2023",
    rating: 5,
    text: "Dr. Seshu is a highly experienced and knowledgeable doctor who treats patients with care and respect. I had a painless root canal done here and the entire process was smooth. Highly recommended!",
  }
];

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row gap-12 items-center mb-16">
          <div className="md:w-1/3">
            <span className="text-accent font-bold tracking-wider uppercase text-sm mb-2 block">Patient Reviews</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              Real Stories from Our Patients
            </h2>
            <p className="text-gray-600 mb-6">
              Don't just take our word for it. See why families across Kukatpally trust GVS Dental Clinic for their smiles.
            </p>
            <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-xl border border-gray-100 inline-flex">
              <div className="text-4xl font-black text-primary">5.0</div>
              <div>
                <div className="flex text-yellow-400">
                  ★ ★ ★ ★ ★
                </div>
                <p className="text-xs text-gray-500 font-medium mt-1">Based on 78+ reviews on JustDial</p>
              </div>
            </div>
          </div>
          
          <div className="md:w-2/3 grid sm:grid-cols-2 gap-6 w-full">
            {reviews.slice(0, 2).map((review) => (
              <div key={review.id} className="bg-gray-50 p-8 rounded-3xl border border-gray-100 shadow-sm relative">
                <div className="absolute top-8 right-8 text-blue-100">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-10 h-10">
                    <path fillRule="evenodd" d="M4.804 21.644A6.707 6.707 0 006 21.75a6.721 6.721 0 003.583-1.029c.774.182 1.584.279 2.417.279 5.322 0 9.75-3.97 9.75-9 0-5.03-4.428-9-9.75-9s-9.75 3.97-9.75 9c0 2.409 1.025 4.587 2.674 6.192.232.226.277.428.254.543a3.73 3.73 0 01-.814 1.686.75.75 0 00.44 1.223zM8.25 10.875a1.125 1.125 0 100 2.25 1.125 1.125 0 000-2.25zM10.875 12a1.125 1.125 0 112.25 0 1.125 1.125 0 01-2.25 0zm4.875-1.125a1.125 1.125 0 100 2.25 1.125 1.125 0 000-2.25z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="flex text-yellow-400 text-sm mb-4">
                  {[...Array(review.rating)].map((_, i) => <span key={i}>★</span>)}
                </div>
                <p className="text-gray-700 leading-relaxed mb-6 italic relative z-10">"{review.text}"</p>
                <div>
                  <h4 className="font-bold text-gray-900">{review.name}</h4>
                  <p className="text-xs text-gray-500">{review.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Third review centered below */}
        <div className="bg-primary text-white p-8 md:p-12 rounded-3xl shadow-xl relative overflow-hidden mb-16">
          <div className="absolute right-0 top-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
          <div className="max-w-3xl mx-auto text-center relative z-10">
            <div className="flex justify-center text-yellow-400 text-sm mb-6">
              {[...Array(reviews[2].rating)].map((_, i) => <span key={i}>★</span>)}
            </div>
            <p className="text-xl md:text-2xl font-medium leading-relaxed mb-8">"{reviews[2].text}"</p>
            <h4 className="font-bold text-lg">{reviews[2].name}</h4>
            <p className="text-blue-200 text-sm">{reviews[2].date}</p>
          </div>
        </div>

      </div>
    </section>
  );
}
