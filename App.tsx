import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, TextInput } from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

export default function App() {
  const [searchText, setSearchText] = useState('');
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Teknova</Text>
        <Text style={styles.subtitle}>Yeni telefonunu keşfet.</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Telefon ara"
          placeholderTextColor="#64748B"
          value={searchText}
          onChangeText={setSearchText}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
          accessibilityLabel="Telefon ara"
        />
        <StatusBar style="dark" />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  title: {
    fontSize: 36,
    fontWeight: '700',
    color: '#142033',
  },
  subtitle: {
    marginTop: 8,
    fontSize: 16,
    color: '#64748B',
  },
  searchInput: {
    marginTop: 24,
    minHeight: 52,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E7F0',
    borderRadius: 14,
    fontSize: 16,
    color: '#142033',
  },
});