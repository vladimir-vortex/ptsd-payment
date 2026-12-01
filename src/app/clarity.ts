import Clarity from '@microsoft/clarity';

// Clarity: ваш проект > Settings > Overview
const CLARITY_PROJECT_ID = 'zmd9iuftup';

export function initClarity(): void {
  Clarity.init(CLARITY_PROJECT_ID);
}