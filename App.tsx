import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import { SavedProductsProvider } from './src/context/SavedProductsContext';

export default function App() {
  return (
    <SafeAreaProvider>
      <SavedProductsProvider>
        <AppNavigator />
      </SavedProductsProvider>
    </SafeAreaProvider>
  );
}