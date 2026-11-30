import { AvatarPlaceholder } from "@/assets/images";
import { UserGreeting } from "@/components/ui/display";
import { Button, RadioGroup, SwitchGroup } from "@/components/ui/inputs";
import { ScreenLayout } from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { AppBottomSheet, Modal } from "@/components/ui/overlay";
import { Content } from "@/components/ui/overlay/app-bottom-sheet/app-bottom-sheet";
import { View } from "react-native";
import NavigationList from "./components/navigation-list";
import useAccountScreen from "./use-account-screen";

const AccountScreen = () => {
  const {
    t,
    navigationList,
    languageOptions,
    logoutVisible,
    setLogoutVisible,
    languageBottomSheetRef,
    themeBottomSheetRef,
    notificationBottomSheetRef,
    selectedLanguage,
    selectedTheme,
    onSelectedLanguage,
    notificationOptions,
    onToggleNotification,
  } = useAccountScreen();

  return (
    <ScreenLayout
      scrollable
      hasTabBar
      renderTopBar={() => <TopBar title="Account" />}
    >
      <UserGreeting
        size="lg"
        imgSrc={AvatarPlaceholder}
        userName="John Deo"
        meta="johndeo@gmail.com"
      />
      <NavigationList navigationList={navigationList} />

      <AppBottomSheet
        ref={languageBottomSheetRef}
        title={t("account_language")}
        bottomSheetProps={{ snapPoints: ["28%"] }}
      >
        <Content>
          <RadioGroup
            options={languageOptions}
            selectedValue={selectedLanguage}
            onValueChange={onSelectedLanguage}
          />
        </Content>
      </AppBottomSheet>

      <AppBottomSheet
        ref={themeBottomSheetRef}
        title={t("account_theme")}
        bottomSheetProps={{ snapPoints: ["39%"] }}
      ></AppBottomSheet>

      <AppBottomSheet
        ref={notificationBottomSheetRef}
        title={t("account_notifications")}
        bottomSheetProps={{ snapPoints: ["19%"] }}
      >
        <Content>
          <SwitchGroup
            options={notificationOptions}
            onValueChange={onToggleNotification}
          />
        </Content>
      </AppBottomSheet>

      <Modal title="Are you sure you want to logout?" visible={logoutVisible}>
        <View>
          <Button
            title={t("common_cancel")}
            onPress={() => setLogoutVisible(false)}
          />
          <Button
            variant="link-danger"
            title={t("account_logout")}
            onPress={() => setLogoutVisible(false)}
          />
        </View>
      </Modal>
    </ScreenLayout>
  );
};

export default AccountScreen;
