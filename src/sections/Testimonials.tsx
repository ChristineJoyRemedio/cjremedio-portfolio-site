import React from 'react';

const testimonials = [
  {
    name: 'Jarell Gabon - Partner in creating the Trovellar App',
    quote: '',
  },
  
  // …more
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-white px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-12">Testimonials</h2>
        <div className="space-y-8">
          {testimonials.map((t) => (
            <blockquote key={t.name} className="border-l-4 border-blue-600 pl-6 italic">
              “{t.quote}”
              <footer className="mt-2 text-gray-600">— {t.name}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
