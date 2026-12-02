import { StyleProp, View, ViewStyle } from "react-native";
import useStyles from "./use-styles";

export type SwitchProps = {
  enabled: boolean;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
};

const Switch = ({ enabled, disabled, style }: SwitchProps) => {
  const { styles } = useStyles(enabled, disabled);

  return (
    <View style={[styles.track, style]}>
      <View style={styles.indicator} />
    </View>
  );
};

export default Switch;
