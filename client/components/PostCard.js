import Link from 'next/link';
import { format } from 'date-fns';

export default function PostCard({ post }) {
  const snippet = post.content.substring(0, 100) + '...';

  return (
    <Link href={`/posts/${post.id}`} className="block p-6 bg-white rounded-lg border border-gray-200 shadow-md hover:bg-gray-100 transition-colors duration-200">
        <h2 className="mb-2 text-2xl font-bold tracking-tight text-gray-900">{post.title}</h2>
        <p className="font-normal text-gray-700 mb-4">{snippet}</p>
        <div className="text-sm text-gray-500">
          <span>By {post.author}</span> &middot; 
          <span>{format(new Date(post.createdAt), 'MMM d, yyyy')}</span>
        </div>
    </Link>
  );
}
