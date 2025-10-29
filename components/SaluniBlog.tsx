import Link from 'next/link';
import { getPosts, Post } from '../src/lib/data'; // අපි lib/data.ts වලින් import කරගන්නවා

// Page component එක (Server Component)
export default async function HomePage() {

  // Fetch data from Firestore
    const posts: Post[] = await getPosts();

    return (
        <main style={{ padding: '2rem', maxWidth: '700px', margin: 'auto' }}>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h1>Latest Posts</h1>
                {/* "Add Post" page එකට link එකක් */}
                {/* <Link
                    href="/add-post"
                    style={{
                        padding: '10px 15px',
                        background: 'blue',
                        color: 'white',
                        textDecoration: 'none',
                        borderRadius: '5px'
                    }}
                >
                    + Create New Post
                </Link> */}
            </div>

            <hr style={{ margin: '2rem 0', borderColor: '#444' }} />

     
            {posts.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                    {posts.map((post) => (
                        <div key={post.id} style={{ border: '1px solid #555', padding: '1rem', borderRadius: '8px' }}>
                            <h3 style={{ marginTop: 0 }}>{post.title}</h3>
                            <p style={{ color: '#ccc', fontSize: '0.9rem', fontStyle: 'italic' }}>
                                Posted on: {post.createdAt}
                            </p>
                            <p>{post.content.substring(0, 150)}...</p>
                            
                        </div>
                    ))}

                </div>
            ) : (
                <p>No posts found. Create your first post!</p>
            )}
        </main>
    );
}