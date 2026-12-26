# RingGuard

<p align="center">
  <img src="public/logo.webp" alt="RingGuard logo" width="180">
</p>

<p align="center">
  <strong>Protect your sound. Never miss an important call again.</strong>
</p>

RingGuard is an Android volume-management and sound-protection application. It helps users maintain preferred levels for ringtone, notification, alarm, and media audio, create scheduled sound profiles, activate timed modes, review volume changes, and run basic audio diagnostics.

This repository also contains the RingGuard marketing and download website, built with Next.js.

---

## Features

- Real-time protection for ringtone, notification, alarm, and media volume streams
- Custom minimum target levels for each protected stream
- Automatic restoration with Immediate, 5s, 10s, 30s, 60s, or custom delays
- Master protection pause and resume control
- Timed Silent and Vibration modes
- Meeting profiles for work and quiet environments
- Scheduled profiles for morning, workplace, night, and custom routines
- Volume change and automatic recovery activity history
- Speaker channel and frequency testing
- Volume anomaly detection
- DND and system sound-state awareness
- Manufacturer battery and audio troubleshooting guides
- Local JSON backup export and profile import
- Android APK download
- Responsive, SEO-optimized landing page

---

## App Screenshots

<p align="center">
  <img src="public/Dashbord.png" alt="RingGuard dashboard" width="220">
  &nbsp;&nbsp;
  <img src="public/protections.png" alt="RingGuard volume protection" width="220">
  &nbsp;&nbsp;
  <img src="public/Profiles.png" alt="RingGuard smart profiles" width="220">
</p>

<p align="center">
  <img src="public/sounds modes.png" alt="RingGuard timed sound modes" width="220">
  &nbsp;&nbsp;
  <img src="public/Diagnostic.png" alt="RingGuard audio diagnostics" width="220">
  &nbsp;&nbsp;
  <img src="public/Activity.png" alt="RingGuard activity log" width="220">
</p>

<p align="center">
  <img src="public/Setting.png" alt="RingGuard settings" width="220">
</p>

---

## App User Guide

### 1. Dashboard

The Dashboard is the central overview of RingGuard.

- View the current guard status.
- Pause or enable master protection.
- Check ringtone, notification, alarm, and media levels.
- Turn protection on or off for individual streams.
- Review recent volume drops and recovery events.
- Open speaker tests, profiles, and the activity log.

The active mode banner shows when a timed mode or meeting profile is running. Use **Turn Off** to stop it and return control to the normal protection policy.

### 2. Volume Protection

Open **Protection** to configure individual audio streams.

1. Enable protection for the required volume stream.
2. Move the target-level slider to the preferred minimum level.
3. Choose a restoration delay.
4. Wait for an automatic recovery when the volume drops.
5. Use **Restore Now** to apply the target level immediately.

Available restoration delays include:

- Immediate
- 5 seconds
- 10 seconds
- 30 seconds
- 60 seconds
- Custom delay

The app automatically logs successful and failed recovery attempts.

### 3. Timed Modes

Open **Sound Modes** to activate a temporary sound state.

For a timed Silent or Vibration mode:

1. Tap **Start Silent** or **Start Vibrate**.
2. Select 15 minutes, 30 minutes, 1 hour, 2 hours, 4 hours, or Until Off.
3. Allow automatic restoration if enabled.

Meeting profiles include:

- **Standard Meeting**: vibration and DND enabled, alarms retained
- **Quiet Conference**: quiet meeting configuration
- **Vibrate Only**: vibration enabled, audible notifications disabled

RingGuard can respect an intentional Silent or Vibrate state when the protection policy is configured accordingly.

### 4. Smart Profiles

Open **Profiles** to view or manage sound routines.

Built-in profiles include:

- **Default Protection**
- **Morning Rise**
- **Workplace Focus**
- **Night Quiet**

To apply a profile:

1. Review the profile's ringtone, notification, alarm, and media levels.
2. Tap **Apply**.
3. Confirm that the dashboard stream values match the profile.

To create or edit a profile:

1. Choose **Create Custom Sound Profile**.
2. Set volume levels for each stream.
3. Add a start time and end time.
4. Select active days.
5. Enable automatic scheduling if required.
6. Save the profile.

### 5. Diagnostics

Open **Diagnostics** to test or review device sound behavior.

- **Speaker Test**: test the left, right, or stereo output
- **Frequency Test**: test low, medium, and high audio tones
- **Anomaly Detector**: identify abnormal drops or stuck volume states
- **DND Status**: review whether Do Not Disturb is enabled
- **Battery Guide**: open device-specific battery optimization instructions
- **Manufacturer Guides**: find sound and power guidance for supported devices

Use diagnostics to isolate hardware issues, Android configuration problems, or manufacturer restrictions.

### 6. Activity History

Open **Activity** to inspect recorded volume events.

- View total automatic recoveries
- Review guard uptime
- Check the number of guarded streams
- Filter entries by Today, This Week, or All History
- Clear the history from the trash button
- Confirm the clear action before logs are deleted

Each entry can include the stream name, previous level, recovered target level, and timestamp.

### 7. Settings

Open **Settings** to manage engine behavior and device integration.

- Open Android battery optimization settings
- Enable or disable volume restoration alerts
- Enable or disable sound mode change notifications
- Respect intentional Silent or Vibrate states
- Export profiles and settings to a local JSON file
- Import a valid JSON configuration
- Review the RingGuard version and package information

### 8. Navigation

Use the bottom navigation bar to move between:

- Dashboard
- Protection
- Sound Modes
- Profiles
- Diagnostics
- Activity
- Settings

---

## Permissions

RingGuard may request Android permissions needed for supported features, including:

- Volume and sound mode control
- Do Not Disturb access
- Notification access
- Background execution
- Battery optimization exemption
- Local file backup and restore

Permission availability varies by Android version and device manufacturer. RingGuard should only request access for features you choose to use.

---

## Download RingGuard

The Android build is included in the public assets:

- [Download RingGuard APK](public/RingGuard.apk)

When installing for the first time, Android may require confirmation for an unknown app or a local APK install.

---

## Website

The included website presents RingGuard features, screenshots, the user guide, FAQ, privacy information, download actions, and a contact form.

### Local Development

Requirements:

- Node.js 20 or newer
- npm

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

### Production Build

```bash
npm run lint
npm run build
npm start
```

---

## Contact Form

The landing page uses Formspree for feedback submissions.

- Form endpoint: `https://formspree.io/f/xaejabne`
- Package: `@formspree/react`

Submissions are handled through the contact form in `src/app/page.tsx`. To change the destination or delivery settings, update the form configuration in Formspree or replace the form ID.

---

## Project Structure

```text
src/app/
  layout.tsx       Application layout and SEO metadata
  page.tsx         Landing page and interactive components
  globals.css      Global theme and responsive styles
  manifest.ts      Web app manifest
  robots.ts        Search crawler rules
  sitemap.ts       Sitemap configuration

public/
  logo.webp        RingGuard brand logo
  RingGuard.apk    Android download
  Dashbord.png     Dashboard screenshot
  protections.png Protection screenshot
  Profiles.png     Profile screenshot
  sounds modes.png Timed modes screenshot
  Diagnostic.png   Diagnostics screenshot
  Activity.png     Activity screenshot
  Setting.png      Settings screenshot
```

---

## SEO

The website includes:

- Descriptive page title and metadata
- Canonical URL
- Open Graph and Twitter card metadata
- Application structured data
- Browser favicon
- Apple touch icon
- Web app manifest
- Sitemap
- Robots configuration
- Responsive mobile layout

---

## Support

For questions, bugs, or feature suggestions:

1. Open the RingGuard website contact section.
2. Select the relevant subject.
3. Enter a name, email address, and clear description.
4. Submit the feedback form.

Include your Android version and device model when reporting compatibility or hardware issues.

---

## License

This project is licensed under the MIT License.

See [LICENSE](LICENSE) for the full terms.
