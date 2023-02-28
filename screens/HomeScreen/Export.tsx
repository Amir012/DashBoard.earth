
import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, Button } from "react-native";
import { styles } from "./styles";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
    GET_LANGUAGE_VARIABLES,
    GET_OBJECT_TYPES,
    GET_TRACK_TYPES,
    USER_LOCATION_TYPE,
} from "modules/Actions";
import { useLazyQuery, useQuery } from "@apollo/client";
import {
    AVAI,
    export_query,
    GET_GROUPS,
    GET_PROGRAM_TRACKS,
    GET_SINGLE_ACTION_NAME,
    GET_SINGLE_TRACK_NAME,
    GET_USER_LOCATION,
    IS_CURRENT_USER_MEMBER_OF_ANY_GROUP,
} from "modules/Program";
import { useRecoilValue, useSetRecoilState } from "recoil";
import {
    BranchParamsList,
    hasBranchDeepLink,
    LanguageData,
    LocaleLedaerData,
    LocationTypeData,
    LoggedInUserId,
    ObjectTypeData,
    TrackTypeData,
    UserSavedBounds,
    UserSavedLocation,
    ProgramJoin,
    MemberShipSource,
} from "services/state";
import { useSegment } from "hooks/useSegment";
import { analytics } from "services/analytics";
import Colors from "constants/Colors";
import { LanguageTranslation } from "utils/LanguageData";
import { ACCESS_TOKEN } from "services/storage";
import { AccessToken } from "react-native-fbsdk-next";

interface Props {
    navigation: any;
    route: any;
    item:any;
}
const ExportButton: React.FC<Props> = () => {
    // const loggedInUserId = useRecoilValue(LoggedInUserId);
    const { data, error, loading } = useQuery(
        AVAI,
        {
            
            fetchPolicy: "cache-and-network",
        }
    );

    // useEffect(()=>{
    //     // console.log(error,data)

    // },[data,error])

    const onpressdata = () => {
        if (loading) return 'Loading...';
        console.log(loading)
        if (error) return `Error! ${error?.message}`;
        // console.log(error,data)
        console.log(data)
        // console.log(AccessToken)
    }
    return (

        <View >
            <TouchableOpacity onPress={onpressdata}>
                <Text>hello</Text>
            </TouchableOpacity>
        </View>
    );
};
export default ExportButton;

