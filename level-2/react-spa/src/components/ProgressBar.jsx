import { motion } from 'framer-motion';

export default function ProgressBar({ value, label }) {
  return (
    <div className="progress">
      <div
        className="progress-track"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
      >
        <motion.div
          className="progress-fill"
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        />
      </div>
      <span className="progress-value num">{value}%</span>
    </div>
  );
}
