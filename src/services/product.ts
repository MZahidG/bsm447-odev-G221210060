import type { Product } from '../types/product';

const PRODUCTS_URL = 'https://dummyjson.com/products/category/smartphones';
// const PRODUCTS_URL = 'https://dummyjson.com/teknova-error-test';

export async function fetchProducts(): Promise<Product[]> {
    const response = await fetch(PRODUCTS_URL);

    if (!response.ok) {
        throw new Error('Telefonlar alınamadı. Lütfen tekrar dene.');
    }

    const data = await response.json();

    if (!Array.isArray(data.products)) {
        throw new Error('Ürün verisi beklenen biçimde değil.');
    }

    return data.products;
}