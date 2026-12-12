'use client'

import { motion } from 'motion/react'

const ease = [0.22, 1, 0.36, 1]

/** Fades and slides its children up once, when they scroll into view. */
export default function Reveal({ children, delay = 0, y = 24, className = '', as = 'div' }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease }}
    >
      {children}
    </Tag>
  )
}
