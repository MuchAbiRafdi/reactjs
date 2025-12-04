export default function Portfolio() {
  const projects = [
    { title: "Hotel Reservation App", img: "https://via.placeholder.com/300" },
    { title: "POS System", img: "https://via.placeholder.com/300" },
    { title: "Company Website", img: "https://via.placeholder.com/300" },
  ];

  return (
    <div className="py-16 px-5 text-center">
      <h1 className="text-3xl font-bold mb-10">Portfolio</h1>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {projects.map((p, i) => (
          <div key={i} className="bg-white rounded-lg shadow p-4">
            <img src={p.img} alt={p.title} className="rounded mb-3" />
            <h3 className="font-semibold">{p.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}
