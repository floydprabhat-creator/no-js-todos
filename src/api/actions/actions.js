'use server'
import { database } from '@/app/lib/appwrite';
import { redirect } from 'next/navigation';

const DB_ID = process.env.APPWRITE_DATABASE_ID;
const collection_ID = process.env.APPWRITE_COLLECTION_ID;

export async function addTodo(formData) {
    const creator = formData.get('creator')?.toString().trim();
    const title = formData.get('title')?.toString().trim();
    const description = formData.get('description')?.toString().trim();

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
  console.log('added todo')
    redirect('/');
}

export async function deleteTodo(formData) {
    const id = formData.get('documentId')?.toString();

    if (!id) {
        redirect('/');
    }

    await databse.deleteDocument({
        databaseId: DB_ID,
        collectionId: collection_ID,
        documentId: id
    })

    redirect('/');
}

export async function toggleTodoStatus(formData) {
    const id = formData.get('documentId')?.toString();

    if (!id) {
        redirect('/');
    }

    const todo = await database.getDocument({
        databaseId: DB_ID,
        collectionId: collection_ID,
        documentId: id
    })

    if (!todo) {
        redirect('/');
    }

    await database.updateDocument({
        databaseId: DB_ID,
        collectionId: collection_ID,
        documentId: id,
        data: { completed: !todo.completed }
    })

    redirect('/');
}