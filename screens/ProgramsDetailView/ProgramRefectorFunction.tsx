export const countValue = (item: any) => {
  let value = item?.impactValue ?? item;
  if (value > 999 && value < 999999) {
    value = value / 1000;
    return Math.round(value * 10) / 10 + 'K';
  }
  if (value > 999999) {
    value = value / 1000000;
    return Math.round(value * 10) / 10 + 'M';
  }
  
  return Math.round(value * 10) / 10;
};

export const countValue_Neighborhood = (item: any, isTopCard: boolean = false) => {
  let value = item?.impactValue ?? item;
  if (value > 9999 && value < 999999) {
    value = value / 1000;
    return Math.round(value * 10) / 10 + 'K';
  }
  if (value > 999999) {
    value = value / 1000000;
    return Math.round(value * 10) / 10 + 'M';
  }
  return Math.round(value * 10) / 10;
};

export const ProgramImpact = (impactData: any) => {
  if (impactData?.trackActions?.nodes?.length > 0) {
    var array: any = [];
    var finalArray: any = [];
    var impactArray: any = [];
    let totalCount1 = 0,
      totalCount2 = 0,
      totalCount3 = 0;
    impactData?.trackActions?.nodes?.map(({ action }) => {
      if (action?.impactsByActionImpactActionIdAndImpactId?.nodes?.length > 0) {
        action?.impactsByActionImpactActionIdAndImpactId?.nodes?.map((item: any) => {
          if (item?.dataTags) {
            item?.dataTags?.map((value: any) => {
              if (
                value === 'program-impact-1' ||
                value === 'program-impact-3' ||
                value === 'program-impact-2'
              ) {
                const totalCount = item?.impactUnitValue * action?.userActions?.totalCount;
                if (value === 'program-impact-1') {
                  totalCount1 = totalCount1 + totalCount;
                }
                if (value === 'program-impact-2') {
                  totalCount2 = totalCount2 + totalCount;
                }
                if (value === 'program-impact-3') {
                  totalCount3 = totalCount3 + totalCount;
                }
                array.push({
                  ...item,
                  dataTags: item?.dataTags,
                  tag: value,
                  impactValue: totalCount,
                });
              }
            });
          }
        });
      }
    });
    array?.map((item: any) => {
      item?.dataTags?.map((value: any) => {
        if (item?.tag === 'program-impact-1' && value === 'program-impact-display') {
          finalArray.push({
            ...item,
            dataTags: item?.dataTags,
            tag: item?.tag,
            impactValue: totalCount1,
          });
        }
        if (item?.tag === 'program-impact-2' && value === 'program-impact-display') {
          finalArray.push({
            ...item,
            dataTags: item?.dataTags,
            tag: item?.tag,
            impactValue: totalCount2,
          });
        }
        if (item?.tag === 'program-impact-3' && value === 'program-impact-display') {
          finalArray.push({
            ...item,
            dataTags: item?.dataTags,
            tag: item?.tag,
            impactValue: totalCount3,
          });
        }
      });
    });
    let impact1 = finalArray?.find((item: any) => item.tag === 'program-impact-1');
    let impact2 = finalArray?.find((item: any) => item.tag === 'program-impact-2');
    let impact3 = finalArray?.find((item: any) => item.tag === 'program-impact-3');
    if (impact1) {
      impactArray.push(impact1);
    }
    if (impact2) {
      impactArray.push(impact2);
    }
    if (impact3) {
      impactArray.push(impact3);
    }
    return impactArray;
  }
};
