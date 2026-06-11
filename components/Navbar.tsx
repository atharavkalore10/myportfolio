import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-white text-black dark:bg-gray-900 dark:text-white shadow-md z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        <h1 className="text-xl font-bold">Atharav Kalore</h1>

        <div className="flex items-center gap-6">
          <a href="#about" className="hover:text-blue-400">
            About
          </a>

          <a href="#skills" className="hover:text-blue-400">
            Skills
          </a>

          <a href="#experience" className="hover:text-blue-400">
            Experience
          </a>

          <a href="#projects" className="hover:text-blue-400">
            Projects
          </a>

          <a href="#certifications" className="hover:text-blue-400">
            Certifications
          </a>

          <a href="#contact" className="hover:text-blue-400">
            Contact
          </a>

          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}