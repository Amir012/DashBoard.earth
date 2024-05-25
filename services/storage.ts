import AsyncStorage from "@react-native-async-storage/async-storage";
import { Neighborhood } from "types/userTypes";

export const ACCESS_TOKEN = "access-token";
export const USER_ID = "USER_ID";
export const USER_EMAIL = "USER_EMAIL";
export const USER_SETTING_TIMEZONE = "user-setting-timezone";
export const Comptost_MVP = "COMPOST_MVP_LOGIN";
export const COMPOST_FIRST_LAUNCH = "COMPOST_FIRST_LAUNCH";
export const CLIMATE_INTEREST = "climiate-interest";
const USER_NEIGHBORHOOD = "user-neighborhood";
const NOTIFICATION_PERMISSION = "notification_permission";
export const FIREBASE_VERSION = "firebase_version";
class StorageService {
  async setAccessToken(token: string) {
    await AsyncStorage.setItem(ACCESS_TOKEN, token);
  }

  async getAccessToken() {
    return await AsyncStorage.getItem(ACCESS_TOKEN);
  }

  async setClimateInterest(interest: string) {
    await AsyncStorage.setItem(CLIMATE_INTEREST, interest);
  }

  async getClimateInterest() {
    return await AsyncStorage.getItem(CLIMATE_INTEREST);
  }

  async setUserId(userId: string) {
    await AsyncStorage.setItem(USER_ID, userId);
  }

  async setUserEmail(email: string) {
    await AsyncStorage.setItem(USER_EMAIL, email);
  }

  async getUserId() {
    return await AsyncStorage.getItem(USER_ID);
  }

  async removeAccessToken() {
    await AsyncStorage.removeItem(ACCESS_TOKEN);
  }

  async removeUserId() {
    await AsyncStorage.removeItem(USER_ID);
  }

  async setUserSettingTimezone(timezone: string) {
    await AsyncStorage.setItem(USER_SETTING_TIMEZONE, timezone);
  }

  async getUserSettingTimezone() {
    return await AsyncStorage.getItem(USER_SETTING_TIMEZONE);
  }

  async setCompostMVP(CompostMVP: string) {
    return await AsyncStorage.setItem(Comptost_MVP, CompostMVP);
  }

  async getCompostMVP() {
    return await AsyncStorage.getItem(Comptost_MVP);
  }

  async setCompostFirstLaunch(isFirstLaunch: boolean) {
    await AsyncStorage.setItem(
      COMPOST_FIRST_LAUNCH,
      JSON.stringify(isFirstLaunch)
    );
  }

  async getCompostFirstLaunch() {
    const result = await AsyncStorage.getItem(COMPOST_FIRST_LAUNCH);
    return JSON.parse(result ?? "true");
  }

  async setUserNeighborhood(neighborhood: Neighborhood) {
    await AsyncStorage.setItem(USER_NEIGHBORHOOD, JSON.stringify(neighborhood));
  }

  async getUserNeighborhood(): Promise<Neighborhood> {
    const result = await AsyncStorage.getItem(USER_NEIGHBORHOOD);
    return JSON.parse(result ?? "{}");
  }

  async removeUserNeighborhood() {
    await AsyncStorage.removeItem(USER_NEIGHBORHOOD);
  }

  async getNotificationPermission() {
    return await AsyncStorage.getItem(NOTIFICATION_PERMISSION);
  }

  async setNotificationPermission(permission: string) {
    await AsyncStorage.setItem(NOTIFICATION_PERMISSION, permission);
  }

  async setFirebaseVersion(version: string) {
    await AsyncStorage.setItem(FIREBASE_VERSION, version);
  }

  async getFirebaseVersion() {
    return await AsyncStorage.getItem(FIREBASE_VERSION);
  }

  async getToken() {
    return AsyncStorage.getItem(ACCESS_TOKEN);
  }

  getLanguage() {
    return AsyncStorage.getItem("Language");
  }

  getLocation() {
    return AsyncStorage.getItem("LOCATION");
  }

  async setLanguage(locale: string | null) {
    if (locale === "es") {
      await AsyncStorage.setItem("Language", "es-mx");
    } else {
      await AsyncStorage.setItem("Language", "en-us");
    }
  }

  async getSignUp() {
    return (await AsyncStorage.getItem("SignUp")) === "true";
  }

  async getUserInfo() {
    return await AsyncStorage.getItem("UserInfo");
  }

  async clear() {
    await AsyncStorage.clear();
  }
}

export const storageService = new StorageService();
