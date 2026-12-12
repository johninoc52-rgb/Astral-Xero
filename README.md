Astral Xero — Music Streaming & Gaming Chat Web App

Astral Xero is a web application built with HTML, CSS, and JavaScript that combines music playback, real-time timed lyrics synchronization (`minToSec()`), and gaming chat functionality. Designed for smooth browser playback and interactive listening sessions, it supports custom playlists, instrumental markers (`♪♪♪`), and cloud database integration.

Project Team & Developers
John Niño M. Inoc — Developer(Front- end)
Jowen Anthony Libor — Back-end
Aishea Kim Bugtong Allanic — Scrub Master
Jazmin Ignali— Tester

Tech Stack & Architecture
1. HTML5 (`index.html`)— Structure for the music player interface, lyrics display, navigation, and chat/account sections.
2. CSS3 (`style.css`)— Custom styling, responsive layouts, animations, and theme design.
3. JavaScript ES6+ (`script.js`) — Playlist management, `minToSec()` timestamp conversion, synchronized `{ time, text }` lyrics rendering with `"♪♪♪"` instrumental cues, audio controls, and real-time database/chat logic.

Music & Lyrics Features
Timed Lyrics Sync: Uses raw seconds for timestamps under `1:00` and `minToSec(minutes, seconds)` for timestamps at or after `1:00`.
Instrumental Cues:Displays `"♪♪♪"` during non-vocal stretches so the lyrics overlay stays clean.
Custom Track Library: Includes tracks like "Fallen" (Lola Amour).

📁 Project Structure
text
astral-xero/
├── index.html          Main web interface and layout structure
├── style.css           Stylesheets, animations, and responsive design
├── script.js           Audio player, playlist data, lyrics sync, and app logic
├── README.md           Project documentation
├── audio/              Local MP3 audio files for tracks
└── assets/             Images, cover art, and visual resources
