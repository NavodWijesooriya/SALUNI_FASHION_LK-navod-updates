'use client';

import Link from 'next/link';
import CreatePostForm from '@components/CreatePostForm'; 

export default function AddPostPage() {
  return (
    <main style={{ padding: '2rem', maxWidth: '600px', margin: 'auto' }}>
      
      <Link href="/" style={{ color: '#aaa', textDecoration: 'none' }}>
        &larr; Back to Home
      </Link>
      
      <h1 style={{ marginTop: '1rem' }}>Create a New Blog Post</h1>
      
      
      <CreatePostForm />

    </main>
  );
}