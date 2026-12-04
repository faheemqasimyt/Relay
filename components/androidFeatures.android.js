import * as IntentLauncher from "expo-intent-launcher";
import {
  AndroidImportance,
  SchedulableTriggerInputTypes,
  getPermissionsAsync,
  requestPermissionsAsync,
  scheduleNotificationAsync,
  setNotificationChannelAsync,
  setNotificationHandler,
} from "expo-notifications";

const TIMER_NOTIFICATION_CHANNEL = "timer-reminders";

setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function scheduleTimerReminder(deadline) {
  await setNotificationChannelAsync(TIMER_NOTIFICATION_CHANNEL, {
    name: "Timer reminders",
    importance: AndroidImportance.DEFAULT,
  });

  let permission = await getPermissionsAsync();
  if (!permission.granted && permission.canAskAgain) {
    permission = await requestPermissionsAsync();
  }

  if (!permission.granted) {
    return false;
  }

  await scheduleNotificationAsync({
    content: {
      title: "Your Relay demo is ready",
      body: "The sample archive and gallery are now unlocked.",
    },
    trigger: {
      type: SchedulableTriggerInputTypes.DATE,
      date: new Date(deadline),
      channelId: TIMER_NOTIFICATION_CHANNEL,
    },
  });

  return true;
}

export async function openBatteryOptimizationSettings() {
  await IntentLauncher.startActivityAsync(
    IntentLauncher.ActivityAction.IGNORE_BATTERY_OPTIMIZATION_SETTINGS,
  );
}
