'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { BlogPost } from '../../data/blogPosts';
import { AdminBlogPost } from '../../types/adminBlog';

interface BlogListWithStorageProps {
  initialPosts: BlogPost[];
}

export const BlogListWithStorage: React.FC<BlogListWithStorageProps> = ({ initialPosts }) => {
  const [posts, setPosts] = useState<BlogPost[]>(initialPosts);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('whistlenaut_admin_blog_posts');
      if (raw) {
        const parsed: AdminBlogPost[] = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Only show active posts
          const active = parsed.filter((p) => p.status === 'active');
          if (active.length > 0) {
            setPosts(active);
          }
        }
      }
    } catch {
      // Fallback to initialPosts
    }
  }, []);

  return (
    <div className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 mb-16 md:mb-20">
      {posts.map((post) => (
        <article
          key={post.slug}
          className="card bg-[#FFFDF8] border border-[#E6DCC6] rounded-[24px] p-7 sm:p-8 shadow-card hover:translate-y-[-5px] hover:shadow-lift hover:border-[#8CC3A3] transition-all flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between text-xs text-[#4A5E7A] mb-3.5">
              <span className="tg inline-block text-[0.78rem] font-bold text-[#2F6B50] bg-[#E3F1E7] px-3.5 py-1 rounded-full mb-0">
                {post.topicTag}
              </span>
              <span className="font-medium">{post.readTime}</span>
            </div>

            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-navy mb-3 leading-snug">
              <Link href={`/blog/${post.slug}/`} className="hover:text-[#2F6B50] transition-colors">
                {post.title}
              </Link>
            </h2>

            <p className="text-[#4A5E7A] text-sm leading-relaxed mb-6">
              {post.excerpt}
            </p>
          </div>

          <div className="pt-4 border-t border-[#E6DCC6]/70 flex items-center justify-between text-xs">
            <span className="text-[#4A5E7A]">{post.formattedDate}</span>
            <Link
              href={`/blog/${post.slug}/`}
              className="font-semibold text-navy hover:text-[#2F6B50] inline-flex items-center gap-1 group"
            >
              <span>Read guide</span>
              <span className="group-hover:translate-x-1 transition-transform" aria-hidden="true">→</span>
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
};
