
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';

const ContactPage = () => {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="bg-clean-gray py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl font-bold mb-4 text-clean-black">Contact Us</h1>
              <p className="text-xl text-clean-black">
                Get in touch with our team for a free quote or to learn more about our services.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="section-padding">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-2xl font-semibold mb-6 text-clean-black">Request a Quote</h2>
                <ContactForm />
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-6 text-clean-black">Contact Information</h2>
                <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
                  <h3 className="text-xl font-medium mb-4 text-clean-black">Our Office</h3>
                  <div className="space-y-3 text-clean-black">
                    <p><strong>Address:</strong> 7/87-89, Meredith Street, Bankstone, NSW, Australia</p>
                    <p><strong>Phone:</strong> +61476649815</p>
                    <p><strong>Phone:</strong> +61423718202</p>
                    <p><strong>Email:</strong> info@veryableservices.com</p>
                    <p><strong>Email:</strong> veryableservices@gmail.com</p>
                    <p><strong>Hours:</strong> Monday - Friday: 8am - 6pm, Saturday: 9am - 3pm</p>
                  </div>
                </div>


              </div>
            </div>
          </div>
        </section>


      </main>
      <Footer />
    </>
  );
};

export default ContactPage;
