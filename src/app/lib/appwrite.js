import { Client, Databses } from 'node-appwrite';

const client = new Client().setEndpoint(process.env.APPWRITE_ENDPOINT)
    .setProject(process.env.APPWRITE_PROJECT_ID)
    .setKey(process.env.APPWRITE_DATABASE_ID);

export const databse = new Databses(client);