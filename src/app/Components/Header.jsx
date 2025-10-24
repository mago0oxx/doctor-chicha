import React from "react";

export default function Header() {
  return (
    <header className="flex justify-between items-center py-4 border-b-2 border-yellow-300">
      <h1 className="text-3xl font-extrabold text-amber-800">Doctor Chicha</h1>
      <nav className="space-x-4">
        <a href="#productos" className="text-amber-800 font-medium hover:underline">
          Productos
        </a>
        <a href="#nosotros" className="text-amber-800 font-medium hover:underline">
          Nosotros
        </a>
        <a href="#contacto" className="text-amber-800 font-medium hover:underline">
          Contacto
        </a>
      </nav>
    </header>
  );
}
