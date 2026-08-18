import React, { useState, useEffect } from 'react';
import { Clock, ArrowRight } from 'lucide-react';
import { getAllPosts } from '../utils/markdownLoader';

export default function BlogSection({ onSelectPost }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Stock photography mapping for technical articles
  const blogImages = [
    "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=800&q=80",
  ];

  useEffect(() => {
    try {
      const loadedPosts = getAllPosts();
      setPosts(loadedPosts);
    } catch (err) {
      console.error("Failed to load posts:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <section id="blog" className="bg-white py-12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-hairline-soft">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-mute block mb-1">
              KNOWLEDGE BASE & TECH EDITORIALS
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-ink uppercase tracking-tight">
              ARTICLES & INSIGHTS
            </h2>
          </div>

          <div className="mt-4 sm:mt-0 text-xs font-mono text-mute">
            GRAY-MATTER MARKDOWN
          </div>
        </div>

        {/* 4-Up Editorial Grid (Nike 4-Up Layout) */}
        {loading ? (
          <div className="text-center py-12 text-mute font-mono">
            กำลังโหลดข้อมูลบทความ...
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {posts.map((post, idx) => (
              <article
                key={post.slug}
                onClick={() => onSelectPost(post)}
                className="group cursor-pointer bg-canvas rounded-none flex flex-col justify-between"
              >
                <div>
                  {/* Photo Stage (4:3 / 1:1 on Soft Cloud) */}
                  <div className="relative w-full aspect-[4/3] bg-soft-cloud overflow-hidden rounded-none mb-3">
                    <img
                      src={blogImages[idx] || blogImages[0]}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <span className="absolute top-3 left-3 bg-canvas text-ink text-[11px] font-semibold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      {post.category}
                    </span>
                  </div>

                  {/* Metadata Stack */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs text-mute font-medium">
                      <span>{post.date}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="text-sm sm:text-base font-semibold text-ink group-hover:text-mute transition-colors line-clamp-2 leading-snug">
                      {post.title}
                    </h3>

                    <p className="text-xs text-charcoal line-clamp-2 leading-relaxed pt-1">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                {/* Read Link */}
                <div className="pt-3 mt-3 border-t border-hairline-soft flex items-center justify-between">
                  <span className="text-xs font-semibold text-ink group-hover:underline flex items-center gap-1">
                    <span>อ่านบทความ</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
