import project1 from "../assets/residential.jpg";
import project2 from "../assets/commercial.jpg";
import rect from "../assets/industrial.jpg";

const projects = [
  {
    image: project1,
    title: "Residential Apartment",
    location: "Greater Noida, India",
    desc: "Modern residential apartment built with premium materials and contemporary design."
  },
  {
    image: project2,
    title: "Commercial Complex",
    location: "Noida Sector 62",
    desc: "High-rise commercial building designed for corporate offices and retail spaces."
  },
  {
    image: rect,
    title: "Industrial Warehouse",
    location: "Yamuna Expressway",
    desc: "Large-scale industrial warehouse with safety-focused structural planning."
  }
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="w-full py-16 md:py-24 lg:py-28 bg-white relative z-10"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-32">

        {/* Section Header */}
        <div className="text-center mb-14">
          <p
            className="text-gray-500 mb-3 text-sm sm:text-base"
            data-aos="fade-up"
          >
            Our Projects
          </p>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A1A44]"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            Recent Construction Work
          </h2>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project, index) => (
            <div
              key={index}
              className="group"
              data-aos="fade-up"
              data-aos-delay={index * 150}
            >
              {/* Image */}
              <div className="relative overflow-hidden rounded-lg shadow-lg">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-60 object-cover transition-transform duration-500
                             group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="pt-5 px-1">
                <h3 className="text-xl font-semibold text-[#0A1A44] mb-1">
                  {project.title}
                </h3>

                <p className="text-sm text-gray-500 mb-2">
                  {project.location}
                </p>

                <p className="text-gray-600 text-sm leading-relaxed">
                  {project.desc}
                </p>
              </div>
            </div>
          ))}

        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <button
            className="bg-blue-600 hover:bg-blue-700 transition
                       text-white px-8 py-2 rounded-full font-medium text-sm sm:text-base"
            data-aos="fade-up"
            data-aos-delay="500"
          >
            View All Projects
          </button>
        </div>

      </div>
    </section>
  );
};

export default Projects;
