"use client"

import Image from 'next/image';
import React, { useEffect, useState } from 'react';

interface LoginTransitionOverlayProps {
  onAnimationEnd: () => void;
}

export function LoginTransitionOverlay({ onAnimationEnd }: LoginTransitionOverlayProps) {
  const [animateOut, setAnimateOut] = useState(false);

  useEffect(() => {
    // Trigger the "shatter-out" animation immediately
    setAnimateOut(true);

    // Notify parent component when the animation is complete
    const animationDuration = 800; // Matches the 'shatter-out' animation duration in tailwind.config.ts
    const timer = setTimeout(() => {
      onAnimationEnd();
    }, animationDuration);

    return () => clearTimeout(timer);
  }, [onAnimationEnd]);

  return (
    <div className={`fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden ${animateOut ? 'animate-shatter-out' : ''}`}>
      {/* Background Image for the overlay */}
      <Image
        src="/images/background-login.png"
        alt="Transition Background"
        fill
        objectFit="cover"
        priority
      />
      {/* JBS Logo on top of the background, also part of the breaking effect */}
      <div className="absolute p-1 bg-primary rounded-full overflow-hidden z-10">
        <Image
          src="/images/jbs-logo.png"
          alt="JBS Logo"
          width={64}
          height={64}
          className="rounded-full object-cover"
        />
      </div>
    </div>
  );
}
