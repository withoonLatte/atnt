import React, { useEffect } from 'react';
import { X, Calendar, User, Clock, ArrowLeft } from 'lucide-react';

export default function PostDetailModal({ post, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!post) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-150">
      
      {/* Modal Container (Pure Canvas, 0px Radius, 1px Hairline) */}
      <div className="bg-canvas max-w-3xl w-full max-h-[90vh] flex flex-col rounded-none border border-hairline my-auto overflow-hidden">
        
        {/* Top Bar */}
        <div className="p-4 sm:px-8 border-b border-hairline-soft bg-soft-cloud flex items-center justify-between">
          <span className="text-xs font-semibold text-ink uppercase tracking-wider">
            ATNT EDITORIAL // {post.category}
          </span>

          <button
            onClick={onClose}
            className="nike-btn-circular"
            aria-label="Close"
          >
            <X className="w-5 h-5 text-ink" />
          </button>
        </div>

        {/* Article Body */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-6">
          
          <div className="space-y-3 pb-6 border-b border-hairline-soft">
            <div className="flex flex-wrap items-center gap-2 text-xs text-mute font-medium">
              <span className="bg-soft-cloud text-ink font-semibold px-2.5 py-0.5 rounded-full uppercase">
                {post.category}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {post.date}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {post.readTime}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-ink leading-tight">
              {post.title}
            </h1>

            {post.excerpt && (
              <p className="text-sm sm:text-base text-charcoal bg-soft-cloud p-4 rounded-none border-l-4 border-ink leading-relaxed">
                {post.excerpt}
              </p>
            )}
          </div>

          {/* HTML Rendered Content */}
          <div 
            className="prose max-w-none prose-headings:font-bold prose-headings:text-ink prose-p:text-charcoal prose-p:leading-relaxed prose-pre:bg-ink prose-pre:text-white prose-blockquote:border-ink prose-strong:text-ink text-sm sm:text-base space-y-4 font-sans"
            dangerouslySetInnerHTML={{ __html: post.htmlContent }}
          />

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="pt-6 border-t border-hairline-soft flex flex-wrap items-center gap-2">
              {post.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="bg-soft-cloud text-ink text-xs font-medium px-3 py-1 rounded-full"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

        </div>

        {/* Footer Bar */}
        <div className="p-4 sm:px-8 bg-soft-cloud border-t border-hairline-soft flex items-center justify-between">
          <button
            onClick={onClose}
            className="nike-btn-secondary text-xs font-semibold uppercase tracking-wider"
          >
            <ArrowLeft className="w-4 h-4 mr-1 inline" />
            <span>กลับสู่หน้าหลัก</span>
          </button>
        </div>

      </div>

    </div>
  );
}
