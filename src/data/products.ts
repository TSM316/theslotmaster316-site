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

const WHITE = { name: 'White', hex: '#FFFFFF' }
const GREY = { name: 'Grey', hex: '#92928F' }
const BLACK = { name: 'Black', hex: '#0F0E0F' }
const PEPPER = { name: 'Pepper', hex: '#564E4B' }
const MOSS = { name: 'Moss', hex: '#6B7250' }
const NAVY = { name: 'True Navy', hex: '#1E2B44' }
const TEE_COLORS = [WHITE, GREY, BLACK, NAVY]

export const PRODUCTS: Product[] = [
  {
    id: 'thumbdocking',
    name: 'ThumbDocking T-Shirt',
    price: '$28.00',
    colors: [...TEE_COLORS, PEPPER],
    image: '/images/thumbdocking-t-shirt.webp',
    href: `${SHOP_BASE_URL}/products/thumbdocking-t-shirt`,
    category: 'new-drop',
    badge: 'NEW DROP',
  },
  {
    id: 'go-on-git',
    name: 'Go On Git! T-Shirt',
    price: '$28.00',
    colors: [...TEE_COLORS, MOSS],
    image: '/images/go-on-git-t-shirt.webp',
    href: `${SHOP_BASE_URL}/products/go-on-git-t-shirt`,
    category: 'new-drop',
    badge: 'NEW DROP',
  },
  {
    id: 'comma-town',
    name: 'Straight to Comma Town T-Shirt',
    price: '$28.00',
    colors: [...TEE_COLORS, PEPPER],
    image: '/images/straight-to-comma-town-t-shirt.webp',
    href: `${SHOP_BASE_URL}/products/straight-to-comma-town-t-shirt`,
    category: 'new-drop',
    badge: 'NEW DROP',
  },
  {
    id: 'goodest-player',
    name: "World's Goodest Slot Player T-Shirt",
    price: '$28.00',
    colors: TEE_COLORS,
    image: '/images/worlds-goodest-slot-player-t-shirt.webp',
    href: `${SHOP_BASE_URL}/products/worlds-goodest-slot-player-t-shirt`,
    category: 'new-drop',
    badge: 'NEW DROP',
  },
  {
    id: 'ten-spins',
    name: 'Ten Spins T-Shirt',
    price: '$28.00',
    colors: [...TEE_COLORS, PEPPER],
    image: '/images/ten-spins-t-shirt.webp',
    href: `${SHOP_BASE_URL}/products/ten-spins-t-shirt`,
    category: 'new-drop',
    badge: 'NEW DROP',
  },
  {
    id: 'casino-crew',
    name: 'The Slot Master 316 Casino Crew T-Shirt',
    price: '$28.00',
    colors: [...TEE_COLORS, PEPPER],
    image: '/images/casino-crew-t-shirt.webp',
    href: `${SHOP_BASE_URL}/products/the-slot-master-316-casino-crew-t-shirt`,
    category: 'new-drop',
    badge: 'NEW DROP',
  },
  {
    id: 'build-back-gooder-tee',
    name: 'Build Back Gooder Tee',
    price: '$26.00',
    colors: TEE_COLORS,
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
