import FadeIn from "./FadeIn";

export default function Experience() {
  return (
    <section id="experience" className="p-10 scroll-mt-24">
      <FadeIn>
        {/* Main Section Container - Guarantees background and text contrast */}
        <div className="bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-100 p-6 rounded-lg shadow-md">
          
          {/* Section Heading - Safely inside the container */}
          <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white border-b pb-2 border-gray-300 dark:border-gray-700">
            Experience
          </h2>

          {/* Job Title / Role Heading */}
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
            Python Developer & Web Development Learner
          </h3>

          {/* Experience Description */}
          <p className="mt-3 leading-relaxed">
            Built projects using Python, HTML, CSS, JavaScript,
            Git, GitHub, and Next.js while continuously improving
            programming and problem-solving skills.
          </p>
        </div>
      </FadeIn>
    </section>
  );
}