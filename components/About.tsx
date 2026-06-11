import FadeIn from "./FadeIn";

export default function About() {
  return (
    <section id="about" className="p-10 scroll-mt-24">
      <FadeIn>
        {/* Main Container */}
        <div className="bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-100 p-6 rounded-lg shadow-md">
          
          {/* Heading is now inside the container with forced high-contrast colors */}
          <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white border-b pb-2 border-gray-300 dark:border-gray-700">
            About Me
          </h2>

          <p className="leading-relaxed">
            Hello! I'm <strong className="text-gray-900 dark:text-white">Atharav Kalore</strong>, a Computer Engineering
            Diploma student at Dr. Panjabrao Deshmukh Polytechnic.
          </p>

          <p className="mt-4 leading-relaxed">
            I am passionate about software development, Python programming,
            web development, and learning modern technologies. I enjoy
            building real-world projects that improve my technical and
            problem-solving skills.
          </p>

          <p className="mt-4 leading-relaxed">
            My current skill set includes Python, Java, HTML, CSS,
            JavaScript, Git, GitHub, React, and Next.js. I am actively
            seeking opportunities to learn, grow, and contribute to
            meaningful projects.
          </p>
        </div>
      </FadeIn>
    </section>
  );
}