import Colors from 'constants/Colors';
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native'
import { useRecoilValue } from 'recoil';
import { LanguageData } from 'services/state';
import CrossWhite from 'assets/svg/CrossWhite.svg'
import { styles } from './styles';
import { LanguageTranslation } from 'utils/LanguageData';
import DoItIcon from 'assets/svg/DoIt.svg'

interface Props {
    setDoItModalView: any
}
const DoItModal: React.FC<Props> = ({ setDoItModalView }) => {
    const language = useRecoilValue(LanguageData);
    return (
        <View style={styles.doItModalView}>
            <View style={{ backgroundColor: Colors.black, borderTopLeftRadius: 15, borderTopRightRadius: 15 }}>
                <TouchableOpacity style={styles.doItCrossBtn} onPress={() => setDoItModalView(false)}>
                    <CrossWhite />
                </TouchableOpacity>
                <Text style={styles.doItTitle}>
                    {LanguageTranslation('ACTION_COMPLETE_AGAIN_PROGRESS', language)}
                </Text>
                <Text style={[styles.doItTitle, { marginTop: 20, marginBottom: 30 }]}>
                    {LanguageTranslation('ACTION_COMPLETE_AGAIN_SELECT', language)}
                </Text>
            </View>
            <TouchableOpacity onPress={() => setDoItModalView(false)} style={[styles.verifiedModalRowSubView, { marginBottom: 30 }]}>
                <Text style={styles.verifiedDoitBtn}>
                    {LanguageTranslation('ACTION_COMPLETE_AGAIN', language)}
                </Text>
                <DoItIcon />
            </TouchableOpacity>
        </View>
    )
}
export default DoItModal