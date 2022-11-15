import * as Calendar from 'expo-calendar';
import moment from 'moment';
import * as Localization from 'expo-localization';
import * as Linking from 'expo-linking';

export const _askForCalendarPermissions = async (multiStepData, calendarData, steps, data,analytics,Segment, loggedInUserId, completeUserAction) => {
    let check = false;
    const { status } = await Calendar.requestCalendarPermissionsAsync();
    if (status === 'granted') {
      await Calendar.getCalendarsAsync(Calendar.EntityTypes.EVENT);
      check = true;
      synchronizeCalendar(multiStepData, calendarData, steps, data, completeUserAction,analytics,Segment, loggedInUserId);
    }
    if (status === 'denied') {
      Alert.alert(
        'Calender Disabled',
        'add to calender is disabled,To add the calender please enable the add to calender',
        [{ text: 'Go to settings', onPress: () => Linking.openSettings() }]
      );
    }
    return check;
  };

 export const synchronizeCalendar = async (multiStepData, calendarData, steps, data, completeUserAction,analytics,Segment, loggedInUserId) => {
    const calendarId = await createNewCalendar();
    try {
      await addEventsToCalendar(calendarId, multiStepData, calendarData, steps, data, completeUserAction);
      analytics.track('action item - add to calendar', {
        title: data?.action?.localeStrings?.title,
      });
      Segment?.cio?.track(loggedInUserId,{name:'action item - add to calendar', data:{
        title: data?.action?.localeStrings?.title,
      }});
    } catch (e) {}
  };

 export const addEventsToCalendar = async (calendarId, multiStepData, calendarData, steps, data, completeUserAction) => {
    let title;
    let discoveryDescription;
    let endDate;
    let calendar;
    let startDate;
    if (multiStepData) {
      title = data?.action?.title || multiStepData?.callToAction;
      discoveryDescription = multiStepData?.richDescription || '';
      startDate = multiStepData?.startDate || new Date();
      endDate = multiStepData?.endDate || new Date();
      completeUserAction(multiStepData, data);
    } else {
      calendar = calendarData?.actions?.nodes?.map((a) => a.actionItems.nodes);
      calendar[0]?.filter((b) => {
        if (b.itemType.slug === 'calendar') {
          calendar = b;
        }
      });
      title = calendarData?.actions?.nodes?.map((a) => a?.title);
      discoveryDescription = calendar?.richDescription || '';
      startDate = calendar?.startDate || new Date();
      endDate = calendar?.endDate || new Date();
      title = title[0];
      steps?.map((step) => {
        if (step?.itemType?.name.trim() === 'Add To Calendar') {
          completeUserAction(step, data);
        }
      });
    }
    const event = {
      title: title,
      notes: discoveryDescription,
      startDate: moment(startDate).add(0, 'm').toDate(),
      endDate: moment(endDate).add(5, 'm').toDate(),
      timeZone: Localization.timezone,
    };
    try {
      const createEventAsyncResNew = await Calendar.createEventAsync(calendarId?.toString(), event);
      alert('New Task added to your Local Calender with title of ' + event.title);
      setTimeout(() => {
        if (Platform.OS === 'ios') {
          const referenceDate = moment.utc('2001-01-01');
          const secondsSinceRefDate = moment(startDate).add(0, 'm').unix() - referenceDate.unix();
          Linking.openURL('calshow:' + secondsSinceRefDate);
        } else if (Platform.OS === 'android') {
          const msSinceEpoch = moment(startDate).add(0, 'm').toDate().valueOf();
          Linking.openURL('content://com.android.calendar/time/' + msSinceEpoch);
        }
      }, 2000);
      return createEventAsyncResNew;
    } catch (error) {}
  };

 export const createNewCalendar = async () => {
    const defaultCalendarSource =
      Platform.OS === 'ios'
        ? await Calendar.getDefaultCalendarAsync(Calendar.EntityTypes.EVENT)
        : { isLocalAccount: true, name: 'Google Calendar' };
    const newCalendar = {
      title: 'Personal',
      entityType: Calendar.EntityTypes.EVENT,
      color: '#2196F3',
      sourceId: defaultCalendarSource?.sourceId || undefined,
      source: defaultCalendarSource,
      name: 'internal',
      accessLevel: Calendar.CalendarAccessLevel.OWNER,
      ownerAccount: 'personal',
    };
    let calendarId = null;
    try {
      calendarId = await Calendar.createCalendarAsync(newCalendar);
    } catch (e) {}
    return calendarId;
  };

  export const IsCalenderEnabled = (calendarData) => {
    const nodeArray = calendarData?.actions?.nodes?.map((a) =>
      a?.actionItems?.nodes.map((slugValue) => slugValue?.itemType.slug)
    );
    if (nodeArray) {
      const checkedCalendar = nodeArray[0]?.find((calendar) => calendar === 'calendar');
      return checkedCalendar === 'calendar' ? true : false;
    } else {
      return false;
    }
  };