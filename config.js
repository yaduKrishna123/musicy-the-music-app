/*
 * ============================================================
 *  MUSICY WEBSITE CONFIGURATION — edit values here only.
 * ============================================================
 *  Leave a value as "" to hide it (or show a "not published yet" note).
 */
window.MUSICY_CONFIG = {
  appName: "Musicy",

  // Direct link to the APK file (must be the .apk itself, not a repo/page URL).
  apkUrl: "https://pub-2966b2ba6e43469ca1a816b595ffd6e9.r2.dev/Builds/musicy.apk",

  // Shown on the download card. Update these whenever you upload a new APK.
  versionName: "1.0",          // from app/build.gradle.kts (versionName)
  apkSize: "178 MB",           // Content-Length of the hosted APK, checked 6 Dec 2026
  minAndroid: "Android 7.0+",  // minSdk = 24

  // Fill in once the GitHub Pages privacy site is live (see deployment.md §16).
  privacyUrl: "",              // e.g. "https://<user>.github.io/musicy-privacy/"
  termsUrl: "",                // e.g. "https://<user>.github.io/musicy-privacy/terms/"
  contactEmail: ""             // e.g. "you@example.com"
};
