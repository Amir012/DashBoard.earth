import React from 'react';
import { View, Text, ImageBackground } from 'react-native';
import { styles } from './styles';
import VerifiedIcon from 'assets/svg/VerifiedIcon.svg';
import Button from 'components/Button';
import { LanguageTranslation } from 'utils/LanguageData';
import { LanguageData } from 'services/state';
import { useRecoilValue } from 'recoil';
import { TouchableOpacity } from 'react-native-gesture-handler';
import DoItIcon from 'assets/svg/DoIt.svg'

interface Props {
    setActionVerifiedModalView: any
    pressShare: any
}

const ActionVerifiedModal: React.FC<Props> = ({ setActionVerifiedModalView, pressShare }) => {
    const language = useRecoilValue(LanguageData);
    return (
        <ImageBackground
            source={require("../../../assets/images/verifiedBackground.png")}
            style={styles.verifiedModalImage}
            resizeMode="cover"
            borderTopLeftRadius={15}
            borderTopRightRadius={15}
        >
            <View style={styles.verifiedModalRowView}>
                <VerifiedIcon />
                <Text style={[styles.verifiedModalText, { textAlign: 'center' }]}>
                    {"You took this action on [date] and it was verified on [date]."}
                </Text>
            </View>
            <View style={{ position: 'absolute', marginTop: 110, width: '100%' }}>
                <Button
                    label={LanguageTranslation('ACTION_COMPLETE_SHARE', language)}
                    style={styles.verifiedModalBtn}
                    onPress={pressShare}
                />
                <TouchableOpacity onPress={() => setActionVerifiedModalView(false)} style={styles.verifiedModalRowSubView}>
                    <Text style={styles.verifiedDoitBtn}>
                        {LanguageTranslation('ACTION_COMPLETE_AGAIN', language)}
                    </Text>
                    <DoItIcon />
                </TouchableOpacity>
            </View>
        </ImageBackground>
    )
}
export default ActionVerifiedModal

