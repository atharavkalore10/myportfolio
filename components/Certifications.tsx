import FadeIn from "./FadeIn";

export default function Certifications() {
  return (
    <section id="certifications" className="p-10 scroll-mt-24">
      <FadeIn>
        {/* Main Section Container - Forces background and text behaviors exactly like About.tsx */}
        <div className="bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-100 p-6 rounded-lg shadow-md">
          
          {/* Section Heading - Inside the container for absolute visibility */}
          <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white border-b pb-2 border-gray-300 dark:border-gray-700">
            Certifications
          </h2>

          {/* Inner Grid for the individual certification items */}
          <div className="grid md:grid-cols-2 gap-4">
            
            {/* Python Certification Item */}
            <div className="border border-gray-200 dark:border-gray-800 p-4 rounded-md">
              <h3 className="font-semibold text-xl text-gray-900 dark:text-white mb-2">
                Python Programming
              </h3>
              <p className="leading-relaxed">
                Completed hands-on learning and projects in Python.
              </p>
            </div>

            {/* Web Development Certification Item */}
            <div className="border border-gray-200 dark:border-gray-800 p-4 rounded-md">
              <h3 className="font-semibold text-xl text-gray-900 dark:text-white mb-2">
                Web Development
              </h3>
              <p className="leading-relaxed">
                Learned HTML, CSS, JavaScript and responsive web design.
              </p>
            </div>

          </div>
        </div>
      </FadeIn>
    </section>
  );
}