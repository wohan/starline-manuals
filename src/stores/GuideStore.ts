import { makeAutoObservable, runInAction } from 'mobx';
import { modelList } from '../assets/guides/index';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface GuideStore {
  models: any[];
  activeModelId: string | null;
  recentModelIds: string[];
  searchQuery: string;

  // Computed
  get activeModel(): any | null {
    return this.models.find(m => m.id === this.activeModelId) ?? null;
  }

  get filteredModels(): any[] {
    if (!this.searchQuery) return this.modelList;
    const query = this.searchQuery.toLowerCase();
    return this.modelList.filter(m => 
      m.name.toLowerCase().includes(query) || 
      m.series.toLowerCase().includes(query)
    );
  }

  get searchResults(): any[] {
    if (!this.searchQuery || !this.activeModel) return [];
    const query = this.searchQuery.toLowerCase();
    const results: any[] = [];
    
    for (const section of this.activeModel.sections) {
      for (const command of section.commands) {
        if (command.title.toLowerCase().includes(query) || 
            command.tags.some(tag => tag.toLowerCase().includes(query)) ||
            command.steps.some(step => step.text.toLowerCase().includes(query))) {
          results.push({ ...command, sectionTitle: section.title });
        }
      }
    }
    return results;
  }

  constructor() {
    this.models = modelList;
    this.activeModelId = null;
    this.recentModelIds = [];
    this.searchQuery = '';
    
    // Hydrate from AsyncStorage
    this.hydrate();
    
    makeAutoObservable(this);
  }

  private async hydrate() {
    try {
      const activeId = await AsyncStorage.getItem('activeModelId');
      const recentJson = await AsyncStorage.getItem('recentModelIds');
      
      if (activeId) {
        this.activeModelId = activeId;
      }
      if (recentJson) {
        this.recentModelIds = JSON.parse(recentJson);
      }
    } catch (e) {
      console.warn('Failed to hydrate GuideStore from AsyncStorage:', e);
    }
  }

  selectModel(id: string) {
    if (!this.models.some(m => m.id === id)) return;
    
    this.activeModelId = id;
    
    // Update recent models
    const index = this.recentModelIds.indexOf(id);
    if (index !== -1) {
      this.recentModelIds.splice(index, 1);
    }
    this.recentModelIds.unshift(id);
    if (this.recentModelIds.length > 3) {
      this.recentModelIds.pop();
    }
    
    // Persist
    AsyncStorage.setItem('activeModelId', id);
    AsyncStorage.setItem('recentModelIds', JSON.stringify(this.recentModelIds));
  }

  setSearchQuery(query: string) {
    this.searchQuery = query;
  }

  resetSearch() {
    this.searchQuery = '';
  }
}

export const guideStore = new GuideStore();