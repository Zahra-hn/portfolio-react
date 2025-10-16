function Projects() {
  const projects = [
    {
      title: "Personal Portfolio",
      description:
        "A simple and elegant portfolio built with React, TypeScript, and Tailwind CSS to showcase my projects and skills.",
      tech: ["React", "Tailwind", "TypeScript"],
      link: "#"
    },
    {
      title: "ToDo List App",
      description:
        "A console-based Python app using Object-Oriented Programming to manage daily tasks efficiently.",
      tech: ["Python", "OOP", "CSV"],
      link: "#"
    },
    {
      title: "WordPress Blog SEO",
      description:
        "Helped improve a blog’s search performance using on-page SEO optimization and technical improvements.",
      tech: ["WordPress", "SEO", "Content Writing"],
      link: "#"
    }
  ];

  return (
    <div className="text-center py-10 bg-white text-gray-800">
      <h2 className="text-3xl font-bold mb-6 border-b-4 border-[#334155] inline-block pb-2">
        Projects
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto mt-10">
        {projects.map((project, index) => (
          <div
            key={index}
            className="border border-[#334155] rounded-lg p-25 pl-8 text-left shadow-md hover:shadow-lg transition duration-300"

          >
            <h3 className="text-xl font-semibold text-[#334155] mb-2">{project.title}</h3>
            <p className="text-gray-700 mb-3">{project.description}</p>
            <p className="text-sm text-gray-600 mb-3">
              <span className="font-semibold text-[#334155]">Tech: </span>
              {project.tech.join(", ")}
            </p>
            <a
              href={project.link}
              className="text-[#334155] font-medium hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Project
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;

