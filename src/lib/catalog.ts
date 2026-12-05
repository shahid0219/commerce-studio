export type ProductCategory = 'fashion' | 'sports' | 'electronics'

export type Product = {
  id: string
  name: string
  category: string
  categoryKey: ProductCategory
  price: number
  image: string
  description: string
  badge?: string
  sizes?: string[]
  meta?: string
  gallery?: { src: string; alt: string; label: string }[]
}

export const products: Product[] = [
  {
    id: 'merino-overshirt',
    name: 'Merino Wool Overshirt',
    category: 'Fashion & Clothing',
    categoryKey: 'fashion',
    price: 4999,
    image: '/assets/generated/product-overshirt.jpg',
    description: 'Double-faced Italian merino in warm ochre with horn buttons.',
    badge: 'Bestseller',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    meta: 'Ochre / M',
    gallery: [
      {
        src: '/assets/generated/product-overshirt.jpg',
        alt: 'Merino Wool Overshirt, front view on a dress form',
        label: 'Front',
      },
      {
        src: '/assets/generated/product-overshirt-model.jpg',
        alt: 'Model wearing the overshirt over a cream ribbed knit',
        label: 'On body',
      },
      {
        src: '/assets/generated/product-overshirt-detail.jpg',
        alt: 'Close-up of the felted merino collar and horn button',
        label: 'Fabric',
      },
      {
        src: '/assets/generated/hero-lookbook.jpg',
        alt: 'Overshirt styled with knitwear, outerwear and accessories',
        label: 'Styled',
      },
    ],
  },
  {
    id: 'tempo-runner',
    name: 'Tempo Carbon Runner',
    category: 'Sports & Fitness',
    categoryKey: 'sports',
    price: 3999,
    image: '/assets/generated/product-runner.jpg',
    description: 'Nitrogen-infused midsole with breathable terracotta knit upper.',
    badge: 'New season',
    sizes: ['40', '41', '42', '43', '44'],
    meta: 'Terracotta / 42',
  },
  {
    id: 'studio-anc',
    name: 'Studio ANC Headphones',
    category: 'Electronics & Gadgets',
    categoryKey: 'electronics',
    price: 6999,
    image: '/assets/stitch-image-1.jpg',
    description: 'Brushed bronze aluminum yoke with 42-hour spatial playback.',
    badge: "Editor's pick",
    meta: 'Bronze',
  },
  {
    id: 'apex-watch',
    name: 'Apex Titanium GPS Watch',
    category: 'Sports & Fitness',
    categoryKey: 'sports',
    price: 12999,
    image: '/assets/generated/product-watch.jpg',
    description: 'Dual-band GPS, sapphire crystal, and woven nylon trail strap.',
    meta: 'Titanium / Sand',
  },
  {
    id: 'tactile-keyboard',
    name: 'Tactile 65% Keyboard',
    category: 'Electronics & Gadgets',
    categoryKey: 'electronics',
    price: 4999,
    image: '/assets/stitch-image-4.jpg',
    description: 'Gasket-mounted aluminium board with warm terracotta keycaps.',
    meta: 'Terracotta',
  },
  {
    id: 'weekend-tote',
    name: 'Weekend Leather Tote',
    category: 'Fashion & Clothing',
    categoryKey: 'fashion',
    price: 5999,
    image: '/assets/generated/product-tote.jpg',
    description: 'Vegetable-tanned leather carryall with solid brass hardware.',
    meta: 'Tan',
  },
  {
    id: 'cast-iron-kettlebell',
    name: 'Cast-Iron Kettlebell 16kg',
    category: 'Sports & Fitness',
    categoryKey: 'sports',
    price: 2499,
    image: '/assets/stitch-image-2.jpg',
    description: 'Powder-coated competition kettlebell with a machined handle.',
    meta: '16 kg',
  },
]

export const categories: { key: ProductCategory; label: string; note: string; image: string }[] = [
  {
    key: 'fashion',
    label: 'Fashion & Clothing',
    note: '148 tailored essentials',
    image: '/assets/generated/category-fashion.jpg',
  },
  {
    key: 'sports',
    label: 'Sports & Fitness',
    note: '94 training & recovery items',
    image: '/assets/generated/category-sports.jpg',
  },
  {
    key: 'electronics',
    label: 'Electronics & Gadgets',
    note: '62 studio & everyday devices',
    image: '/assets/generated/category-electronics.jpg',
  },
]

export function findProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id)
}
