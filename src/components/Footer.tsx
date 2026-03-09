'use client'

import { motion } from 'framer-motion'
import { Instagram, Twitter, Youtube, Linkedin, Github, Mail, MapPin, Phone } from 'lucide-react'

const footerLinks = {
  rehberler: [
    { name: 'Banka Seçimi', href: '#banks' },
    { name: 'Sigorta Rehberi', href: '#insurance' },
    { name: 'Doktor Bul', href: '#doctors' },
    { name: 'Maaş Hesaplama', href: '#salary' },
    { name: 'Vatandaşlık Testi', href: '#citizenship' },
  ],
  kaynaklar: [
    { name: 'Blog', href: '#blog' },
    { name: 'Topluluk', href: '#community' },
    { name: 'SSS', href: '#faq' },
    { name: 'Yardım Merkezi', href: '#help' },
    { name: 'API', href: '#api' },
  ],
  sirket: [
    { name: 'Hakkımızda', href: '#about' },
    { name: 'Kariyer', href: '#careers' },
    { name: 'Basın', href: '#press' },
    { name: 'İletişim', href: '#contact' },
    { name: 'Partnerlik', href: '#partners' },
  ],
  yasal: [
    { name: 'Gizlilik Politikası', href: '#privacy' },
    { name: 'Kullanım Koşulları', href: '#terms' },
    { name: 'Çerez Politikası', href: '#cookies' },
    { name: 'Impressum', href: '#impressum' },
  ],
}

const socialLinks = [
  { name: 'Instagram', icon: Instagram, href: '#' },
  { name: 'Twitter', icon: Twitter, href: '#' },
  { name: 'Youtube', icon: Youtube, href: '#' },
  { name: 'LinkedIn', icon: Linkedin, href: '#' },
  { name: 'GitHub', icon: Github, href: '#' },
]

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <motion.a
              href="#"
              className="flex items-center gap-2 mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-purple to-accent-pink flex items-center justify-center">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <span className="font-bold text-xl">
                Almanya<span className="text-accent-pink">101</span>
              </span>
            </motion.a>
            <p className="text-slate-400 text-sm mb-6 max-w-xs">
              Almanya'da yaşayan Türk expatlar için kapsamlı dijital rehber platformu.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-slate-400 text-sm">
                <Mail className="w-4 h-4" />
                <span>iletisim@almanya101.de</span>
              </div>
              <div className="flex items-center gap-3 text-slate-400 text-sm">
                <MapPin className="w-4 h-4" />
                <span>Berlin, Almanya</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-3 mt-6">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-accent-purple hover:text-white transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                )
              })}
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="font-semibold text-white mb-4">Rehberler</h4>
            <ul className="space-y-3">
              {footerLinks.rehberler.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-white text-sm transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Kaynaklar</h4>
            <ul className="space-y-3">
              {footerLinks.kaynaklar.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-white text-sm transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Şirket</h4>
            <ul className="space-y-3">
              {footerLinks.sirket.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-white text-sm transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Yasal</h4>
            <ul className="space-y-3">
              {footerLinks.yasal.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-white text-sm transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-slate-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-sm">
              © {new Date().getFullYear()} Almanya 101. Tüm hakları saklıdır.
            </p>
            <div className="flex items-center gap-6">
              <span className="text-slate-500 text-sm">
                Made with ❤️ for Türk expats
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
