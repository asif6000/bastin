import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Image,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme, TextInput, Button, Snackbar } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import * as ImagePicker from 'expo-image-picker';
import { AppTheme } from '../../src/utils/theme';
import { spacing, radius } from '../../src/theme/spacing';
import { fontSize } from '../../src/theme/typography';
import { Header } from '../../src/components/Header';

export default function ReviewScreen() {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [rating, setRating] = useState(0);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [snackbar, setSnackbar] = useState<string | null>(null);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: true,
      quality: 0.8,
    });
    if (!result.canceled && result.assets) {
      setImages((prev) => [...prev, ...result.assets.map((a) => a.uri)]);
    }
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const submitReview = async () => {
    if (rating === 0) {
      setSnackbar('Please select a rating');
      return;
    }
    if (!comment.trim()) {
      setSnackbar('Please write a review');
      return;
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSnackbar('Review submitted! Thank you for your feedback.');
      setTimeout(() => router.back(), 1500);
    }, 1500);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Header showBack title="Write a Review" />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          <View style={styles.ratingSection}>
            <Text style={[styles.ratingLabel, { color: colors.textPrimary }]}>
              How was your experience?
            </Text>
            <View style={styles.starsRow}>
              {[1, 2, 3, 4, 5].map((star) => (
                <TouchableOpacity
                  key={star}
                  onPress={() => {
                    setRating(star);
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  }}
                  style={styles.starBtn}
                >
                  <MaterialCommunityIcons
                    name={star <= rating ? 'star' : 'star-outline'}
                    size={40}
                    color={star <= rating ? colors.accent : colors.textDisabled}
                  />
                </TouchableOpacity>
              ))}
            </View>
            <Text style={[styles.ratingText, { color: colors.textSecondary }]}>
              {rating === 0
                ? 'Tap to rate'
                : rating <= 2
                ? 'Needs Improvement'
                : rating === 3
                ? 'Good'
                : rating === 4
                ? 'Very Good'
                : 'Excellent!'}
            </Text>
          </View>

          <View style={styles.form}>
            <TextInput
              label="Title (optional)"
              mode="outlined"
              value={title}
              onChangeText={setTitle}
              style={styles.input}
              outlineStyle={[styles.inputOutline, { borderColor: colors.border }]}
              theme={{ roundness: radius.md }}
            />
            <TextInput
              label="Your Review"
              mode="outlined"
              value={comment}
              onChangeText={setComment}
              multiline
              numberOfLines={4}
              style={styles.textArea}
              outlineStyle={[styles.inputOutline, { borderColor: colors.border }]}
              theme={{ roundness: radius.md }}
            />

            <View style={styles.imageSection}>
              <Text style={[styles.imageLabel, { color: colors.textPrimary }]}>
                Add Photos (optional)
              </Text>
              <View style={styles.imageRow}>
                {images.map((uri, i) => (
                  <View key={i} style={styles.imageWrapper}>
                    <Image source={{ uri }} style={styles.reviewImage} />
                    <TouchableOpacity
                      style={styles.removeImageBtn}
                      onPress={() => removeImage(i)}
                    >
                      <MaterialCommunityIcons name="close-circle" size={22} color={colors.error} />
                    </TouchableOpacity>
                  </View>
                ))}
                {images.length < 5 && (
                  <TouchableOpacity
                    style={[styles.addImageBtn, { borderColor: colors.border }]}
                    onPress={pickImage}
                  >
                    <MaterialCommunityIcons name="camera-plus-outline" size={32} color={colors.textTertiary} />
                  </TouchableOpacity>
                )}
              </View>
            </View>

            <Button
              mode="contained"
              onPress={submitReview}
              loading={submitting}
              disabled={submitting}
              contentStyle={styles.submitContent}
              style={[styles.submitBtn, { backgroundColor: colors.primary }]}
              labelStyle={[styles.submitLabel, { color: colors.white }]}
            >
              Submit Review
            </Button>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <Snackbar
        visible={!!snackbar}
        onDismiss={() => setSnackbar(null)}
        duration={3000}
      >
        {snackbar}
      </Snackbar>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.xxxl,
  },
  ratingSection: {
    alignItems: 'center',
    paddingVertical: spacing.xxxxl,
    gap: spacing.md,
  },
  ratingLabel: {
    fontSize: fontSize.h4,
    fontFamily: 'Inter-Bold',
  },
  starsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  starBtn: {
    padding: spacing.xs,
  },
  ratingText: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-Medium',
  },
  form: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  input: {
    backgroundColor: 'transparent',
  },
  textArea: {
    backgroundColor: 'transparent',
    minHeight: 100,
  },
  inputOutline: {
    borderRadius: radius.md,
  },
  imageSection: {
    gap: spacing.md,
  },
  imageLabel: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-Medium',
  },
  imageRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  imageWrapper: {
    position: 'relative',
  },
  reviewImage: {
    width: 80,
    height: 80,
    borderRadius: radius.md,
  },
  removeImageBtn: {
    position: 'absolute',
    top: -8,
    right: -8,
  },
  addImageBtn: {
    width: 80,
    height: 80,
    borderRadius: radius.md,
    borderWidth: 1,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
  },
  submitBtn: {
    borderRadius: radius.md,
    marginTop: spacing.md,
  },
  submitContent: {
    minHeight: 52,
  },
  submitLabel: {
    fontSize: fontSize.bodyLarge,
    fontFamily: 'Inter-SemiBold',
  },
});
