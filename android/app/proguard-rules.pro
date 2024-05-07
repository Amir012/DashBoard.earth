# Add project specific ProGuard rules here.
# By default, the flags in this file are appended to flags specified
# in /usr/local/Cellar/android-sdk/24.3.3/tools/proguard/proguard-android.txt
# You can edit the include path and order by changing the proguardFiles
# directive in build.gradle.
#
# For more details, see
#   http://developer.android.com/guide/developing/tools/proguard.html

# react-native-reanimated
-keep class com.dbe.dashboardearth.v2.stage.debug.BuildConfig { *; }
-keep class com.dbe.dashboardearth.v2.stage.BuildConfig { *; }
-keep class com.swmansion.reanimated.** { *; }
-keep class com.facebook.react.turbomodule.** { *; }
-keep class com.dbe.dashboardearth.v2.BuildConfig { *; }
-keep class io.customer.base.extenstions.DateExtensionsKt { *; }

# Add any project specific keep options here:
