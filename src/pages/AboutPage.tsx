
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const AboutPage = () => {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="bg-clean-gray py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl font-bold mb-4 text-clean-black">About Very Able Services</h1>
              <p className="text-xl text-clean-black">
                Your trusted partner for professional cleaning and gardening services.
              </p>
            </div>
          </div>
        </section>

        {/* Our Story Section */}
        <section className="section-padding">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-4 text-clean-black">Our Story</h2>
                <p className="text-clean-black mb-4">
                  Founded recently, Very Able Services started as a small business with a simple mission: to provide exceptional cleaning services that exceed customer expectations. Over time, we've grown to become a trusted name in the cleaning industry, serving both residential and commercial clients.
                </p>
                <p className="text-clean-black mb-4">
                  What sets us apart is our unwavering commitment to quality, attention to detail, and personalized service. We understand that each space is unique, and we tailor our cleaning approach to meet your specific needs.
                </p>
                <p className="text-clean-black">
                  Today, with a team of highly trained professionals and using the latest cleaning techniques and eco-friendly products, we continue to deliver on our promise of excellence in every cleaning job.
                </p>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-clean-cyan rounded-lg transform rotate-3 opacity-20"></div>
                <img
                  src="https://fastmaidservice.com/wp-content/uploads/2024/02/House-Cleaning-Service-2048x1367.jpeg"
                  alt="Very Able Services Team"
                  className="rounded-lg shadow-xl relative z-10"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Our Values Section */}
        <section className="section-padding bg-clean-gray">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-3 text-clean-black">Our Values</h2>
              <p className="text-clean-black max-w-2xl mx-auto">
                These core principles guide everything we do at Very Able Services.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: "Quality",
                  description: "We never compromise on quality, using only the best products and techniques."
                },
                {
                  title: "Reliability",
                  description: "Count on us to show up on time and deliver consistent results, every time."
                },
                {
                  title: "Integrity",
                  description: "We operate with honesty and transparency in all our business dealings."
                },
                {
                  title: "Sustainability",
                  description: "We're committed to eco-friendly practices that protect our planet."
                }
              ].map((value, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                  <h3 className="text-xl font-semibold mb-3 text-clean-black">{value.title}</h3>
                  <p className="text-clean-black">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>



        {/* CTA Section */}
        <section className="py-20 bg-clean-cyan text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Experience the Very Able Services Difference?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Contact us today to schedule your cleaning service or request a free quote.
            </p>
            <Link
              to="/contact"
              className="inline-block bg-white text-clean-cyan py-3 px-6 rounded-lg font-semibold hover:bg-clean-gray transition-colors"
            >
              Contact Us Today
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default AboutPage;