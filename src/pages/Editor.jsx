
import { useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import API from '../utils/api';
import { useSelector } from 'react-redux';

function Editor() {
  const { token } = useSelector(state => state.user);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [coverImage, setCoverImage] = useState(null);
  const [coverUrl, setCoverUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setLoading(true);
    const formData = new FormData();
    formData.append('image', file);
    try {
      const res = await API.post('/uploads/image', formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCoverUrl(res.data.url);
      setMessage('Image uploaded!');
    } catch (err) {
      setMessage('Image upload failed: ' + (err.response?.data?.message || err.message));
      console.error('Image upload error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      await API.post('/posts', {
        title,
        content,
        coverImageUrl: coverUrl,
      }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage('Blog post created!');
      setTitle('');
      setContent('');
      setCoverUrl('');
    } catch (err) {
      setMessage('Failed to create post: ' + (err.response?.data?.message || err.message));
      console.error('Create post error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 700, margin: '2rem auto', background: '#fff', borderRadius: 12, boxShadow: '0 2px 12px #0001', padding: 32 }}>
      <h2 style={{ fontSize: 28, marginBottom: 18 }}>Create Blog Post</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
          style={{ padding: 10, fontSize: 18, borderRadius: 8, border: '1px solid #ccc' }}
        />
        <ReactQuill value={content} onChange={setContent} theme="snow" style={{ minHeight: 180 }} />
        <div>
          <label>Cover Image:</label>
          <input type="file" accept="image/*" onChange={handleImageUpload} />
          {coverUrl && <img src={coverUrl} alt="cover" style={{ width: '100%', marginTop: 12, borderRadius: 8 }} />}
        </div>
        <button type="submit" disabled={loading} style={{ padding: '12px 0', borderRadius: 8, background: '#4f46e5', color: '#fff', fontWeight: 600, fontSize: 18, border: 'none', cursor: loading ? 'not-allowed' : 'pointer' }}>
          {loading ? 'Saving...' : 'Publish'}
        </button>
        {message && <div style={{ marginTop: 8, color: message.includes('failed') ? 'red' : 'green' }}>{message}</div>}
      </form>
    </div>
  );
}

export default Editor;
