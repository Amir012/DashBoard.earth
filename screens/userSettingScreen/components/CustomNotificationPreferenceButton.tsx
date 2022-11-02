import Button from 'components/Button';
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useRecoilValue } from 'recoil';
import { LanguageData } from 'services/state';
import { LanguageTranslation } from 'utils/LanguageData';
import { styles } from './styles';

interface Props {
    handlePopUp: boolean;
    onPressHandelNotNow: any;
    onPressHandlePopup: any;
    onPressHandleGoToSetting: any
}

const CustomNotificationPreferenceButton: React.FC<Props> = ({ handlePopUp, onPressHandelNotNow, onPressHandlePopup, onPressHandleGoToSetting }) => {
    const languages = useRecoilValue(LanguageData);
    return (
        <>
            {handlePopUp ? (
                <View style={styles.notificationBtnView}>
                    <Text style={styles.languageBtnTitle}>
                        {LanguageTranslation('NOTIFICATION_PREFERENCES', languages)}
                    </Text>
                    <View style={styles.popUpModal}>
                        <Text style={styles.popupTitle} numberOfLines={5}>
                            {
                                'Update your preferences in your phone settings by tapping below. In your phone  settings, go to >notifications>notification style>Dashboard.earth>toggle on Allow notifications.'
                            }
                            {/* {LanguageTranslation('NOTIFICATION_SETTING_PROMPT_TEXT', languages)} */}
                        </Text>
                        <View style={styles.popupBorder} />
                        <View style={styles.popupRowView}>
                            <TouchableOpacity
                                style={styles.popupViewOne}
                                onPress={onPressHandelNotNow}
                            >
                                <Text style={styles.popupBtnText}>
                                    {LanguageTranslation('NOT_NOW', languages)}
                                </Text>
                            </TouchableOpacity>
                            <View style={styles.popupVerticalBorder} />
                            <TouchableOpacity
                                style={styles.popupView}
                                onPress={onPressHandleGoToSetting}
                            >
                                <Text style={styles.popupBtnText}>
                                    {LanguageTranslation('GO_TO_SETTINGS', languages)}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            ) : (
                <View style={styles.notificationBtnView}>
                    <Text style={styles.languageBtnTitle}>
                        {LanguageTranslation('NOTIFICATION_PREFERENCES', languages)}s
                    </Text>
                    <Button
                        label={'UPDATE'}
                        style={styles.notificationBtn}
                        onPress={onPressHandlePopup}
                    />
                </View>
            )}
        </>
    )
}
export default CustomNotificationPreferenceButton