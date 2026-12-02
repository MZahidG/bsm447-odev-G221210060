export function calculateDiscountedPrice(
    price: number,
    discountPercentage: number
): number {
    return price * (1 - discountPercentage / 100);
}

export function formatPrice(price: number): string {
    return price.toLocaleString('tr-TR', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
}