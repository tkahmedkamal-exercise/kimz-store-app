import { Path, Svg } from "react-native-svg";
import { IconProps } from "../types";

function SvgComponent({
  size = 24,
  color = "black",
  style,
}: Readonly<IconProps>) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
    >
      <Path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"></Path>
    </Svg>
  );
}

export default SvgComponent;
