import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SearchBar } from '../components/SearchBar';
import { ModelCard } from '../components/ModelCard';
import { guideStore } from '../stores/GuideStore';
import { theme } from '../theme/index';

export const ModelSelectScreen = () => {
  const [refreshing, setRefreshing] = useState(false);
  const [query, setQuery] = useState('');

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    // In a real app, might fetch updates
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const handleSearch = useCallback((text: string) => {
    guideStore.setSearchQuery(text);
    setQuery(text);
  }, []);

  const handleModelPress = (id: string) => {
    guideStore.selectModel(id);
    // Navigation would happen via props in real implementation
    console.log('Navigating to GuideScreen for model:', id);
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <SearchBar 
        placeholder="Поиск модели..." 
        value={query} 
        onChangeText={handleSearch} 
      />
      
      {(guideStore.recentModelIds.length > 0) && (
        <View style={{ paddingHorizontal: theme.spacing.md, paddingVertical: theme.spacing.sm }}>
          <Text style={{ color: theme.colors.textSecondary, marginBottom: theme.spacing.xs }}>
            Последние использованные
          </Text>
          <FlatList
            data={guideStore.recentModelIds.map(id => 
              guideStore.models.find(m => m.id === id)!
            )}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => (
              <ModelCard 
                model={item} 
                onPress={() => handleModelPress(item.id)} 
                isRecent={true}
              />
            )}
          />
        </View>
      )}

      <View style={{ paddingHorizontal: theme.spacing.md, paddingVertical: theme.spacing.sm }}>
        <Text style={{ color: theme.colors.text, marginBottom: theme.spacing.xs }}>
          Все модели
        </Text>
        <FlatList
          data={guideStore.filteredModels}
          keyExtractor={(item) => item.id}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
          }
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: theme.spacing.lg }}
          renderItem={({ item }) => (
            <ModelCard 
              model={item} 
              onPress={() => handleModelPress(item.id)} 
            />
          )}
          ListEmptyComponent={
            <View style={{ padding: theme.spacing.lg, alignItems: 'center' }}>
              <Text style={{ color: theme.colors.textSecondary }}>
                Модели не найдены
              </Text>
            </View>
          }
        />
      </View>
    </View>
  );
};