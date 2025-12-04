export default function About() {
  return (
    <div className="max-w-3xl mx-auto py-16 px-5 text-center">
      <h1 className="text-3xl font-bold mb-6">Tentang Saya</h1>

      <p className="text-lg mb-5">
        Saya adalah developer yang berpengalaman dalam membangun website modern,
        responsif, dan cepat menggunakan React, Tailwind, dan shadcn.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-3">Keahlian</h2>
      <ul className="text-left mx-auto w-fit text-lg">
        <li>• Frontend Development (React)</li>
        <li>• UI Framework (Tailwind, Shadcn/UI)</li>
        <li>• REST API Integration</li>
      </ul>
    </div>
  );
}
