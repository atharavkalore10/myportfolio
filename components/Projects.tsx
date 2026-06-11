import FadeIn from "./FadeIn";

export default function Projects() {
  return (
    <section id="projects" className="p-10 scroll-mt-24">
      <FadeIn>
        {/* Main Section Container - Forces background and text contrast */}
        <div className="bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-100 p-6 rounded-lg shadow-md">
          
          {/* Section Heading - Safely inside the container box */}
          <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white border-b pb-2 border-gray-300 dark:border-gray-700">
            Projects
          </h2>

          {/* Project Card Container */}
          <div className="border border-gray-200 dark:border-gray-800 p-5 rounded-md bg-white dark:bg-gray-950/40">
            
            {/* Project Title */}
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
              Weather Application
            </h3>

            {/* Project Description */}
            <p className="mt-3 leading-relaxed">
              Developed a Weather Application using HTML, CSS,
              JavaScript and Open-Meteo API. Users can search
              cities and view real-time weather information.
            </p>

            {/* GitHub Link Button - Enhanced contrast for theme switching */}
            <a
              href="https://github.com/atharavkalore10"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 bg-blue-600 dark:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm hover:bg-blue-700 dark:hover:bg-blue-600 hover:scale-102 transition"
            >
              View on GitHub
            </a>
          </div>

        </div>
      </FadeIn>
    </section>
  );
}