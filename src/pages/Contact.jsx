import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const change = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    alert(`Pesan terkirim!\nNama: ${form.name}\nEmail: ${form.email}`);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="py-16 px-5 text-center">
      <h1 className="text-3xl font-bold">Kontak Saya</h1>

      <form
        onSubmit={submit}
        className="flex flex-col gap-4 max-w-md mx-auto mt-8"
      >
        <Input
          name="name"
          placeholder="Nama"
          value={form.name}
          onChange={change}
          required
        />

        <Input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={change}
          required
        />

        <Textarea
          name="message"
          value={form.message}
          onChange={change}
          placeholder="Pesan Anda"
          required
        />

        <Button type="submit">Kirim Pesan</Button>
      </form>
    </div>
  );
}
