

import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useState, useEffect } from 'react';
import API from '../utils/api';

function Home() {
  const navigate = useNavigate();
  const { user } = useSelector(state => state.user);
  const [search, setSearch] = useState('');
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await API.get('/posts');
        setPosts(res.data);
      } catch (err) {
        setError('Failed to load posts. ' + (err.response?.data?.message || err.message));
        setPosts([]);
        console.error('Error loading posts:', err);
      }
      setLoading(false);
    };
    fetchPosts();
  }, []);

  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(search.toLowerCase()) ||
    (post.content && post.content.toLowerCase().includes(search.toLowerCase())) ||
    (post.author?.name && post.author.name.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div style={{ maxWidth: 900, margin: '2rem auto', padding: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2 style={{ fontSize: 32 }}>Latest Blogs</h2>
        <div>
          <button
            style={{ padding: '8px 18px', borderRadius: 8, background: '#4f46e5', color: '#fff', fontWeight: 600, border: 'none', marginRight: 12, cursor: 'pointer' }}
            onClick={() => navigate('/editor')}
          >Create Blog</button>
          {user?.role === 'admin' && (
            <button
              style={{ padding: '8px 18px', borderRadius: 8, background: '#e53e3e', color: '#fff', fontWeight: 600, border: 'none', cursor: 'pointer' }}
              onClick={() => navigate('/admin')}
            >Admin Dashboard</button>
          )}
        </div>
      </div>
      <input
        type="text"
        placeholder="Search blogs..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #ccc', marginBottom: 24, fontSize: 16 }}
      />
      {loading ? <div>Loading...</div> : error ? <div style={{ color: 'red', marginBottom: 24 }}>{error}</div> : (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
        {filteredPosts.map(post => (
          <div key={post._id} style={{
            width: 400,
            border: '1px solid #eee',
            borderRadius: 12,
            overflow: 'hidden',
            background: '#fff',
            boxShadow: '0 2px 8px #0001',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
          }}>
            <img src={post.coverImageUrl} alt={post.title} style={{ width: '100%', height: 180, objectFit: 'cover' }} />
            <div style={{ padding: 16 }}>
              <h3 style={{ margin: 0, fontSize: 22 }}>
                <a href={`/posts/${post._id}`} style={{ color: '#4f46e5', textDecoration: 'none' }}>{post.title}</a>
              </h3>
              <div style={{ color: '#555', margin: '8px 0 12px' }}>
                {post.content && post.content.replace(/<[^>]+>/g, '').slice(0, 120) + '...'}
              </div>
              <div style={{ fontSize: 14, color: '#888' }}>By {post.author?.name || 'Unknown'} · {new Date(post.createdAt).toLocaleDateString()}</div>
              <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
                <button style={{ padding: '6px 14px', borderRadius: 6, background: '#4f46e5', color: '#fff', border: 'none', cursor: 'pointer' }} onClick={() => navigate(`/editor/${post._id}`)}>Edit</button>
                <button style={{ padding: '6px 14px', borderRadius: 6, background: '#e53e3e', color: '#fff', border: 'none', cursor: 'pointer' }}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      )}
    </div>
  );
}

export default Home;
