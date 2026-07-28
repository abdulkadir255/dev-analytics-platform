import { motion } from "motion/react";

export default function MotionDemo() {
  return (
    <motion.button animate={{ opacity: 1 }}>
      Test
    </motion.button>
  );
}
