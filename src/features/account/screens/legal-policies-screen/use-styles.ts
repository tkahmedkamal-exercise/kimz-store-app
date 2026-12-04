import { spacing } from "@/constants";
import { useFontStyles, useTheme } from "@/hook";
import { StyleSheet } from "react-native";

const useStyles = () => {
  const theme = useTheme();
  const fonts = useFontStyles();

  const styles = StyleSheet.create({
    h2: {
      color: theme.fg.primary,
      marginBottom: spacing.space4.height,
      ...fonts.mediumBold,
    },
    p: {
      color: theme.fg.secondary,
      marginBottom: spacing.space4.height,
      ...fonts.smallRegular,
    },
  });

  return { styles };
};

export default useStyles;
