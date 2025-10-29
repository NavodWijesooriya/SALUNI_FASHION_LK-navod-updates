// app/components/CreatePostForm.tsx
'use client'; 

import { useState } from 'react';
import { useRouter } from 'next/navigation'; // මේක next/navigation වලින් import කරන්න
import { db } from '../utils/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'; 

export default function CreatePostForm() {
  const router = useRouter(); // router hook එක
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); 
    if (!title || !content) {
      alert('Blog Title සහ Content දෙකම අවශ්‍යයි.');
      return;
    }
    setLoading(true);

    try {
      await addDoc(collection(db, 'saluni-blog-posts'), {
        title: title,
        content: content,
        createdAt: serverTimestamp() 
      });
      
      alert('Blog Post Added Successfully!');
      
      // clear the form 
      setTitle('');
      setContent('');
      
    
      router.push('/'); 

    } catch (error) {
      console.error('Error adding document: ', error);
      alert('Error එකක් ආවා: ' + error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ marginBottom: '1rem' }}>
        <label htmlFor="title" style={{ display: 'block', marginBottom: '4px' }}>Title:</label>
        <input 
          type="text" 
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          style={{ width: '100%', padding: '8px', color: 'black' }}
        />
      </div>
      
      <div style={{ marginBottom: '1rem' }}>
        <label htmlFor="content" style={{ display: 'block', marginBottom: '4px' }}>Content:</label>
        <textarea 
          id="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
          rows={10}
          style={{ width: '100%', padding: '8px', color: 'black' }}
        />
      </div>
      
      <div>
        <button 
          type="submit" 
          disabled={loading} 
          style={{ padding: '10px 15px', background: 'blue', color: 'white', border: 'none', cursor: 'pointer' }}
        >
          {loading ? 'Creating...' : 'Create Post'}
        </button>
      </div>
    </form>
  );
}