"use client";

import React from "react";

const stripeHeight = 20;

export default function BarberPole() {
  return (
    <div className="relative w-12 h-56 md:h-72 overflow-hidden rounded-lg bg-barber-blue shrink-0 shadow-lg">
      <div
        className="absolute inset-0 barber-pole-stripes"
        style={{
          width: "120%",
          left: "-10%",
          height: "200%",
          background: `repeating-linear-gradient(
            105deg,
            #c41e3a 0px,
            #c41e3a ${stripeHeight}px,
            #f5f5f5 ${stripeHeight}px,
            #f5f5f5 ${stripeHeight * 2}px,
            #0d2137 ${stripeHeight * 2}px,
            #0d2137 ${stripeHeight * 3}px
          )`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/30 pointer-events-none" />
    </div>
  );
}
