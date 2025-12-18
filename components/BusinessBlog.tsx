import React from 'react';
import { BLOG_POSTS } from '../constants';
import img86 from '../images/img86.jpg';

const BusinessBlog: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-[#1B365D]">
          Helpful articles from our blog
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post, idx) => (
                <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl transition flex flex-col h-full">
                    <div className="h-48 overflow-hidden">
                        <img src={img86} alt={post.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-8 flex flex-col grow">
                        <h3 className="text-xl font-bold text-gray-900 mb-8 leading-tight grow">{post.title}</h3>
                        <div className="flex justify-between items-center text-sm text-gray-500 uppercase tracking-wide mt-auto">
                            <span>By {post.author}</span>
                            <span>{post.year}</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default BusinessBlog;