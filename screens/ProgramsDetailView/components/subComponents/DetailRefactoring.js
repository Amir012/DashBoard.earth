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
        const currentDate =  moment(new Date()).startOf("day");
        const endDateEvent = moment(item?.action?.endDate, "MM/DD/YYYY");
        if (currentDate.isSameOrBefore(endDateEvent)) {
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

