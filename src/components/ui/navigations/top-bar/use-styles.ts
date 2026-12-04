import { useTheme } from "@/hook";
import { scalingMethods } from "@/utils";
import { StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ICON_SIZE } from "./constant";
const { VS, HS } = scalingMethods;

const useStyles = () => {
  const colors = useTheme();
  const { top } = useSafeAreaInsets();

  const styles = StyleSheet.create({
    safeAreaView: {
      paddingTop: top,
    },
    container: {
      height: VS(50),
      alignSelf: "stretch",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      backgroundColor: colors.background.base,
    },
    slot: {
      width: HS(ICON_SIZE),
    },
  });

  return { colors, styles };
};

export default useStyles;
