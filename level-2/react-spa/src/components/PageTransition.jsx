import { motion } from 'framer-motion';

const page = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.22, ease: 'easeOut' } },
  exit: { opacity: 0, y: -6, transition: { duration: 0.16, ease: 'easeIn' } },
};

export default function PageTransition({ children }) {
  return (
    <motion.div variants={page} initial="initial" animate="animate" exit="exit">
      {children}
    </motion.div>
  );
}
