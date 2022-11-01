import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import EnglishFlag from 'assets/svg/english.svg';
import SpenishFlag from 'assets/svg/spenish.svg';
import { LanguageData } from 'services/state';
import { useRecoilValue } from 'recoil';
import { LanguageTranslation } from 'utils/LanguageData';
import CircleLanguage from 'assets/svg/CircleLanguage.svg';
import Colors from 'constants/Colors';

interface Props {
    language: string,
    onPressSpanish: any;
    onPressEnglish: any;
}

const CustomLanguageButton: React.FC<Props> = ({ language, onPressSpanish, onPressEnglish }) => {
    const languages = useRecoilValue(LanguageData);
    return (
        <View style={styles.languageBtnView}>
            <Text style={styles.languageBtnTitle}>
                {LanguageTranslation('LANGUAGE_PREFERENCES', languages)}
            </Text>
            <View style={{ alignSelf: 'flex-end' }}>
                <TouchableOpacity
                    style={[
                        styles.flexDirection,
                        {
                            backgroundColor:
                                language != 'en-us'
                                    ? Colors.waterGreen
                                    : Colors.lightGreen,
                        },
                    ]}
                    onPress={onPressEnglish}
                >
                    <View style={{ flexDirection: 'row' }}>
                        <View style={{ marginLeft: 10 }}>
                            <EnglishFlag />
                        </View>
                        <Text style={[styles.languageTitle]}>english</Text>
                    </View>
                    <View style={{ marginRight: 10 }}>
                        {language === 'en-us' && <CircleLanguage />}
                    </View>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[
                        styles.flexDirectionOne,
                        {
                            backgroundColor:
                                language === 'en-us'
                                    ? Colors.waterGreen
                                    : Colors.lightGreen,
                        },
                    ]}
                    onPress={onPressSpanish}
                >
                    <View style={{ flexDirection: 'row' }}>
                        <View style={{ marginLeft: 10 }}>
                            <SpenishFlag />
                        </View>
                        <Text style={[styles.languageTitle]}>español</Text>
                    </View>
                    <View style={{ marginRight: 10 }}>
                        {language != 'en-us' && <CircleLanguage />}
                    </View>
                </TouchableOpacity>
            </View>
        </View>
    )
}
export default CustomLanguageButton