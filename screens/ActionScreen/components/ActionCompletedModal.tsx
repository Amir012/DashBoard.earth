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
    setActionCompletedModalView: any
    pressShare: any
    pressDoIt: any
    date:any
}

const ActionCompletedModal: React.FC<Props> = ({ setActionCompletedModalView, pressShare, pressDoIt, date }) => {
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
                    {`You completed this action on \n${date}`}
                </Text>
            </View>
            <View style={{ position: 'absolute', marginTop: 110, width: '100%' }}>
                <Button
                    label={LanguageTranslation('ACTION_COMPLETE_SHARE', language)}
                    style={styles.verifiedModalBtn}
                    onPress={pressShare}
                />
                <View style={styles.verifiedModalRowSubView}>
                    <TouchableOpacity onPress={()=>setActionCompletedModalView(false)}>
                        <Text style={styles.verifiedDoitBtn}>
                            {LanguageTranslation('ACTION_COMPLETE_AGAIN', language)}
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={()=>pressDoIt()}>
                        <DoItIcon />
                    </TouchableOpacity>
                </View>
            </View>
        </ImageBackground>
    )
}
export default ActionCompletedModal

