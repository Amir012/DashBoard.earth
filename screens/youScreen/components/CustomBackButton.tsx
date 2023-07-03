import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import BackBold from 'assets/svg/BackBold.svg';
import Setting from 'assets/svg/setting.svg';

interface Props {
  onPress: any;
  onPressSetting?: any;
  disable?: any;
  containerStyle?: any
}

const CustomBackButton: React.FC<Props> = ({
  onPress,
  onPressSetting,
  disable,
  containerStyle,
}) => {
  return (
    <View style={[styles.backButtonRowView, containerStyle]}>
      <TouchableOpacity onPress={onPress} style={styles.backButton}>
        <BackBold width={18} />
      </TouchableOpacity>
      {!disable && (
        <TouchableOpacity onPress={onPressSetting}>
          <Setting />
        </TouchableOpacity>
      )}
    </View>
  );
};
export default CustomBackButton;
