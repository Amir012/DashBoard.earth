import React from 'react';
import { StyleSheet, View, Image, TouchableOpacity } from 'react-native';
import TitleText from 'components/TitleText';
import Colors from 'constants/Colors';
import SaveInactive from 'assets/svg/save-inactive.svg';
import SaveActive from 'assets/svg/save-active.svg';
import { images } from 'assets/images';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FontAwesome, Ionicons } from '@expo/vector-icons';

interface Props {
  title: string;
  saveDisabled: boolean;
  isSaved: boolean;
  onPressBack: () => void;
  onPressSave: () => void;
  onPressShare: () => void;
  right: any;
  backDisable:any
}

const Header: React.FC<Props> = ({
  title,
  saveDisabled,
  isSaved,
  onPressBack,
  onPressSave,
  onPressShare,
  right,
  backDisable
}) => {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={[
        styles.wrapper,
        {
          marginTop: insets.top,
        },
      ]}
    >
      <View style={styles.container}>
        <View style={styles.buttonsWrapper}>
          <TouchableOpacity style={styles.button} disabled={backDisable} onPress={onPressBack}>
            <Ionicons name="chevron-back-sharp" size={26} color={Colors.boldBlue} />
          </TouchableOpacity>
        </View>
        <View style={styles.titleWrapper}>
          <TitleText style={styles.titleText} numberOfLines={1}>
            {title}
          </TitleText>
        </View>

        {right ? (
          <View style={[styles.buttonsWrapper, styles.buttonsWrapperRight]}>
            <TouchableOpacity
              style={[styles.button, saveDisabled && styles.buttonDisabled]}
              disabled={saveDisabled}
              onPress={onPressSave}
            >
              {isSaved ? <SaveActive /> : <SaveInactive />}
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={onPressShare}>
              <FontAwesome name="share-square-o" size={22} color={Colors.boldBlue} />
            </TouchableOpacity>
          </View>
        ) : null}
      </View>
    </View>
  );
};

export const HeaderShadow: React.FC = () => {
  const insets = useSafeAreaInsets();
  return (
    <LinearGradient
      pointerEvents="none"
      style={[
        styles.headerShadow,
        {
          marginTop: insets.top,
        },
      ]}
      locations={[0, 0.7, 1]}
      colors={['#D3D3D3', Colors.warmNaturalType, Colors.white]}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
    />
  );
};

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    height: 50,
  },
  container: {
    width: '100%',
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  headerShadow: {
    width: '100%',
    height: 10,
    shadowColor: Colors.touchResponsiveItems,
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
  },
  titleWrapper: {
    flex: 1,
  },
  titleText: {
    fontSize: 14,
    color: Colors.touchResponsiveItems,
    lineHeight: 17,
    textAlign: 'center',
  },
  buttonsWrapper: {
    width: 80,
    height: 50,
    flexDirection: 'row',
  },
  buttonsWrapperRight: {
    justifyContent: 'flex-end',
  },
  button: {
    width: 40,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
});

export default Header;
