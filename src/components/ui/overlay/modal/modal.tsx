import { Icon } from "@/components/icons";
import { ReactNode } from "react";
import { Pressable, Modal as RNModal, View } from "react-native";
import { Typography } from "../../display";
import useStyles from "./use-styles";

type ModalProps = {
  title: string;
  description?: string;
  visible: boolean;
  closeModal?: () => void;
  children: ReactNode;
};

const Modal = ({
  title,
  description,
  visible,
  closeModal,
  children,
}: ModalProps) => {
  const { styles, colors } = useStyles();
  return (
    <RNModal visible={visible} animationType="fade" transparent={true}>
      <View style={styles.backDrop}>
        <View style={styles.content}>
          {closeModal && (
            <Pressable style={styles.contentCloseBTN} onPress={closeModal}>
              <Icon name="x" size={20} color={colors.fg.primary} />
            </Pressable>
          )}
          <View style={styles.contentHeader}>
            <Typography
              variant="mediumBold"
              color={colors.fg.primary}
              style={styles.contentTitle}
            >
              {title}
            </Typography>

            {description && (
              <Typography
                variant="smallRegular"
                color={colors.fg.secondary}
                style={styles.contentDescription}
              >
                {description}
              </Typography>
            )}
          </View>
          <View style={styles.contentChildren}>{children}</View>
        </View>
      </View>
    </RNModal>
  );
};

export default Modal;
