'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Mail, CheckCircle } from 'lucide-react'

const benefits = [
  'Ücretsiz rehberlere erişim',
  'Topluluğa katılım',
  'Haftalık bülten',
  'Özel fırsatlar',
]

export default function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent-purple via-accent-pink to-accent-orange" />
      
      {/* Animated Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-10 left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-10 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl"
          animate={{
            x: [0, -30, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 sm:p-12 lg:p-16 border border-white/20 shadow-2xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                Hemen Ücretsiz
                <span className="block text-yellow-300">Üye Ol</span>
              </h2>
              <p className="text-white/80 text-lg mb-8">
                Almanya 101 topluluğuna katıl, binlerce Türk expat ile deneyimlerini paylaş ve hayatını kolaylaştır.
              </p>

              {/* Benefits */}
              <div className="grid sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-center gap-2 text-white/90"
                  >
                    <CheckCircle className="w-5 h-5 text-yellow-300 flex-shrink-0" />
                    <span className="text-sm">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Content - Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-xl">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                  Hemen Kaydol
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-6">
                  E-posta adresinle ücretsiz hesap oluştur.
                </p>

                <form className="space-y-4">
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="email"
                      placeholder="ornek@email.com"
                      className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-accent-purple focus:border-transparent transition-all"
                    />
                  </div>
                  <motion.button
                    type="submit"
                    className="w-full py-3 px-6 rounded-xl bg-gradient-to-r from-accent-purple to-accent-pink text-white font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Ücretsiz Hesap Oluştur
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </form>

                <p className="text-center text-xs text-slate-500 dark:text-slate-400 mt-4">
                  Kaydolarak kullanım koşullarını kabul etmiş olursun.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
