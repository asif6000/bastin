import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput as RNTextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { AppTheme } from '../../src/utils/theme';
import { spacing, radius } from '../../src/theme/spacing';
import { fontSize } from '../../src/theme/typography';
import { formatRelativeTime } from '../../src/utils/helpers';
import type { ChatMessage } from '../../src/types';

const sampleMessages: ChatMessage[] = [
  { id: 'm1', bookingId: 'bkg-1', senderId: 'tech-1', senderType: 'technician', message: 'Hello! I am on my way to your location.', type: 'text', isRead: true, createdAt: '2025-07-15T09:30:00Z' },
  { id: 'm2', bookingId: 'bkg-1', senderId: 'user-1', senderType: 'user', message: 'Great, I am at home. Please ring the bell.', type: 'text', isRead: true, createdAt: '2025-07-15T09:32:00Z' },
  { id: 'm3', bookingId: 'bkg-1', senderId: 'tech-1', senderType: 'technician', message: 'Sure, I will be there in 10 minutes.', type: 'text', isRead: true, createdAt: '2025-07-15T09:33:00Z' },
  { id: 'm4', bookingId: 'bkg-1', senderId: 'tech-1', senderType: 'technician', message: 'I have arrived. Coming to the door now.', type: 'text', isRead: true, createdAt: '2025-07-15T09:40:00Z' },
  { id: 'm5', bookingId: 'bkg-1', senderId: 'user-1', senderType: 'user', message: 'The AC is in the master bedroom.', type: 'text', isRead: true, createdAt: '2025-07-15T09:42:00Z' },
  { id: 'm6', bookingId: 'bkg-1', senderId: 'tech-1', senderType: 'technician', message: 'I have completed the service. The AC is working perfectly now.', type: 'text', isRead: true, createdAt: '2025-07-15T11:15:00Z' },
];

export default function ChatScreen() {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [messages, setMessages] = useState(sampleMessages);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  const sendMessage = () => {
    const text = inputText.trim();
    if (!text) return;

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const newMsg: ChatMessage = {
      id: `m${Date.now()}`,
      bookingId: id || '',
      senderId: 'user-1',
      senderType: 'user',
      message: text,
      type: 'text',
      isRead: false,
      createdAt: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputText('');

    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const reply: ChatMessage = {
        id: `m${Date.now() + 1}`,
        bookingId: id || '',
        senderId: 'tech-1',
        senderType: 'technician',
        message: 'Thank you for your message. I will be there shortly.',
        type: 'text',
        isRead: false,
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, reply]);
    }, 2000);
  };

  const renderMessage = ({ item }: { item: ChatMessage }) => {
    const isUser = item.senderType === 'user';
    return (
      <View
        style={[
          styles.messageRow,
          { justifyContent: isUser ? 'flex-end' : 'flex-start' },
        ]}
      >
        <View
          style={[
            styles.messageBubble,
            {
              backgroundColor: isUser ? colors.primary : colors.card,
              borderBottomRightRadius: isUser ? 4 : radius.lg,
              borderBottomLeftRadius: isUser ? radius.lg : 4,
            },
          ]}
        >
          <Text
            style={[
              styles.messageText,
              { color: isUser ? colors.white : colors.textPrimary },
            ]}
          >
            {item.message}
          </Text>
          <Text
            style={[
              styles.messageTime,
              { color: isUser ? 'rgba(255,255,255,0.7)' : colors.textTertiary },
            ]}
          >
            {formatRelativeTime(item.createdAt)}
          </Text>
        </View>
      </View>
    );
  };

  const renderTypingIndicator = () => {
    if (!isTyping) return null;
    return (
      <View style={[styles.messageRow, { justifyContent: 'flex-start' }]}>
        <View style={[styles.typingBubble, { backgroundColor: colors.card }]}>
          <View style={styles.typingDots}>
            <View style={[styles.typingDot, { backgroundColor: colors.textTertiary }]} />
            <View style={[styles.typingDot, { backgroundColor: colors.textTertiary }]} />
            <View style={[styles.typingDot, { backgroundColor: colors.textTertiary }]} />
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerBack}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <View style={[styles.headerAvatar, { backgroundColor: colors.primarySurface }]}>
          <MaterialCommunityIcons name="account" size={20} color={colors.primary} />
        </View>
        <View style={styles.headerInfo}>
          <Text style={[styles.headerName, { color: colors.textPrimary }]}>Ramesh (Technician)</Text>
          <Text style={[styles.headerStatus, { color: colors.success }]}>Online</Text>
        </View>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.messagesList}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() =>
            flatListRef.current?.scrollToEnd({ animated: true })
          }
          ListFooterComponent={renderTypingIndicator}
          inverted={false}
        />

        <View style={[styles.inputBar, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
          <RNTextInput
            value={inputText}
            onChangeText={setInputText}
            placeholder="Type a message..."
            placeholderTextColor={colors.textTertiary}
            style={[
              styles.textInput,
              {
                backgroundColor: colors.surfaceVariant,
                color: colors.textPrimary,
              },
            ]}
            multiline
            maxLength={500}
          />
          <TouchableOpacity
            style={[styles.sendBtn, { backgroundColor: inputText.trim() ? colors.primary : colors.border }]}
            onPress={sendMessage}
            disabled={!inputText.trim()}
          >
            <MaterialCommunityIcons
              name="send"
              size={20}
              color={inputText.trim() ? colors.white : colors.textDisabled}
            />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    gap: spacing.md,
  },
  headerBack: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerAvatar: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerInfo: {
    flex: 1,
    gap: 1,
  },
  headerName: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-SemiBold',
  },
  headerStatus: {
    fontSize: fontSize.small,
    fontFamily: 'Inter-Medium',
  },
  messagesList: {
    padding: spacing.lg,
    paddingBottom: spacing.md,
  },
  messageRow: {
    flexDirection: 'row',
    marginBottom: spacing.sm,
  },
  messageBubble: {
    maxWidth: '80%',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.lg,
    gap: spacing.xxs,
  },
  messageText: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-Regular',
    lineHeight: 20,
  },
  messageTime: {
    fontSize: fontSize.caption,
    fontFamily: 'Inter-Regular',
    alignSelf: 'flex-end',
  },
  typingBubble: {
    padding: spacing.md,
    borderRadius: radius.lg,
    borderBottomLeftRadius: 4,
  },
  typingDots: {
    flexDirection: 'row',
    gap: 4,
  },
  typingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    gap: spacing.sm,
  },
  textInput: {
    flex: 1,
    maxHeight: 100,
    borderRadius: radius.xl,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    fontSize: fontSize.body,
    fontFamily: 'Inter-Regular',
    minHeight: 44,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
