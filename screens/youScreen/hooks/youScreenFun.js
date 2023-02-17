import Colors from "constants/Colors";
import { countValue } from "screens/ProgramsDetailView/ProgramRefectorFunction";

export const getImpactUnitValue = (item) => {
    let totalImpact = 0;
    item?.actionImpacts?.nodes?.map(({ impact }) => {
      impact?.dataTags?.map((value) => {
        const tag = value.substr(value.length - 1);
        if (tag === '1') {
          totalImpact = item?.countedUnitValue;
        }
      });
    });
    return countValue(totalImpact);
  };
export const getImpactUnitValue1_2 = (item,impactData1_2) => {
    const checkTag = item?.tag?.substr(11, 1);
    let totalImpact = 0;
    impactData1_2?.map((item) => {
      item?.impact?.dataTags?.map((value) => {
        const tag = value.substr(value.length - 1);
        const compareTag = value?.substr(11, 1);
        if (tag === '2' && checkTag === compareTag) {
          if (item?.impact?.impactUnitValue !== null) {
            totalImpact =
              totalImpact +
              parseInt(item?.impact?.impactUnitValue) * item?.totalCount;
          }
        }
      });
    });
    return countValue(totalImpact);
  };
export const getImpactUnitValue1_3 = (item,impactData1_3) => {
    const checkTag = item?.tag?.substr(11, 1);
    let totalImpact = 0;
    impactData1_3?.map((item) => {
      item?.impact?.dataTags?.map((value) => {
        const tag = value.substr(value.length - 1);
        const compareTag = value?.substr(11, 1);
        if (tag === '3' && checkTag === compareTag) {
          if (item?.impact?.impactUnitValue !== null) {
            totalImpact =
              totalImpact +
              parseInt(item?.impact?.impactUnitValue) * item?.totalCount;
          }
        }
      });
    });
    return countValue(totalImpact);
  };
export const getImpactDiscription1_ = (lastStr, item) => {
    const checkTag = item?.tag?.substr(11, 1);
    let discription = '';
    item?.actionImpacts?.nodes?.map(({ impact }) => {
      impact?.dataTags?.map((value) => {
        const tag = value.substr(value.length - 1);
        const compareTag = value?.substr(11, 1);
        if (tag === lastStr && checkTag === compareTag) {
          discription = impact?.description;
        }
      });
    });
    return discription;
  };
export const getImpactDiscription = (item, getDiscripion) => {
    let discription = '';
    item?.actionImpacts?.nodes?.map(({ impact }) => {
      impact?.dataTags?.map((value) => {
        const tag = value.substr(value.length - 4, value.length - 1);
        if (tag === 'text') {
          discription =
            getDiscripion === 'discription'
              ? impact?.description
              : impact?.richDescription;
        }
      });
    });
    return discription;
  };
export const getImpactType = (item) => {
    let impactType = '';
    item?.actionImpacts?.nodes?.map(({ impact }) => {
      impact?.dataTags?.map((value) => {
        const tag = value.substr(value.length - 4, value.length - 1);
        if (tag === 'text') {
          impactType = impact?.impactType;
        }
      });
    });
    return impactType;
  };

export const getIMpactTag1_1List = (item, impactData1_1) => {
    const checkTag = item?.tag?.substr(11, 1);
    let emptyArray = [];
    let array = [];
    impactData1_1?.filter((item) => {
      item?.impact?.dataTags?.map((value) => {
        const tag = value.substr(value.length - 1);
        const compareTag = value?.substr(11, 1);
        if (tag === '1' && checkTag === compareTag) {
          array.push(item);
        }
      });
    });
    array?.map((value)=> {
        if(value?.totalCount > 0){
            let indexExist = emptyArray?.findIndex((exist)=> exist?.id === value?.id);
            let alredayExist = emptyArray?.find((exist)=> exist?.id === value?.id);
            if(indexExist >= 0){
                let impactUnitValue = parseInt(alredayExist?.impactUnitValue) + (parseInt(emptyArray[indexExist]?.impact?.impactUnitValue) * parseInt(value?.totalCount));
                emptyArray[indexExist] = {...value,impactUnitValue};
            }else{
                let impactUnitValue = parseInt(value?.impact?.impactUnitValue) * parseInt(value?.totalCount)
                emptyArray.push({...value, impactUnitValue});
            }
        }
    });
    return emptyArray;
  };
  
export const setMoreInfofunc = (indexValue, item, impactData, analytics, Segment, loggedInUserId) => {
    let imapcts;
    if (item?.actionImpacts?.nodes?.length > 0) {
      imapcts = item?.actionImpacts?.nodes?.find((item) =>
        item?.impact?.dataTags?.find((value) => value === "mixpanel-impact")
      );
    }
    analytics.track('you_impact_more_info_tapped', {
      impact_type: imapcts?.impact?.impactType || "",
    });
    Segment?.cio?.track(loggedInUserId,{name:'you_impact_more_info_tapped', data:{
      impact_type: imapcts?.impact?.impactType || "",
    }});
    if (impactData[indexValue].show === true) {
      impactData[indexValue].show = false;
    } else {
      impactData[indexValue].show = true;
      impactData?.map((datais, index) => {
        if (index !== indexValue) {
          impactData[index].show = false;
        }
      });
    }
    return [...impactData]
  };
export const getColorForThirdIndex = (index) => {
    let ColorIs = Colors.waterGreen;
    let indexIs = index % 3;
    if (indexIs === 0 && index > 0) {
      ColorIs = Colors.lemonGround;
    }
    if (indexIs === 1) {
      ColorIs = Colors.waterGreen;
    }
    if (indexIs === 2 && index > 0) {
      ColorIs = Colors.secondrySkyGround;
    }
    return ColorIs;
  };