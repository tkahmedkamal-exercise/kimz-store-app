import { Pressable, View } from "react-native";

import { Typography } from "../../display";
import Radio from "../radio/radio";
import { RadioGroupProps } from "./types";
import useStyles from "./use-styles";

const RadioGroup = ({
  style,
  options,
  selectedValue,
  onValueChange,
}: RadioGroupProps) => {
  const { styles, colors } = useStyles();

  return (
    <View style={styles.container}>
      {options.map((option) => {
        const isSelected = selectedValue === option.value;

        return (
          <Pressable
            key={option.value}
            style={[styles.radioItem, style]}
            onPress={() => onValueChange(option.value)}
            disabled={option.disabled}
            accessibilityRole="radio"
            accessibilityState={{
              selected: isSelected,
              disabled: option.disabled,
            }}
            accessibilityLabel={option.label}
          >
            <Radio isSelected={isSelected} disabled={option.disabled} />

            <Typography
              variant="smallBold"
              textTransform="capitalize"
              color={colors.fg.primary}
            >
              {option.label}
            </Typography>
          </Pressable>
        );
      })}
    </View>
  );
};

export default RadioGroup;
