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
    setParentModalBack: any
}
const DoItModal: React.FC<Props> = ({ setDoItModalView, setParentModalBack }) => {
    const language = useRecoilValue(LanguageData);
    return (
        <View style={styles.doItModalView}>
            <View style={{ backgroundColor: Colors.black, borderTopLeftRadius: 15, borderTopRightRadius: 15 }}>
                <TouchableOpacity style={styles.doItCrossBtn} onPress={() => setParentModalBack()}>
                    <CrossWhite />
                </TouchableOpacity>
                <Text style={styles.doItTitle}>
                    {LanguageTranslation('ACTION_COMPLETE_AGAIN_PROGRESS', language)}
                </Text>
                <Text style={[styles.doItTitle, { marginTop: 20, marginBottom: 30 }]}>
                    {LanguageTranslation('ACTION_COMPLETE_AGAIN_SELECT', language)}
                </Text>
            </View>
            <View>
                <TouchableOpacity onPress={() => setDoItModalView(false)} style={[styles.verifiedModalRowSubView]}>
                    <Text style={styles.verifiedDoitBtn}>
                        {LanguageTranslation('ACTION_COMPLETE_AGAIN', language)}
                    </Text>
                    <DoItIcon />
                </TouchableOpacity>
                <View style={styles.underLineStyle}/>
            </View>
        </View>
    )
}
export default DoItModal