import { Platform, Pressable, Text, View } from 'react-native';

import { formatRemainingTime, PHONE_NUMBER, TIMER_DURATION_MS } from './demoData';
import { ScreenEyebrow } from './ScreenPrimitives';

export function RelayScreen({
  remaining,
  timerStarted,
  isComplete,
  isLoading,
  isSaving,
  onStart,
  onShare,
  onOpenBatterySettings,
}) {
  const progress = timerStarted
    ? Math.max(0, Math.min(100, ((TIMER_DURATION_MS - remaining) / TIMER_DURATION_MS) * 100))
    : 0;

  return (
    <View className="pt-6">
      <ScreenEyebrow>A local-only prototype</ScreenEyebrow>
      <Text className="mt-5 text-[34px] leading-[40px] font-bold tracking-tight text-[#FFF8F8]">
        Your 24-hour{'\n'}Data starts here.
      </Text>
      <Text className="mt-3 text-[15px] leading-6 text-[#B8AAAD]">
        Explore a timed unlock flow using sample content. Relay never reads WhatsApp accounts or
        messages; sharing is optional and user-initiated.
      </Text>

      <View className="mt-8 rounded-[28px] border border-[#3A292D] bg-[#1B1215] p-5">
        <View className="mb-5 flex-row items-center justify-between">
          <Text className="text-xs font-semibold tracking-[1.2px] text-[#AD9DA1] uppercase">
            phone number
          </Text>
          <View className="h-2 w-2 rounded-full bg-[#F45E68]" />
        </View>
        <Text className="text-[22px] font-semibold tracking-wide text-[#FFF8F8]">
          {PHONE_NUMBER}
        </Text>
        <View className="my-5 h-px bg-[#352529]" />
        <View className="flex-row items-center gap-3">
          <View className="h-10 w-10 items-center justify-center rounded-full bg-[#2D1A1F]">
            <Text className="text-lg text-[#FF8A92]">⌁</Text>
          </View>
          <Text className="flex-1 text-[13px] leading-5 text-[#B8AAAD]">
            Fixed number for Login. No phone number is submitted or verified.
          </Text>
        </View>
      </View>

      <View className="mt-5 rounded-[28px] bg-[#F45E68] p-5">
        <View className="flex-row items-center justify-between">
          <Text className="text-xs font-bold tracking-[1.5px] text-[#4A171D] uppercase">
            {isComplete ? 'Demo unlocked' : timerStarted ? 'Time remaining' : 'Unlock countdown'}
          </Text>
          <Text className="text-base text-[#591D24]">{isComplete ? '✓' : '◷'}</Text>
        </View>
        <Text className="mt-3 text-[38px] font-bold tracking-[1px] text-[#220D10]">
          {formatRemainingTime(remaining)}
        </Text>
        <View className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#D64E58]">
          <View className="h-full rounded-full bg-[#FFF1F1]" style={{ width: `${progress}%` }} />
        </View>
        <Text className="mt-3 text-xs leading-5 text-[#542027]">
          {isComplete
            ? 'The sample archive and gallery are now available.'
            : timerStarted
              ? 'Your data timer keeps running if you close the app.'
              : 'Start the data to begin a real 24-hour countdown on this device.'}
        </Text>
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={timerStarted ? 'timer started' : 'Start 24-hours Data Fetching'}
        accessibilityState={{ disabled: timerStarted || isLoading || isSaving }}
        className={`mt-5 min-h-14 items-center justify-center rounded-2xl ${
          timerStarted ? 'bg-[#2A2022]' : 'bg-[#FFF8F8]'
        }`}
        disabled={timerStarted || isLoading || isSaving}
        onPress={onStart}>
        <Text className={`text-sm font-bold ${timerStarted ? 'text-[#A99B9E]' : 'text-[#211417]'}`}>
          {isLoading
            ? 'Restoring demo…'
            : isSaving
              ? 'Starting timer…'
              : timerStarted
                ? '24-hour started'
                : 'Click to start the Data'}
        </Text>
      </Pressable>

      {Platform.OS === 'android' && (
        <View className="mt-3 gap-2">
          <Pressable
            accessibilityRole="button"
            className="min-h-12 items-center justify-center rounded-2xl border border-[#453235] px-4"
            onPress={onShare}>
            <Text className="text-sm font-semibold text-[#FFF8F8]">Share Relay</Text>
            <Text className="mt-1 text-center text-xs text-[#AFA1A4]">
              Choose WhatsApp or another app in the share menu.
            </Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            className="min-h-12 items-center justify-center rounded-2xl border border-[#453235] px-4"
            onPress={onOpenBatterySettings}>
            <Text className="text-sm font-semibold text-[#FFF8F8]">Optional battery settings</Text>
            <Text className="mt-1 text-center text-xs text-[#AFA1A4]">
              Review Android battery optimization for timer reminders.
            </Text>
          </Pressable>
        </View>
      )}

      <View className="mt-5 flex-row gap-3 rounded-2xl border border-[#322529] p-4">
        <Text className="text-sm text-[#F58A91]">i</Text>
        <Text className="flex-1 text-xs leading-5 text-[#AFA1A4]">
          Relay is an independent prototype, not affiliated with WhatsApp or Meta. It does not
          retrieve account data.
        </Text>
      </View>
      <Text className="mt-6 mb-1 text-center text-[11px] tracking-wide text-[#786A6D]">
        Owned by Omar Farooq Faisalabad
      </Text>
    </View>
  );
}
