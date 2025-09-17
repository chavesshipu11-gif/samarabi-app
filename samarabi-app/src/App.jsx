import React, { useState } from "react";

export default function SamarabiApp() {
  const [menu] = useState([
    { id: 1, title: "Cóctel Clásico de Camarón", description: "Camarón fresco con jitomate, cebolla y limón", price: 7.5 },
    { id: 2, title: "Samarabi Especial", description: "Camarón, mango, aguacate y toque picante", price: 9.0 },
    { id: 3, title: "Pulpo a la Brava", description: "Pulpo tierno con salsa cítrica", price: 11.0 },
    { id: 4, title: "Michelada Samarabi", description: "Clásica con chile, limón y sal de la casa", price: 5.0 },
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="p-6 flex items-center justify-between bg-blue-700 text-white">
        <div className="flex items-center gap-4">
          <img src="/logo.png" alt="Samarabi Logo" className="w-16 h-auto" />
          <h1 className="text-2xl font-bold">Coctelería Samarabi</h1>
        </div>
        <button className="px-4 py-2 bg-orange-500 rounded-lg">Reservar</button>
      </header>

      {/* Hero */}
      <section className="text-center py-12 bg-blue-100">
        <h2 className="text-3xl font-bold text-blue-800">El placer del mar, en cada plato</h2>
        <p className="mt-2 text-gray-600">Cócteles frescos, bebidas y ambiente relajado 🎶</p>
      </section>

      {/* Menú */}
      <main className="max-w-4xl mx-auto p-6">
        <h3 className="text-2xl font-semibold mb-4">Nuestro Menú</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {menu.map((item) => (
            <div key={item.id} className="p-4 bg-white rounded-lg shadow">
              <h4 className="text-lg font-bold">{item.title}</h4>
              <p className="text-gray-600 text-sm">{item.description}</p>
              <p className="mt-2 font-semibold text-blue-700">${item.price.toFixed(2)}</p>
              <button className="mt-2 px-3 py-1 bg-blue-600 text-white rounded">Pedir</button>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="p-6 bg-blue-700 text-white text-center">
        <p>📍 Calle Mar 123 | Tel: (555) 123-4567</p>
        <p>Horario: Lun-Dom 12:00 - 23:00</p>
      </footer>
    </div>
  );
}
