import { Text, View } from 'react-native';

export function ScreenEyebrow({ children }) {
  return (
    <View className="self-start rounded-full bg-[#2D171B] px-3 py-1.5">
      <Text className="text-[10px] font-bold tracking-[1.5px] text-[#FF9299] uppercase">
        {children}
      </Text>
    </View>
  );
}

export function LockedCard({
  title,
  detail,
  icon,
}) {
  return (
    <View className="mt-7 items-center rounded-[26px] border border-[#3A292D] bg-[#1B1215] px-6 py-9">
      <View className="h-16 w-16 items-center justify-center rounded-[22px] bg-[#351D22]">
        <Text className="text-2xl text-[#FF858D]">{icon}</Text>
      </View>
      <Text className="mt-5 text-lg font-bold text-[#FFF8F8]">{title}</Text>
      <Text className="mt-2 text-center text-sm leading-6 text-[#B8AAAD]">{detail}</Text>
      <Text className="mt-5 rounded-full bg-[#2B191D] px-3 py-1.5 text-[10px] font-bold tracking-[1.2px] text-[#F58A91] uppercase">
        Sample content only
      </Text>
    </View>
  );
}
