import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { theme } from '../theme/index';

interface ModelCardProps {
  model: { id: string; name: string; series: string };
  onPress: () => void;
  isRecent?: boolean;
}

export const ModelCard: React.FC<ModelCardProps> = ({ model, onPress, isRecent }) => {
  return (
    <TouchableOpacity 
      style={[styles.card, isRecent && styles.recentCard]} 
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.content}>
        <Text style={styles.name}>{model.name}</Text>
        <Text style={styles.series}>{model.series}</Text>
      </View>
      {isRecent && <View style={styles.badge}><Text style={styles.badgeText}>Недавно</Text></View>}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginRight: theme.spacing.sm,
    marginBottom: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  recentCard: {
    borderColor: theme.colors.primary,
  },
  content: {
    flex: 1,
  },
  name: {
    color: theme.colors.text,
    fontSize: theme.fontSize.md,
    fontWeight: '600',
  },
  series: {
    color: theme.colors.textSecondary,
    fontSize: theme.fontSize.sm,
    marginTop: theme.spacing.xs,
  },
  badge: {
    position: 'absolute',
    top: theme.spacing.xs,
    right: theme.spacing.xs,
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing.xs,
    paddingVertical: 2,
    borderRadius: theme.borderRadius.sm,
  },
  badgeText: {
    color: '#fff',
    fontSize: theme.fontSize.xs,
  },
});