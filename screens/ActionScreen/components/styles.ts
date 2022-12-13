import { StyleSheet } from "react-native";
import Colors from "constants/Colors";
import Typography from "constants/Typography";

export const styles = StyleSheet.create({
    verifiedModalImage: {
        height: 300,
        position:'absolute',
        width:'100%',
        backgroundColor: Colors.warmNeutralGround,
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15
    },
    rejectedModalImage: {
        height: 500,
        width: '100%'
    },
    verifiedModalRowView: {
        marginHorizontal: 26,
        flexDirection: 'row',
        marginTop: 20,
    },
    verifiedModalText: {
        marginLeft: 9,
        marginRight: 13,
        ...Typography.SubHeader1,
        color: Colors.warmNaturalType
    },
    verifiedModalBtn: {
        backgroundColor: Colors.lightGreen,
        width: '60%',
        alignSelf: 'center',
        marginTop: 18
    },
    verifiedModalRowSubView: {
        flexDirection: 'row',
        marginTop: 40,
        alignSelf: 'center',
    },
    underLineStyle: {
        backgroundColor:Colors.black, 
        height:1, 
        width: 120, 
        alignSelf:'center'
    },
    verifiedDoitBtn: {
        color: Colors.primaryGround900,
        ...Typography.loadMoreButton,
        marginRight: 16
    },
    doItModalView: {
        position:'absolute',
        width:'100%',
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
        backgroundColor: Colors.warmNeutralGround
    },
    doItCrossBtn: {
        marginTop: 16,
        marginRight: 16,
        alignSelf: 'flex-end'
    },
    doItTitle: {
        color: Colors.warmNaturalType,
        ...Typography.Bodybold,
        marginLeft: 23,
        marginRight: 36,
        marginTop: 8
    },
    rejectedModalMessage: {
        ...Typography.hyperLinkSmall,
        color: Colors.primaryGround900
    },
    rejectedLocalLeaderMessage: {
        ...Typography.hyperLinkSmall,
        marginTop:25,
        color: Colors.primaryGround900
    }
})

export const mdStyles = StyleSheet.create({
    heading1: {
      ...Typography.HeadingSmall,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
      color: Colors.mainlyGreen,
    },
    heading2: {
      ...Typography.HeadingSmall,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
      color: Colors.mainlyGreen,
    },
    heading3: {
      ...Typography.HeadingSmall,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
      color: Colors.mainlyGreen,
    },
    list_item: {
      color: 'black',
      paddingVertical: 10
    },
    bullet_list: {
      marginVertical: 10
    },
    body: {
      ...Typography.Bodyregular,
      color: Colors.mainlyGreen,
      marginBottom: 0, // DO NOT CHANGE THIS, it breaks the design
    },
  });