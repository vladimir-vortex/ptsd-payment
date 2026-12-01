import * as amplitude from '@amplitude/analytics-browser';
import { sessionReplayPlugin } from '@amplitude/plugin-session-replay-browser';

const AMPLITUDE_API_KEY = '19a265e7e4ced6236f632da73f1b82e1';

export function initAmplitude(): void {
  amplitude.add(sessionReplayPlugin({
    sampleRate: 1, // все сессии, для проверки
    privacyConfig: { defaultMaskLevel: 'conservative' },
  }));

  amplitude.init(AMPLITUDE_API_KEY, {
    serverZone: 'US', // если проект в Европе, поставьте 'EU'
    logLevel: amplitude.Types.LogLevel.Debug,
    autocapture: { elementInteractions: false },
  });

  amplitude.track('Test Event');
  amplitude.flush();
}