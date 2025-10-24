import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import API from '../utils/api';

function PostDetails() {
  const { id } = useParams();
  const { token, user } = useSelector(state => state.user);
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      setLoading(true);
      try {
        const res = await API.get(`/posts/${id}`);
        setPost(res.data);
        setLikes(res.data.likesCount || 0);
        setLiked(res.data.likedBy?.includes(user?._id));
      } catch {}
      setLoading(false);
    };
    const fetchComments = async () => {
      try {
        const res = await API.get(`/comments/${id}`);
        setComments(res.data);
      } catch {}
    };
    fetchPost();
    fetchComments();
  }, [id, user?._id]);

  const handleLike = async () => {
    try {
      const res = await API.post(`/likes/${id}`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setLikes(res.data.likesCount);
      setLiked(res.data.liked);
    } catch {}
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    try {
      await API.post(`/comments/${id}`, { text: commentText }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCommentText('');
      const res = await API.get(`/comments/${id}`);
      setComments(res.data);
    } catch {}
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await API.delete(`/comments/${commentId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setComments(comments.filter(c => c._id !== commentId));
    } catch {}
  };

  if (loading) return <div>Loading...</div>;
  if (!post) return <div>Post not found.</div>;

  return (
    <div style={{ maxWidth: 700, margin: '2rem auto', background: '#fff', borderRadius: 12, boxShadow: '0 2px 12px #0001', padding: 32 }}>
      <h2 style={{ fontSize: 28 }}>{post.title}</h2>
      {post.coverImageUrl && <img src={post.coverImageUrl} alt="cover" style={{ width: '100%', borderRadius: 8, marginBottom: 18 }} />}
      <div dangerouslySetInnerHTML={{ __html: post.content }} style={{ marginBottom: 18 }} />
      <div style={{ marginBottom: 18, color: '#555' }}>By {post.author?.name || 'Unknown'} | {new Date(post.createdAt).toLocaleString()}</div>
      <button onClick={handleLike} style={{ background: liked ? '#4f46e5' : '#eee', color: liked ? '#fff' : '#333', border: 'none', borderRadius: 8, padding: '8px 18px', fontWeight: 600, cursor: 'pointer', marginBottom: 18 }}>
        {liked ? 'Unlike' : 'Like'} ({likes})
      </button>
      <hr />
      <h3 style={{ marginTop: 24 }}>Comments</h3>
      <form onSubmit={handleAddComment} style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
        <input
          type="text"
          value={commentText}
          onChange={e => setCommentText(e.target.value)}
          placeholder="Add a comment..."
          style={{ flex: 1, padding: 8, borderRadius: 8, border: '1px solid #ccc' }}
        />
        <button type="submit" style={{ padding: '8px 18px', borderRadius: 8, background: '#4f46e5', color: '#fff', fontWeight: 600, border: 'none', cursor: 'pointer' }}>Post</button>
      </form>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {comments.map(c => (
          <li key={c._id} style={{ marginBottom: 12, background: '#f9f9f9', borderRadius: 8, padding: 12 }}>
            <div style={{ fontWeight: 600 }}>{c.author?.name || 'Anonymous'}</div>
            <div style={{ margin: '6px 0' }}>{c.text}</div>
            <div style={{ fontSize: 12, color: '#888' }}>{new Date(c.createdAt).toLocaleString()}</div>
            {user?._id === c.author?._id && (
              <button onClick={() => handleDeleteComment(c._id)} style={{ marginTop: 6, background: '#e53e3e', color: '#fff', border: 'none', borderRadius: 6, padding: '4px 12px', fontSize: 12, cursor: 'pointer' }}>Delete</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PostDetails;
