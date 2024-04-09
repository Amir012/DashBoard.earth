import React from "react";
import { View, Text } from "react-native";
import CompostMemberAvatars from "components/CompostMemberAvatars"; // Adjust import path as per your project structure
import Typography from "constants/Typography";// Adjust import path as per your project structure
import Colors from "constants/Colors";
import {styles} from '../../HomeScreen/styles'
import useScreenHeight from "components/UserscreenHeight";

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
  const isScreenHeightLessThan700 = useScreenHeight();
  const value=isScreenHeightLessThan700?28:32
  return (
    <View style={styles.weeklyLoggedText}>
      <CompostMemberAvatars
        members={filteredData}
        totalMembers={compostCount}
        imageSize={value}
        imageRadius={value}
        descriptionStyle={[
          Typography.gilorymed_14_line16,
          {
            color: Colors?.primaryGround900,
          },
        ]}
      />
      <Text style={styles.component_text} numberOfLines={1}>
        {Description}
      </Text>
    </View>
  );
};

export default WeeklyLoggedText;
