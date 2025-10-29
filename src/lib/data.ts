import { db } from '../../utils/firebase';
import { collection, getDocs, query, orderBy, Timestamp } from 'firebase/firestore';

export interface Post {
    id: string;
    title: string;
    content: string;
    createdAt: string; 
}

//fetch data
export async function getPosts(): Promise<Post[]> {
    try {
        const postsQuery = query(collection(db, 'saluni-blog-posts'), orderBy('createdAt', 'desc'));

        const querySnapshot = await getDocs(postsQuery);

        const posts: Post[] = [];
        querySnapshot.forEach((doc) => {
            const data = doc.data();
            const createdAt = data.createdAt as Timestamp;

            posts.push({
                id: doc.id,
                title: data.title,
                content: data.content,
                createdAt: createdAt ? createdAt.toDate().toLocaleString('en-US') : 'No date'
            });
        });

        return posts;
    } catch (error) {
        console.error("Error fetching posts: ", error);
        return [];
    }
}