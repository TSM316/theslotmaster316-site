import { SHOP_BASE_URL } from '../config'

export type ProductCategory = 'new-drop' | 'classic'

export type ColorSwatch = {
  name: string
  hex: string
}

export type Product = {
  id: string
  name: string
  price: string
  colors: ColorSwatch[]
  image?: string
  href: string
  category: ProductCategory
  badge?: string
}

const BLACK = { name: 'Black', hex: '#1A1A1A' }
const PEPPER = { name: 'Pepper', hex: '#5C5C5C' }
const MOSS = { name: 'Moss', hex: '#3E5340' }
const NAVY = { name: 'Navy', hex: '#1C2B4A' }

export const PRODUCTS: Product[] = [
  {
    id: 'thumbdocking',
    name: 'ThumbDocking T-Shirt',
    price: '$28.00',
    colors: [BLACK, PEPPER],
    image: '/images/thumbdocking-t-shirt.webp',
    href: `${SHOP_BASE_URL}/products/thumbdocking-t-shirt`,
    category: 'new-drop',
    badge: 'NEW DROP',
  },
  {
    id: 'go-on-git',
    name: 'Go On Git! T-Shirt',
    price: '$28.00',
    colors: [MOSS, BLACK],
    image: '/images/go-on-git-t-shirt.webp',
    href: `${SHOP_BASE_URL}/products/go-on-git-t-shirt`,
    category: 'new-drop',
    badge: 'NEW DROP',
  },
  {
    id: 'comma-town',
    name: 'Straight to Comma Town T-Shirt',
    price: '$28.00',
    colors: [BLACK, PEPPER],
    image: '/images/straight-to-comma-town-t-shirt.webp',
    href: `${SHOP_BASE_URL}/products/straight-to-comma-town-t-shirt`,
    category: 'new-drop',
    badge: 'NEW DROP',
  },
  {
    id: 'goodest-player',
    name: "World's Goodest Slot Player T-Shirt",
    price: '$28.00',
    colors: [NAVY, BLACK],
    image: '/images/worlds-goodest-slot-player-t-shirt.webp',
    href: `${SHOP_BASE_URL}/products/worlds-goodest-slot-player-t-shirt`,
    category: 'new-drop',
    badge: 'NEW DROP',
  },
  {
    id: 'ten-spins',
    name: 'Ten Spins T-Shirt',
    price: '$28.00',
    colors: [PEPPER, BLACK],
    image: '/images/ten-spins-t-shirt.webp',
    href: `${SHOP_BASE_URL}/products/ten-spins-t-shirt`,
    category: 'new-drop',
    badge: 'NEW DROP',
  },
  {
    id: 'casino-crew',
    name: 'The Slot Master 316 Casino Crew T-Shirt',
    price: '$28.00',
    colors: [BLACK, PEPPER],
    image: '/images/casino-crew-t-shirt.webp',
    href: `${SHOP_BASE_URL}/products/the-slot-master-316-casino-crew-t-shirt`,
    category: 'new-drop',
    badge: 'NEW DROP',
  },
  {
    id: 'build-back-gooder-tee',
    name: 'Build Back Gooder Tee',
    price: '$26.00',
    colors: [],
    image: '/images/build-back-gooder-tee.webp',
    href: `${SHOP_BASE_URL}/products/build-back-gooder`,
    category: 'classic',
    badge: 'CLASSIC',
  },
  {
    id: 'build-back-gooder-sweatshirt',
    name: 'Build Back Gooder Sweatshirt',
    price: '$35.00',
    colors: [],
    image: '/images/build-back-gooder-sweatshirt.webp',
    href: `${SHOP_BASE_URL}/products/build-back-gooder-sweatshirt`,
    category: 'classic',
    badge: 'CLASSIC',
  },
]
