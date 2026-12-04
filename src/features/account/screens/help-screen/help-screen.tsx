import { Accordion } from "@/components/ui/display";
import { ScreenLayout } from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { useTranslation } from "@/hook";

const HelpScreen = () => {
  const { t } = useTranslation();

  const steps = [
    {
      id: 1,
      title: t("account_faqContact"),
      content: t("account_faqContactAnswer"),
    },
    {
      id: 2,
      title: t("account_faqPayments"),
      content: t("account_faqPaymentsAnswer"),
    },
    {
      id: 3,
      title: t("account_faqReturns"),
      content: t("account_faqReturnsAnswer"),
    },
    {
      id: 4,
      title: t("account_faqShipping"),
      content: t("account_faqShippingAnswer"),
    },
    {
      id: 5,
      title: t("account_faqTrackOrder"),
      content: t("account_faqTrackOrderAnswer"),
    },
  ];

  return (
    <ScreenLayout
      hasTabBar
      renderTopBar={() => <TopBar title={t("account_helpAndSupport")} goBack />}
    >
      <Accordion items={steps} />
    </ScreenLayout>
  );
};

export default HelpScreen;
