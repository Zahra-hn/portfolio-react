function Skills() {
  const skills = [
    "HTML", "CSS", "JavaScript", "React", 
    "Tailwind CSS", "Python", "Git", "WordPress"
  ];

  return (
    <div className="text-center py-8">
      <h2 className="text-3xl font-bold mb-6 border-b-4 border-[#334155] inline-block pb-2">
        مهارت‌ها
      </h2>

      <div className="flex flex-wrap justify-center gap-4 mt-8">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="bg-[#334155] text-white px-6 py-3 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
          >
            {skill}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;
