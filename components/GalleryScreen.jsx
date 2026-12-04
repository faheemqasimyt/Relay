import { Image, Text, View } from 'react-native';

import { formatUnlockDetail, sampleGallery } from './demoData';
import { LockedCard, ScreenEyebrow } from './ScreenPrimitives';

export function GalleryScreen({
  isComplete,
  remaining,
}) {
  return (
    <View className="pt-6">
      <ScreenEyebrow>Screen 03 · Demo gallery</ScreenEyebrow>
      <Text className="mt-4 text-[32px] leading-[38px] font-bold text-[#FFF8F8]">
        Your sample{'\n'}gallery.
      </Text>
      <Text className="mt-3 text-[14px] leading-6 text-[#B8AAAD]">
        Fictional images bundled with Relay. The gallery unlocks when the 24-hour demo timer ends.
      </Text>

      {!isComplete ? (
        <LockedCard
          title="Gallery is locked"
          detail={formatUnlockDetail(remaining)}
          icon="▧"
        />
      ) : (
        <>
          <View className="mt-7 flex-row flex-wrap justify-between gap-y-3">
            {sampleGallery.map((item) => (
              <View
                key={item.title}
                className="w-[48%] overflow-hidden rounded-[20px] border border-[#3A292D] bg-[#1B1215]">
                <Image
                  accessibilityLabel={item.title}
                  className="w-full"
                  resizeMode="cover"
                  source={item.source}
                  style={{ aspectRatio: 1 }}
                />
                <View className="px-3 py-3">
                  <Text className="text-sm font-semibold text-[#FFF8F8]">{item.title}</Text>
                  <Text className="mt-1 text-[11px] text-[#AFA1A4]">{item.detail}</Text>
                </View>
              </View>
            ))}
          </View>
          <View className="mt-5 rounded-2xl border border-[#322529] p-4">
            <Text className="text-xs leading-5 text-[#AFA1A4]">
              These original data illustrations are bundled in the app. No photos or gallery
              information are accessed from this device.
            </Text>
          </View>
        </>
      )}
    </View>
  );
}
