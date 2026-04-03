import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../theme/index';

interface StepViewProps {
  step: {
    order: number;
    text: string;
    buttonIcon?: string;
    pressDuration?: string;
    indication?: string;
  };
}

export const StepView: React.FC<StepViewProps> = ({ step }) => {
  const getDurationText = (duration?: string) => {
    switch (duration) {
      case 'long': return ' (длительно)';
      case 'double': return ' (2 раза)';
      default: return '';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.numberBadge}>
        <Text style={styles.number}>{step.order}</Text>
      </View>
      <View style={styles.content}>
        {step.buttonIcon && (
          <Text style={styles.button}>Кнопка {step.buttonIcon}</Text>
        )}
        <Text style={styles.text}>
          {step.text}{getDurationText(step.pressDuration)}
        </Text>
        {step.indication && (
          <Text style={styles.indication}>→ {step.indication}</Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginBottom: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
  },
  numberBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.sm,
  },
  number: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: theme.fontSize.sm,
  },
  content: {
    flex: 1,
  },
  button: {
    color: theme.colors.accent,
    fontSize: theme.fontSize.sm,
    fontWeight: '600',
    marginBottom: 4,
  },
  text: {
    color: theme.colors.text,
    fontSize: theme.fontSize.md,
  },
  indication: {
    color: theme.colors.success,
    fontSize: theme.fontSize.sm,
    marginTop: theme.spacing.xs,
  },
});