import matter from 'gray-matter';
import { marked } from 'marked';
import { Buffer } from 'buffer';

// Provide Buffer polyfill for gray-matter browser execution
if (typeof window !== 'undefined' && !window.Buffer) {
  window.Buffer = Buffer;
}

// Configure marked options
marked.setOptions({
  gfm: true,
  breaks: true,
});

/**
 * Loads and parses all markdown posts under /content/posts/
 */
export function getAllPosts() {
  const postFiles = import.meta.glob('../content/posts/*.md', {
    query: '?raw',
    import: 'default',
    eager: true,
  });

  const posts = [];

  for (const path in postFiles) {
    const rawContent = postFiles[path];
    try {
      const parsed = matter(rawContent);
      const htmlContent = marked.parse(parsed.content);
      
      // Calculate estimated read time
      const wordCount = parsed.content.trim().split(/\s+/).length;
      const readTime = Math.max(1, Math.ceil(wordCount / 180));

      posts.push({
        slug: parsed.data.slug || path.split('/').pop().replace('.md', ''),
        title: parsed.data.title || 'Untitled Post',
        date: parsed.data.date || '2024-01-01',
        author: parsed.data.author || 'ATNT Team',
        category: parsed.data.category || 'General',
        excerpt: parsed.data.excerpt || '',
        tags: parsed.data.tags || [],
        image: parsed.data.image || '/favicon.svg',
        content: parsed.content,
        htmlContent: htmlContent,
        readTime: `${readTime} นาที`,
      });
    } catch (err) {
      console.error(`Error parsing markdown file at ${path}:`, err);
    }
  }

  // Sort posts by date descending
  return posts.sort((a, b) => new Date(b.date) - new Date(a.date));
}

/**
 * Get single post by slug
 */
export function getPostBySlug(slug) {
  const posts = getAllPosts();
  return posts.find((post) => post.slug === slug);
}
