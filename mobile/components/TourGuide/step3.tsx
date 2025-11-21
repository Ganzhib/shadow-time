import { type ReactNode } from 'react';

import { GuideSection } from './GuideSection';

type StepThreeProps = {
  borderColor: string;
  surfaceColor: string;
  renderMemoryStack: () => ReactNode;
  renderOnboardingControls: (accent: string) => ReactNode;
};

export const TourGuideStepThree = ({
  borderColor,
  surfaceColor,
  renderMemoryStack,
  renderOnboardingControls,
}: StepThreeProps) => (
  <GuideSection
    kicker="TAB · 记忆地图"
    title="图谱洞察 · AI 增强"
    description="AI 聚合记忆片段、情绪趋势与主题链接。"
    accent="#F7C87C"
    borderColor={borderColor}
    surfaceColor={surfaceColor}>
    {renderMemoryStack()}
    {renderOnboardingControls('#F7C87C')}
  </GuideSection>
);

