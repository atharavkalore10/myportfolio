import FadeIn from "./FadeIn";

export default function Skills() {
  const skills = [
    "Python",
    "Java",
    "HTML",
    "CSS",
    "JavaScript",
    "Git",
    "GitHub",
    "React",
    "Next.js",
  ];

  return (
    <section id="skills" className="p-10 scroll-mt-24">
      <FadeIn>
        {/* Main Section Container - Forces background and text contrast */}
        <div className="bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-100 p-6 rounded-lg shadow-md">
          
          {/* Section Heading - Safely inside the container box */}
          <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white border-b pb-2 border-gray-300 dark:border-gray-700">
            Skills
          </h2>

          {/* Skills Grid/Flex container */}
          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 px-4 py-2 rounded-lg font-medium text-sm shadow-sm border border-gray-200 dark:border-gray-800 transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>

        </div>
      </FadeIn>
    </section>
  );
}