import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Alert, Platform } from 'react-native';

import { scheduleTimerReminder } from './androidFeatures';
import { TIMER_DURATION_MS } from './demoData';

const TIMER_STORAGE_KEY = '@relay-plus/demo-deadline';

export function useDemoTimer() {
  const [deadline, setDeadline] = useState(null);
  const [remaining, setRemaining] = useState(TIMER_DURATION_MS);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const isSavingRef = useRef(false);

  useEffect(() => {
    let isMounted = true;

    async function restoreTimer() {
      try {
        const savedDeadline = await AsyncStorage.getItem(TIMER_STORAGE_KEY);
        if (savedDeadline !== null) {
          const parsedDeadline = Number(savedDeadline);
          if (!Number.isSafeInteger(parsedDeadline) || parsedDeadline <= 0) {
            throw new Error('The saved demo timer is invalid.');
          }
          if (isMounted) {
            setDeadline(parsedDeadline);
          }
        }
      } catch (error) {
        Alert.alert(
          'Could not restore demo',
          error instanceof Error ? error.message : 'Please restart the app and try again.'
        );
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    void restoreTimer();
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (deadline === null) {
      return;
    }

    const updateRemaining = () => {
      const nextRemaining = Math.min(TIMER_DURATION_MS, Math.max(0, deadline - Date.now()));
      setRemaining(nextRemaining);
      if (nextRemaining === 0) {
        clearInterval(intervalId);
      }
    };

    const intervalId = setInterval(updateRemaining, 1000);
    updateRemaining();
    return () => clearInterval(intervalId);
  }, [deadline]);

  const startTimer = useCallback(async () => {
    if (deadline !== null || isSavingRef.current || isLoading) {
      return;
    }

    isSavingRef.current = true;
    setIsSaving(true);
    const nextDeadline = Date.now() + TIMER_DURATION_MS;

    try {
      await AsyncStorage.setItem(TIMER_STORAGE_KEY, String(nextDeadline));
      setDeadline(nextDeadline);
    } catch (error) {
      Alert.alert(
        'Could not start demo',
        error instanceof Error ? error.message : 'Please try again.'
      );
      isSavingRef.current = false;
      setIsSaving(false);
      return;
    }

    try {
      if (Platform.OS === 'android') {
        const reminderScheduled = await scheduleTimerReminder(nextDeadline);
        if (!reminderScheduled) {
          Alert.alert(
            'Notifications are off',
            'The countdown is running, but Android will not show a completion reminder.'
          );
          return;
        }
      }
    } catch (error) {
      Alert.alert(
        'Reminder not scheduled',
        error instanceof Error
          ? `The countdown is running, but its reminder could not be scheduled: ${error.message}`
          : 'The countdown is running, but its reminder could not be scheduled.'
      );
    } finally {
      isSavingRef.current = false;
      setIsSaving(false);
    }
  }, [deadline, isLoading]);

  const timerStarted = deadline !== null;

  return {
    remaining,
    isLoading,
    isSaving,
    timerStarted,
    isComplete: timerStarted && remaining === 0,
    startTimer,
  };
}
