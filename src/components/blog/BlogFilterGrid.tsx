'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Calendar, Clock, ArrowRight, Tag } from 'lucide-react';
import { BlogPost } from '../../data/blogPosts';

interface BlogFilterGridProps {
  posts: BlogPost[];
}

export const BlogFilterGrid: React.FC<BlogFilterGridProps> = ({ posts }) => {
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const tags = ['All', 'SEO myths and fixes', 'Local SEO', 'Beginner guides'];

  const filteredPosts = selectedTag === 'All' 
    ? posts 
    : posts.filter((post) => post.topicTag === selectedTag);

  return (
    <>
      {/* Tag Filter Pills */}
      <div className="flex flex-wrap items-center gap-2.5 mb-12">
        <span className="text-xs font-bold uppercase tracking-wider text-deep-sage mr-2 flex items-center gap-1.5">
          <Tag className="w-3.5 h-3.5 text-sage" />
          Filter by topic:
        </span>
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setSelectedTag(tag)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all tap-target ${
              selectedTag === tag
                ? 'bg-sage text-white shadow-soft'
                : 'bg-white border-2 border-sage/30 text-deep-sage hover:border-sage hover:bg-sage-wash/60 shadow-xs'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Blog Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {filteredPosts.map((post) => (
          <article
            key={post.slug}
            className="bg-white border border-sand-border rounded-2xl p-7 shadow-card hover:shadow-lift hover:border-sage transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-sage to-sage-soft opacity-80 group-hover:h-2 transition-all" />

            <div>
              <div className="flex items-center justify-between text-xs text-deep-sage mb-4">
                <span className="px-3 py-1 rounded-full bg-sage-wash border border-sage/40 font-semibold text-deep-sage">
                  {post.topicTag}
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <Clock className="w-3.5 h-3.5 text-sage" />
                  {post.readTime}
                </span>
              </div>

              <h2 className="font-serif text-xl sm:text-2xl font-bold text-navy mb-3 group-hover:text-deep-sage transition-colors leading-snug">
                <Link href={`/blog/${post.slug}`}>
                  {post.title}
                </Link>
              </h2>

              <p className="text-sm text-navy/80 leading-relaxed mb-6">
                {post.metaDescription}
              </p>
            </div>

            <div className="pt-4 border-t border-sand-border flex items-center justify-between text-xs">
              <span className="text-deep-sage inline-flex items-center gap-1.5 font-medium">
                <Calendar className="w-3.5 h-3.5 text-sage" />
                {post.formattedDate}
              </span>
              <Link
                href={`/blog/${post.slug}`}
                className="font-bold text-sage hover:text-deep-sage hover:underline inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
              >
                <span>Read guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
};
