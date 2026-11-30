import { defineConfig } from 'vitepress'

const nav = (p: string, t: string[]) =>
  ['', 'sobre', 'missao', 'produtos', 'recursos', 'contato'].map((s, i) => ({ text: t[i], link: `${p}/${s}` }))

export default defineConfig({
  title: 'ForgeUp 3D',
  base: '/ForgeUp3d/',
  cleanUrls: true,
  appearance: false,
  locales: {
    root: { label: 'Português', lang: 'pt-BR', themeConfig: { nav: nav('', ['Início', 'Sobre nós', 'Nossa missão', 'Produtos', 'Recursos', 'Contato']) } },
    en: { label: 'English', lang: 'en', themeConfig: { nav: nav('/en', ['Home', 'About us', 'Our mission', 'Products', 'Resources', 'Contact']) } },
    es: { label: 'Español', lang: 'es', themeConfig: { nav: nav('/es', ['Inicio', 'Sobre nosotros', 'Nuestra misión', 'Productos', 'Recursos', 'Contacto']) } },
  },
  themeConfig: {
    socialLinks: [{ icon: 'github', link: 'https://github.com/azmtek/ForgeUp3d' }],
  },
})
