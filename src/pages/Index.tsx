
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Building, House, Calendar, Trash, TreeDeciduous, Building2, Bed } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ServiceCard from '@/components/ServiceCard';
import TestimonialCard from '@/components/TestimonialCard';
import Carousel3D, { Carousel3DItem } from '@/components/Carousel3D';
import Aurora from '@/components/Aurora';

const Index = () => {
  const services: Carousel3DItem[] = [{
    id: 1,
    title: "Commercial Cleaning",
    brand: "VIAS",
    description: "Professional cleaning solutions for businesses of all sizes to maintain a clean, healthy, and productive environment.",
    tags: ["Commercial", "Business", "Professional", "Health"],
    imageUrl: "/images/commercial-cleaning.jpg",
    link: "/services/commercial"
  }, {
    id: 2,
    title: "Office Cleaning",
    brand: "VIAS",
    description: "Keep your workspace pristine with our thorough office cleaning services, from daily maintenance to deep cleaning.",
    tags: ["Office", "Workspace", "Daily", "Maintenance"],
    imageUrl: "/images/office-cleaning.jpg",
    link: "/services/office"
  }, {
    id: 3,
    title: "Apartment Cleaning",
    brand: "VIAS",
    description: "Comprehensive apartment cleaning tailored to your specific needs and schedule. Perfect for busy professionals.",
    tags: ["Apartment", "Residential", "Flexible", "Professional"],
    imageUrl: "/images/apartment-cleaning.jpg",
    link: "/services/apartment"
  }, {
    id: 4,
    title: "House Cleaning",
    brand: "VIAS",
    description: "Detail-oriented home cleaning services that leave your house spotless, from regular maintenance to deep cleaning.",
    tags: ["House", "Home", "Detail", "Spotless"],
    imageUrl: "/images/house-cleaning.jpg",
    link: "/services/house"
  }, {
    id: 5,
    title: "End of Lease Cleaning",
    brand: "VIAS",
    description: "Get your full bond back with our thorough end of lease cleaning service. We ensure your property meets all inspection requirements.",
    tags: ["Bond", "Lease", "Inspection", "Guarantee"],
    imageUrl: "/images/end-of-lease-cleaning.jpg",
    link: "/services/end-of-lease"
  }, {
    id: 6,
    title: "NDIS & Aged Care",
    brand: "VIAS",
    description: "Specialized cleaning services for NDIS participants and elderly clients, focusing on safety, hygiene, and accessibility.",
    tags: ["NDIS", "Aged Care", "Safety", "Specialized"],
    imageUrl: "/images/ndis-aged-care.jpg",
    link: "/services/ndis"
  }, {
    id: 7,
    title: "Gardening Services",
    brand: "VIAS",
    description: "Complete garden maintenance and landscaping services for a beautiful outdoor space, including lawn care and planting.",
    tags: ["Garden", "Landscaping", "Maintenance", "Outdoor"],
    imageUrl: "/images/gardening-services.jpg",
    link: "/services/gardening"
  }];

  const testimonials = [{
    name: "Sarah Johnson",
    role: "Homeowner",
    content: "Very Able Services has been cleaning my home for over a year and they never disappoint. Their attention to detail is outstanding!"
  }, {
    name: "Michael Rogers",
    role: "Office Manager",
    content: "We switched to Very Able Services for our office cleaning and noticed the difference immediately. Highly recommended for any business."
  }, {
    name: "Emma Thompson",
    role: "Property Manager",
    content: "Their end of lease cleaning service is fantastic. Every tenant gets their bond back in full thanks to their thorough work."
  }];

  return <>
    <Navbar />
    <main>
      {/* Hero Section */}
      <section className="hero-gradient py-20">
        <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2 mb-10 lg:mb-0 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold text-clean-black mb-4">
              Professional Cleaning & Gardening Services
            </h1>
            <p className="text-xl text-clean-black mb-8">
              Experience spotless spaces with our premium cleaning services for homes and businesses.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-clean-cyan hover:bg-clean-cyan/90 text-white">
                <Link to="/contact">Get a Quote</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-clean-green text-clean-green hover:bg-clean-green hover:text-white">
                <Link to="/services">Our Services</Link>
              </Button>
            </div>
          </div>
          <div className="lg:w-1/2 flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="absolute inset-0 bg-clean-cyan rounded-lg transform rotate-3 opacity-20"></div>
              <img alt="Professional Cleaning Services" className="rounded-lg shadow-xl relative z-10" src="https://res.cloudinary.com/dqk8ildas/image/upload/v1755126220/cleaning_hero_jochtl.jpg" />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Why Choose Very Able Services?</h2>
            <p className="text-clean-black max-w-2xl mx-auto">
              We provide exceptional cleaning and gardening services that exceed expectations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[{
              title: "Experienced Team",
              description: "Our professional cleaners have years of experience and training."
            }, {
              title: "Eco-friendly Products",
              description: "We use environmentally friendly cleaning products that are safe for your family."
            }, {
              title: "Satisfaction Guarantee",
              description: "If you're not happy, we'll come back and clean again at no extra cost."
            }, {
              title: "Flexible Scheduling",
              description: "We work around your schedule to provide convenient cleaning times."
            }].map((item, index) => <div key={index} className="bg-clean-gray p-6 rounded-lg text-center hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-clean-green rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl font-bold">{index + 1}</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-clean-black">{item.title}</h3>
              <p className="text-clean-black">{item.description}</p>
            </div>)}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-clean-gray">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3 text-clean-black">Our Services</h2>
            <p className="text-clean-black max-w-2xl mx-auto">
              Comprehensive cleaning and gardening solutions tailored to your needs.
            </p>
          </div>

          <Carousel3D
            items={services}
            autoRotate={true}
            rotateInterval={4000}
            cardHeight={500}
          />

          <div className="text-center mt-10">
            <Button asChild className="bg-clean-cyan hover:bg-clean-cyan/90 text-white">
              <Link to="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
        <section className="py-20 bg-clean-cyan text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready for a Cleaner Space?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Get a free quote today and experience the difference with our professional cleaning services.
            </p>
            <Button asChild size="lg" variant="secondary" className="bg-white text-clean-cyan hover:bg-clean-gray">
              <Link to="/contact">Request a Free Quote</Link>
            </Button>
          </div>
        </section>

        {/* Testimonials */}
        <section className="section-padding bg-white">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-3 text-clean-black">What Our Clients Say</h2>
              <p className="text-clean-black max-w-2xl mx-auto">
                Don't just take our word for it - hear from our satisfied customers.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((testimonial, index) => <TestimonialCard key={index} name={testimonial.name} role={testimonial.role} content={testimonial.content} />)}
            </div>
          </div>
        </section>
    </main>
    <Footer />
  </>;
};

export default Index;
