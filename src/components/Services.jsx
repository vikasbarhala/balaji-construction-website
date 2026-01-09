import { Building2, HardHat, Ruler, Wrench } from "lucide-react";

const Services = () => {
  const services = [
    { Icon: Building2, text: "Residential & Commercial Construction" },
    { Icon: HardHat, text: "Project Management & Supervision" },
    { Icon: Ruler, text: "Architecture & Planning Services" },
    { Icon: Wrench, text: "Renovation & Maintenance Work" },
  ];

  return (
    <section id="services" className="w-full bg-white py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-32">

        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-14">

          {/* LEFT SIDE */}
          <div
            data-aos="fade-right"
            className="text-center lg:text-left"
          >
            <p className="text-gray-500 mb-3 text-sm">
              Our Services
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A1A44] mb-6">
              Quality Construction <br className="hidden sm:block" />
              Solutions
            </h2>

            <p className="text-gray-600 mb-8 text-sm sm:text-base">
              We provide end-to-end construction services with a strong focus on
              quality, safety, and timely delivery.
            </p>

            <button
              data-aos="fade-up"
              data-aos-delay="300"
              className="bg-blue-600 hover:bg-blue-700 transition
                         text-white px-6 py-2 rounded-full text-sm sm:text-base"
            >
              View All Services
            </button>
          </div>

          {/* RIGHT SIDE */}
          <div
            data-aos="fade-left"
            className="space-y-5 md:px-16"
          >
            {services.map((service, index) => (
              <div
                key={index}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                className="flex items-center gap-4"
              >
                <div className="w-10 h-10 flex items-center justify-center
                                rounded-full bg-blue-600 shrink-0">
                  <service.Icon className="w-5 h-5 text-white" />
                </div>

                <span className="text-gray-700 font-medium text-sm sm:text-base">
                  {service.text}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Services;
