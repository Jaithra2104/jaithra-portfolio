import { motion } from 'framer-motion'

const SECTIONS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'mindset', label: 'Mindset' },
  { id: 'contact', label: 'Contact' },
]

export default function SectionNav({ activeSection }) {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-4">
      <div className="glass-card p-4 space-y-3 backdrop-blur-md border border-slate-700/30">
        {SECTIONS.map(({ id, label }, index) => (
          <motion.button
            key={id}
            onClick={() => scrollTo(id)}
            title={label}
            aria-label={`Navigate to ${label}`}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.95 }}
            className="group relative flex items-center justify-center cursor-pointer transition-all"
            layout
          >
            <motion.div
              animate={activeSection === id ? { 
                scale: 1.3, 
                boxShadow: '0 0 20px rgba(167, 139, 250, 0.8)'
              } : { 
                scale: 1,
                boxShadow: '0 0 0px rgba(167, 139, 250, 0)'
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                activeSection === id
                  ? 'nav-dot-active'
                  : 'bg-slate-600 hover:bg-slate-400'
              }`}
            />
            
            {/* Enhanced Tooltip */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              whileHover={{ opacity: 1, x: -12 }}
              className="absolute right-6 opacity-0 group-hover:opacity-100 transition-opacity text-xs text-slate-300 whitespace-nowrap pointer-events-none"
            >
              <div className="px-3 py-2 rounded-lg bg-slate-900/95 border border-slate-700/50 backdrop-blur-md font-medium">
                {label}
                <motion.span
                  animate={{ x: [0, 3, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="ml-1 inline-block"
                >
                  →
                </motion.span>
              </div>
            </motion.div>
          </motion.button>
        ))}
      </div>

      {/* Progress bar on the right */}
      <motion.div
        className="w-0.5 h-20 bg-gradient-to-b from-violet-500/30 to-transparent rounded-full"
        style={{ scaleY: SECTIONS.findIndex(s => s.id === activeSection) / (SECTIONS.length - 1) || 0 }}
        transition={{ duration: 0.3 }}
      />
    </div>
  )
}
