import FadeIn from "./FadeIn";

export default function Contact() {
  return (
    <section id="contact" className="p-10 scroll-mt-24">
      <FadeIn>
        {/* Main Section Container - Forces background and text contrast exactly like About.tsx */}
        <div className="bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-100 p-6 rounded-lg shadow-md space-y-4">
          
          {/* Section Heading - Placed safely inside the container box */}
          <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white border-b pb-2 border-gray-300 dark:border-gray-700">
            Contact
          </h2>

          {/* Email Row */}
          <p className="leading-relaxed">
            📧 Email:
            <a
              href="mailto:atharavkalore10@gmail.com"
              className="text-blue-600 dark:text-blue-400 font-medium ml-2 hover:underline transition-colors"
            >
              atharavkalore10@gmail.com
            </a>
          </p>

          {/* GitHub Row */}
          <p className="leading-relaxed">
            💻 GitHub:
            <a
              href="https://github.com/atharavkalore10"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 font-medium ml-2 hover:underline transition-colors"
            >
              github.com/atharavkalore10
            </a>
          </p>

          {/* LinkedIn Row */}
          <p className="leading-relaxed">
            🔗 LinkedIn:
            <a
              href="https://www.linkedin.com/in/atharav-kalore-275513412/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 font-medium ml-2 hover:underline transition-colors"
            >
              Atharav Kalore
            </a>
          </p>
        </div>
      </FadeIn>
    </section>
  );
}