export type Review = {
    rating: number;
    comment: string;
    date: string;
    reviewerName: string;
};

export type Product = {
    id: number;
    title: string;
    thumbnail: string;
    price: number;
    discountPercentage: number;
    stock: number;
    description: string;
    brand?: string;
    rating: number;
    images: string[];
    reviews?: Review[];
};