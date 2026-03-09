'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Ayşe K.',
    role: 'Software Engineer',
    city: 'Berlin',
    avatar: 'AK',
    content: 'Almanya 101 sayesinde doğru bankayı buldum ve Anmeldung sürecini hatasız tamamladım. Kesinlikle tavsiye ediyorum!',
    rating: 5,
    color: 'bg-gradient-to-br from-pink-500 to-rose-500',
  },
  {
    name: 'Mehmet T.',
    role: 'Öğrenci',
    city: 'Münih',
    avatar: 'MT',
    content: 'Vatandaşlık testi hazırlığında çok yardımcı oldu. 300+ soruluk test sayesinde gerçek sınavda çok rahattım.',
    rating: 5,
    color: 'bg-gradient-to-br from-blue-500 to-cyan-500',
  },
  {
    name: 'Zeynep A.',
    role: 'Hemşire',
    city: 'Hamburg',
    avatar: 'ZA',
    content: 'Türkçe konuşan doktor bulma özelliği hayat kurtarıcı! Dil bariyeri olmadan sağlık hizmeti alabiliyorum.',
    rating: 5,
    color: 'bg-gradient-to-br from-emerald-500 to-teal-500',
  },
  {
    name: 'Can Y.',
    role: 'Makine Mühendisi',
    city: 'Stuttgart',
    avatar: 'CY',
    content: 'Maaş hesaplayıcı sayesinde iş tekliflerini doğru değerlendirebiliyorum. Netten brüte hesaplama çok kullanışlı.',
    rating: 5,
    color: 'bg-gradient-to-br from-violet-500 to-purple-500',
  },
  {
    name: 'Elif S.',
    role: 'Pazarlama Uzmanı',
    city: 'Köln',
    avatar: 'ES',
    content: 'Topluluk çok aktif ve yardımsever. Sorduğum her soruya dakikalar içinde cevap aldım. Harika bir platform!',
    rating: 5,
    color: 'bg-gradient-to-br from-amber-500 to-orange-500',
  },
  {
    name: 'Burak M.',
    role: 'İnşaat Mühendisi',
    city: 'Frankfurt',
    avatar: 'BM',
    content: 'Sigorta karşılaştırma aracı sayesinde yılda 800€ tasarruf ettim. Kesinlikle her expat\'in kullanması gereken bir site.',
    rating: 5,
    color: 'bg-gradient-to-br from-indigo-500 to-blue-500',
  },
]

export default function Testimonials() {
  return (
    <section className="py-24 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent-pink/10 text-accent-pink text-sm font-semibold mb-4">
            Kullanıcı Yorumları
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            50.000+ Kişi Bize
            <span className="gradient-text"> Güveniyor</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Almanya 101 kullanıcılarının deneyimlerini dinleyin.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-slate-50 dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 hover:border-accent-purple/50 transition-all duration-300"
            >
              {/* Quote Icon */}
              <div className="absolute top-4 right-4 text-slate-200 dark:text-slate-800">
                <Quote className="w-8 h-8" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Content */}
              <p className="text-slate-700 dark:text-slate-300 mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-full ${testimonial.color} flex items-center justify-center text-white font-bold`}>
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {testimonial.role} • {testimonial.city}
                  </p>
                </div>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent-purple/5 to-accent-pink/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </motion.div>
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-8"
        >
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
            <div className="flex -space-x-2">
              {['bg-blue-500', 'bg-purple-500', 'bg-pink-500', 'bg-orange-500'].map((color, i) => (
                <div key={i} className={`w-8 h-8 rounded-full ${color} border-2 border-white dark:border-slate-950`} />
              ))}
            </div>
            <span className="text-sm">50.000+ aktif kullanıcı</span>
          </div>
          <div className="h-6 w-px bg-slate-300 dark:bg-slate-700 hidden sm:block" />
          <div className="flex items-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-slate-700 dark:text-slate-300 font-medium">4.9/5</span>
            <span className="text-slate-500 dark:text-slate-400 text-sm">değerlendirme</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
