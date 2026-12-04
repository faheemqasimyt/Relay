import { Text, View } from 'react-native';

import { formatUnlockDetail, sampleChats } from './demoData';
import { LockedCard, ScreenEyebrow } from './ScreenPrimitives';

export function ArchiveScreen({
  isComplete,
  remaining,
}) {
  return (
    <View className="pt-6">
      <ScreenEyebrow>Screen 02 · Sample data</ScreenEyebrow>
      <Text className="mt-4 text-[32px] leading-[38px] font-bold text-[#FFF8F8]">
        Your sample{'\n'}archive.
      </Text>
      <Text className="mt-3 text-[14px] leading-6 text-[#B8AAAD]">
        Illustrative conversations made for this prototype. They were not fetched from any account.
      </Text>

      {!isComplete ? (
        <LockedCard
          title="Archive is locked"
          detail={formatUnlockDetail(remaining)}
          icon="▤"
        />
      ) : (
        <View className="mt-7 overflow-hidden rounded-[26px] border border-[#3A292D] bg-[#1B1215]">
          <View className="flex-row items-center justify-between border-b border-[#352529] px-5 py-4">
            <Text className="text-base font-bold text-[#FFF8F8]">Recent conversations</Text>
            <Text className="text-[10px] font-bold tracking-[1.3px] text-[#F58A91] uppercase">
              Data here
            </Text>
          </View>
          {sampleChats.map((chat, index) => (
            <View
              key={chat.name}
              className={`flex-row items-center gap-3 px-5 py-4 ${
                index < sampleChats.length - 1 ? 'border-b border-[#302326]' : ''
              }`}>
              <View
                className="h-11 w-11 items-center justify-center rounded-full"
                style={{ backgroundColor: chat.color }}>
                <Text className="text-xs font-bold text-white">{chat.initials}</Text>
              </View>
              <View className="flex-1">
                <View className="flex-row items-center justify-between">
                  <Text className="text-sm font-semibold text-[#FFF8F8]">{chat.name}</Text>
                  <Text className="text-[10px] text-[#97888C]">{chat.time}</Text>
                </View>
                <Text className="mt-1 text-xs text-[#AFA1A4]">{chat.preview}</Text>
              </View>
              {chat.unread ? (
                <View className="h-5 min-w-5 items-center justify-center rounded-full bg-[#F45E68] px-1">
                  <Text className="text-[10px] font-bold text-[#241013]">{chat.unread}</Text>
                </View>
              ) : null}
            </View>
          ))}
          <View className="border-t border-[#352529] px-5 py-4">
            <Text className="text-[11px] leading-5 text-[#AFA1A4]">
              These fictional previews are bundled with the app and are never replaced with
              retrieved account data.
            </Text>
          </View>
        </View>
      )}
    </View>
  );
}
