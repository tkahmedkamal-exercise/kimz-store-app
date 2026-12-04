import { fonts } from "@/constants";
import BaseRenderHtml from "@native-html/render";
import { useWindowDimensions } from "react-native";
import { RenderHtmlProps } from "./types";

const systemFonts = [...Object.values(fonts.ar), ...Object.values(fonts.en)];

const RenderHtml = ({ source, tagsStyles }: RenderHtmlProps) => {
  const { width } = useWindowDimensions();

  return (
    <BaseRenderHtml
      source={source}
      tagsStyles={tagsStyles}
      contentWidth={width}
      systemFonts={systemFonts}
    />
  );
};

export default RenderHtml;
