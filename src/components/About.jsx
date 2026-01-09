import emp1 from "../assets/emp1.jpg";
import emp2 from "../assets/emp2.jpg";
import emp3 from "../assets/emp3.jpg";

const About = () => {
  const employers = [
    { id: 1, name: "Nishant Barhela", role: "Founder & CEO", image: emp1 },
    { id: 2, name: "Rishipal", role: "CTO", image: emp2 },
    { id: 3, name: "Sankit Tongar", role: "Lead Designer", image: emp3 },
  ];

  return (
    <section id="about" className="w-full py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading - Fade Down */}
        <h2
          className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4"
          data-aos="fade-down"
        >
          Meet Our Team
        </h2>

        <p
          className="text-center text-gray-600 mb-14"
          data-aos="fade-down"
          data-aos-delay="150"
        >
          The people behind our company
        </p>

        {/* Employers - Fade Up */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {employers.map((emp, index) => (
            <div
              key={emp.id}
              data-aos="fade-up"
              data-aos-delay={index * 150}
              className="border border-gray-200 rounded-2xl p-8 text-center
                         hover:shadow-lg transition duration-300"
            >
              <img
                src={emp.image}
                alt={emp.name}
                className="w-32 h-32 mx-auto rounded-full object-cover mb-5"
              />

              <h3 className="text-xl font-semibold text-gray-900">
                {emp.name}
              </h3>
              <p className="text-gray-500 text-sm mt-1">
                {emp.role}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default About;
