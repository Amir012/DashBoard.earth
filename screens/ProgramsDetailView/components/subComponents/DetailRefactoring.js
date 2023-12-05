import { useSegment } from 'hooks/useSegment';
import moment from 'moment';
import { analytics } from 'services/analytics';

export const getTrackList = (OrgListValue) => {
  let array = [];
  let count = 0;
  let indexValue = 0;
  OrgListValue.filter((item) => {
    if (item?.action?.dataTags?.length > 0) {
      const itemValue = item?.action?.dataTags?.find((dataTag) => dataTag === 'event-action');
      if (itemValue) {
        const currentDate = moment(new Date()).format('YYYY/MM/DD');
        const endDateEvent = moment(item?.action?.endDate, "MM/DD/YYYY").format('YYYY/MM/DD');
        if (currentDate <= endDateEvent) {
          array.push({ ...item, tag: 'Event' });
        }
      }
    }
  });
  OrgListValue.filter((item) => {
    const { tags } = item;
    if (tags && tags.includes('ref-project')) {
    } else {
      if (item?.action) {
        const exist = array.find((data) => data?.action?.id === item?.action?.id);
        if (!exist) {
          // const currentDate = moment().format('YYYY/MM/DD');
          // const endDateEvent = moment(item?.action?.endDate).format('YYYY/MM/DD');
          // if (currentDate <= endDateEvent) {
          //   array.push(item)
          // }
          array.push(item);
        }
      }
    }
  });
  array.filter((item, index) => {
    if (count === 0) {
      let indexNo = 0;
      if(item?.action?.userActions?.nodes?.length > 1 && item?.action?.userActions?.nodes[0]?.complete === false && item?.action?.userActions?.nodes[0]?.actionStarted === null){
        indexNo = 1
      }
      if (!item?.action?.userActions?.nodes[indexNo]?.complete) {
        if (item?.action?.userActions?.nodes[indexNo]?.actionStarted) indexValue = index;
        else indexValue = index;
        count++;
      }
    }
  });

  let data = {
    arrayValue: [...array],
    index: indexValue,
    loading: false,
  };
  return data;
};

export const CallDeepLinkAnalytic = (memberData, loggedInUserId) => {
  const selectedData = memberData?.user?.membershipsByActorId?.nodes.map(
    (item) => item?.entity?.displayName
  );
  const {Segment} = useSegment();
  if (selectedData) {
    analytics.track('org membership added:', selectedData);
    Segment?.cio?.track(loggedInUserId,{name:'org membership added:', selectedData});
    analytics.getPeople().union('org_memberships',[selectedData]);
  }
};

export const getResidentLocaleLeaderData = (localeLeaderData, data, loggedInUserId) => {
    let array = [];
    if (localeLeaderData) {
      const isLeaderData =
        localeLeaderData?.tracks?.nodes[0]?.groupsByTrackGroupTrackIdAndGroupId?.nodes?.find(
          (item) => item?.groupMembershipsByEntityId?.nodes?.length > 0
        );
      if (isLeaderData) {
        array.push(isLeaderData?.groupMembershipsByEntityId);
      } else if (
        data?.track?.groupsByTrackGroupTrackIdAndGroupId?.nodes?.length > 0 &&
        data?.track?.groupsByTrackGroupTrackIdAndGroupId?.nodes[0]?.groupMembershipsByEntityId?.nodes
          ?.length > 0
      ) {
        array.push(
          data?.track?.groupsByTrackGroupTrackIdAndGroupId?.nodes[0]?.groupMembershipsByEntityId
        );
      }
    }
    let localeData = {
      localeLeaderArray: array,
    };
    return localeData;
  };
  

export const getLocaleLeaderData = (localeLeaderData, data, loggedInUserId) => {
  let array = [];
  if (localeLeaderData) {
      localeLeaderData?.tracks?.nodes[0]?.groupsByTrackGroupTrackIdAndGroupId?.nodes?.find(
        (item) => item?.groupMembershipsByEntityId?.nodes?.find((value)=> 
        {
          if(value?.actor?.id === loggedInUserId){
            array.push({...value,groupName: item?.name});
          }
        })
      );
  }
  let localeData = {
    localeLeaderArray: array,
  };
  return localeData;
};

export const getIsLeader = (currentuserlocalLeaderData) => {
  let isLeader = false;
  if (currentuserlocalLeaderData) {
    currentuserlocalLeaderData.tracks.nodes.map(({ groupsByTrackGroupTrackIdAndGroupId }) => {
      if (groupsByTrackGroupTrackIdAndGroupId.nodes.length > 0) {
        groupsByTrackGroupTrackIdAndGroupId?.nodes?.map((item) => {
          if (item?.groupMembershipsByEntityId?.nodes?.length > 0) {
            isLeader = true;
          }
        });
      }
    });
  }
  return isLeader;
};
