
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Building, House, Calendar, TreeDeciduous, Building2, Bed } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ServiceCard from '@/components/ServiceCard';
import { asset } from '@/lib/utils';

const ServicesPage = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);

  const services = [
    {
      title: "Commercial Cleaning",
      icon: Building,
      description: "Professional cleaning solutions for businesses of all sizes to maintain a clean, healthy, and productive environment.",
      path: "/services/commercial",
      image: "/images/commercial-cleaning.jpg"
    },
    {
      title: "Office Cleaning",
      icon: Building2,
      description: "Keep your workspace pristine with our thorough office cleaning services, from daily maintenance to deep cleaning.",
      path: "/services/office",
      image: "/images/office-cleaning.jpg"
    },
    {
      title: "Apartment Cleaning",
      icon: Bed,
      description: "Comprehensive apartment cleaning tailored to your specific needs and schedule. Perfect for busy professionals.",
      path: "/services/apartment",
      image: "/images/apartment-cleaning.jpg"
    },
    {
      title: "House Cleaning",
      icon: House,
      description: "Detail-oriented home cleaning services that leave your house spotless, from regular maintenance to deep cleaning.",
      path: "/services/house",
      image: "/images/house-cleaning.jpg"
    },
    {
      title: "End of Lease Cleaning",
      icon: Calendar,
      description: "Get your full bond back with our thorough end of lease cleaning service. We ensure your property meets all inspection requirements.",
      path: "/services/end-of-lease",
      image: "/images/end-of-lease-cleaning.jpg"
    },
    {
      title: "NDIS & Aged Care",
      icon: Building,
      description: "Specialized cleaning services for NDIS participants and elderly clients, focusing on safety, hygiene, and accessibility.",
      path: "/services/ndis",
      image: "/images/ndis-aged-care.jpg"
    },
    {
      title: "Gardening Services",
      icon: TreeDeciduous,
      description: "Complete garden maintenance and landscaping services for a beautiful outdoor space, including lawn care and planting.",
      path: "/services/gardening",
      image: "/images/gardening-services.jpg"
    },
  ];

  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative bg-clean-gray py-16 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src={asset("/images/services-hero.jpg")}
              alt="Professional cleaning services"
              className="w-full h-full object-cover opacity-20"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl font-bold mb-4 text-clean-black">Our Services</h1>
              <p className="text-xl text-clean-black">
                We provide a comprehensive range of professional cleaning and gardening services
                tailored to meet your specific needs.
              </p>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="section-padding">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <ServiceCard
                  key={index}
                  title={service.title}
                  description={service.description}
                  icon={service.icon}
                  path={service.path}
                  image={service.image}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="section-padding bg-clean-gray">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-3 text-clean-black">Our Cleaning Process</h2>
              <p className="text-clean-black max-w-2xl mx-auto">
                We follow a systematic approach to ensure consistent, high-quality results.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  step: "1",
                  title: "Initial Assessment",
                  description: "We evaluate your space and specific cleaning requirements"
                },
                {
                  step: "2",
                  title: "Custom Plan",
                  description: "We create a tailored cleaning plan for your property"
                },
                {
                  step: "3",
                  title: "Professional Cleaning",
                  description: "Our trained team executes the cleaning with precision"
                },
                {
                  step: "4",
                  title: "Quality Inspection",
                  description: "We perform a final check to ensure everything meets our standards"
                }
              ].map((item, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                  <div className="w-12 h-12 bg-clean-cyan rounded-full flex items-center justify-center text-white font-bold text-xl mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-clean-black">{item.title}</h3>
                  <p className="text-clean-black">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="section-padding scroll-mt-16">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-3 text-clean-black">Frequently Asked Questions</h2>
              <p className="text-clean-black max-w-2xl mx-auto">
                Find answers to common questions about our cleaning services.
              </p>
            </div>

            <div className="max-w-3xl mx-auto space-y-6">
              {[
                {
                  question: "What cleaning products do you use?",
                  answer: "We use eco-friendly, non-toxic cleaning products that are safe for children, pets, and the environment while still providing excellent cleaning results."
                },
                {
                  question: "Do I need to be home during the cleaning?",
                  answer: "No, you don't need to be present. Many of our clients provide a key or access instructions. We ensure all security measures are followed."
                },
                {
                  question: "How do you price your cleaning services?",
                  answer: "Our pricing is based on the size of your space, the type of service requested, and the frequency of cleaning. We provide detailed quotes after assessing your specific needs."
                },
                {
                  question: "Can I request the same cleaning team for regular service?",
                  answer: "Yes, we strive to send the same cleaning professionals to your property for consistent service and to build trust and familiarity."
                },
              ].map((item, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                  <h3 className="text-xl font-semibold mb-2 text-clean-black">{item.question}</h3>
                  <p className="text-clean-black">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default ServicesPage;