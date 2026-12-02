import { Typography } from "@/components/ui/display";
import { RowNav } from "@/components/ui/navigations";
import { spacing } from "@/constants";
import { useTheme } from "@/hook";
import { StyleSheet, View } from "react-native";
import { PageNavigationList } from "./type";

type NavigationListProps = {
  navigationList: PageNavigationList;
};

const NavigationList = ({ navigationList }: NavigationListProps) => {
  const colors = useTheme();

  return (
    <>
      {navigationList.map((section) => (
        <View key={section.title}>
          <Typography
            textTransform="capitalize"
            variant="mediumBold"
            style={styles.header}
            color={colors.fg.primary}
          >
            {section.title}
          </Typography>
          <View style={styles.rows}>
            {section.rows.map((row) => (
              <RowNav key={row.title} {...row} />
            ))}
          </View>
        </View>
      ))}
    </>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    marginTop: spacing.space24.height,
    marginBottom: spacing.space16.height,
  },

  rows: {
    gap: spacing.space16.height,
  },
});

export default NavigationList;
