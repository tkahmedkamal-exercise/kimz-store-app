import { AvatarPlaceholder } from "@/assets/images";
import { Avatar } from "@/components/ui/display";
import { Button, TextInput } from "@/components/ui/inputs";
import { ScreenLayout } from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { useTranslation } from "@/hook";
import { View } from "react-native";
import styles from "./edit-profile-styles";

const EditProfileScreen = () => {
  const { t } = useTranslation();
  return (
    <ScreenLayout
      dismissKeyboardOnTap
      hasTabBar
      renderTopBar={() => <TopBar title={t("account_editProfile")} goBack />}
    >
      <Avatar
        size="lg"
        enableUploader
        imgSrc={AvatarPlaceholder}
        style={styles.avatar}
      />

      <View style={styles.form}>
        <TextInput
          label={t("account_username")}
          placeholder={t("account_usernamePlaceholder")}
          iconName="user"
          value=""
        />
        <TextInput
          label={t("account_email")}
          placeholder={t("account_emailPlaceholder")}
          iconName="mail"
          value=""
        />
        <TextInput
          label={t("account_phoneNumber")}
          placeholder={t("account_phoneNumberPlaceholder")}
          iconName="phone"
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
        title={t("account_saveChanges")}
        onPress={() => {}}
        style={styles.submit}
      />
    </ScreenLayout>
  );
};

export default EditProfileScreen;
