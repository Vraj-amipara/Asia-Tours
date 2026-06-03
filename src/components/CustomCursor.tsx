import { motion } from 'motion/react';
import React, { useEffect, useState, useRef } from 'react';

export function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  
  const cursorRef = useRef<HTMLDivElement>(null);
  const hoverCursorRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const smoothedMouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (window.innerWidth < 768) return;

    let requestRef: number;
    document.body.style.cursor = 'none';

    const render = () => {
      smoothedMouse.current.x += (mouse.current.x - smoothedMouse.current.x) * 0.15;
      smoothedMouse.current.y += (mouse.current.y - smoothedMouse.current.y) * 0.15;
      
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${smoothedMouse.current.x}px, ${smoothedMouse.current.y}px, 0) translate(-50%, -50%)`;
      }
      if (hoverCursorRef.current) {
        hoverCursorRef.current.style.transform = `translate3d(${smoothedMouse.current.x}px, ${smoothedMouse.current.y}px, 0) translate(-50%, -50%)`;
      }
      
      requestRef = requestAnimationFrame(render);
    };
    
    requestRef = requestAnimationFrame(render);

    const onMouseMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName.toLowerCase() === 'button' || target.tagName.toLowerCase() === 'a' ||
          target.closest('button') || target.closest('a') || target.closest('.interactive')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };
    
    const handleMouseOut = (e: MouseEvent) => {
      if (!e.relatedTarget) setIsVisible(false);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      document.body.style.cursor = 'auto';
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      cancelAnimationFrame(requestRef);
    };
  }, [isVisible]);

  if (typeof window !== 'undefined' && window.innerWidth < 768) return null;

  return (
    <div className="pointer-events-none z-[9999] mix-blend-difference fixed inset-0 overflow-hidden">
      <motion.div
        ref={cursorRef}
        className="absolute top-0 left-0 w-2 h-2 bg-lime-accent rounded-full"
        animate={{ scale: isHovering ? 0 : 1, opacity: isVisible && !isHovering ? 1 : 0 }}
        transition={{ duration: 0.15 }}
      />
      <motion.div
        ref={hoverCursorRef}
        className="absolute top-0 left-0 w-8 h-8 border border-lime-accent rounded-full"
        animate={{ scale: isHovering ? 1 : 0.5, opacity: isVisible && isHovering ? 1 : 0 }}
        transition={{ duration: 0.2 }}
      />
    </div>
  );
}
