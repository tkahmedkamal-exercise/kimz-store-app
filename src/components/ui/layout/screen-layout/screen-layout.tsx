import { View } from "react-native";
import DismissKeyboard from "../dismiss-keyboard/dismiss-keyboard";
import VerticalScrollView from "../vertical-scroll-view/vertical-scroll-view";
import { ScreenLayoutProps } from "./types";
import useStyles from "./use-styles";

const ScreenLayout = ({
  hasTabBar = false,
  paddingSides = "both",
  scrollable = false,
  children,
  renderTopBar,
  contentContainerStyle,
  dismissKeyboardOnTap,
  scrollProps,
}: ScreenLayoutProps) => {
  const { styles } = useStyles({
    hasTopBar: !!renderTopBar,
    hasTabBar,
    paddingSides,
  });

  const ContentArea = dismissKeyboardOnTap ? DismissKeyboard : View;

  if (scrollable) {
    return (
      <View style={styles.scrollViewWrapper}>
        {renderTopBar?.()}
        <VerticalScrollView {...scrollProps}>
          <ContentArea style={[styles.container, contentContainerStyle]}>
            {children}
          </ContentArea>
        </VerticalScrollView>
      </View>
    );
  }

  return (
    <View style={styles.viewWrapper}>
      {renderTopBar?.()}
      <ContentArea style={[styles.container, contentContainerStyle]}>
        {children}
      </ContentArea>
    </View>
  );
};

export default ScreenLayout;
