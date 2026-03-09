'use client'

import { motion } from 'framer-motion'
import {
  Building2,
  Heart,
  Stethoscope,
  Calculator,
  GraduationCap,
  FileText,
  Home,
  Car,
  ArrowUpRight,
} from 'lucide-react'

const features = [
  {
    icon: Building2,
    title: 'Banka Seçimi',
    description: 'N26, ING, Sparkasse ve daha fazlası. İhtiyaçlarına en uygun bankayı 2 dakikada bul.',
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-50 dark:bg-blue-950/30',
    href: '#banks',
  },
  {
    icon: Heart,
    title: 'Sigorta Rehberi',
    description: 'Sağlık, ev ve araç sigortası. Tüm sigorta türlerini karşılaştır ve tasarruf et.',
    color: 'from-rose-500 to-pink-500',
    bgColor: 'bg-rose-50 dark:bg-rose-950/30',
    href: '#insurance',
  },
  {
    icon: Stethoscope,
    title: 'Türk Doktor Bul',
    description: 'Şehrinde Türkçe konuşan doktorlar, diş hekimleri ve uzmanlar. Yorumları oku.',
    color: 'from-emerald-500 to-teal-500',
    bgColor: 'bg-emerald-50 dark:bg-emerald-950/30',
    href: '#doctors',
  },
  {
    icon: Calculator,
    title: 'Maaş Hesapla',
    description: 'Brütten nete maaş hesaplama. Vergi sınıfı, sosyal güvenlik kesintileri dahil.',
    color: 'from-violet-500 to-purple-500',
    bgColor: 'bg-violet-50 dark:bg-violet-950/30',
    href: '#salary',
  },
  {
    icon: GraduationCap,
    title: 'Vatandaşlık Testi',
    description: 'Einbürgerungstest için hazırlık. 300+ soruluk deneme sınavı ve çözümler.',
    color: 'from-amber-500 to-orange-500',
    bgColor: 'bg-amber-50 dark:bg-amber-950/30',
    href: '#citizenship',
  },
  {
    icon: FileText,
    title: 'Resmi Evraklar',
    description: 'Anmeldung, Aufenthaltserlaubnis ve diğer tüm resmi işlemler için rehberler.',
    color: 'from-indigo-500 to-blue-500',
    bgColor: 'bg-indigo-50 dark:bg-indigo-950/30',
    href: '#documents',
  },
  {
    icon: Home,
    title: 'Ev & Kira',
    description: 'Almanya\'da ev sahibi olmak veya kiralamak için ipuçları ve püf noktaları.',
    color: 'from-teal-500 to-cyan-500',
    bgColor: 'bg-teal-50 dark:bg-teal-950/30',
    href: '#housing',
  },
  {
    icon: Car,
    title: 'Araç & Ehliyet',
    description: 'Türk ehliyetini değiştirmeden araç sahibi olma ve trafik kuralları rehberi.',
    color: 'from-fuchsia-500 to-pink-500',
    bgColor: 'bg-fuchsia-50 dark:bg-fuchsia-950/30',
    href: '#car',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
}

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent-purple/10 text-accent-purple text-sm font-semibold mb-4">
            Neler Sunuyoruz?
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Almanya Hayatın İçin
            <span className="gradient-text"> Her Şey</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Bankadan sağlığa, evden araçlara kadar ihtiyacın olan tüm bilgiler
            tek platformda, tamamen ücretsiz.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.a
                key={index}
                href={feature.href}
                variants={itemVariants}
                className="group relative p-6 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-transparent transition-all duration-300 card-hover"
                whileHover={{ y: -5 }}
              >
                {/* Hover Background */}
                <div className={`absolute inset-0 rounded-2xl ${feature.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                
                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg shadow-${feature.color.split('-')[1]}-500/30`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                    {feature.title}
                    <ArrowUpRight className="w-4 h-4 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Gradient Border on Hover */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-sm`} />
              </motion.a>
            )
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p className="text-slate-600 dark:text-slate-400 mb-4">
            Tüm özelliklerimizi keşfetmek ister misin?
          </p>
          <motion.button
            className="px-6 py-3 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-medium hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Tüm Özellikleri Gör
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
