import AsyncStorage from '@react-native-async-storage/async-storage';
import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from 'react';
import type { Product } from '../types/product';

const STORAGE_KEY = 'teknova:saved-products';

type SavedProductsContextValue = {
    savedProducts: Product[];
    isSaved: (productId: number) => boolean;
    toggleSaved: (product: Product) => void;
    /** Telefondaki kayıtları okuma denemesi bitti mi (başarılı ya da değil). */
    isHydrated: boolean;
};

const SavedProductsContext =
    createContext<SavedProductsContextValue | null>(null);

export function SavedProductsProvider({ children }: { children: ReactNode }) {
    const [savedProducts, setSavedProducts] = useState<Product[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);
    const [isHydrated, setIsHydrated] = useState(false);

    // Uygulama açılınca kayıtlı ürünleri telefondan bir kez oku.
    useEffect(() => {
        async function loadSavedProducts() {
            try {
                const storedValue = await AsyncStorage.getItem(STORAGE_KEY);

                if (storedValue) {
                    const parsed: unknown = JSON.parse(storedValue);

                    if (Array.isArray(parsed)) {
                        setSavedProducts(parsed as Product[]);
                    }
                }

                setIsLoaded(true);
            } catch (error) {
                console.warn('Kaydedilen ürünler okunamadı.', error);
            } finally {
                // Açılış ekranı bu bayrağı bekler; okuma başarısız olsa da
                // uygulama açılır, ama isLoaded false kaldığı için diske yazılmaz.
                setIsHydrated(true);
            }
        }

        loadSavedProducts();
    }, []);

    // Liste değiştikçe telefona yaz. Okuma bitmeden yazma yapılmaz.
    useEffect(() => {
        if (!isLoaded) {
            return;
        }

        AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(savedProducts)).catch(
            (error) => console.warn('Kaydedilen ürünler yazılamadı.', error)
        );
    }, [savedProducts, isLoaded]);

    function isSaved(productId: number) {
        return savedProducts.some((item) => item.id === productId);
    }

    function toggleSaved(product: Product) {
        setSavedProducts((current) =>
            current.some((item) => item.id === product.id)
                ? current.filter((item) => item.id !== product.id)
                : [...current, product]
        );
    }

    return (
        <SavedProductsContext.Provider
            value={{ savedProducts, isSaved, toggleSaved, isHydrated }}
        >
            {children}
        </SavedProductsContext.Provider>
    );
}

export function useSavedProducts() {
    const context = useContext(SavedProductsContext);

    if (!context) {
        throw new Error(
            'useSavedProducts, SavedProductsProvider içinde kullanılmalı.'
        );
    }

    return context;
}