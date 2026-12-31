export interface NavLinkItem {
  title: string
  path?: string
}

export const NavbarLinks: NavLinkItem[] = [
  { title: "Home", path: "/" },
  { title: "Catalog" },
  { title: "About Us", path: "/about" },
  { title: "Contact Us", path: "/contact" },
]
