
function Recommendations() {
  const recs = [
    {
      name: "Dr. Sara Rahimi",
      role: "Professor at University",
      text: "Zahra is an exceptionally creative and dedicated student. Her attention to detail and passion for design make her stand out among her peers."
    },
    {
      name: "Ali Mohammadi",
      role: "Front-End Developer",
      text: "She has a great sense of design and structure. Working with her is always a smooth and professional experience."
    },
    {
      name: "Mina Kaviani",
      role: "Content Strategist",
      text: "Zahra combines technical understanding with artistic intuition — a rare mix that brings balance to every project she’s part of."
    }
  ];

  return (
    <div className="text-center py-10 bg-gray-50 text-gray-800">
      <h2 className="text-3xl font-bold mb-6 border-b-4 border-[#334155] inline-block pb-2">
        Recommendations
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto mt-10">
        {recs.map((rec, index) => (
          <div
            key={index}
            className="bg-white border border-[#334155] p-6 rounded-lg shadow-sm text-left"
          >
            <p className="text-gray-700 italic mb-4">“{rec.text}”</p>
            <p className="text-[#334155] font-semibold">{rec.name}</p>
            <p className="text-sm text-gray-500">{rec.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Recommendations;
