import type { Product } from '../types/product';

export type TabParamList = {
    Products: undefined;
    SavedProducts: undefined;
};

export type RootStackParamList = {
    MainTabs: undefined;
    ProductDetail: {
        product: Product;
    };
};