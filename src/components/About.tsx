export default function About() {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-50/50 -skew-x-12 transform origin-top translate-x-20 -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://content.jdmagicbox.com/v2/comp/hyderabad/h3/040pxx40.xx40.231212200632.p2h3/catalogue/gvs-dental-kukatpally-hyderabad-dentists-brdn1hqqn6.jpg" 
                alt="Modern dental equipment" 
                className="w-full h-64 object-cover rounded-2xl shadow-lg mt-8"
              />
              <img 
                src="https://content.jdmagicbox.com/v2/comp/hyderabad/h3/040pxx40.xx40.231212200632.p2h3/catalogue/gvs-dental-kukatpally-hyderabad-dentists-vga3lipxji-250.jpg" 
                alt="Dentist with patient" 
                className="w-full h-80 object-cover rounded-2xl shadow-lg"
              />
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-4 animate-float">
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center text-accent">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">15+</p>
                <p className="text-sm text-gray-500 font-medium">Years Experience</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="text-accent font-bold tracking-wider uppercase text-sm mb-2 block">About GVS Dental</span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-primary mb-6 leading-tight">
              We Create <span className="text-accent">Beautiful</span> and Healthy Smiles
            </h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              Welcome to GVS Dental Clinic, where exceptional dental care meets compassionate service. Located in the heart of Kukatpally, opposite Sangamithra School, our clinic is renowned for maintaining the highest standards of hygiene and patient comfort.
            </p>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Led by the highly experienced <strong>Dr. G. V. Seshu</strong>, our team is dedicated to providing painless and affordable treatments. Whether you need a simple consultation or advanced procedures like caps and crowns, we utilize state-of-the-art technology to ensure precision in every treatment.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              <div className="flex items-start gap-3">
                <div className="text-accent mt-1">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">5-Star Hygiene</h4>
                  <p className="text-sm text-gray-500 mt-1">Immaculately clean, state-of-the-art facility.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="text-accent mt-1">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Expert Doctor</h4>
                  <p className="text-sm text-gray-500 mt-1">Highly experienced & professional care.</p>
                </div>
              </div>
            </div>

            <a href="#contact" className="btn-primary inline-flex items-center gap-2">
              Book Your Consultation
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
              </svg>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
