import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import { Alert, Animated, ScrollView, Share, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { ArchiveScreen } from './components/ArchiveScreen';
import { BottomNavigation } from './components/BottomNavigation';
import { GalleryScreen } from './components/GalleryScreen';
import { openBatteryOptimizationSettings } from './components/androidFeatures';
import { RelayHeader } from './components/RelayHeader';
import { RelayScreen } from './components/RelayScreen';
import { useDemoTimer } from './components/useDemoTimer';

import './global.css';

function AppContent() {
  const [activeScreen, setActiveScreen] = useState('relay');
  const scrollViewRef = useRef(null);
  const [screenOpacity] = useState(() => new Animated.Value(1));
  const timer = useDemoTimer();

  const shareRelay = async () => {
    try {
      await Share.share({
        title: 'Relay',
        message:
          'Relay is a local-only demo with a sample 24-hour countdown, fictional chat archive, and original gallery content.',
      });
    } catch (error) {
      Alert.alert(
        'Could not share Relay',
        error instanceof Error ? error.message : 'Please try again.'
      );
    }
  };

  const openBatterySettings = async () => {
    try {
      await openBatteryOptimizationSettings();
    } catch (error) {
      Alert.alert(
        'Could not open battery settings',
        error instanceof Error ? error.message : 'Please open Android Settings manually.'
      );
    }
  };

  useEffect(() => {
    scrollViewRef.current?.scrollTo({ y: 0, animated: false });
    screenOpacity.setValue(0);
    const transition = Animated.timing(screenOpacity, {
      toValue: 1,
      duration: 180,
      useNativeDriver: true,
    });
    transition.start();

    return () => transition.stop();
  }, [activeScreen, screenOpacity]);

  return (
    <SafeAreaView className="flex-1 bg-[#100A0C]" edges={['top', 'bottom']}>
      <StatusBar style="light" />
      <View className="flex-1">
        <RelayHeader />
        <ScrollView
          ref={scrollViewRef}
          className="flex-1"
          contentContainerClassName="px-6 pb-8"
          showsVerticalScrollIndicator={false}>
          <Animated.View style={{ opacity: screenOpacity }}>
            {activeScreen === 'relay' && (
              <RelayScreen
                remaining={timer.remaining}
                timerStarted={timer.timerStarted}
                isComplete={timer.isComplete}
                isLoading={timer.isLoading}
                isSaving={timer.isSaving}
                onStart={timer.startTimer}
                onShare={shareRelay}
                onOpenBatterySettings={openBatterySettings}
              />
            )}
            {activeScreen === 'archive' && (
              <ArchiveScreen isComplete={timer.isComplete} remaining={timer.remaining} />
            )}
            {activeScreen === 'gallery' && (
              <GalleryScreen isComplete={timer.isComplete} remaining={timer.remaining} />
            )}
          </Animated.View>
        </ScrollView>
        <BottomNavigation activeScreen={activeScreen} onSelect={setActiveScreen} />
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AppContent />
    </SafeAreaProvider>
  );
}
