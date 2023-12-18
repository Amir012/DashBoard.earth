import React from "react";
import {
  StyleSheet,
  View,
  Image,
  TouchableOpacity,
  Platform,
} from "react-native";
import TitleText from "components/TitleText";
import Colors from "constants/Colors";
import Duration from "components/Duration";
import Icon from "react-native-vector-icons/Octicons";
import {toSentenceCase} from "../../../components/SentenseCase";
interface Props {
  title: string;
  onPressItem: () => void;
  timeRequired?: any;
  isActive?: boolean;
  rejected?: boolean;
  stepData?: any;
}

const Step: React.FC<Props> = ({
  title,
  timeRequired,
  onPressItem,
  isActive,
  rejected,
  stepData,
}) => {
  const getIsActive = (stepValue: any) => {
    if (stepValue === "more-info" || stepValue === "webview") {
      return false;
    }
    return isActive;
  };
  if (Platform.OS !== "android") {
    return (
      <View style={styles.container}>
        <View
          style={
            (isActive ? styles.contentWrapperActive : styles.contentWrapper,
            {
              backgroundColor: rejected
                ? Colors.milanoRed
                : isActive
                ? Colors?.newGreen
                : Colors.newGreen,
              borderRadius: 15,
              flex: 1,
            })
          }
        >
          <TouchableOpacity
            disabled={getIsActive(stepData)}
            style={styles.contentContainer}
            onPress={onPressItem}
          >
            <TitleText style={styles.titleText}>{toSentenceCase(title)}</TitleText>
            <Duration
              icon={true}
              iconStyle={{
                tintColor: Colors.fff_white,
              }}
              style={styles.timeWrapper}
              duration={timeRequired}
              textStyle={{ color: Colors.fff_white }}
            />
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          onPress={onPressItem}
          disabled={getIsActive(stepData)}
          style={styles.checkboxWrapper}
        >
          {isActive || rejected ? (
            <>
              {rejected ? (
                <Image
                  source={require("../../../assets/images/XCircle.png")}
                  style={{
                    width: "100%",
                    height: "100%",
                    tintColor: Colors.milanoRed,
                  }}
                />
              ) : (
                <View style={styles.circleView}>
                <Icon name={"check-circle"} height={34} width={34} color={Colors.newGreen} />
              </View>
              )}
            </>
          ) : (
            <View style={styles.circleView}>
              <Icon name={"circle"} height={34} width={34} color={Colors.newGreen} />
              </View>
          )}
        </TouchableOpacity>
      </View>
    );
  }
  return (
    <View style={styles.container}>
      <View
        style={
          (isActive ? styles.contentWrapperActive : styles.contentWrapper,
          {
            backgroundColor: rejected
              ? Colors.milanoRed
              : isActive
              ? Colors.newGreen
              : Colors?.newGreen,
            borderRadius: 15,
            flex: 1,
          })
        }
      >
        <TouchableOpacity
          disabled={getIsActive(stepData)}
          style={styles.contentContainer}
          onPress={onPressItem}
        >
          <TitleText style={styles.titleText}>{toSentenceCase(title)}</TitleText>
          <Duration
            icon={true}
            iconStyle={{
              tintColor: Colors.fff_white,
            }}
            textStyle={{ color: Colors.fff_white }}
            style={styles.timeWrapper}
            duration={timeRequired}
          />
        </TouchableOpacity>
      </View>
      <View style={styles.checkboxWrapper}>
        {isActive || rejected ? (
          <>
            {rejected ? (
              <Image
                source={require("../../../assets/images/XCircle.png")}
                style={{
                  width: "100%",
                  height: "100%",
                  tintColor: Colors.milanoRed,
                }}
              />
            ) : (
              <View style={styles.circleView}>
              <Icon name={"check-circle"} height={34} width={34} color={Colors.newGreen} />
              </View>
            )}
          </>
        ) : (
          <View style={styles.circleView}>
          <Icon name={"circle"} height={34} width={34} color={Colors.newGreen} />
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    alignSelf: "center",
    marginTop: 5,
  },
  contentWrapper: {
    flex: 1,
    backgroundColor: Colors.activeButtonColor,
    borderRadius: 15,
    shadowColor: Colors.secondary,
    shadowOffset: {
      width: 1,
      height: 1,
    },
    shadowOpacity: 0.35,
    shadowRadius: 2,
    elevation: 1.5,
  },
  contentWrapperActive: {
    flex: 1,
    backgroundColor: Colors.boldGreenGround,
    borderRadius: 15,
    shadowColor: Colors.secondary,
    shadowOffset: {
      width: 1,
      height: 1,
    },
    shadowOpacity: 0.35,
    shadowRadius: 2,
    elevation: 1.5,
  },
  checkboxWrapper: {
    marginLeft: 17,
    width: 34,
    height: 34,
    borderRadius: 31,
    backgroundColor: "transparent",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: Colors.secondary,
    shadowOffset: {
      width: 1,
      height: 1,
    },
    shadowOpacity: 0.35,
    shadowRadius: 2,
  },
  contentWrapperInactive: {
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  checkboxIcon: {},
  contentContainer: {
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  titleText: {
    fontSize: 15,
    lineHeight: 17,
  },
  timeWrapper: {
    marginTop: 7,
  },
  circleView:{
    height:41,
    justifyContent:'center',
    width:41,
    alignItems:'center'
  },
});

export default Step;
