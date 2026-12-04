import { SwitchGroupChange } from "@/components/ui/inputs/switch-group/types";
import { BottomSheetRef } from "@/components/ui/overlay";
import { useTranslation, useUserPreferences } from "@/hook";
import { Language, Theme } from "@/types";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import { PageNavigationList } from "./components/type";

const useAccountScreen = () => {
  const { t } = useTranslation();
  const [logoutVisible, setLogoutVisible] = useState(false);
  const languageBottomSheetRef = useRef<BottomSheetRef | null>(null);
  const themeBottomSheetRef = useRef<BottomSheetRef | null>(null);
  const notificationBottomSheetRef = useRef<BottomSheetRef | null>(null);
  const {
    language: selectedLanguage,
    theme: selectedTheme,
    setLanguage,
    setTheme,
    enableNotifications,
    setEnableNotifications,
  } = useUserPreferences();
  const { push } = useRouter();

  const languageOptions = [
    { label: t("common_english"), value: "en" },
    { label: t("common_arabic"), value: "ar" },
  ];

  const notificationOptions = [
    {
      label: t("account_pushNotifications"),
      value: "pushNotifications",
      enabled: enableNotifications,
    },
  ];

  const onToggleNotification = ({ value, enabled }: SwitchGroupChange) => {
    if (value === "pushNotifications") {
      setEnableNotifications(enabled);
    }
  };

  const selectedLanguageLabel =
    languageOptions.find((option) => option.value === selectedLanguage)
      ?.label ?? "";

  const navigationList: PageNavigationList = [
    {
      title: t("account_account"),
      rows: [
        {
          variant: "default",
          icon: "user",
          title: t("account_editProfile"),
          trailing: "chevron",
          onPress: () => push("/account/edit-profile"),
        },
        {
          variant: "default",
          icon: "lock",
          title: t("account_changePassword"),
          trailing: "chevron",
          onPress: () => push("/account/change-password"),
        },
      ],
    },
    {
      title: t("account_shopping"),
      rows: [
        {
          variant: "default",
          icon: "map-pin",
          title: t("account_address"),
          trailing: "chevron",
          onPress: () => {},
        },
        {
          variant: "default",
          icon: "truck",
          title: t("account_myOrders"),
          trailing: "chevron",
          onPress: () => {},
        },
      ],
    },
    {
      title: t("account_preferences"),
      rows: [
        {
          variant: "default",
          icon: "bell",
          title: t("account_notifications"),
          trailing: "chevron",
          onPress: () => notificationBottomSheetRef.current?.expand(),
        },
        {
          variant: "default",
          icon: "world",
          title: t("account_language"),
          trailing: "chevronWithValue",
          trailingValue: selectedLanguageLabel,
          onPress: () => languageBottomSheetRef.current?.expand(),
        },
        {
          variant: "default",
          icon: "palette",
          title: t("account_theme"),
          trailing: "chevronWithValue",
          trailingValue: "light",
          onPress: () => themeBottomSheetRef.current?.expand(),
        },
      ],
    },
    {
      title: t("account_support"),
      rows: [
        {
          variant: "default",
          icon: "help",
          title: t("account_helpAndSupport"),
          trailing: "chevron",
          onPress: () => push("/account/help"),
        },
        {
          variant: "default",
          icon: "file-text",
          title: t("account_legalAndPolicies"),
          trailing: "chevron",
          onPress: () => push("/account/legal-policies"),
        },
        {
          variant: "danger",
          icon: "logout",
          title: t("account_logout"),
          trailing: "chevron",
          onPress: () => setLogoutVisible(true),
        },
      ],
    },
  ] as const;

  const onSelectedLanguage = (value: string) => {
    setLanguage(value as Language);
    languageBottomSheetRef.current?.close();
  };

  const onSelectedTheme = (value: string) => {
    setTheme(value as Theme);
    themeBottomSheetRef.current?.close();
  };

  return {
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
    onSelectedTheme,
    notificationOptions,
    onToggleNotification,
  };
};

export default useAccountScreen;
