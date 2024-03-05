import React from "react";
import { View, Text } from "react-native";
import CompostMemberAvatars from "components/CompostMemberAvatars"; // Adjust import path as per your project structure
import Typography from "constants/Typography";// Adjust import path as per your project structure
import Colors from "constants/Colors";
import {styles} from '../../HomeScreen/styles'

interface WeeklyLoggedTextProps {
  filteredData?: any[];
  compostCount?: number | null | undefined; 
  Description?: string;
}

const WeeklyLoggedText: React.FC<WeeklyLoggedTextProps> = ({
  filteredData,
  compostCount,
  Description,
}) => {
  return (
    <View style={styles.weeklyLoggedText}>
      <CompostMemberAvatars
        members={filteredData}
        totalMembers={compostCount}
        imageSize={24}
        imageRadius={30}
        descriptionStyle={[
          Typography.Beta_terms_condition,
          {
            color: Colors?.primaryGround900,
            opacity: 0.6,
          },
        ]}
      />
      <Text style={styles.component_text}>
        {Description}
      </Text>
    </View>
  );
};

export default WeeklyLoggedText;
