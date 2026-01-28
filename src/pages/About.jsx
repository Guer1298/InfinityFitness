import React from 'react'

function About() {
  return (
    <div className="pt-24 pb-32 max-w-5xl mx-auto">

      {/* Hero */}
      <section className="text-center mb-32">
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">
          Infinity
        </h1>
        <p className="mt-6 text-lg text-gray-500 max-w-2xl mx-auto">
          Performance without limits.
        </p>
      </section>

      {/* Philosophy */}
      <section className="mb-32">
        <h2 className="text-2xl font-semibold tracking-tight mb-6">
          Our philosophy
        </h2>
        <p className="text-gray-600 leading-relaxed max-w-3xl">
          At Infinity, we believe performance is built on consistency, science,
          and simplicity. Every product we create is designed with one goal in
          mind: to support your training with clean, effective, and transparent
          nutrition.
        </p>
      </section>

      {/* What we do */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-32">
        <div>
          <h3 className="font-medium mb-3">Proteins</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            High-quality protein sources engineered to support muscle growth,
            recovery, and daily performance.
          </p>
        </div>

        <div>
          <h3 className="font-medium mb-3">Creatine</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Pure, research-backed creatine to increase strength, power, and
            long-term athletic output.
          </p>
        </div>

        <div>
          <h3 className="font-medium mb-3">Pre-workout</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Focused energy and endurance, without unnecessary stimulants or
            artificial overload.
          </p>
        </div>
      </section>

      {/* Why Infinity */}
      <section className="mb-32">
        <h2 className="text-2xl font-semibold tracking-tight mb-6">
          Why Infinity
        </h2>
        <p className="text-gray-600 leading-relaxed max-w-3xl">
          We don’t believe in excess. We believe in precision. Our formulas are
          built with clinically supported ingredients, carefully dosed, and
          tested to meet the highest standards of quality and safety.
        </p>
      </section>

      {/* Closing */}
      <section className="text-center">
        <p className="text-gray-500 text-sm">
          Infinity is not a shortcut.  
          It’s a long-term commitment to better performance.
        </p>
      </section>

    </div>
  )
}

export default About
