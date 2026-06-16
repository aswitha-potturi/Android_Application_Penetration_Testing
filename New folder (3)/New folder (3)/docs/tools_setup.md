# Tools Setup Guide

This guide provides instructions on how to set up the necessary tools for Android Application Penetration Testing.

## 1. Java Development Kit (JDK)
Required for running many tools like JADX and Apktool.
- **Download:** [Oracle JDK](https://www.oracle.com/java/technologies/downloads/) or [OpenJDK](https://adoptium.net/)
- **Installation:** Follow the installer instructions and ensure `JAVA_HOME` is added to your environment variables.

## 2. Android Studio & SDK
Used for emulation (Android Virtual Devices - AVDs) and accessing tools like `adb`.
- **Download:** [Android Studio](https://developer.android.com/studio)
- **Installation:** Install and use the SDK Manager to download the latest SDK platform-tools.
- **Path:** Add the `platform-tools` directory (containing `adb`) to your system PATH.

## 3. Apktool
A tool for reverse engineering 3rd party, closed, binary Android apps.
- **Download & Install:** Follow the [official installation guide](https://ibotpeaches.github.io/Apktool/install/).
- Ensure the `apktool` command is available in your terminal.

## 4. JADX
Dex to Java decompiler for producing Java source code from Android Dex and Apk files.
- **Download:** [JADX Releases](https://github.com/skylot/jadx/releases)
- **Installation:** Download the ZIP, extract it, and use `jadx-gui` for a visual interface or `jadx` for command-line use.

## 5. Burp Suite Community/Professional
Used for intercepting and modifying HTTP/S traffic.
- **Download:** [Burp Suite](https://portswigger.net/burp)
- **Setup:** You will need to install the Burp CA certificate on your Android emulator/device to intercept HTTPS traffic.

## 6. Frida
Dynamic instrumentation toolkit.
- **Install Frida CLI:** `pip install frida-tools`
- **Frida Server:** Download the appropriate `frida-server` binary for your emulator's architecture (e.g., x86 or arm64) from the [Frida Releases](https://github.com/frida/frida/releases) page.
- **Setup Server:** Push it to the device using `adb`, make it executable, and run it as root.
  ```bash
  adb push frida-server /data/local/tmp/
  adb shell "chmod 755 /data/local/tmp/frida-server"
  adb shell "/data/local/tmp/frida-server &"
  ```

## 7. MobSF (Mobile Security Framework)
Automated mobile application pen-testing framework.
- **Docker (Recommended):**
  ```bash
  docker pull opensecurity/mobile-security-framework-mobsf
  docker run -it --rm -p 8000:8000 opensecurity/mobile-security-framework-mobsf:latest
  ```
- Access the web interface at `http://localhost:8000`.
