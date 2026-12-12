'use client'

import { MotionConfig } from 'motion/react'

// reducedMotion="user" turns animations off for visitors who ask their OS for less motion.
export default function Providers({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
