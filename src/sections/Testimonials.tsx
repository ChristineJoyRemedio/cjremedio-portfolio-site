type Testimonial = { name: string; quote: string };

// Testimonials with an empty quote are hidden. The whole section stays hidden until at least one has a quote.
const testimonials: Testimonial[] = [
  {
    name: 'Jarell Gabon - Partner in creating the Trovellar App',
    quote: '',
  },
  // …more
];

export function Testimonials() {
  const visible = testimonials.filter((t) => t.quote.trim());
  if (visible.length === 0) return null;

  return (
    <section id="testimonials" className="py-20 bg-white dark:bg-gray-900 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-12">Testimonials</h2>
        <div className="space-y-8">
          {visible.map((t) => (
            <blockquote
              key={t.name}
              className="border-l-4 border-secondary-500 pl-6 italic text-left text-gray-700 dark:text-gray-300"
            >
              “{t.quote}”
              <footer className="mt-2 not-italic text-gray-600 dark:text-gray-400">— {t.name}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
