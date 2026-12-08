import type { Product } from '../types/product';

const PRODUCTS_URL = 'https://dummyjson.com/products/category/smartphones';

export async function fetchProducts(): Promise<Product[]> {
    let response: Response;

    try {
        response = await fetch(PRODUCTS_URL);
    } catch {
        // fetch, sunucuya hiç ulaşamazsa (internet yoksa) buraya düşer.
        throw new Error(
            'İnternet bağlantısı yok. Bağlantını kontrol edip tekrar dene.'
        );
    }

    if (!response.ok) {
        // Sunucuya ulaşıldı ama hata kodu döndü (ör. 404, 500).
        throw new Error('Telefonlar alınamadı. Lütfen tekrar dene.');
    }

    const data = await response.json();

    if (!Array.isArray(data.products)) {
        throw new Error('Ürün verisi beklenen biçimde değil.');
    }

    return data.products;
}