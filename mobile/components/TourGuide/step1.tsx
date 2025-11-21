import { type ReactNode } from 'react';

import { GuideSection } from './GuideSection';

type StepOneProps = {
  borderColor: string;
  surfaceColor: string;
  renderDiaryStack: () => ReactNode;
  renderOnboardingControls: (accent: string) => ReactNode;
};

export const TourGuideStepOne = ({
  borderColor,
  surfaceColor,
  renderDiaryStack,
  renderOnboardingControls,
}: StepOneProps) => (
  <GuideSection
    kicker="TAB · 日记"
    title="沉浸式日记空间"
    description="从场景灵感到图文速记，三种方式一屏掌握。"
    accent="#9E8BFF"
    borderColor={borderColor}
    surfaceColor={surfaceColor}>
    {renderDiaryStack()}
    {renderOnboardingControls('#9E8BFF')}
  </GuideSection>
);

