import React from "react";
import { Link } from "react-router-dom";
import heroImage from "../assets/image.png";

const Hero = () => {
  return (
    <section
      className="
        relative isolate
        w-full min-h-[90vh]
        flex items-center
        text-black
      "
    >
      {/* Background image */}
      <div
        className="
          absolute inset-0 -z-10
          bg-cover bg-center bg-no-repeat
          will-change-transform
        "
        style={{ backgroundImage: `url(${heroImage})` }}
      />

      {/* Apple-style readability gradient */}
      <div
        className="
          absolute inset-0 -z-10
          bg-gradient-to-r
          from-white/90 via-white/50 to-transparent
        "
      />

      {/* Content */}
      <div
        className="
          w-full max-w-6xl
          mx-auto
          px-6 md:px-12
        "
      >
        {/* Headline */}
        <h1
          className="
            max-w-3xl
            text-[42px] md:text-[72px]
            font-light
            leading-[1.02]
            tracking-[-0.02em]
          "
        >
          Train with intention.
          <br />
          <span className="font-normal">
            Fuel your discipline.
          </span>
        </h1>

        {/* Subheadline */}
        <p
          className="
            mt-6
            max-w-md
            text-[15px] md:text-[16px]
            font-light
            text-black/65
            leading-relaxed
          "
        >
          Premium supplements designed for people who value
          consistency, mental clarity and long-term performance.
        </p>

        {/* CTA */}
        <div className="mt-12">
          <Link
            to="/collection"
            className="
              inline-flex items-center
              text-[14px]
              font-medium
              tracking-wide
              border-b border-black
              pb-1
              hover:opacity-60
              transition-opacity
            "
          >
            Explore products
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
