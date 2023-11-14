import { StyleSheet, View, ScrollView, Pressable } from "react-native";
import React from "react";
import Typography from "constants/Typography";
import Colors from "constants/Colors";
import Modal from "react-native-modal";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import MarkDown from "components/MarkDown";
interface Props {
  isVisible: any;
  hide: any;
  onButtonPress: any;
  data: any;
}
const CompostActionModal: React.FC<Props> = ({
  isVisible,
  hide,
  onButtonPress,
  data,
}) => {
  const language = useRecoilValue(LanguageData);
  const handleSwipeComplete = () => {
    hide(); // Call your hide function to close the modal
  };
  return (
    <Modal
      hasBackdrop={true}
      isVisible={isVisible}
      onBackdropPress={hide}
      onSwipeComplete={handleSwipeComplete}
      swipeDirection="down"
      style={styles.modal_container}
    >
      <View style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Pressable
            style={styles.sub_container}
            onPress={onButtonPress}
          ></Pressable>
          {data?.richDescription ? (
            <MarkDown description={data?.richDescription} />
          ) : null}
        </ScrollView>
      </View>
    </Modal>
  );
};

export default CompostActionModal;

const styles = StyleSheet.create({
  modal_container: {
    justifyContent: "flex-end",
    margin: 0,
    backgroundColor: "#41414133",
  },
  container: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 38,
    borderTopRightRadius: 38,
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 30,
    height: "50%",
  },
  sub_container: {
    height: 3,
    width: 40,
    borderRadius: 94,
    backgroundColor: Colors.border_color_1,
    marginBottom: 50,
    alignSelf: "center",
    marginTop: 10,
  },
  textHeading: {
    ...Typography.giloryMed_16_line22,
    color: Colors.primaryGround900,
  },
  title: {
    color: Colors.primaryGround900,
    ...Typography.giloryBold_20_line26,
    marginBottom: 10,
  },
});
