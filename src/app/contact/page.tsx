import ContactForm from "./ContactForm";

export const metadata = {
  title: "Contact - Sujith Navam",
  description: "Get in touch with the artist.",
};

export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h1 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">
          Contact
        </h1>
        <p className="text-lg text-gray-500 font-light">
          Have an inquiry regarding an artwork or a potential collaboration?
          Please feel free to reach out using the form below.
        </p>
      </div>

      <div className="max-w-3xl mx-auto bg-gray-50 p-8 md:p-12 rounded-2xl">
        <ContactForm />
      </div>

      {/* Alternative Contact Information */}
      <div className="mt-24 text-center">
        <h2 className="text-2xl font-serif text-gray-900 mb-8 border-b border-gray-100 pb-4 inline-block">
          Direct Inquiries
        </h2>
        <div className="flex flex-col md:flex-row justify-center space-y-4 md:space-y-0 md:space-x-16 text-gray-600 font-light">
          <div>
            <span className="block font-medium text-gray-900 mb-1">Email</span>
            <a
              href="mailto:studio@sujithnavam.com"
              className="hover:text-black underline-offset-4 hover:underline">
              studio@sujithnavam.com
            </a>
          </div>
          <div>
            <span className="block font-medium text-gray-900 mb-1">Studio</span>
            <span>New York, NY</span>
          </div>
        </div>
      </div>
    </div>
  );
}
