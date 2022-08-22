import AsyncStorage from '@react-native-async-storage/async-storage';

class Storage {
  prefix: string;

  /**
   * @param _prefix
   */
  constructor(_prefix: string) {
    this.prefix = _prefix;
  }

  /**
   * @param key
   * @param value
   * @returns {Promise<boolean>}
   */
  async set(key: string, value: any) {
    try {
      await AsyncStorage.setItem(this.prefix + key, JSON.stringify(value));
      return true;
    } catch (error) {
      return false;
    }
  }

  /**
   * @param key
   * @param defaultValue
   * @returns {Promise<any>}
   */
  async get(key: string, defaultValue: any) {
    try {
      const data = await AsyncStorage.getItem(this.prefix + key);
      if (data) {
        return JSON.parse(data);
      }
      return defaultValue;
    } catch (error) {
      return defaultValue;
    }
  }

  async del(key: string) {
    return AsyncStorage.removeItem(this.prefix + key);
  }
}

const storage = new Storage('dashboardearth_');

export default storage;
