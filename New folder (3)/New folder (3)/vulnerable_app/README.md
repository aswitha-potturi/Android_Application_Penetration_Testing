# VulnerableApp (Target for Pentesting)

This is a deliberately vulnerable Android application designed to serve as a target for your Penetration Testing portfolio project.

## How to Build

If you have Android Studio or Gradle installed, you can build the APK by navigating to this directory and running:

```bash
./gradlew assembleDebug
```

You can then find the built APK in `app/build/outputs/apk/debug/app-debug.apk` and move it to your `target_apks/` directory.

## Known Vulnerabilities Included

This application contains several flaws commonly found in real-world Android apps, mapping to the OWASP Mobile Top 10:

1. **M1: Improper Platform Usage / M2: Insecure Data Storage**
   - After a successful login, the application saves a fake JWT session token and the username in plain text inside `SharedPreferences` (`user_secrets.xml`).

2. **M7: Client Code Quality / M9: Reverse Engineering**
   - `Constants.java` contains hardcoded AWS Access Keys and Secret Keys.
   - `Constants.java` contains hardcoded admin login credentials (`admin` / `supersecretpassword123`).
   - `strings.xml` contains a hardcoded Google Maps API key.

3. **M1: Improper Platform Usage (Permissions & Intents)**
   - The `AndroidManifest.xml` requests excessive permissions (Location, Storage) that are not needed by the app.
   - The app allows cleartext HTTP traffic (`android:usesCleartextTraffic="true"`).

4. **Insecure Logging**
   - The application logs the username and password in plain text to the Android Logcat system upon a successful login attempt.

Use the `apk_analyzer.py` script or tools like **JADX**, **MobSF**, and **Apktool** to discover these vulnerabilities as proof of concept for your portfolio!
