import { persistor } from "@/store";
import { useAppSelector } from "@/store/hooks";
import translations from "@/store/translation/translations.json";
import {
  setEnableNotifications,
  setLanguage,
  setTheme,
} from "@/store/user-preferences/user-preferences-slice";
import { Language, Theme } from "@/types";
import Constants, { ExecutionEnvironment } from "expo-constants";
import { reloadAsync } from "expo-updates";
import { DevSettings, I18nManager } from "react-native";
import { useDispatch } from "react-redux";

const useUserPreferences = () => {
  const dispatch = useDispatch();
  const preferences = useAppSelector((state) => state.userPreferences);

  const changeLanguage = async (language: Language) => {
    dispatch(setLanguage(language));
    const shouldBeRtl = translations[language]?.dir === "rtl";
    I18nManager.allowRTL(shouldBeRtl);
    I18nManager.forceRTL(shouldBeRtl);

    await persistor.flush();

    // Expo go mode
    if (Constants?.executionEnvironment === ExecutionEnvironment.StoreClient) {
      return;
    }

    if (__DEV__) {
      DevSettings.reload();
    } else {
      // Release mode handling here
      await reloadAsync();
    }
  };

  return {
    ...preferences,
    setLanguage: changeLanguage,
    setTheme: (theme: Theme) => dispatch(setTheme(theme)),
    setEnableNotifications: (enabled: boolean) =>
      dispatch(setEnableNotifications(enabled)),
  };
};

export default useUserPreferences;
