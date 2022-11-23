import React, { useEffect } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, Dimensions, Platform } from 'react-native';
import { mdStyles, styles } from './styles';
import BackWhite from "assets/svg/BackWhite.svg";
import Button from 'components/Button';
import { useRecoilValue, useSetRecoilState } from 'recoil';
import { BranchParamsList, deepLinkModal, hasBranchDeepLink, LanguageData, LoggedInUserEmail, LoggedInUserId, ProgramJoin } from 'services/state';
import { ADD_GROUP_MEMBERSHIP, ADD_USER_TO_PROGRAM, GET_PROGRAM_DISCOVERY_TRACKS, GET_PROGRAM_TRACKS, GET_USER_PROGRAM_TRACKS } from 'modules/Program';
import { useMutation, useQuery } from '@apollo/client';
import { useSegment } from "hooks/useSegment";
import { analytics } from "services/analytics";
import * as Notifications from "expo-notifications";
import TrackPatners from 'components/TrackPatners';
import Colors from 'constants/Colors';
import Typography from 'constants/Typography';
import { default as ProgressImage } from 'react-native-image-progress';
import { ActivityIndicator } from 'react-native-paper';
import Markdown from "react-native-markdown-renderer";
import { LanguageTranslation } from 'utils/LanguageData';

interface Props {
    navigation: any;
    route: any
}

const PathPreviewScreen: React.FC<Props> = ({ navigation, route }) => {
    const language = useRecoilValue(LanguageData);
    const choose = LanguageTranslation("CHOOSE", language)
    const Data = route?.params?.param;
    const GroupsData = route?.params?.GroupsData;
    const { Segment } = useSegment();
    const setDeepLinkModal = useSetRecoilState(deepLinkModal);
    const [alreadyEnrolled, setAlreadyEnrolled] = React.useState(false);
    const [loading, setLoading] = React.useState(false);
    const [groupId, setGroupId] = React.useState(null);
    const [disabledMe, setDisabledMe] = React.useState(true);
    const ParamsList = useRecoilValue<any>(BranchParamsList);
    const loggedInUserId = useRecoilValue(LoggedInUserId);
    const loggedInUserEmail = useRecoilValue(LoggedInUserEmail);
    const hasBranchDeepLinkValue = useRecoilValue(hasBranchDeepLink);
    const [createUserMembershipFortrack] = useMutation(ADD_USER_TO_PROGRAM, {});
    const [createGroupMembership] = useMutation(ADD_GROUP_MEMBERSHIP, {});

    React.useEffect(() => {
        if (
            GroupsData?.groups?.nodes?.length > 0 &&
            Data?.trackGroups?.nodes?.length > 0
        ) {
            const data = Data?.trackGroups?.nodes?.find((item: any) =>
                GroupsData?.groups?.nodes?.find(
                    (value: any) => item?.group?.id === value?.id
                )
            );
            setGroupId(data?.group?.id);
        }
    }, [GroupsData]);

    const { data: trackData, loading: trackLoading, error: trackError } = useQuery(GET_USER_PROGRAM_TRACKS, {
        variables: { trackId: Data?.id, userId: loggedInUserId },
        fetchPolicy: "network-only",
    });

    React.useEffect(() => {
        if (trackData) {
            const alreadyEnroll = trackData?.userTracks?.nodes?.find(
                (item: any) => item?.userId === loggedInUserId
            );
            if (alreadyEnroll) {
                setDisabledMe(false);
                setAlreadyEnrolled(true);
            } else {
                setDisabledMe(false);
                setAlreadyEnrolled(false);
            }
        }
    }, [trackData]);

    const handleGetStarted = async () => {
        setLoading(true);
        setDisabledMe(false);
        analytics.track("onboarding - complete");
        Segment?.cio?.track(loggedInUserId, { name: "onboarding - complete" });
        if (alreadyEnrolled) {
            setLoading(false);
            navigation.navigate("Root");
        } else {
            createUserMembershipFortrack({
                variables: { trackId: Data?.id, userId: loggedInUserId },
                refetchQueries: [GET_PROGRAM_DISCOVERY_TRACKS, GET_PROGRAM_TRACKS],
            })
                .then((response) => {
                    if (groupId) {
                        createGroupMembership({
                            variables: { userId: loggedInUserId, groupId },
                        });
                    }
                    setLoading(false);
                    setDisabledMe(false);
                    analytics.track("program - membership", {
                        $track_name: Data?.localeStrings?.name,
                    });
                    Segment?.cio?.track(loggedInUserId, {
                        name: "program - membership", data: {
                            $track_name: Data?.localeStrings?.name,
                        }
                    });
                    if (hasBranchDeepLinkValue === false && ParamsList?.trackId) {
                        setDeepLinkModal(true);
                        navigation.navigate("ProgramCongrats", {
                            ProgramDetails: true,
                            data: Data,
                        });
                    } else {
                        setDeepLinkModal(false);
                        navigation.navigate("ProgramCongrats", { data: Data });
                    }
                })
                .catch((error) => {
                    setLoading(false);
                    setDisabledMe(false);
                });
        }
        NotificationPermision();
    };

    const NotificationPermision = async () => {
        let permission:any;
        let token:any;
        try{
            permission = await Notifications.requestPermissionsAsync();
            token = (await Notifications.getDevicePushTokenAsync()).data;
        }catch(error){
            //There is nothing to do for this case till now
        }
        if (permission?.status === "granted") {
            analytics.people_set({ $notifcations_preferences: "yes" });
            analytics.track("notifications preferences", {
                "notifcations settings": "yes",
            });
            Segment?.cio?.track(loggedInUserId, {
                name: "notifications preferences", data: {
                    "notifcations settings": "yes",
                }
            });
            Segment?.cio?.identify(loggedInUserId, {
                "notifcations settings": "yes",
                push_token: token || '',
                email:loggedInUserEmail,
            });
            Segment?.cio?.identify(loggedInUserId, {
                "notifcations settings": "yes",
                push_token: token || '',
                email:loggedInUserEmail,
            });
            let platform:any = Platform.OS;
            Segment?.cio?.addDevice(loggedInUserId, token, platform, { primary: true });
        } else if (permission?.status === "denied") {
            analytics.people_set({ $notifcations_preferences: "no" });
            analytics.track("notifications preferences", {
                "notifcations settings": "no",
            });
            Segment?.cio?.track(loggedInUserId, {
                name: "notifications preferences", data: {
                    "notifcations settings": "no",
                }
                });
            Segment?.cio?.identify(loggedInUserId, {
                "notifcations settings": "no",
                push_token: token || '',
                email:loggedInUserEmail,
            });
            Segment?.cio?.addDevice(loggedInUserId, token, "ios", { primary: true });
        }
    };

    useEffect(() => {
        analytics.track("splash screen");
        Segment?.cio?.track(loggedInUserId, { name: "splash screen" });
    }, []);

    const handleBack = () => {
        navigation.pop();
    };
    const windowWidth = Dimensions.get('window').width;
    return (
        <View style={styles.previewMain}>
            <ScrollView style={styles.previewScroll} showsVerticalScrollIndicator={false} bounces={false}>
                {
                    windowWidth < 380 ? (
                        <>
                            {
                                Data?.localeStrings?.name?.length >= 21 ? (
                                    <ProgressImage
                                        renderIndicator={() => (
                                            <ActivityIndicator color={Colors.boldGreenGround} style={{ marginTop: 180 }} />
                                        )}
                                        style={styles.trackImageOne}
                                        source={{ uri: Data?.photo?.url }}
                                    />
                                ) : (
                                    <ProgressImage
                                        renderIndicator={() => (
                                            <ActivityIndicator color={Colors.boldGreenGround} style={{ marginTop: 180 }} />
                                        )}
                                        style={styles.trackImage}
                                        source={{ uri: Data?.photo?.url }}
                                    />
                                )
                            }
                        </>
                    ) : (
                        <>
                            {
                                Data?.localeStrings?.name?.length > 23 ? (
                                    <ProgressImage
                                        renderIndicator={() => (
                                            <ActivityIndicator color={Colors.boldGreenGround} style={{ marginTop: 180 }} />
                                        )}
                                        style={styles.trackImageOne}
                                        source={{ uri: Data?.photo?.url }}
                                    />
                                ) : (
                                    <ProgressImage
                                        renderIndicator={() => (
                                            <ActivityIndicator color={Colors.boldGreenGround} style={{ marginTop: 180 }} />
                                        )}
                                        style={styles.trackImage}
                                        source={{ uri: Data?.photo?.url }}
                                    />
                                )
                            }</>
                    )
                }
                {
                    windowWidth < 380 ? (
                        <>
                            {
                                Data?.localeStrings?.name?.length >= 21 ? (
                                    <Image
                                        source={require('../../assets/images/previewBackground.png')}
                                        style={styles.previewHeaderImageOne}
                                    />
                                ) : (
                                    <Image
                                        source={require('../../assets/images/previewBackground.png')}
                                        style={styles.previewHeaderImage}
                                    />
                                )
                            }
                        </>
                    ) : (
                        <>
                            {
                                Data?.localeStrings?.name?.length > 23 ? (
                                    <Image
                                        source={require('../../assets/images/previewBackground.png')}
                                        style={styles.previewHeaderImageOne}
                                    />
                                ) : (
                                    <Image
                                        source={require('../../assets/images/previewBackground.png')}
                                        style={styles.previewHeaderImage}
                                    />
                                )
                            }
                        </>
                    )
                }
                <Image
                    source={require('../../assets/images/previewBackground.png')}
                    style={styles.previewHeaderImage}
                />
                <View style={{ position: 'absolute', top: 0 }}>
                    <TouchableOpacity style={styles.previewBackButton} onPress={handleBack}>
                        <BackWhite width={24} />
                    </TouchableOpacity>
                    {
                        windowWidth < 380 ? (
                            <>
                                {
                                    Data?.localeStrings?.name?.length >= 21 ? (
                                        <Text style={styles.trackTitleText} numberOfLines={2}>
                                            {Data?.localeStrings?.name}
                                        </Text>
                                    ) : (
                                        <Text style={styles.trackTitleText} numberOfLines={1}>
                                            {Data?.localeStrings?.name}
                                        </Text>
                                    )
                                }
                            </>
                        ) : (
                            <>
                                {
                                    Data?.localeStrings?.name?.length > 23 ? (
                                        <Text style={styles.trackTitleText} numberOfLines={2}>
                                            {Data?.localeStrings?.name}
                                        </Text>
                                    ) : (
                                        <Text style={styles.trackTitleText} numberOfLines={1}>
                                            {Data?.localeStrings?.name}
                                        </Text>
                                    )
                                }
                            </>
                        )
                    }
                    <Text style={styles.partnerTitleText}>
                        {"IN PARTNERSHIP WITH"}
                    </Text>
                    <View style={{ marginTop: 52 }}>
                        <TrackPatners
                            labelStyle={[
                                { color: Colors.boldBlue, textTransform: "capitalize" },
                                Typography.memberText,
                            ]}
                            containerStyle={{ marginRight: 23 }}
                            imageStyle={{ marginRight: 23 }}
                            completors={
                                Data?.partnerTrue?.nodes?.map(
                                    (a: any) => a.user
                                ) || []
                            }
                            members
                            totalCount={
                                Data?.userTracks?.totalCount ??
                                "undefined"
                            }
                        />
                    </View>
                </View>
                <View style={{ marginTop: 41 }}>
                    <Markdown style={mdStyles}>
                        {Data?.localeStrings?.richDescription ?? "undefined"}
                    </Markdown>
                </View>
                {!loading ? (
                    <Button
                        style={styles.previewBtn}
                        disabled={disabledMe}
                        labelStyle={{ color: Colors.primaryGround900 }}
                        label={`${choose ? choose : 'CHOOSE'} ${Data?.localeStrings?.name}`}
                        onPress={handleGetStarted}
                    />
                ) : (
                    <ActivityIndicator style={styles.previewBtn} color={Colors.warmNaturalType} size="small" />
                )}
            </ScrollView >
        </View >
    )
}
export default PathPreviewScreen;