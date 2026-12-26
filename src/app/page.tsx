"use client";

import Image from "next/image";
import { useForm, ValidationError } from "@formspree/react";
import { useState } from "react";

type IconName = "shield"|"download"|"menu"|"x"|"check"|"bell"|"volume"|"clock"|"history"|"phone"|"bluetooth"|"headphones"|"test"|"bug"|"moon"|"widget"|"settings"|"users"|"battery"|"backup"|"lock"|"arrow"|"mail"|"alert";

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    shield:<><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></>,
    download:<><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></>,
    menu:<><path d="M4 7h16M4 12h16M4 17h16"/></>,
    x:<><path d="M18 6 6 18M6 6l12 12"/></>,
    check:<path d="m5 12 4 4L19 6"/>,
    bell:<><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></>,
    volume:<><path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18 5a9 9 0 0 1 0 14"/></>,
    clock:<><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    history:<><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/></>,
    phone:<><path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-4-1-2 2a13 13 0 0 1-8-8l2-2-1-4Z"/></>,
    bluetooth:<><path d="m7 7 10 10-5 4V3l5 4L7 17"/></>,
    headphones:<><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><path d="M4 14h3v6H5a1 1 0 0 1-1-1v-5ZM20 14h-3v6h2a1 1 0 0 0 1-1v-5Z"/></>,
    test:<><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/><path d="M8 15h8"/></>,
    bug:<><path d="M8 7h8v8a4 4 0 0 1-8 0V7ZM9 3l3 4 3-4M4 12h4M16 12h4M5 8l3 2M19 8l-3 2M5 16l3-2M19 16l-3-2"/></>,
    moon:<path d="M20 15.5A9 9 0 0 1 8.5 4 9 9 0 1 0 20 15.5Z"/>,
    widget:<><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
    settings:<><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l-1.8 1.8a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6h-2.6a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-1.8-1.8A1.7 1.7 0 0 0 8 15a1.7 1.7 0 0 0-1.6-1H6v-2.6h.4A1.7 1.7 0 0 0 8 10.4a1.7 1.7 0 0 0-.3-1.9l1.8-1.8a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 12.4 5h2.6A1.7 1.7 0 0 0 16 6.6a1.7 1.7 0 0 0 1.9-.3l1.8 1.8A1.7 1.7 0 0 0 19.4 10a1.7 1.7 0 0 0 1.6 1h.2V14h-.2A1.7 1.7 0 0 0 19.4 15Z"/></>,
    users:<><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.8M16 3.2a4 4 0 0 1 0 7.6"/></>,
    battery:<><rect x="2" y="7" width="18" height="10" rx="2"/><path d="M22 10v4M6 10v4M10 10v4M14 10v4"/></>,
    backup:<><path d="M12 3v12"/><path d="m8 7 4-4 4 4"/><path d="M5 21h14"/></>,
    lock:<><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></>,
    arrow:<><path d="M5 12h14M13 6l6 6-6 6"/></>,
    mail:<><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    alert:<><path d="M10.3 3.7 2.2 18a2 2 0 0 0 1.7 3h16.2a2 2 0 0 0 1.7-3L13.7 3.7a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/></>,
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

const navLinks = [["Home","home"],["Features","features"],["User Guide","guide"],["Screenshots","screenshots"],["FAQ","faq"],["Contact","contact"]] as const;

const featureData = [
  ["Real-Time Volume Protection Engine","Set minimum target percentages for ringtone, notification, alarm, and media streams. RingGuard restores protected levels after your chosen delay.","shield","Protection"],
  ["Timed Sound & Meeting Modes","Activate Silent, Vibration, or Meeting modes with custom durations and automatic restoration when time expires.","clock","Modes"],
  ["Smart Profiles & Scheduling","Automate sound with scheduled profiles for Morning Rise, Workplace Focus, Night Quiet, and custom routines.","users","Profiles"],
  ["External Hardware & OS Sync","Detect ringer and volume changes made with physical hardware buttons or Android system settings.","phone","Sync"],
  ["Hardware Step Snapping","Align target percentages with your device's exact hardware volume steps for precise, stable protection.","volume","Precision"],
  ["Transparent Activity Audit Log","Review every volume drop and automatic recovery with timestamps, previous levels, and success information.","history","Activity"],
] as const;

const faqs = [
  ["What is RingGuard?","RingGuard is an Android app for protecting, monitoring, scheduling, and restoring ringtone, notification, alarm, and media volumes."],
  ["Which volume streams can I protect?","The app supports ringtone, notification, alarm, and media volume streams."],
  ["Can I set a target level for each stream?","Yes. Each protection can have its own minimum target percentage and restoration delay."],
  ["What happens when a protected volume drops?","RingGuard logs the change and restores the configured target after the selected delay unless Silent or Vibrate mode is intentionally active."],
  ["How do I pause volume protection?","Open the Dashboard and use the Pause Guard control in the Protection Status card. Use Enable Guard to resume protection."],
  ["How do I change a restoration delay?","Open Protection, select the stream, and choose Immediate, 5 seconds, 10 seconds, 30 seconds, 60 seconds, or a custom delay."],
  ["Can I create automatic schedules?","Yes. Smart Profiles can apply morning, night, workplace, and custom volume schedules at chosen times and days."],
  ["What are Meeting Mode profiles?","Meeting Mode offers Standard Meeting, Quiet Conference, and Vibrate Only profiles with optional automatic restoration."],
  ["How do I start a timed Silent or Vibration mode?","Open Sound Modes, choose Start Silent or Start Vibrate, then select a duration from 15 minutes to Until Off."],
  ["How do I test my speakers?","Open Diagnostics and use the left, right, or stereo speaker test controls."],
  ["Does RingGuard have a diagnostics tool?","Yes. It includes speaker channel and frequency tests, system sound and DND checks, and manufacturer troubleshooting guides."],
  ["Can I back up my settings?","Yes. RingGuard can export and import its profiles and preferences through local JSON backup files."],
  ["Does RingGuard respect Silent and Vibrate modes?","Yes. The protection policy can avoid forced volume restoration when the user intentionally enables Silent or Vibrate mode."],
  ["Does RingGuard require Android permissions?","Some features may require volume, DND, notification, or battery-optimization permissions. Device restrictions may affect behavior."],
  ["How can I download RingGuard?","Use the Download APK button to download the available RingGuard Android build."],
  ["How can I report a problem or suggest a feature?","Use the feedback form below. A live submission service must be connected before messages are sent to a support team."],
] as const;

const screenshotData = [
  ["Dashboard","/Dashbord.png","RingGuard live dashboard with guarded stream status, target levels, and master pause control"],
  ["Activity Log","/Activity.png","RingGuard volume activity history with recovery totals, uptime, and timestamped changes"],
  ["Volume Protection","/protections.png","RingGuard protection engine for configuring target levels and automatic restoration delays"],
  ["Smart Profiles","/Profiles.png","RingGuard scheduled profile setup with custom volumes for morning, night, and work"],
  ["Timed Modes","/sounds modes.png","RingGuard silent, vibration, meeting, and automatic restoration mode controls"],
  ["Audio Diagnostics","/Diagnostic.png","RingGuard speaker testing, system sound analysis, and manufacturer troubleshooting tools"],
  ["Settings","/Setting.png","RingGuard preferences for notifications, protection policy, backups, and system information"],
] as const;

export default function Home() {
  const [menuOpen,setMenuOpen]=useState(false);
  const [openFaq,setOpenFaq]=useState<number|null>(0);
  const [formState,handleSubmit]=useForm("xaejabne");
  const downloadUrl="/RingGuard.apk";

  return <>
    <nav className="nav" aria-label="Main navigation"><div className="container nav-inner">
      <a className="brand" href="#home" aria-label="RingGuard home"><span className="brand-mark"><Image src="/logo.webp" alt="" width={64} height={64} priority/></span><span>RingGuard</span></a>
      <div className={`nav-links ${menuOpen?"open":""}`}>{navLinks.map(([label,id])=><a key={id} href={`#${id}`} onClick={()=>setMenuOpen(false)}>{label}</a>)}{downloadUrl?<a className="btn btn-primary" href={downloadUrl} download>Download APK</a>:<a className="btn btn-secondary" href="#download">Coming Soon</a>}</div>
      <button className="menu-button" type="button" aria-label={menuOpen?"Close menu":"Open menu"} aria-expanded={menuOpen} onClick={()=>setMenuOpen(!menuOpen)}><Icon name={menuOpen?"x":"menu"} size={22}/></button>
    </div></nav>

    <main>
      <section className="hero" id="home"><div className="container hero-grid">
        <div className="hero-copy"><span className="eyebrow">v1.0 • Built for Android</span><h1>Protect Your Sound. <span className="gradient-text">Never Miss a Call Again.</span></h1><p>RingGuard is the intelligent volume protection and sound-management engine for Android. Guard your ringtone, notification, and alarm volumes from accidental drops, pocket mutes, and unwanted background changes.</p>
          <div className="hero-actions">{downloadUrl?<a className="btn btn-primary" href={downloadUrl} download><Icon name="download"/>Download APK for Android</a>:<a className="btn btn-secondary" href="#download"><Icon name="download"/>Download: Coming Soon</a>}<a className="btn btn-secondary" href="#features">Explore Features <Icon name="arrow" size={18}/></a></div>
          <div className="trust-list">{["Real-Time Protection","Smart Scheduled Profiles","Local Activity History"].map(item=><span key={item}><i className="check"><Icon name="check" size={11}/></i>{item}</span>)}</div>
        </div>
        <div className="phone-stage" aria-label="RingGuard app dashboard preview"><div className="phone-glow"/><div className="phone"><div className="phone-screen phone-screen-image"><Image src="/Dashbord.png" alt="RingGuard dashboard app screen" width={1080} height={2400} priority sizes="310px"/></div></div></div>
      </div></section>

      <section className="section" id="problem"><div className="container"><div className="section-heading"><span className="eyebrow">The Problem</span><h2>Why Do You Keep <span className="gradient-text">Missing Important Calls?</span></h2><p>Every day, volume levels drop unexpectedly—whether from pocket presses, stray Bluetooth connections, or background app overrides. You miss critical calls, alarms, and notifications when you need them most.</p></div><div className="problem-grid"><div className="problem-list">{["Pocket presses mute important calls.","Bluetooth changes pull volume out of range.","Background apps override sound levels.","Silent mode is left active too long."].map(text=><div className="problem-item" key={text}><span className="problem-icon"><Icon name="alert"/></span><span>{text}</span></div>)}</div><div className="solution-list">{["Real-Time Monitoring","Automatic Volume Recovery","Transparent Protection Status","Hardware-Aware Control"].map((title,i)=><div className="solution-item" key={title}><span className="solution-icon"><Icon name="shield"/></span><div><strong>{title}</strong><p className="muted" style={{margin:"5px 0 0",lineHeight:1.55,fontSize:14}}>{["RingGuard watches protected Android audio channels.","Restore your preferred volume after an unexpected drop.","See active protection, stream levels, and paused states.","Respect physical controls and device-specific volume steps."][i]}</p></div></div>)}</div></div></div></section>

      <section className="section" id="features"><div className="container"><div className="section-heading"><span className="eyebrow">Core Features</span><h2>Complete Control Over <span className="gradient-text">Every Sound Channel.</span></h2><p>Protection, profiles, hardware synchronization, and activity visibility work together in one focused Android experience.</p></div><div className="features-grid">{featureData.map(([title,description,icon,status])=><article className="card feature-card" key={title}><span className="feature-icon"><Icon name={icon as IconName}/></span><h3>{title}</h3><p>{description}</p><span className="status available">{status}</span></article>)}</div></div></section>

      <section className="section" id="guide"><div className="container"><div className="section-heading"><span className="eyebrow">Complete User Guide</span><h2>Master Every RingGuard <span className="gradient-text">Feature.</span></h2><p>Use this navigation guide to find protection controls, schedules, diagnostics, activity history, and data tools.</p></div><div className="guide-grid">{[
        ["01","Dashboard","View active mode, guard status, live stream volumes, recent recoveries, and quick actions. Pause or enable the guard from the Protection Status card."],
        ["02","Protection","Set a target percentage for ringtone, notification, alarm, or media. Choose a restoration delay, or restore a stream manually."],
        ["03","Sound Modes","Start timed Silent or Vibration modes, or activate Standard Meeting, Quiet Conference, and Vibrate Only profiles."],
        ["04","Profiles","Apply Morning Rise, Workplace Focus, Night Quiet, or Default Protection. Create custom profiles with volume levels, schedules, and active days."],
        ["05","Diagnostics","Test stereo channels and frequency tones, scan for volume anomalies, and open device battery or audio troubleshooting guides."],
        ["06","Activity","Review total recoveries, guard uptime, and guarded streams. Filter by today, week, or all history, or clear logs securely."],
        ["07","Settings","Configure background protection, battery access, notification alerts, silent-mode policy, and local JSON backup or restore."],
        ["08","Navigation","Move between Dashboard, Protection, Sound Modes, Profiles, Diagnostics, Activity, and Settings using the bottom navigation bar."]
      ].map(([number,title,text])=><article className="card guide-card" key={title}><span className="step-number">STEP {number}</span><div className="guide-card-line"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

      <section className="section" id="screenshots"><div className="container"><div className="section-heading"><span className="eyebrow">Interactive Dashboard</span><h2>Designed for <span className="gradient-text">Clarity and Control.</span></h2><p>Explore RingGuard&apos;s purpose-built interface for monitoring protected audio channels, scheduling smart profiles, reviewing recovery activity, and resolving sound issues.</p></div><div className="shots">{screenshotData.map(([name,src,alt])=><article className="card shot" key={name}><div className="shot-screen"><Image src={src} alt={alt} width={1080} height={2400} sizes="(max-width: 680px) calc(100vw - 64px), (max-width: 960px) 300px, 280px"/></div><h3>{name}</h3><p className="shot-description">{alt}.</p></article>)}</div></div></section>

      <section className="section"><div className="container benefits-grid"><div className="benefit-visual" aria-label="RingGuard centralized sound control illustration"><div className="orbit"><div className="orbit-core"><Icon name="shield" size={30}/></div></div></div><div><div className="section-heading" style={{marginBottom:28}}><span className="eyebrow">Benefits</span><h2 style={{fontSize:"clamp(34px,4vw,48px)"}}>One App for <span className="gradient-text">Automatic Sound Control.</span></h2></div><div className="benefit-list">{[["Stream-specific protection","Guard the levels that matter for calls, alerts, alarms, and media."],["Automatic restoration","Recover target levels after unexpected changes."],["Scheduled profiles","Move between work, night, morning, and custom routines."],["Complete activity history","See every recovery and volume change in context."],["Built-in diagnostics","Test speakers and check DND or system-sound status."],["Backup-ready settings","Move profiles and preferences through JSON exports."]].map(([title,text])=><div className="benefit-item" key={title}><i className="check"><Icon name="check" size={11}/></i><div><strong>{title}</strong><p>{text}</p></div></div>)}</div></div></div></section>

      <section className="section"><div className="container"><div className="section-heading"><span className="eyebrow">Sound Modes</span><h2>One Tap for Every <span className="gradient-text">Situation.</span></h2></div><div className="mode-grid">{[["Timed Silent","Start silent mode for 15 minutes, 30 minutes, 1 hour, 2 hours, or longer.","moon"],["Timed Vibration","Vibrate for a selected duration and automatically restore sound when it ends.","bell"],["Meeting Profiles","Choose Standard Meeting, Quiet Conference, or Vibrate Only presets.","volume"]].map(([title,text,icon])=><article className="card mode-card" key={title}><div className="mode-icon"><Icon name={icon as IconName} size={26}/></div><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

      <section className="section" id="privacy"><div className="container"><div className="section-heading"><span className="eyebrow">Privacy & Reliability</span><h2>Your Audio Data Stays <span className="gradient-text">On Your Device.</span></h2></div><div className="privacy-grid"><article className="card privacy-card"><h3>Privacy-first operation</h3><p className="muted">RingGuard is designed to operate locally, with secure Room database storage and local preferences. No unnecessary cloud telemetry or data harvesting is required.</p></article><article className="card privacy-card"><h3>Reliable on-device control</h3><ul>{["Works entirely offline","Local profile and settings storage","Transparent permission use","Respect for system sound states"].map(item=><li key={item}><i className="check"><Icon name="check" size={11}/></i>{item}</li>)}</ul></article></div></div></section>

      <section className="section" id="faq"><div className="container"><div className="section-heading" style={{marginInline:"auto",textAlign:"center"}}><span className="eyebrow">FAQ</span><h2>Questions, <span className="gradient-text">Answered.</span></h2></div><div className="faq-list">{faqs.map(([question,answer],index)=><article className="faq-item" key={question}><button className="faq-button" type="button" aria-expanded={openFaq===index} onClick={()=>setOpenFaq(openFaq===index?null:index)}><span>{question}</span><Icon name={openFaq===index?"x":"arrow"} size={18}/></button><div className={`faq-answer ${openFaq===index?"open":""}`}><p>{answer}</p></div></article>)}</div></div></section>

      <section className="section" id="download"><div className="container"><div className="download-card"><div><span className="eyebrow">v1.0 • Built for Android</span><h2>Protect Your Sound. Stay in Control.</h2><p>Download RingGuard for Android and protect calls, alerts, alarms, and media from unwanted volume changes.</p><div style={{marginTop:24}}>{downloadUrl?<a className="btn btn-primary" href={downloadUrl} download><Icon name="download"/>Download APK for Android</a>:<a className="btn btn-secondary" href="#contact"><Icon name="download"/>Download App — Coming Soon</a>}</div></div><div className="download-app" aria-label="RingGuard app icon"><Image src="/logo.webp" alt="" width={140} height={140}/></div></div></div></section>

      <section className="section" id="contact"><div className="container contact-grid"><div className="contact-aside"><span className="eyebrow">Contact & Feedback</span><h2 style={{fontSize:"clamp(32px,4vw,44px)",lineHeight:1.1,letterSpacing:"-.04em",margin:"16px 0"}}>Help Shape RingGuard.</h2><p>Ask questions, report bugs, suggest new features, or share feedback.</p></div><form className="card contact-form" style={{padding:22}} onSubmit={handleSubmit}>
        <div className="field"><label htmlFor="name">Name</label><input id="name" name="name" required autoComplete="name"/><ValidationError prefix="Name" field="name" errors={formState.errors}/></div>
        <div className="field"><label htmlFor="email">Email</label><input id="email" name="email" type="email" required autoComplete="email"/><ValidationError prefix="Email" field="email" errors={formState.errors}/></div>
        <div className="field full"><label htmlFor="subject">Subject</label><select id="subject" name="subject" required defaultValue=""><option value="" disabled>Select a subject</option><option>Question</option><option>Bug report</option><option>Feature suggestion</option><option>General feedback</option></select><ValidationError prefix="Subject" field="subject" errors={formState.errors}/></div>
        <div className="field full"><label htmlFor="message">Message</label><textarea id="message" name="message" required/><ValidationError prefix="Message" field="message" errors={formState.errors}/></div>
        <button className="btn btn-primary" type="submit" disabled={formState.submitting} style={{gridColumn:"1/-1"}}>{formState.submitting?"Sending...":"Send Feedback"} <Icon name="mail" size={18}/></button>
        {formState.succeeded&&<p className="form-message" role="status">Thank you! Your feedback has been sent successfully.</p>}
        {!formState.succeeded&&formState.errors&&<p className="form-error" role="alert">We could not send your feedback. Please review the highlighted fields and try again.</p>}
      </form></div></section>
    </main>

    <footer className="footer"><div className="container"><div className="footer-grid"><div><a className="brand" href="#home"><span className="brand-mark"><Image src="/logo.webp" alt="" width={64} height={64}/></span><span>RingGuard</span></a><p className="muted" style={{lineHeight:1.7,maxWidth:300}}>RingGuard — Smart Sound Protection &amp; Volume Control.</p></div><div><h3>Explore</h3><div className="footer-links"><a href="#features">Features</a><a href="#guide">User Guide</a><a href="#screenshots">Screenshots</a></div></div><div><h3>Support</h3><div className="footer-links"><a href="#faq">FAQ</a><a href="#contact">Support &amp; Troubleshooting</a><a href="#privacy">Privacy</a></div></div><div><h3>Download</h3><div className="footer-links">{downloadUrl?<a href={downloadUrl} download>Download APK</a>:<a href="#download">Coming Soon</a>}<a href="#privacy">Privacy Policy</a><a href="#contact">GitHub / Support</a></div></div></div><div className="copyright"><span>© {new Date().getFullYear()} RingGuard. All rights reserved.</span><span>Privacy Policy · Terms of Service</span></div></div></footer>
    <button className="back-top" type="button" aria-label="Back to top" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}>↑</button>
  </>;
}
