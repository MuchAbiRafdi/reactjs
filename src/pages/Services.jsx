export default function Services() {
  const services = [
    {
      title: "Pembuatan Website",
      desc: "Website modern, cepat, responsif, dan SEO Friendly.",
    },
    {
      title: "Aplikasi Mobile",
      desc: "Membangun aplikasi Android & iOS menggunakan Flutter.",
    },
    {
      title: "IT Consultant",
      desc: "Membantu digitalisasi bisnis dengan solusi teknologi.",
    },
  ];

  return (
    <div className="py-16 px-5 text-center">
      <h1 className="text-3xl font-bold mb-10">Layanan</h1>

      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {services.map((s, i) => (
          <div
            key={i}
            className="bg-white rounded-xl p-6 shadow-md border hover:shadow-lg transition"
          >
            <h3 className="text-xl font-bold mb-2">{s.title}</h3>
            <p className="text-gray-700">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
