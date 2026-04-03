import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { observer } from 'mobx-react-lite';
import { guideStore } from '../stores/GuideStore';
import { SearchBar } from '../components/SearchBar';
import { SectionAccordion } from '../components/SectionAccordion';
import { CommandItem } from '../components/CommandItem';
import { theme } from '../theme/index';

export const GuideScreen = observer(() => {
  const [tab, setTab] = useState<'sections' | 'search'>('sections');
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (text: string) => {
    guideStore.setSearchQuery(text);
    setSearchQuery(text);
  };

  const activeModel = guideStore.activeModel;
  if (!activeModel) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>Выберите модель</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.modelName}>{activeModel.name}</Text>
        <TouchableOpacity onPress={() => {}}>
          <Text style={styles.changeLink}>Сменить</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity 
          style={[styles.tab, tab === 'sections' && styles.tabActive]}
          onPress={() => setTab('sections')}
        >
          <Text style={[styles.tabText, tab === 'sections' && styles.tabTextActive]}>Разделы</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, tab === 'search' && styles.tabActive]}
          onPress={() => setTab('search')}
        >
          <Text style={[styles.tabText, tab === 'search' && styles.tabTextActive]}>Поиск</Text>
        </TouchableOpacity>
      </View>

      {tab === 'sections' ? (
        <FlatList
          data={activeModel.sections}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <SectionAccordion 
              section={item} 
              onCommandPress={(cmd) => console.log('Navigate to:', cmd.id)}
            />
          )}
        />
      ) : (
        <View style={styles.searchContainer}>
          <SearchBar 
            placeholder="Поиск команд..." 
            value={searchQuery}
            onChangeText={handleSearch}
          />
          <FlatList
            data={guideStore.searchResults}
            keyExtractor={(item, i) => `${item.id}-${i}`}
            contentContainerStyle={styles.list}
            renderItem={({ item }) => (
              <CommandItem 
                command={item} 
                onPress={() => console.log('Navigate to:', item.id)}
              />
            )}
            ListEmptyComponent={
              searchQuery ? (
                <Text style={styles.emptyText}>Ничего не найдено</Text>
              ) : null
            }
          />
        </View>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  modelName: { color: theme.colors.text, fontSize: theme.fontSize.xl, fontWeight: 'bold' },
  changeLink: { color: theme.colors.primary, fontSize: theme.fontSize.md },
  tabs: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  tab: { flex: 1, padding: theme.spacing.md, alignItems: 'center' },
  tabActive: { borderBottomWidth: 2, borderBottomColor: theme.colors.primary },
  tabText: { color: theme.colors.textSecondary },
  tabTextActive: { color: theme.colors.primary, fontWeight: '600' },
  list: { padding: theme.spacing.md },
  searchContainer: { flex: 1 },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { color: theme.colors.textSecondary },
});