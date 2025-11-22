import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Ripple {
  id: number;
  x: number;
  y: number;
}

const ClickEffect: React.FC = () => {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    const newRipple = {
      id: Date.now(),
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };

    setRipples((prev) => [...prev, newRipple]);

    // Remove after animation
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 800);
  };

  return (
    <div
      className="absolute bg-blue-400 rounded-full pointer-events-none mix-blend-screen ripple"

      onClick={handleClick}
      onTouchStart={(e) => {
        const touch = e.touches[0];
        handleClick({
          clientX: touch.clientX,
          clientY: touch.clientY,
          target: e.target as HTMLElement,
        } as any);
      }}
    >
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.span
            key={ripple.id}
            initial={{ scale: 0, opacity: 0.8 }}
            animate={{ scale: 3, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute bg-blue-400 rounded-full pointer-events-none mix-blend-screen"
            style={{
              width: 60,
              height: 60,
              top: ripple.y - 30,
              left: ripple.x - 30,
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default ClickEffect;
