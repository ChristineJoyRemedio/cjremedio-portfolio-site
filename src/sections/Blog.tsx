import { ExternalLink } from 'lucide-react';

const posts = [
  {
    title: "We've got something for beauty and wellness businesses, and it's almost here",
    date: 'June 2026',
    url: 'https://www.linkedin.com/posts/christinejoyremedio_mymg-growwithmymg-spabusiness-activity-7473674359698649088-T6DE',
  },
  {
    title: 'How are you today? Tell us what you want to hear from mymg.app',
    date: 'June 2026',
    url: 'https://www.linkedin.com/posts/christinejoyremedio_mymgapp-talamora-ltd-linkedin-activity-7473691318439981057-dTAE',
  },
  {
    title: 'Created a Video for Trovellar | Google Gemini API Developer Competition 2024',
    date: 'October 2024',
    url: 'https://www.linkedin.com/posts/jagabs_travel-traveltips-photography-ugcPost-7242033867325366273-37hn',
  },
  {
    title: 'Promoting our Trovellar App',
    date: 'August 2024',
    url: 'https://youtu.be/7AkM7PNqBJE',
  },
  {
    title: 'Working on my LinkedIn Clone',
    date: '2022',
    url: 'https://www.linkedin.com/posts/christinejoyremedio_workinprogress-linkedin-clone-activity-6838377508023488512-VcM1',
  },
  // …more
];

export function Blog() {
  return (
    <section id="blog" className="py-16 md:py-20 bg-white dark:bg-gray-900 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-gray-900 dark:text-white mb-12">
          Latest Posts
        </h2>
        <ul className="space-y-6">
          {posts.map((p) => (
            <li key={p.title}>
              <a
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start justify-between gap-4 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 p-5 sm:p-6 rounded-lg shadow hover:shadow-md transition"
              >
                <div>
                  <span className="text-lg md:text-xl font-semibold text-gray-900 dark:text-white group-hover:text-secondary-600 dark:group-hover:text-secondary-400">
                    {p.title}
                  </span>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{p.date}</p>
                </div>
                <ExternalLink className="w-5 h-5 mt-1 shrink-0 text-gray-400 group-hover:text-secondary-500" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
