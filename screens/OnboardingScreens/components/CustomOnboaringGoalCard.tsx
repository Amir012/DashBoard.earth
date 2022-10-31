import Typography from 'constants/Typography';
import React from 'react';
import { View, Image, Text } from 'react-native';
import { sharedStyles } from '../shared';

interface Props {
    source: any;
    title: string;
    description: string
}
const CustomOnboardingGoalCard: React.FC<Props> = ({ source, title, description }) => {
    return (
        <View style={sharedStyles.goalCard}>
            <Image
                source={source}
                style={sharedStyles.goalIcon}
            />
            <View style={sharedStyles.goalInfoContainer}>
                <Text style={[sharedStyles.goalTitleText, Typography.Label]}>
                    {title}
                </Text>
                <Text style={[sharedStyles.goalDesText, Typography.Label]}>
                    {description}
                </Text>
            </View>
        </View>
    )
}
export default CustomOnboardingGoalCard