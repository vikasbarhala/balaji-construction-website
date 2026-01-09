const WhatsAppButton = () => {
  const phoneNumber = "919310022007"; // country code + number (no +)
  const message =
    "Hello, I am looking for construction services. Please contact me.";

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-green-600 text-white px-5 py-3 rounded-full shadow-lg hover:bg-green-700 transition"
      aria-label="Chat on WhatsApp"
    >
      <span className="text-2xl">💬</span>
      <span className="hidden md:block font-semibold">
        WhatsApp Us
      </span>
    </a>
  );
};

export default WhatsAppButton;
