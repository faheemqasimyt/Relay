import { memo } from 'react';
import { Text, View } from 'react-native';

export const RelayHeader = memo(function RelayHeader() {
  return (
    <View className="flex-row items-center justify-between px-6 pt-3 pb-4">
      <View className="flex-row items-center gap-3">
        <View className="h-10 w-10 items-center justify-center rounded-2xl bg-[#F45E68]">
          <Text className="text-lg font-black text-white">R</Text>
        </View>
        <View>
          <Text className="text-lg font-bold tracking-wide text-[#FFF8F8]">Relay</Text>
          <Text className="text-[10px] font-semibold tracking-[2px] text-[#A99B9E] uppercase">
            Private data
          </Text>
        </View>
      </View>
      <View className="rounded-full border border-[#453235] px-3 py-1.5">
        <Text className="text-[10px] font-bold tracking-[1.4px] text-[#F58A91] uppercase">
          Sample mode
        </Text>
      </View>
    </View>
  );
});
