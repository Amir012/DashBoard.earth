/* eslint-disable @typescript-eslint/explicit-module-boundary-types */
/* eslint-disable no-underscore-dangle */
import { Platform, Dimensions } from 'react-native';
import Constants from 'expo-constants';
import { Buffer } from 'buffer';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width, height } = Dimensions.get('window');

const MIXPANEL_API_URL = 'https://api.mixpanel.com';
const ASYNC_STORAGE_KEY = 'mixpanel:super:props';
const isIosPlatform = Platform.OS === 'ios';

export class ExpoMixpanelAnalytics {
  ready = false;

  token: string;

  userId?: string | null;

  aliasId?: string | null;

  clientId?: string;

  userAgent?: string | null;

  appName?: string;

  appId?: string;

  appVersion?: string;

  screenSize?: string;

  deviceName?: string;

  platform?: string;

  model?: string;

  osVersion: string | number;

  queue: any[];

  superProps: any = {};

  constructor(token: string) {
    this.ready = false;
    this.queue = [];

    this.token = token;
    this.userId = null;
    this.aliasId = null;
    this.clientId = Constants.deviceId;
    this.osVersion = Platform.Version;
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    this.superProps;

    Constants.getWebViewUserAgentAsync().then((userAgent) => {
      this.userAgent = userAgent;
      this.appName = Constants?.manifest2?.extra?.expoClient?.name;
      this.appId = Constants?.manifest2?.extra?.expoClient?.slug;
      this.appVersion = Constants?.manifest2?.extra?.expoClient?.version;
      this.screenSize = `${width}x${height}`;
      this.deviceName = Constants?.deviceName;
      if (isIosPlatform && Constants?.platform && Constants?.platform?.ios) {
        this.platform = Constants?.platform?.ios?.platform;
      } else {
        this.platform = 'android';
      }

      AsyncStorage.getItem(ASYNC_STORAGE_KEY, (_, result) => {
        if (result) {
          try {
            this.superProps = JSON.parse(result) || {};
          } catch {}
        }

        this.ready = true;
        this.identify(this.clientId);
        this._flush();
      });
    });
  }

  register(props: any) {
    this.superProps = props;
    try {
      AsyncStorage.setItem(ASYNC_STORAGE_KEY, JSON.stringify(props));
    } catch {}
  }

  track(name: string, propsValue?: any) {
    AsyncStorage.getItem('USER_ID', (_, result) => {
      let props = propsValue;
      if (result) {
        if(props){
          Object.assign(props, {distinct_id: result});
          // added distinctId
        }else{
          props = {distinct_id: result ?? ''}
        }
      }
      try {
        this.queue.push({
          name,
          props
        });
        this._flush();
      } catch (e){
      }
    });
  }

  identify(userId?: string) {
    this.userId = userId;
  }

  alias(props?: any) {
    this.queue.push({
      name: '$create_alias',
      props: {
        alias: this.clientId,
        ...props,
      },
    });
    this._flush();
  }

  createAlias() {
  try{

    const options = {
      method: 'POST',
      headers: {authentication:"6d53bc76be380060e3cb2a2d38184f73",  accept: 'application/json', 'content-type': 'application/json'},
      body: JSON.stringify([
        {
          event: '$merge',
          properties: {
            $distinct_ids: ['dcfa189f-11d0-4307-a215-0f7648f322c7', 'dc7fbf00-1b6d-4f87-60ee-f5726382d33f']
          }
        }
      ])
    };
    
    fetch('https://api-eu.mixpanel.com/import?strict=1&project_id=0e580d73c59e60a34506725ffb87c93c', options)
      .then(response => response.json())
      .then(response => console.log(response))
      .catch(err => console.error(err));
  }
  catch(e){
console.log("error",e)
  }
    // this.queue.push({
    //   name: '$create_alias',
    //     properties: {
    //       distinct_id: "dc7fbf00-1b6d-4f87-60ee-f5726382d33f",
    //       alias: "dcfa189f-11d0-4307-a215-0f7648f322c7",
    //       token: "0e580d73c59e60a34506725ffb87c93c"
    //   },
    // });
    // this._flush();
  }

  reset() {
    this.identify(this.clientId);
    try {
      AsyncStorage.setItem(ASYNC_STORAGE_KEY, JSON.stringify({}));
    } catch {}
  }

  people_set(props: any) {
    this._people('set', props);
  }

  people_set_once(props: any) {
    this._people('set_once', props);
  }

  people_unset(props: any) {
    this._people('unset', props);
  }

  people_increment(props: any) {
    this._people('add', props);
  }

  people_append(props: any) {
    this._people('append', props);
  }

  people_union(props: any) {
    this._people('union', props);
  }

  people_delete_user() {
    this._people('delete', '');
  }

  // ===========================================================================================

  _flush() {
    if (this.ready) {
      while (this.queue.length) {
        const event = this.queue.pop();
        // eslint-disable-next-line no-return-assign
        this._pushEvent(event).then(() => (event.sent = true));
      }
    }
  }

  _people(operation: string, props: string) {
    if (this.userId) {
      const data = {
        $token: this.token,
        $distinct_id: this.userId,
      };
      data[`$${operation}`] = props;

      this._pushProfile(data);
    }
  }

  _pushEvent(event: { name: any; props: any }) {
    const data = {
      event: event.name,
      properties: {
        ...(event.props || {}),
        ...this.superProps,
      },
    };
    if (this.userId) {
      data.properties.distinct_id = this.userId;
    }
    data.properties.token = this.token;
    data.properties.user_agent = this.userAgent;
    data.properties.app_name = this.appName;
    data.properties.app_id = this.appId;
    data.properties.app_version = this.appVersion;
    data.properties.screen_size = this.screenSize;
    data.properties.client_id = this.clientId;
    data.properties.device_name = this.deviceName;
    if (this.platform) {
      data.properties.platform = this.platform;
    }
    if (this.model) {
      data.properties.model = this.model;
    }
    if (this.osVersion) {
      data.properties.os_version = this.osVersion;
    }

    // eslint-disable-next-line no-buffer-constructor
    const buffer = new Buffer(JSON.stringify(data)).toString('base64');

    return fetch(`${MIXPANEL_API_URL}/track/?data=${buffer}`);
  }

  // eslint-disable-next-line class-methods-use-this
  _pushProfile(data: string) {
    // eslint-disable-next-line no-buffer-constructor
    data = new Buffer(JSON.stringify(data)).toString('base64');
    return fetch(`${MIXPANEL_API_URL}/engage/?data=${data}`);
  }
}

export default ExpoMixpanelAnalytics;


