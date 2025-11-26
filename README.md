# Parental Alert Extension

A Chrome extension designed to protect children by monitoring their chats in real time. If a message is detected as unsafe—signs of distress, self-harm, bullying, or other concerning behavior—the extension immediately alerts their parents via SMS.  

Unlike standard resources like helpline numbers, this system provides **tangible, real-world support** by notifying someone who can act instantly: a parent or guardian.

---

## Table of Contents

- [Purpose](#purpose)  
- [Features](#features)  
- [Demo](#demo)  
- [Installation & Setup](#installation--setup)  
- [Usage](#usage)  
- [Technologies Used](#technologies-used)  
- [Contributing](#contributing)  

---

## Purpose

Children often reach out in distress, but AI chat companions or helpline numbers alone can’t provide immediate physical support. This extension ensures that when an LLM detects concerning messages, **parents are notified instantly**, giving the child a real-world safety net and tangible help.

---

## Features

- **Real-Time Monitoring:** Tracks messages as children type and send them.  
- **Instant Parental Alerts:** Sends SMS to the parent/guardian phone number provided during setup.  
- **Safety Categories:** Detects self-harm, bullying, explicit content, stranger danger, and more.  
- **Fallback for LLM Limitations:** Covers cases where AI may fail to provide adequate support.  
- **Uplifting Messages:** Displays motivational affirmations on the popup even when no distress is detected.  

---

## Demo

*(insert screenshot here showing alert flow)*

---

## Installation & Setup

### Backend Setup

1. Navigate to the backend directory:

```bash
cd backend
```
2. Install dependencies:

```bash
npm install
```
3. Start the backend server using nodemon:

```bash
nodemon server.js
```
The backend monitors messages in real time and triggers SMS alerts when necessary.

### Environment Variables

Environment Variables

Create a .env file in the backend folder with the following keys:

```bash
TWILIO_SID=your_twilio_account_sid
TWILIO_AUTH=your_twilio_auth_token
TWILIO_PHONE=your_twilio_phone_number
HIVE_API_KEY=your_hive_api_key
```

TWILIO_SID – Your Twilio Account SID

TWILIO_AUTH – Your Twilio Auth Token

TWILIO_PHONE – The phone number from which SMS alerts will be sent

HIVE_API_KEY – API key for message moderation / AI service

Make sure to create accounts on Twilio and Hive to get these credentials.

### Frontend / Extension Setup

1. Go to the frontend directory (or project root if combined with Vite setup).

2. Install dependencies:

```bash
npm install
```
3. Build the frontend:

```bash
npm run build
```
4. Load the extension in Chrome:

Open `chrome://extensions/`

Enable **Developer Mode**

Click **Load unpacked** and select the dist/ folder

## Usage

1. Open the extension popup in Chrome.
2. Setup a twilio registered and verified phone number on first time setup.
3. Child chats with the AI companion.  
4. The backend monitors messages in real time for unsafe content.  
5. If a message is flagged, an SMS alert is sent to the parent/guardian on the number set during initial setup.  
6. Uplifting affirmations are shown to encourage positive interactions even when no distress is detected.

---

## Technologies Used

- **Frontend:** React, TypeScript, Tailwind CSS  
- **Backend:** Node.js  
- **AI Integration:** ChatGPT  
- **Notifications:** Twilio SMS  
- **Extension Platform:** Chrome Extensions (Manifest V3)

## Contributing

1. Fork the repository
2. Create a new branch `(git checkout -b feature-name)`
3. Make your changes and commit `(git commit -m "Description of change")`
4. Push to your branch `(git push origin feature-name)`
5, Open a Pull Request
