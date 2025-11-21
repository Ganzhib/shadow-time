import { type ReactNode } from 'react';

import { GuideSection } from './GuideSection';

type StepTwoProps = {
  borderColor: string;
  surfaceColor: string;
  renderTimelineStack: () => ReactNode;
  renderOnboardingControls: (accent: string) => ReactNode;
};

export const TourGuideStepTwo = ({
  borderColor,
  surfaceColor,
  renderTimelineStack,
  renderOnboardingControls,
}: StepTwoProps) => (
  <GuideSection
    kicker="TAB · 时光轴"
    title="今日节奏速览"
    description="滑动到「时光轴」即可同步纵览时间与情绪。"
    accent="#6ED0F6"
    borderColor={borderColor}
    surfaceColor={surfaceColor}>
    {renderTimelineStack()}
    {renderOnboardingControls('#6ED0F6')}
  </GuideSection>
);

