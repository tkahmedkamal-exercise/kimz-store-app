import { StyleProp, View, ViewStyle } from "react-native";
import useStyles from "./use-styles";

export type RadioProps = {
  isSelected: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

const Radio = ({ isSelected, disabled, style }: RadioProps) => {
  const { styles } = useStyles(isSelected, disabled);

  return (
    <View style={[styles.indicator, style]}>
      <View style={styles.innerIndicator} />
    </View>
  );
};

export default Radio;
