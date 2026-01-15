import { database } from '@/app/lib/appwrite';
import { redirect } from 'next/navigation';

const DB_ID = process.env.APPWRITE_DATABASE_ID;
const collection_ID = process.env.APPWRITE_COLLECTION_ID;

export async function addTodo(formData) {
    const creator = formData.creator?.toString().trim();
    const title = formData.title?.toString().trim();
    const description = formData.description?.toString().trim();

    if (!creator || creator.length < 3 || !title || title.length < 5 || !description || description.length < 6) {
        redirect('/?error=invalid')
    }

    await database.createDocument({
        databaseId: DB_ID,
        collectionId: collection_ID,
        documentId: 'unique()',
        data: {
            creator,
            title,
            description,
            completed: false
        }
    })

    redirect('/');
}