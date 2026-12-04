import { Button, TextInput } from "@/components/ui/inputs";
import { ScreenLayout } from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { useTranslation } from "@/hook";
import { View } from "react-native";
import styles from "./change-password-styles";

const ChangePasswordScreen = () => {
  const { t } = useTranslation();

  return (
    <ScreenLayout
      dismissKeyboardOnTap
      hasTabBar
      renderTopBar={() => <TopBar title={t("account_changePassword")} goBack />}
    >
      <View style={styles.form}>
        <TextInput
          type="password"
          label={t("account_currentPassword")}
          placeholder={t("account_currentPasswordPlaceholder")}
          value=""
        />
        <TextInput
          type="password"
          label={t("account_newPassword")}
          placeholder={t("account_newPasswordPlaceholder")}
          value=""
        />
        <TextInput
          type="password"
          label={t("account_passwordToConfirm")}
          placeholder={t("account_passwordToConfirmPlaceholder")}
          value=""
        />
      </View>
      <Button
        title={t("common_save")}
        onPress={() => {}}
        style={styles.submit}
      />
    </ScreenLayout>
  );
};

export default ChangePasswordScreen;
