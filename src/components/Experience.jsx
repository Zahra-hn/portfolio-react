function Experience() {
  const experiences = [
    {
      title: "Front-End Intern",
      company: "Websio",
      date: "2025 - Present",
      description:
        "Working on developing responsive websites using React and Tailwind CSS, with a focus on clean design and accessibility."
    },
    {
      title: "Student Project - ToDo List App",
      company: "University Project",
      date: "2024",
      description:
        "Developed a Python-based ToDo List app using OOP concepts and CSV file handling."
    },
    {
      title: "Freelance Content Creator",
      company: "Personal Projects",
      date: "2023",
      description:
        "Created SEO-optimized articles and helped clients improve their website visibility through content strategies."
    }
  ];

  return (
    <div className="text-center py-8 bg-gray-50 text-gray-800">
      <h2 className="text-3xl font-bold mb-6 border-b-4 border-[#334155] inline-block pb-2">
        Experience
      </h2>

      <div className="max-w-3xl mx-auto mt-10 space-y-6 text-left">
        {experiences.map((exp, index) => (
          <div
            key={index}
            className="border-l-4 border-[#334155] pl-4 bg-white shadow-sm p-4 rounded-md"
          >
            <h3 className="text-xl font-semibold text-[#334155]">{exp.title}</h3>
            <p className="text-sm text-gray-600 italic">{exp.company} — {exp.date}</p>
            <p className="mt-2 text-gray-700">{exp.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Experience;

