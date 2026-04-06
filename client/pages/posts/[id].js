import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import CommentSection from '@/components/CommentSection';

export default function PostPage() {
  const router = useRouter();
  const { id } = router.query;
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    const fetchPost = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/posts/${id}`);
        if (!res.ok) {
          throw new Error('Post not found');
        }
        const data = await res.json();
        setPost(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  if (loading) return <p className="text-center mt-8">Loading post...</p>;
  if (error) return <p className="text-center mt-8 text-red-500">Error: {error}</p>;
  if (!post) return null;

  return (
    <article className="max-w-4xl mx-auto">
      <h1 className="text-4xl md:text-5xl font-extrabold mb-4">{post.title}</h1>
      <div className="text-gray-500 mb-8">
        <span>By {post.author}</span> &middot; 
        <span>{format(new Date(post.createdAt), 'MMMM d, yyyy')}</span> &middot; 
        <span className="font-semibold text-blue-600">{post.category}</span>
      </div>

      <div 
        className="prose lg:prose-xl max-w-none mb-12"
        dangerouslySetInnerHTML={{ __html: post.htmlContent }}
      />

      <hr className="my-8" />

      <CommentSection postId={post.id} />
    </article>
  );
}
