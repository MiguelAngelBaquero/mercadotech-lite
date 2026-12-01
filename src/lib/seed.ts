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

  // --- Laptops adicionales ---
  {
    slug: "laptop-macbook-pro-14-m4",
    name: "MacBook Pro 14\" M4",
    brand: "Apple",
    category: "laptops",
    description:
      "Chip M4 con CPU de 10 núcleos, 16 GB de memoria unificada y SSD de 512 GB. Pantalla Liquid Retina XDR de 14.2\" y hasta 24 horas de batería.",
    price: 7999,
    stock: 4,
  },
  {
    slug: "laptop-xps-13",
    name: "XPS 13",
    brand: "Dell",
    category: "laptops",
    description:
      "Ultrabook de aluminio con pantalla InfinityEdge de 13.4\" FHD+, Intel Core Ultra 7, 16 GB de RAM y SSD de 512 GB. Teclado sin bordes y touchpad háptico.",
    price: 5699,
    stock: 6,
  },
  {
    slug: "laptop-inspiron-15",
    name: "Inspiron 15 3530",
    brand: "Dell",
    category: "laptops",
    description:
      "Laptop de uso diario con pantalla FHD de 15.6\" a 120 Hz, Intel Core i5 de 13.ª gen., 8 GB de RAM y SSD de 512 GB. Teclado numérico incluido.",
    price: 2299,
    stock: 14,
  },
  {
    slug: "laptop-thinkpad-e14",
    name: "ThinkPad E14 Gen 5",
    brand: "Lenovo",
    category: "laptops",
    description:
      "Portátil empresarial con pantalla WUXGA de 14\", Intel Core i7 de 13.ª gen., 16 GB de RAM y SSD de 512 GB. Lector de huellas y teclado resistente a derrames.",
    price: 3899,
    stock: 9,
  },
  {
    slug: "laptop-ideapad-slim-3",
    name: "IdeaPad Slim 3 15\"",
    brand: "Lenovo",
    category: "laptops",
    description:
      "Delgada y ligera, con AMD Ryzen 5 7520U, 8 GB de RAM, SSD de 512 GB y pantalla FHD de 15.6\". Cámara con obturador de privacidad.",
    price: 1899,
    stock: 18,
  },
  {
    slug: "laptop-legion-5",
    name: "Legion 5 Gen 9",
    brand: "Lenovo",
    category: "laptops",
    description:
      "Laptop gamer con Intel Core i7-14650HX, NVIDIA GeForce RTX 4060, 16 GB de RAM DDR5, SSD de 1 TB y pantalla WQXGA de 16\" a 165 Hz.",
    price: 6299,
    stock: 5,
  },
  {
    slug: "laptop-pavilion-15",
    name: "Pavilion 15",
    brand: "HP",
    category: "laptops",
    description:
      "Pantalla FHD de 15.6\", Intel Core i5 de 13.ª gen., 16 GB de RAM y SSD de 512 GB. Audio afinado por B&O y carga rápida HP Fast Charge.",
    price: 2799,
    stock: 11,
  },
  {
    slug: "laptop-victus-16",
    name: "Victus 16",
    brand: "HP",
    category: "laptops",
    description:
      "Laptop gamer con AMD Ryzen 7 7840HS, NVIDIA GeForce RTX 4050, 16 GB de RAM, SSD de 512 GB y pantalla FHD de 16.1\" a 144 Hz.",
    price: 4499,
    stock: 7,
  },
  {
    slug: "laptop-vivobook-15",
    name: "Vivobook 15",
    brand: "ASUS",
    category: "laptops",
    description:
      "Laptop accesible con Intel Core i3 de 12.ª gen., 8 GB de RAM, SSD de 256 GB y pantalla FHD de 15.6\". Bisagra que se abre 180°.",
    price: 1599,
    stock: 20,
  },
  {
    slug: "laptop-rog-strix-g16",
    name: "ROG Strix G16",
    brand: "ASUS",
    category: "laptops",
    description:
      "Potencia gamer con Intel Core i9-14900HX, NVIDIA GeForce RTX 4070, 16 GB de RAM DDR5, SSD de 1 TB y pantalla QHD+ de 16\" a 240 Hz.",
    price: 8499,
    stock: 3,
    featured: true,
  },
  {
    slug: "laptop-aspire-5",
    name: "Aspire 5",
    brand: "Acer",
    category: "laptops",
    description:
      "Pantalla IPS FHD de 15.6\", Intel Core i5 de 12.ª gen., 8 GB de RAM y SSD de 512 GB. Chasis de aluminio y Wi-Fi 6.",
    price: 2199,
    stock: 13,
  },
  {
    slug: "laptop-galaxy-book4",
    name: "Galaxy Book4 15.6\"",
    brand: "Samsung",
    category: "laptops",
    description:
      "Intel Core 7 150U, 16 GB de RAM, SSD de 512 GB y pantalla FHD antirreflejo de 15.6\". Se integra con tu Galaxy para compartir archivos al instante.",
    price: 3299,
    stock: 8,
  },

  // --- Celulares adicionales ---
  {
    slug: "celular-iphone-16",
    name: "iPhone 16 128 GB",
    brand: "Apple",
    category: "celulares",
    description:
      "Pantalla Super Retina XDR de 6.1\", chip A18, cámara Fusion de 48 MP, botón Control de Cámara y Apple Intelligence.",
    price: 4299,
    stock: 10,
    featured: true,
  },
  {
    slug: "celular-iphone-16-pro-max",
    name: "iPhone 16 Pro Max 256 GB",
    brand: "Apple",
    category: "celulares",
    description:
      "Diseño de titanio con pantalla de 6.9\" ProMotion, chip A18 Pro, teleobjetivo 5x y grabación de video 4K a 120 fps.",
    price: 6499,
    stock: 5,
  },
  {
    slug: "celular-iphone-15",
    name: "iPhone 15 128 GB",
    brand: "Apple",
    category: "celulares",
    description:
      "Dynamic Island, pantalla Super Retina XDR de 6.1\", chip A16 Bionic, cámara principal de 48 MP y conector USB-C.",
    price: 3599,
    stock: 9,
  },
  {
    slug: "celular-galaxy-s24-ultra",
    name: "Galaxy S24 Ultra 512 GB",
    brand: "Samsung",
    category: "celulares",
    description:
      "Marco de titanio, pantalla de 6.8\" QHD+ a 120 Hz, cámara de 200 MP con zoom óptico 5x, S Pen integrado y Galaxy AI.",
    price: 5999,
    stock: 6,
  },
  {
    slug: "celular-galaxy-a55",
    name: "Galaxy A55 5G 256 GB",
    brand: "Samsung",
    category: "celulares",
    description:
      "Pantalla Super AMOLED de 6.6\" a 120 Hz, cámara de 50 MP con OIS, 8 GB de RAM, resistencia IP67 y 4 años de actualizaciones.",
    price: 1699,
    stock: 16,
  },
  {
    slug: "celular-galaxy-a15",
    name: "Galaxy A15 128 GB",
    brand: "Samsung",
    category: "celulares",
    description:
      "Pantalla Super AMOLED de 6.5\" a 90 Hz, cámara triple de 50 MP, batería de 5000 mAh y carga rápida de 25 W.",
    price: 699,
    stock: 25,
  },
  {
    slug: "celular-xiaomi-14t",
    name: "Xiaomi 14T 512 GB",
    brand: "Xiaomi",
    category: "celulares",
    description:
      "Óptica Leica con cámara principal de 50 MP, pantalla AMOLED de 6.67\" a 144 Hz, MediaTek Dimensity 8300-Ultra y carga de 67 W.",
    price: 2599,
    stock: 8,
  },
  {
    slug: "celular-redmi-13c",
    name: "Redmi 13C 128 GB",
    brand: "Xiaomi",
    category: "celulares",
    description:
      "Pantalla de 6.74\" a 90 Hz, cámara de 50 MP con IA, 6 GB de RAM y batería de 5000 mAh. Ideal como primer smartphone.",
    price: 499,
    stock: 30,
  },
  {
    slug: "celular-poco-x6-pro",
    name: "POCO X6 Pro 512 GB",
    brand: "Xiaomi",
    category: "celulares",
    description:
      "MediaTek Dimensity 8300-Ultra, 12 GB de RAM, pantalla AMOLED 1.5K de 6.67\" a 120 Hz y carga turbo de 67 W. Rendimiento gamer a buen precio.",
    price: 1499,
    stock: 12,
  },
  {
    slug: "celular-moto-g84",
    name: "Moto G84 5G 256 GB",
    brand: "Motorola",
    category: "celulares",
    description:
      "Pantalla pOLED de 6.55\" a 120 Hz, cámara de 50 MP con OIS, 12 GB de RAM, parlantes estéreo con Dolby Atmos y acabado en cuero vegano.",
    price: 1099,
    stock: 14,
  },
  {
    slug: "celular-edge-50-pro",
    name: "Edge 50 Pro 512 GB",
    brand: "Motorola",
    category: "celulares",
    description:
      "Pantalla curva pOLED de 6.7\" a 144 Hz, cámara de 50 MP validada por Pantone, carga TurboPower de 125 W y carga inalámbrica de 50 W.",
    price: 2199,
    stock: 7,
  },
  {
    slug: "celular-honor-magic6-lite",
    name: "Magic6 Lite 5G 256 GB",
    brand: "Honor",
    category: "celulares",
    description:
      "Pantalla curva AMOLED de 6.78\" a 120 Hz, cámara de 108 MP, batería de 5300 mAh y diseño resistente a caídas.",
    price: 1399,
    stock: 11,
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
