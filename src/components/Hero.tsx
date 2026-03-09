'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Users, Star } from 'lucide-react'

const stats = [
  { value: '50K+', label: 'Aktif Kullanıcı', icon: Users },
  { value: '4.9', label: 'Kullanıcı Puanı', icon: Star },
  { value: '200+', label: 'Rehber İçerik', icon: Sparkles },
]

const floatingElements = [
  { color: 'bg-accent-purple', size: 'w-64 h-64', position: 'top-20 -left-20', delay: 0 },
  { color: 'bg-accent-pink', size: 'w-48 h-48', position: 'top-40 right-10', delay: 0.5 },
  { color: 'bg-accent-cyan', size: 'w-32 h-32', position: 'bottom-20 left-1/4', delay: 1 },
  { color: 'bg-accent-orange', size: 'w-40 h-40', position: 'bottom-40 right-1/4', delay: 1.5 },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
        {/* Floating Blobs */}
        {floatingElements.map((el, index) => (
          <motion.div
            key={index}
            className={`absolute ${el.size} ${el.color} rounded-full blur-3xl opacity-30`}
            style={{ top: el.position.includes('top') ? '20%' : 'auto', bottom: el.position.includes('bottom') ? '20%' : 'auto', left: el.position.includes('left') ? '-5%' : 'auto', right: el.position.includes('right') ? '10%' : 'auto' }}
            animate={{
              x: [0, 30, -20, 0],
              y: [0, -30, 20, 0],
              scale: [1, 1.1, 0.9, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              delay: el.delay,
              ease: 'easeInOut',
            }}
          />
        ))}

        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0wIDYwaDYwVjBIMHoiLz48cGF0aCBkPSJNMCAxaDYwdjU5SDB6IiBzdHJva2U9IiNlMmU4ZjAiIHN0cm9rZS13aWR0aD0iLjUiLz48L2c+PC9zdmc+')] opacity-40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700 shadow-lg mb-8"
          >
            <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              50.000+ Türk expat bize güveniyor
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
          >
            <span className="text-slate-900 dark:text-white">Almanya'da</span>
            <br />
            <span className="gradient-text">Yeni Hayatına</span>
            <br />
            <span className="text-slate-900 dark:text-white">Hazırlan</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10"
          >
            Banka seçiminden sigortaya, doktor bulmaktan vatandaşlık testine kadar
            Almanya maceranda ihtiyacın olan her şey tek platformda.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <motion.button
              className="group flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-accent-purple to-accent-pink text-white font-semibold text-lg shadow-xl shadow-accent-purple/30 hover:shadow-2xl hover:shadow-accent-purple/40 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Ücretsiz Keşfet
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
            <motion.button
              className="px-8 py-4 rounded-full bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-lg border border-slate-200 dark:border-slate-700 shadow-lg hover:shadow-xl transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Nasıl Çalışır?
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-8 sm:gap-16"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-purple/20 to-accent-pink/20 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-accent-purple" />
                  </div>
                  <div className="text-left">
                    <div className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                      {stat.value}
                    </div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</div>
                  </div>
                </div>
              )
            })}
          </motion.div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="white"
            className="dark:fill-slate-950"
          />
        </svg>
      </div>
    </section>
  )
}
