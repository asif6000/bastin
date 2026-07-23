import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { TextInput, useTheme } from 'react-native-paper';
import { AppTheme } from '../utils/theme';
import { spacing, radius } from '../theme/spacing';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface Props {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onSubmit?: () => void;
  autoFocus?: boolean;
  style?: ViewStyle;
}

export const SearchBar: React.FC<Props> = ({
  value,
  onChangeText,
  placeholder = 'Search services...',
  onSubmit,
  autoFocus = false,
  style,
}) => {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;

  return (
    <View style={[styles.container, style]}>
      <TextInput
        mode="outlined"
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textTertiary}
        autoFocus={autoFocus}
        onSubmitEditing={onSubmit}
        left={
          <TextInput.Icon
            icon={({ size, color: iconColor }) => (
              <MaterialCommunityIcons name="magnify" size={size} color={iconColor} />
            )}
          />
        }
        right={
          value.length > 0
            ? () => (
                <TextInput.Icon
                  icon={({ size, color: iconColor }) => (
                    <MaterialCommunityIcons name="close-circle" size={size} color={iconColor} />
                  )}
                  onPress={() => onChangeText('')}
                />
              )
            : undefined
        }
        style={styles.input}
        outlineStyle={[
          styles.outline,
          {
            borderColor: colors.border,
            backgroundColor: colors.surfaceVariant,
          },
        ]}
        contentStyle={styles.content}
        textColor={colors.textPrimary}
        theme={{ roundness: radius.lg }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {},
  input: {
    fontSize: 15,
    fontFamily: 'Inter-Regular',
    minHeight: 48,
  },
  outline: {
    borderRadius: radius.lg,
    borderWidth: 0,
  },
  content: {
    paddingVertical: 2,
  },
});