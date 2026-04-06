import { useState, useEffect } from 'react';
import { formatDistanceToNow } from 'date-fns';

export default function CommentSection({ postId }) {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [author, setAuthor] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchComments = async () => {
      try {
        setLoading(true);
        const res = await fetch(`/api/comments/${postId}`);
        if (!res.ok) throw new Error('Failed to fetch comments');
        const data = await res.json();
        setComments(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchComments();
  }, [postId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim() || !author.trim()) return;

    setIsSubmitting(true);
    try {
      const res = await fetch(`/api/comments/${postId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ author, content: newComment }),
      });
      if (!res.ok) throw new Error('Failed to post comment');
      const addedComment = await res.json();
      setComments([addedComment, ...comments]);
      setNewComment('');
      setAuthor('');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section>
      <h3 className="text-2xl font-bold mb-4">Comments ({comments.length})</h3>
      <div className="bg-white p-6 rounded-lg shadow-sm border mb-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="author" className="sr-only">Name</label>
            <input
              type="text"
              id="author"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Your Name"
              required
              className="w-full p-2 border rounded-md"
            />
          </div>
          <div>
            <label htmlFor="comment" className="sr-only">Comment</label>
            <textarea
              id="comment"
              rows="4"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Write a comment..."
              required
              className="w-full p-2 border rounded-md"
            />
          </div>
          <button type="submit" disabled={isSubmitting} className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50">
            {isSubmitting ? 'Posting...' : 'Post Comment'}
          </button>
        </form>
      </div>

      {loading && <p>Loading comments...</p>}
      {error && <p className="text-red-500">{error}</p>}
      
      <div className="space-y-4">
        {comments.map(comment => (
          <div key={comment.id} className="bg-gray-100 p-4 rounded-md">
            <p className="text-gray-800">{comment.content}</p>
            <div className="text-sm text-gray-500 mt-2">
              <strong>{comment.author}</strong> &middot; {formatDistanceToNow(new Date(comment.createdAt))} ago
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
