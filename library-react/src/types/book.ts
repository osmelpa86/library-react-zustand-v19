export interface Book {
    id: string;
    _id?: string;
    title: string;
    author: string;
    yearPublication: string;
    publisher: string;
    category: string;
    location: string;
    createdAt?: string;
    updatedAt?: string;
}

export interface BookCreate {
    title: string;
    author: string;
    yearPublication: string;
    publisher: string;
    category: string;
    location: string;
}

export interface BookUpdate extends Partial<BookCreate> {}