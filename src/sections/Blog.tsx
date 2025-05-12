import React from 'react';

const posts = [
  {
    title: 'Created a Video for Trovellar | Google Gemini API Developer Competition 2024',
    date: 'October 2024',
    url: 'https://www.linkedin.com/posts/jagabs_travel-traveltips-photography-ugcPost-7242033867325366273-37hn?utm_source=share&utm_medium=member_desktop&rcm=ACoAAB7YYfgBip2aKriuaOYRyw0o627hbFbP_6E',
  },
  {
    title: 'Promoting our Trovellar App',
    date: 'August 2024',
    url: 'Thttps://youtu.be/7AkM7PNqBJE?si=hjm1a2nMNbMrrE72',
  },
  {
    title: 'Working on my Linkedin Clone',
    date: '2022',
    url: 'https://www.linkedin.com/posts/christinejoyremedio_workinprogress-linkedin-clone-activity-6838377508023488512-VcM1?utm_source=share&utm_medium=member_desktop&rcm=ACoAAB7YYfgBip2aKriuaOYRyw0o627hbFbP_6E',
  },
  
  // …more
];

export function Blog() {
  return (
    <section id="blog" className="py-20  bg-gray-50 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Latest Posts</h2>
        <ul className="space-y-6">
          {posts.map((p) => (
            <li key={p.title} className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
              <a href={p.url} className="text-xl font-semibold hover:text-blue-600">
                {p.title}
              </a>
              <p className="text-gray-500 text-sm mt-1">{p.date}</p>
            </li>
          ))}
        </ul>
      </div>
      
    </section>
  );
}
