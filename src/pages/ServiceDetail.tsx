
import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';
import { asset } from '@/lib/utils';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const serviceData = {
  commercial: {
    title: "Commercial Cleaning",
    description: "Professional cleaning solutions for businesses of all sizes.",
    image: "/images/commercial-cleaning.jpg",
    benefits: [
      "Create a healthier workplace environment",
      "Improve productivity and staff morale",
      "Maintain a professional image for clients",
      "Extend the lifespan of office equipment and furnishings"
    ],
    features: [
      "Complete floor care (vacuuming, mopping, polishing)",
      "Sanitizing high-touch surfaces",
      "Restroom cleaning and restocking",
      "Window and glass cleaning",
      "Dusting and surface cleaning",
      "Trash removal and recycling"
    ]
  },
  office: {
    title: "Office Cleaning",
    description: "Keep your workspace pristine with our thorough office cleaning services.",
    image: "/images/office-cleaning.jpg",
    benefits: [
      "Promote a healthy work environment",
      "Reduce sick days and increase productivity",
      "Make a positive impression on clients and visitors",
      "Customize cleaning schedules around your business hours"
    ],
    features: [
      "Desk and workstation cleaning",
      "Conference room preparation",
      "Kitchen and break room sanitization",
      "Computer and electronics dusting",
      "Carpet cleaning and floor maintenance",
      "Regular and deep cleaning options"
    ]
  },
  apartment: {
    title: "Apartment Cleaning",
    description: "Comprehensive apartment cleaning tailored to your specific needs.",
    image: "/images/apartment-cleaning.jpg",
    benefits: [
      "Save time and enjoy a clean living space",
      "Professional cleaning for hard-to-reach areas",
      "Flexible scheduling for busy professionals",
      "Customized cleaning plans to suit your needs"
    ],
    features: [
      "Complete bathroom and kitchen cleaning",
      "Bedroom and living area dusting and vacuuming",
      "Floor cleaning and polishing",
      "Interior window cleaning",
      "Appliance exterior cleaning",
      "Baseboards and vent dusting"
    ]
  },
  house: {
    title: "House Cleaning",
    description: "Detail-oriented home cleaning services that leave your house spotless.",
    image: "/images/house-cleaning.jpg",
    benefits: [
      "Reclaim your free time for family and hobbies",
      "Maintain a healthy environment for your family",
      "Reduce allergens and improve air quality",
      "Consistent cleaning results from professional cleaners"
    ],
    features: [
      "Whole-home dusting and surface cleaning",
      "Bathroom sanitizing and disinfecting",
      "Kitchen deep cleaning",
      "Floor vacuuming, mopping, and polishing",
      "Bed making and linen changing (optional)",
      "Custom cleaning checklists available"
    ]
  },
  "end-of-lease": {
    title: "End of Lease Cleaning",
    description: "Get your full bond back with our thorough end of lease cleaning service.",
    image: "/images/end-of-lease-cleaning.jpg",
    benefits: [
      "Maximize your bond refund",
      "Reduce stress during your move",
      "Meet all property manager requirements",
      "Professional cleaning that satisfies inspection standards"
    ],
    features: [
      "Deep cleaning of all rooms",
      "Inside cabinet and drawer cleaning",
      "Oven and appliance deep cleaning",
      "Wall spot cleaning and mark removal",
      "Window tracks and sliding door cleaning",
      "Garage and outdoor area cleanup"
    ]
  },
  ndis: {
    title: "NDIS & Aged Care Cleaning",
    description: "Specialized cleaning services for NDIS participants and elderly clients.",
    image: "/images/ndis-aged-care.jpg",
    benefits: [
      "NDIS-approved provider",
      "Staff trained in accessibility needs",
      "Improved safety and hygiene for vulnerable clients",
      "Cleaning plans adapted to individual requirements"
    ],
    features: [
      "Thorough sanitization of high-touch surfaces",
      "Accessible bathroom and kitchen cleaning",
      "Assistance with organization and decluttering",
      "Mobility-focused space arrangement",
      "Allergy and chemical sensitivity considerations",
      "Regular scheduled cleaning and monitoring"
    ]
  },
  gardening: {
    title: "Gardening Services",
    description: "Complete garden maintenance and landscaping services.",
    image: "/images/gardening-services.jpg",
    benefits: [
      "Enhance your property's curb appeal",
      "Maintain healthy plants and lawn",
      "Professional guidance for garden planning",
      "Regular maintenance to prevent overgrowth"
    ],
    features: [
      "Lawn mowing and edging",
      "Garden bed maintenance and weeding",
      "Pruning and hedge trimming",
      "Fertilizing and soil amendment",
      "Seasonal planting and garden design",
      "Irrigation system maintenance"
    ]
  }
};

const ServiceDetail = () => {
  const { serviceId } = useParams<{ serviceId: keyof typeof serviceData }>();
  const service = serviceId ? serviceData[serviceId as keyof typeof serviceData] : null;
  
  if (!service) {
    return (
      <>
        <Navbar />
        <div className="min-h-[50vh] flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Service Not Found</h2>
            <p className="mb-6">Sorry, we couldn't find the service you're looking for.</p>
            <Link to="/services">
              <Button className="bg-clean-blue hover:bg-blue-600 text-white">
                View All Services
              </Button>
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }
  
  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl font-bold mb-4">{service.title}</h1>
              <p className="text-xl text-gray-600">
                {service.description}
              </p>
            </div>
          </div>
        </section>

        {/* Service Overview */}
        <section className="section-padding">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <h2 className="text-3xl font-bold mb-4">Professional {service.title}</h2>
                <p className="text-gray-700 mb-6">
                  Our {service.title.toLowerCase()} service is designed to provide exceptional results that exceed your expectations. 
                  Whether you need a one-time clean or regular service, our professional team has the expertise and equipment to deliver outstanding results.
                </p>
                
                <h3 className="text-xl font-semibold mb-4">Benefits</h3>
                <ul className="space-y-2 mb-6">
                  {service.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="text-clean-blue mr-2 h-5 w-5 flex-shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
                
                <Link to="/contact">
                  <Button className="bg-clean-blue hover:bg-blue-600 text-white">
                    Get a Free Quote
                  </Button>
                </Link>
              </div>
              
              <div className="order-1 lg:order-2 relative">
                <div className="absolute inset-0 bg-clean-blue rounded-lg transform rotate-3 opacity-20"></div>
                <img 
                  src={asset(service.image)}
                  alt={service.title} 
                  className="rounded-lg shadow-xl relative z-10 w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="section-padding bg-gray-50">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-3">What's Included</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Our comprehensive {service.title.toLowerCase()} service includes:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.features.map((feature, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                  <div className="w-10 h-10 rounded-full bg-clean-light-blue flex items-center justify-center mb-4">
                    <span className="text-clean-blue font-bold">{index + 1}</span>
                  </div>
                  <p className="text-gray-700">{feature}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Schedule Your Service?</h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Contact us today to book your {service.title.toLowerCase()} service or request a free quote.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/contact">
                <Button className="bg-clean-blue hover:bg-blue-600 text-white">
                  Get a Quote
                </Button>
              </Link>
              <Link to="/services">
                <Button variant="outline" className="border-clean-blue text-clean-blue hover:bg-clean-light-blue">
                  View All Services
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default ServiceDetail;
