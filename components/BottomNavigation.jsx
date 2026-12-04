import { memo } from 'react';
import { Pressable, Text, View } from 'react-native';

const tabs = [
  { name: 'relay', label: 'Relay', icon: '◉' },
  { name: 'archive', label: 'Archive', icon: '▤' },
  { name: 'gallery', label: 'Gallery', icon: '▧' },
];

export const BottomNavigation = memo(function BottomNavigation({
  activeScreen,
  onSelect,
}) {
  return (
    <View className="flex-row border-t border-[#302326] bg-[#171013] px-3 pt-3 pb-2">
      {tabs.map((tab) => {
        const selected = activeScreen === tab.name;

        return (
          <Pressable
            key={tab.name}
            accessibilityRole="button"
            accessibilityLabel={`${tab.label} screen`}
            accessibilityState={{ selected }}
            className="min-h-14 flex-1 items-center justify-center gap-1"
            onPress={() => onSelect(tab.name)}>
            <Text className={`text-lg ${selected ? 'text-[#FF858D]' : 'text-[#85767A]'}`}>
              {tab.icon}
            </Text>
            <Text
              className={`text-[10px] font-semibold ${
                selected ? 'text-[#FFF8F8]' : 'text-[#85767A]'
              }`}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
});
