import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { theme } from '../theme/index';
import { StepView } from '../components/StepView';

interface CommandDetailScreenProps {
  route?: { params?: { command?: any } };
  navigation?: any;
}

export const CommandDetailScreen: React.FC<CommandDetailScreenProps> = ({ route, navigation }) => {
  const command = route?.params?.command;
  
  if (!command) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Команда не найдена</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{command.title}</Text>
      
      <Text style={styles.sectionTitle}>Шаги:</Text>
      {command.steps?.map((step: any) => (
        <StepView key={step.order} step={step} />
      ))}

      {command.notes && (
        <View style={styles.notes}>
          <Text style={styles.notesTitle}>Примечание:</Text>
          <Text style={styles.notesText}>{command.notes}</Text>
        </View>
      )}

      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => navigation?.goBack()}
      >
        <Text style={styles.backText}>Назад</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: theme.spacing.md },
  title: { color: theme.colors.text, fontSize: theme.fontSize.xl, fontWeight: 'bold', marginBottom: theme.spacing.lg },
  sectionTitle: { color: theme.colors.textSecondary, fontSize: theme.fontSize.sm, marginBottom: theme.spacing.sm },
  notes: { backgroundColor: theme.colors.surface, padding: theme.spacing.md, borderRadius: theme.borderRadius.md, marginTop: theme.spacing.md },
  notesTitle: { color: theme.colors.accent, fontWeight: '600', marginBottom: theme.spacing.xs },
  notesText: { color: theme.colors.text, fontSize: theme.fontSize.sm },
  backButton: { marginTop: theme.spacing.xl, padding: theme.spacing.md, backgroundColor: theme.colors.primary, borderRadius: theme.borderRadius.md, alignItems: 'center' },
  backText: { color: '#fff', fontWeight: '600' },
  errorText: { color: theme.colors.textSecondary, textAlign: 'center', marginTop: theme.spacing.xl },
});