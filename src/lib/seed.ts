import type { DatabaseSync } from "node:sqlite";

type SeedProduct = {
  slug: string;
  name: string;
  brand: string;
  category: string;
  description: string;
  price: number; // en soles
  stock: number;
  featured?: boolean;
};

// Productos de ejemplo para la demo. Precios en soles (PEN).
const PRODUCTS: SeedProduct[] = [
  {
    slug: "laptop-zenbook-14-oled",
    name: "Zenbook 14 OLED",
    brand: "ASUS",
    category: "laptops",
    description:
      "Ultraligera de 1.2 kg con pantalla OLED 2.8K de 14\", procesador Intel Core Ultra 7, 16 GB de RAM y SSD de 1 TB. Batería para todo el día y carga rápida USB-C.",
    price: 4899,
    stock: 8,
    featured: true,
  },
  {
    slug: "laptop-macbook-air-13-m3",
    name: "MacBook Air 13\" M3",
    brand: "Apple",
    category: "laptops",
    description:
      "Chip M3 con CPU de 8 núcleos, 8 GB de memoria unificada y 256 GB de almacenamiento. Pantalla Liquid Retina, diseño sin ventilador y hasta 18 horas de batería.",
    price: 5299,
    stock: 5,
  },
  {
    slug: "celular-galaxy-s24",
    name: "Galaxy S24 256 GB",
    brand: "Samsung",
    category: "celulares",
    description:
      "Pantalla Dynamic AMOLED 2X de 6.2\" a 120 Hz, cámara principal de 50 MP, 8 GB de RAM y 256 GB de almacenamiento. Funciones de IA integradas.",
    price: 3499,
    stock: 12,
    featured: true,
  },
  {
    slug: "celular-redmi-note-13-pro",
    name: "Redmi Note 13 Pro",
    brand: "Xiaomi",
    category: "celulares",
    description:
      "Cámara de 200 MP, pantalla AMOLED de 6.67\" a 120 Hz, carga turbo de 67 W y 256 GB de almacenamiento. Gran relación precio-calidad.",
    price: 1299,
    stock: 20,
  },
  {
    slug: "audifonos-wh-1000xm5",
    name: "WH-1000XM5",
    brand: "Sony",
    category: "audio",
    description:
      "Audífonos inalámbricos over-ear con cancelación de ruido líder, 30 horas de batería, micrófonos para llamadas nítidas y conexión multipunto.",
    price: 1399,
    stock: 10,
    featured: true,
  },
  {
    slug: "audifonos-airpods-pro-2",
    name: "AirPods Pro (2.ª gen.)",
    brand: "Apple",
    category: "audio",
    description:
      "Cancelación activa de ruido, modo ambiente adaptativo, audio espacial personalizado y estuche de carga USB-C con altavoz integrado.",
    price: 999,
    stock: 15,
  },
  {
    slug: "parlante-flip-6",
    name: "Flip 6",
    brand: "JBL",
    category: "audio",
    description:
      "Parlante Bluetooth portátil resistente al agua y al polvo (IP67), 12 horas de reproducción y sonido JBL Pro con graves potentes.",
    price: 449,
    stock: 25,
  },
  {
    slug: "reloj-galaxy-watch-6",
    name: "Galaxy Watch6 44 mm",
    brand: "Samsung",
    category: "wearables",
    description:
      "Smartwatch con monitoreo de sueño, ritmo cardiaco y composición corporal. Pantalla Super AMOLED con cristal de zafiro y GPS integrado.",
    price: 1149,
    stock: 9,
  },
  {
    slug: "tablet-ipad-10",
    name: "iPad 10.ª gen. 64 GB",
    brand: "Apple",
    category: "tablets",
    description:
      "Pantalla Liquid Retina de 10.9\", chip A14 Bionic, cámara frontal horizontal de 12 MP y conector USB-C. Ideal para estudiar y crear.",
    price: 1799,
    stock: 7,
  },
  {
    slug: "consola-playstation-5-slim",
    name: "PlayStation 5 Slim",
    brand: "Sony",
    category: "gaming",
    description:
      "Consola con lector de discos, SSD de 1 TB y control DualSense con retroalimentación háptica. Juegos en 4K a hasta 120 fps.",
    price: 2499,
    stock: 4,
    featured: true,
  },
  {
    slug: "monitor-ultragear-27",
    name: "UltraGear 27\" QHD 165 Hz",
    brand: "LG",
    category: "monitores",
    description:
      "Monitor gamer IPS de 27\" con resolución 2560×1440, 165 Hz, 1 ms y compatibilidad con NVIDIA G-SYNC y AMD FreeSync Premium.",
    price: 1199,
    stock: 6,
  },
  {
    slug: "mouse-mx-master-3s",
    name: "MX Master 3S",
    brand: "Logitech",
    category: "accesorios",
    description:
      "Mouse inalámbrico ergonómico con sensor de 8000 DPI, clics silenciosos, rueda MagSpeed y conexión a hasta 3 dispositivos.",
    price: 449,
    stock: 18,
  },
];

/** Inserta los productos de ejemplo. Se llama dentro de una transacción. */
export function seedProducts(db: DatabaseSync) {
  const insert = db.prepare(
    `INSERT INTO products (slug, name, brand, category, description, price_cents, stock, featured)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
  );
  for (const p of PRODUCTS) {
    insert.run(
      p.slug,
      p.name,
      p.brand,
      p.category,
      p.description,
      Math.round(p.price * 100),
      p.stock,
      p.featured ? 1 : 0,
    );
  }
}
