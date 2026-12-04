// --- DOM Elements: Auth ---
const authScreen = document.getElementById('authScreen');
const authSubtitle = document.getElementById('authSubtitle');
const loginTabBtn = document.getElementById('loginTabBtn');
const registerTabBtn = document.getElementById('registerTabBtn');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const forgotPasswordForm = document.getElementById('forgotPasswordForm');
const forgotPasswordBtn = document.getElementById('forgotPasswordBtn');
const backToLoginBtn = document.getElementById('backToLoginBtn');

const loginUsername = document.getElementById('loginUsername');
const loginPassword = document.getElementById('loginPassword');
const loginError = document.getElementById('loginError');
const loginSuccess = document.getElementById('loginSuccess');

const regUsername = document.getElementById('regUsername');
const regEmail = document.getElementById('regEmail');
const regFullName = document.getElementById('regFullName');
const regGameRole = document.getElementById('regGameRole');
const regIdNumber = document.getElementById('regIdNumber');
const regPassword = document.getElementById('regPassword');
const registerError = document.getElementById('registerError');

const forgotUsername = document.getElementById('forgotUsername');
const forgotEmail = document.getElementById('forgotEmail');
const forgotVerifyCode = document.getElementById('forgotVerifyCode');
const forgotNewPassword = document.getElementById('forgotNewPassword');
const sendResetCodeBtn = document.getElementById('sendResetCodeBtn');
const resetCodeSection = document.getElementById('resetCodeSection');
const confirmResetPasswordBtn = document.getElementById('confirmResetPasswordBtn');
const forgotError = document.getElementById('forgotError');
const forgotInfo = document.getElementById('forgotInfo');

// --- DOM Elements: Home / Profile ---
const homePage = document.getElementById('homePage');
const profileIconBtn = document.getElementById('profileIconBtn');
const openProfileModalBtn = document.getElementById('openProfileModalBtn');
const profileAvatar = document.getElementById('profileAvatar');
const profileDisplayName = document.getElementById('profileDisplayName');
const profileGamerTag = document.getElementById('profileGamerTag');
const profileGameRole = document.getElementById('profileGameRole');
const profileIdNumber = document.getElementById('profileIdNumber');
const profileBio = document.getElementById('profileBio');
const logoutBtn = document.getElementById('logoutBtn');

// --- DOM Elements: Profile Modal ---
const profileModal = document.getElementById('profileModal');
const closeProfileModalBtn = document.getElementById('closeProfileModalBtn');
const cancelProfileBtn = document.getElementById('cancelProfileBtn');
const profileForm = document.getElementById('profileForm');
const editDisplayName = document.getElementById('editDisplayName');
const editEmail = document.getElementById('editEmail');
const editGameRole = document.getElementById('editGameRole');
const editIdNumber = document.getElementById('editIdNumber');
const editBio = document.getElementById('editBio');
const currentPasswordInput = document.getElementById('currentPasswordInput');
const newPasswordInput = document.getElementById('newPasswordInput');
const profileModalMsg = document.getElementById('profileModalMsg');

// --- DOM Elements: Lower Left Bubble Chat ---
const chatBubbleBtn = document.getElementById('chatBubbleBtn');
const chatDrawer = document.getElementById('chatDrawer');
const closeChatBtn = document.getElementById('closeChatBtn');
const chatSyncStatus = document.getElementById('chatSyncStatus');
const unreadBadge = document.getElementById('unreadBadge');
const chatMessagesContainer = document.getElementById('chatMessagesContainer');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const chatMediaInput = document.getElementById('chatMediaInput');
const attachMediaBtn = document.getElementById('attachMediaBtn');
const teamTagButtons = document.querySelectorAll('.team-tag-btn[data-msg]');
const dropIdBtn = document.getElementById('dropIdBtn');

// --- DOM Elements: Center Lyrics Overlay ---
const centerLyricsOverlay = document.getElementById('centerLyricsOverlay');
const centerLyricsSongLabel = document.getElementById('centerLyricsSongLabel');
const centerPrevLine = document.getElementById('centerPrevLine');
const centerActiveLine = document.getElementById('centerActiveLine');
const centerNextLine = document.getElementById('centerNextLine');

// --- DOM Elements: Right Music Slide ---
const musicSlidePanel = document.getElementById('musicSlidePanel');
const toggleMusicSlideBtn = document.getElementById('toggleMusicSlideBtn');
const songSearchInput = document.getElementById('songSearchInput');
const songSearchBtn = document.getElementById('songSearchBtn');
const nowPlayingArt = document.getElementById('nowPlayingArt');
const nowPlayingTitle = document.getElementById('nowPlayingTitle');
const nowPlayingArtist = document.getElementById('nowPlayingArtist');
const progressBarContainer = document.getElementById('progressBarContainer');
const progressBarFill = document.getElementById('progressBarFill');
const currentTimeLabel = document.getElementById('currentTimeLabel');
const durationLabel = document.getElementById('durationLabel');
const prevSongBtn = document.getElementById('prevSongBtn');
const playPauseSongBtn = document.getElementById('playPauseSongBtn');
const nextSongBtn = document.getElementById('nextSongBtn');
const volumeSlider = document.getElementById('volumeSlider');
const songPickerList = document.getElementById('songPickerList');
const audioPlayer = document.getElementById('audioPlayer');
const backgroundVideo = document.getElementById('backgroundVideo');

// --- Time & String Helpers ---
function minToSec(minutes, seconds = 0) {
    return (minutes * 60) + seconds;
}

function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const mins = Math.floor(sec / 60);
    const secs = Math.floor(sec % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = String(str ?? '');
    return div.innerHTML;
}

function isValidGmail(email) {
    return /^[a-zA-Z0-9._%+-]+@gmail\.com$/i.test(String(email || '').trim());
}

// --- Auto-Advancing Background Video Playlist ---
const bgPlaylist = [
    "vidoe/vidoe1.mp4"
    // Add "vidoe/vidoe2.mp4" here when you add a second video
];
let bgTrackIndex = 0;

function playBgTrack(index) {
    if (!backgroundVideo || !bgPlaylist.length) return;
    bgTrackIndex = (index + bgPlaylist.length) % bgPlaylist.length;
    backgroundVideo.src = bgPlaylist[bgTrackIndex];
    backgroundVideo.load();
    backgroundVideo.play().catch(err => console.warn("Video play blocked:", err));
}

if (backgroundVideo) {
    playBgTrack(0);

    backgroundVideo.addEventListener('ended', () => {
        playBgTrack(bgTrackIndex + 1);
    });

    backgroundVideo.addEventListener('error', () => {
        console.warn("Could not play:", bgPlaylist[bgTrackIndex]);
        if (bgPlaylist.length > 1) {
            playBgTrack(bgTrackIndex + 1);
        }
    });

    document.addEventListener('click', () => {
        if (backgroundVideo.paused) {
            backgroundVideo.play().catch(() => {});
        }
    }, { once: true });
}

// --- Default Accounts & State ---
const defaultAccounts = [
    {
        username: "INOX",
        email: "inox@gmail.com",
        displayName: "INOX",
        gameRole: "MLBB • MAGE",
        idNumber: "100200300",
        bio: "Ready to queue up and vibe to music while waiting.",
        password: "1234",
        createdAt: 0
    }
];

let accounts = JSON.parse(localStorage.getItem('astral_accounts')) || [...defaultAccounts];
let activeUser = JSON.parse(localStorage.getItem('astral_active_user')) || null;

// --- Songs & Synced Lyrics ---
const songs = [
    {
        id: 1,
        title: "Fallen",
        artist: "Lola Amour",
        cover: "https://i.scdn.co/image/ab67616d0000b273b42607713c1dd129afa9f350",
        audioSrc: "audio/fallen.mp3",
        lyrics: [
            { time: 18.36, text: "What if I told you that I've fallen" },
            { time: 23.02, text: "And I like the way you say my name" },
            { time: 27.88, text: "My heart skips a beat when I hear you calling" },
            { time: 32.82, text: "And I like that, it won't go away" },
            { time: 36.23, text: "♪♪♪" },
            { time: 39.14, text: "But never mind" },
            { time: 42.06, text: "Don't wanna give you any trouble" },
            { time: 44.27, text: "Never mind, never mind" },
            { time: 49.09, text: "I'm ok with being by your side, for as long as I can hide" },
            { time: 55.03, text: "What if I told you that I've fallen" },
            { time: 58.51, text: "♪♪♪" },
            { time: minToSec(1, 17.08), text: "What if I told you that I've fallen" },
            { time: minToSec(1, 22.08), text: "The heart-shaped arrow through my chest" },
            { time: minToSec(1, 26.91), text: "I'll make your breakfast every morning" },
            { time: minToSec(1, 31.75), text: "And pick you up when you're a mess" },
            { time: minToSec(1, 35.22), text: "♪♪♪" },
            { time: minToSec(1, 39.07), text: "But I know that it won't ever stop" },
            { time: minToSec(1, 42.76), text: "You know I'll be there when you call me whether you like it or not" },
            { time: minToSec(1, 47.74), text: "Without a warning, now I'm falling for this picture on my phone" },
            { time: minToSec(1, 52.88), text: "But don't mind me, I'm just falling" },
            { time: minToSec(1, 55.38), text: "I'll be back up on my own" },
            { time: minToSec(1, 57.75), text: "Please don't say my name" },
            { time: minToSec(2, 1.81), text: "Help me put out this flame" },
            { time: minToSec(2, 7.25), text: "I'd rather hold onto this feeling that you don't even believe in" },
            { time: minToSec(2, 13.39), text: "What if I told you that I've fallen" },
            { time: minToSec(2, 16.87), text: "♪♪♪" },
            { time: minToSec(2, 35.46), text: "What if I told you that I've fallen" },
            { time: minToSec(2, 38.21), text: "Nevermind, nevermind, nevermind" },
            { time: minToSec(2, 40.33), text: "What if I told you that I've fallen" },
            { time: minToSec(2, 43.08), text: "Nevermind, nevermind, nevermind" },
            { time: minToSec(2, 45.23), text: "What if I told you that I've fallen" },
            { time: minToSec(2, 47.94), text: "Nevermind, nevermind, nevermind" },
            { time: minToSec(2, 50.13), text: "What if I told you that I've fallen" },
            { time: minToSec(2, 52.90), text: "Nevermind, nevermind, nevermind" },
            { time: minToSec(2, 55.04), text: "What if I told you that I've fallen" },
            { time: minToSec(2, 56.52), text: "Nevermind" },
            { time: minToSec(2, 59.91), text: "What if I told you that I've fallen" },
            { time: minToSec(3, 1.19), text: "Oh, nevermind" },
            { time: minToSec(3, 4.81), text: "What if I told you that I've fallen" },
            { time: minToSec(3, 6.06), text: "Oh, nevermind" },
            { time: minToSec(3, 9.70), text: "What if I told you that I've fallen" },
            { time: minToSec(3, 10.97), text: "Oh, nevermind, I said nevermind" },
            { time: minToSec(3, 15.25), text: "Oh, I shouldn't tell you that I've fallen" }
        ]
    },
    {
        id: 2,
        title: "Palayo Sa Mundo",
        artist: "Jolianne & Arthur Nery",
        cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3L5gA09cAlL2ormBP_S7r6lDygpYyKmcXfytk6ou-hA&s=10",
        audioSrc: "audio/Palayo Sa Mundo.mp3",
        lyrics: [
            { time: 22.78, text: "Kapit nang kapit sa tala" },
            { time: 33.90, text: "Wala ring mahawakan sa mundo, mm" },
            { time: 44.50, text: "Sadyang maraming" },
            { time: 47.68, text: "Nakaharang sa ating paligid" },
            { time: 56.01, text: "Hindi mawari kung sino" },
            { time: minToSec(1, 0.25), text: "Ang tunay na umiibig, mm" },
            { time: minToSec(1, 8.25), text: "Kung sumilip ka lang sa'king nararamdaman" },
            { time: minToSec(1, 13.84), text: "Alamin ang lihim na hindi mo pa alam" },
            { time: minToSec(1, 19.56), text: "Aamin ko naman, sa halik idadaan" },
            { time: minToSec(1, 25.21), text: "Kanlungan ko ay ang'yong kamay" },
            { time: minToSec(1, 31.01), text: "Palapit sa'yong yakap" },
            { time: minToSec(1, 33.83), text: "Palayo sa mundo" },
            { time: minToSec(1, 36.53), text: "Tumatahimik ang isip" },
            { time: minToSec(1, 39.54), text: "Tumatahan sa'yo" },
            { time: minToSec(1, 41.67), text: "At kung 'di pa tama" },
            { time: minToSec(1, 44.49), text: "Sa mata ng tadhana ay" },
            { time: minToSec(1, 50.98), text: "Panalangin ang tangi kong alay" },
            { time: minToSec(1, 54.81), text: "♪♪♪" },
            { time: minToSec(1, 58.46), text: "Mm, ohh, mm" },
            { time: minToSec(2, 4.50), text: "Bumabagal ang tao at paligid 'pag nadaan" },
            { time: minToSec(2, 7.70), text: "Ka sa'king isip, pa'no pa kung sa harapan?" },
            { time: minToSec(2, 10.68), text: "Dati hindi ko maamin na kailangan" },
            { time: minToSec(2, 13.34), text: "Nang ating pag-ibig ng konting paghahabol, habulan" },
            { time: minToSec(2, 17.43), text: "Luhaan 'pag umiibig at nakipagtaguan" },
            { time: minToSec(2, 21.84), text: "Ngunit kaya 'pag ikaw lang kasama" },
            { time: minToSec(2, 28.95), text: "Salita mong paikot-ikot, ngayo'y ipo-ipo na" },
            { time: minToSec(2, 33.24), text: "Hindi na" },
            { time: minToSec(2, 34.65), text: "Lumilihis na naman 'pag nagkita, kita na" },
            { time: minToSec(2, 38.91), text: "Hindi na" },
            { time: minToSec(2, 40.41), text: "Hindi nga tamang pabulong kong sabihin" },
            { time: minToSec(2, 45.31), text: "Bigkas nang nararamdaman" },
            { time: minToSec(2, 48.49), text: "Nararamdaman" },
            { time: minToSec(2, 50.39), text: "Oh, kung sumilip ka lang sa'king nararamdaman" },
            { time: minToSec(2, 54.63), text: "Sumisilip matagal na" },
            { time: minToSec(2, 56.63), text: "Alamin ang lihim na hindi mapaalam" },
            { time: minToSec(3, 0.14), text: "Malalaman ko sa mata" },
            { time: minToSec(3, 2.41), text: "Aaminin ko naman, sa halik idadaan" },
            { time: minToSec(3, 8.11), text: "Kanlungam ko ay ang 'yong kamay" },
            { time: minToSec(3, 12.50), text: "Kamay" },
            { time: minToSec(3, 13.86), text: "Palapit sa'yong yakap" },
            { time: minToSec(3, 16.73), text: "Palayo sa mundo" },
            { time: minToSec(3, 19.40), text: "Tumatahimik ang isip" },
            { time: minToSec(3, 22.41), text: "Tumatahan sa'yo" },
            { time: minToSec(3, 24.60), text: "At kung 'di pa tama" },
            { time: minToSec(3, 27.32), text: "Sa mata ng tadhana ay" },
            { time: minToSec(3, 33.83), text: "Panalangin ang tangi kong alay" },
            { time: minToSec(3, 36.93), text: "Palapit sa'yong yakap" },
            { time: minToSec(3, 39.58), text: "Palayo sa mundo" },
            { time: minToSec(3, 42.23), text: "Tumatahimik ang isip" },
            { time: minToSec(3, 45.19), text: "Tumatahan sa'yo" },
            { time: minToSec(3, 47.33), text: "At kung 'di pa tama" },
            { time: minToSec(3, 50.26), text: "Sa mata ng tadhana ay" },
            { time: minToSec(3, 56.67), text: "Panalangin ang tangi kong alay" },
            { time: minToSec(4, 4.17), text: "Alay, yeah" },
            { time: minToSec(4, 9.43), text: "Ah, yeah, mm" },
            { time: minToSec(4, 19.53), text: "Panalangin ang tangi kong alay" },
            { time: minToSec(4, 24.37), text: "♪♪♪" }
        ]
    }
];

let currentSongIndex = 0;
let isPlaying = false;

// --- EmailJS Gmail Verification Config ---
const emailjsConfig = {
    publicKey: "ySVHJ3RkRAt3BhrP1",
    serviceId: "service_6un0yp1",
    templateId: "template_kdrjdqe"
};

let isEmailjsReady = false;
if (
    window.emailjs &&
    emailjsConfig.publicKey &&
    !emailjsConfig.publicKey.startsWith("YOUR_") &&
    emailjsConfig.serviceId &&
    !emailjsConfig.serviceId.startsWith("YOUR_") &&
    emailjsConfig.templateId &&
    !emailjsConfig.templateId.startsWith("YOUR_")
) {
    window.emailjs.init({ publicKey: emailjsConfig.publicKey });
    isEmailjsReady = true;
}

// --- Firebase Realtime Database Config ---
const firebaseConfig = {
    apiKey: "BOy_mtZyjY1J-alVQTMkU5t7Z8O8R6XGlSv8eGfFDHGDzLHM4QhtshSI-dKFW60Cc00-NtIZle6Vniv0Lzvp914",
    authDomain: "astral-xero.firebaseapp.com",
    databaseURL: "https://astral-xero-daae4-default-rtdb.firebaseio.com",
    projectId: "astral-xero",
    storageBucket: "astral-xero.firebasestorage.app",
    messagingSenderId: "786589831072",
    appId: "1:786589831072:web:bb5e2fb64dab2bd5151ec5",
    measurementId: "G-JG3C3YYTFQ"
};

let teamChatMessages = JSON.parse(localStorage.getItem('astral_team_chat')) || [];
let unreadCount = 0;
let chatDbRef = null;
let accountsDbRef = null;
let hasInitializedChatListener = false;

function updateSyncStatusLabel(live) {
    if (!chatSyncStatus) return;
    chatSyncStatus.textContent = live
        ? "Live Messenger sync active"
        : "Offline mode (local storage)";
}

function getSafeAccountKey(username) {
    return String(username || '').trim().toLowerCase().replace(/[.#$[\]/]/g, '_');
}

function normalizeMessagesList(val) {
    if (!val) return [];
    const list = Array.isArray(val) ? val.filter(Boolean) : Object.values(val).filter(Boolean);
    return list.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
}

function normalizeAccountsList(val) {
    if (!val) return [...defaultAccounts];
    const list = Array.isArray(val) ? val.filter(Boolean) : Object.values(val).filter(Boolean);
    return list.length ? list : [...defaultAccounts];
}

function saveAccounts(changedAccount = null) {
    localStorage.setItem('astral_accounts', JSON.stringify(accounts));
    if (!accountsDbRef) {
        return Promise.resolve();
    }

    if (changedAccount && changedAccount.username) {
        const key = getSafeAccountKey(changedAccount.username);
        return accountsDbRef.child(key).set(changedAccount);
    }

    const updates = {};
    accounts.forEach(acc => {
        if (!acc || !acc.username) return;
        updates[getSafeAccountKey(acc.username)] = acc;
    });
    return accountsDbRef.update(updates);
}

if (
    window.firebase &&
    firebaseConfig.databaseURL &&
    firebaseConfig.databaseURL.startsWith("https://") &&
    !firebaseConfig.databaseURL.includes("YOUR_REALTIME_DATABASE_URL")
) {
    if (!firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
    }
    chatDbRef = firebase.database().ref('astral_xero/global_chat');
    accountsDbRef = firebase.database().ref('astral_xero/accounts');
    updateSyncStatusLabel(true);

    accountsDbRef.on('value', (snapshot) => {
        const cloudAccounts = snapshot.val();
        if (cloudAccounts) {
            accounts = normalizeAccountsList(cloudAccounts);
            localStorage.setItem('astral_accounts', JSON.stringify(accounts));
            if (activeUser) {
                const updatedSelf = accounts.find(
                    a => a.username.toLowerCase() === activeUser.username.toLowerCase()
                );
                if (updatedSelf) {
                    activeUser = { ...updatedSelf };
                    localStorage.setItem('astral_active_user', JSON.stringify(activeUser));
                    renderProfileUI();
                }
            }
        } else {
            saveAccounts().catch(() => {});
        }
    }, (err) => {
        console.warn("Firebase accounts read error (check Database Rules):", err);
        updateSyncStatusLabel(false);
    });

    chatDbRef.on('value', (snapshot) => {
        const prevIds = new Set(teamChatMessages.map(m => m.id));
        teamChatMessages = normalizeMessagesList(snapshot.val());
        localStorage.setItem('astral_team_chat', JSON.stringify(teamChatMessages));

        if (hasInitializedChatListener && activeUser) {
            const newIncoming = teamChatMessages.filter(
                m => !prevIds.has(m.id) &&
                    m.authorUsername &&
                    m.authorUsername.toLowerCase() !== activeUser.username.toLowerCase()
            );
            if (newIncoming.length > 0 && chatDrawer && !chatDrawer.classList.contains('open')) {
                unreadCount += newIncoming.length;
                if (unreadBadge) {
                    unreadBadge.textContent = unreadCount;
                    unreadBadge.style.display = 'inline-block';
                }
            }
        }
        hasInitializedChatListener = true;
        renderChatMessages();
    }, (err) => {
        console.warn("Firebase chat read error (check Database Rules):", err);
        updateSyncStatusLabel(false);
    });
} else {
    updateSyncStatusLabel(false);
}

window.addEventListener('storage', (e) => {
    if (e.key === 'astral_team_chat') {
        teamChatMessages = normalizeMessagesList(JSON.parse(e.newValue || '[]'));
        renderChatMessages();
    } else if (e.key === 'astral_accounts') {
        accounts = JSON.parse(e.newValue || '[]');
    }
});

// --- Screen & Profile UI ---
function renderProfileUI() {
    if (!activeUser) return;
    const name = activeUser.displayName || activeUser.username || "Player";
    const tag = activeUser.username || "Player";
    const role = activeUser.gameRole || "Global Player";
    const gameId = activeUser.idNumber ? `ID: ${activeUser.idNumber}` : "ID: Not set";
    const bio = activeUser.bio || "Ready to queue up and vibe to music while waiting.";

    if (profileAvatar) profileAvatar.textContent = name.charAt(0).toUpperCase();
    if (profileDisplayName) profileDisplayName.textContent = name;
    if (profileGamerTag) profileGamerTag.textContent = `@${tag}`;
    if (profileGameRole) profileGameRole.textContent = role;
    if (profileIdNumber) profileIdNumber.textContent = gameId;
    if (profileBio) profileBio.textContent = bio;
}

function enterHomePage() {
    if (!activeUser) return;
    if (authScreen) authScreen.classList.remove('active');
    if (homePage) homePage.classList.add('active');
    renderProfileUI();
    renderChatMessages();
    if (backgroundVideo && backgroundVideo.paused) {
        backgroundVideo.play().catch(() => {});
    }
}

function exitToAuthPage() {
    activeUser = null;
    localStorage.removeItem('astral_active_user');
    if (homePage) homePage.classList.remove('active');
    if (authScreen) authScreen.classList.add('active');
    showAuthView('login');
}

if (logoutBtn) {
    logoutBtn.addEventListener('click', exitToAuthPage);
}

// --- Forgot Password 6-Digit Verification State ---
let pendingPasswordReset = null;

function resetForgotPasswordFlow() {
    pendingPasswordReset = null;
    if (forgotError) forgotError.textContent = '';
    if (forgotInfo) forgotInfo.textContent = '';
    if (forgotVerifyCode) {
        forgotVerifyCode.value = '';
        forgotVerifyCode.required = false;
    }
    if (forgotNewPassword) {
        forgotNewPassword.value = '';
        forgotNewPassword.required = false;
    }
    if (resetCodeSection) resetCodeSection.style.display = 'none';
    if (confirmResetPasswordBtn) confirmResetPasswordBtn.style.display = 'none';
    if (sendResetCodeBtn) {
        sendResetCodeBtn.disabled = false;
        sendResetCodeBtn.style.display = 'inline-flex';
        sendResetCodeBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Verification Code';
    }
}

// --- Auth View Switcher ---
function showAuthView(mode) {
    if (loginError) loginError.textContent = '';
    if (registerError) registerError.textContent = '';
    if (loginSuccess && mode !== 'login') loginSuccess.textContent = '';

    if (loginForm) loginForm.classList.remove('active');
    if (registerForm) registerForm.classList.remove('active');
    if (forgotPasswordForm) forgotPasswordForm.classList.remove('active');

    if (mode === 'login') {
        resetForgotPasswordFlow();
        if (loginTabBtn) loginTabBtn.classList.add('active');
        if (registerTabBtn) registerTabBtn.classList.remove('active');
        if (loginForm) loginForm.classList.add('active');
        if (authSubtitle) authSubtitle.textContent = "Log in to your account to enter the Home Page";
    } else if (mode === 'register') {
        resetForgotPasswordFlow();
        if (registerTabBtn) registerTabBtn.classList.add('active');
        if (loginTabBtn) loginTabBtn.classList.remove('active');
        if (registerForm) registerForm.classList.add('active');
        if (authSubtitle) authSubtitle.textContent = "Create an account & link your Gmail for recovery";
    } else if (mode === 'forgot' && forgotPasswordForm) {
        if (loginTabBtn) loginTabBtn.classList.remove('active');
        if (registerTabBtn) registerTabBtn.classList.remove('active');
        forgotPasswordForm.classList.add('active');
        if (authSubtitle) authSubtitle.textContent = "Verify your linked Gmail with a 6-digit code to reset your password";
    }
}

if (loginTabBtn) loginTabBtn.addEventListener('click', () => showAuthView('login'));
if (registerTabBtn) registerTabBtn.addEventListener('click', () => showAuthView('register'));

if (forgotPasswordBtn) {
    forgotPasswordBtn.addEventListener('click', () => {
        const prefillUser = loginUsername ? loginUsername.value.trim() : '';
        showAuthView('forgot');
        if (forgotUsername && prefillUser) {
            forgotUsername.value = prefillUser;
        }
    });
}

if (backToLoginBtn) {
    backToLoginBtn.addEventListener('click', () => showAuthView('login'));
}

// --- Login Submit ---
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const uname = loginUsername.value.trim();
        const pass = loginPassword.value;

        const found = accounts.find(
            acc =>
                (acc.username.toLowerCase() === uname.toLowerCase() ||
                 (acc.email && acc.email.toLowerCase() === uname.toLowerCase())) &&
                acc.password === pass
        );

        if (!found) {
            loginError.textContent = "Invalid username/Gmail or password.";
            if (loginSuccess) loginSuccess.textContent = '';
            return;
        }

        loginError.textContent = '';
        if (loginSuccess) loginSuccess.textContent = '';
        activeUser = { ...found };
        localStorage.setItem('astral_active_user', JSON.stringify(activeUser));
        enterHomePage();
    });
}

// --- Create Account Submit ---
if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const uname = regUsername.value.trim();
        const email = regEmail ? regEmail.value.trim().toLowerCase() : '';
        const displayName = regFullName.value.trim();
        const gameRole = regGameRole.value.trim() || "Global Player";
        const idNumber = regIdNumber.value.trim();
        const pass = regPassword.value;

        if (!isValidGmail(email)) {
            registerError.textContent = "Please enter a valid @gmail.com address.";
            return;
        }

        if (accounts.some(acc => acc.username.toLowerCase() === uname.toLowerCase())) {
            registerError.textContent = "That username/gamer tag is already taken.";
            return;
        }

        if (accounts.some(acc => acc.email && acc.email.toLowerCase() === email)) {
            registerError.textContent = "That Gmail address is already linked to another account.";
            return;
        }

        const newAccount = {
            username: uname,
            email,
            displayName,
            gameRole,
            idNumber,
            bio: "Ready to team up and listen to music.",
            password: pass,
            createdAt: Date.now()
        };

        try {
            await saveAccounts(newAccount);
            if (!accounts.some(acc => acc.username.toLowerCase() === newAccount.username.toLowerCase())) {
                accounts.push(newAccount);
            }
            localStorage.setItem('astral_accounts', JSON.stringify(accounts));
            activeUser = { ...newAccount };
            localStorage.setItem('astral_active_user', JSON.stringify(activeUser));
            registerError.textContent = '';
            registerForm.reset();
            enterHomePage();
        } catch (err) {
            console.error("Failed to record account in Firebase:", err);
            registerError.textContent = "Could not save account to Firebase Realtime Database. Check your Database Rules.";
        }
    });
}

// --- Send 6-Digit Verification Code via EmailJS ---
if (sendResetCodeBtn) {
    sendResetCodeBtn.addEventListener('click', async () => {
        const uname = forgotUsername ? forgotUsername.value.trim() : '';
        const email = forgotEmail ? forgotEmail.value.trim().toLowerCase() : '';

        if (forgotError) forgotError.textContent = '';
        if (forgotInfo) forgotInfo.textContent = '';

        if (!uname || !email) {
            if (forgotError) forgotError.textContent = "Enter both your username and linked Gmail first.";
            return;
        }

        if (!isValidGmail(email)) {
            if (forgotError) forgotError.textContent = "Please enter a valid @gmail.com address.";
            return;
        }

        const matchedIndex = accounts.findIndex(
            acc =>
                acc.username.toLowerCase() === uname.toLowerCase() &&
                acc.email &&
                acc.email.toLowerCase() === email
        );

        if (matchedIndex === -1) {
            if (forgotError) forgotError.textContent = "Username and linked Gmail do not match any account.";
            return;
        }

        if (!isEmailjsReady) {
            if (forgotError) {
                forgotError.textContent = "Add your EmailJS templateId in script.js to send real Gmail codes.";
            }
            return;
        }

        const code = String(Math.floor(100000 + Math.random() * 900000));
        const matchedAccount = accounts[matchedIndex];

        sendResetCodeBtn.disabled = true;
        sendResetCodeBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending to Gmail...';

        try {
            await window.emailjs.send(
                emailjsConfig.serviceId,
                emailjsConfig.templateId,
                {
                    to_email: email,
                    to_name: matchedAccount.displayName || matchedAccount.username,
                    username: matchedAccount.username,
                    verification_code: code
                }
            );

            pendingPasswordReset = {
                username: matchedAccount.username,
                email,
                code,
                expiresAt: Date.now() + 5 * 60 * 1000
            };

            if (resetCodeSection) resetCodeSection.style.display = 'flex';
            if (confirmResetPasswordBtn) confirmResetPasswordBtn.style.display = 'inline-flex';
            if (forgotVerifyCode) forgotVerifyCode.required = true;
            if (forgotNewPassword) forgotNewPassword.required = true;
            if (forgotInfo) {
                forgotInfo.textContent = `Verification code sent to ${email}. Check your inbox or Spam folder (valid for 5 mins).`;
            }
        } catch (err) {
            console.error("EmailJS send failed:", err);
            if (forgotError) {
                forgotError.textContent = "Could not send code to Gmail. Check your EmailJS template ID and Gmail service connection.";
            }
        } finally {
            sendResetCodeBtn.disabled = false;
            sendResetCodeBtn.innerHTML = '<i class="fas fa-rotate-right"></i> Resend Verification Code';
        }
    });
}

// --- Verify Code & Reset Password ---
if (forgotPasswordForm) {
    forgotPasswordForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const uname = forgotUsername ? forgotUsername.value.trim() : '';
        const email = forgotEmail ? forgotEmail.value.trim().toLowerCase() : '';
        const enteredCode = forgotVerifyCode ? forgotVerifyCode.value.trim() : '';
        const newPass = forgotNewPassword ? forgotNewPassword.value : '';

        if (forgotError) forgotError.textContent = '';
        if (forgotInfo) forgotInfo.textContent = '';

        if (!pendingPasswordReset) {
            if (forgotError) forgotError.textContent = "Click 'Send Verification Code' first.";
            return;
        }

        if (Date.now() > pendingPasswordReset.expiresAt) {
            resetForgotPasswordFlow();
            if (forgotError) forgotError.textContent = "Verification code expired. Click 'Send Verification Code' to request a new one.";
            return;
        }

        if (
            uname.toLowerCase() !== pendingPasswordReset.username.toLowerCase() ||
            email !== pendingPasswordReset.email.toLowerCase()
        ) {
            if (forgotError) forgotError.textContent = "Username or linked Gmail does not match the verification request.";
            return;
        }

        if (!/^\d{6}$/.test(enteredCode) || enteredCode !== pendingPasswordReset.code) {
            if (forgotError) forgotError.textContent = "Invalid 6-digit verification code.";
            return;
        }

        if (!newPass || newPass.length < 4) {
            if (forgotError) forgotError.textContent = "New password must be at least 4 characters.";
            return;
        }

        const accIndex = accounts.findIndex(
            a => a.username.toLowerCase() === pendingPasswordReset.username.toLowerCase()
        );
        if (accIndex === -1) {
            if (forgotError) forgotError.textContent = "Account not found.";
            return;
        }

        if (confirmResetPasswordBtn) confirmResetPasswordBtn.disabled = true;

        try {
            accounts[accIndex] = {
                ...accounts[accIndex],
                password: newPass
            };
            await saveAccounts(accounts[accIndex]);
            localStorage.setItem('astral_accounts', JSON.stringify(accounts));

            if (activeUser && activeUser.username.toLowerCase() === accounts[accIndex].username.toLowerCase()) {
                activeUser = { ...accounts[accIndex] };
                localStorage.setItem('astral_active_user', JSON.stringify(activeUser));
            }

            const restoredUsername = accounts[accIndex].username;
            showAuthView('login');
            if (loginUsername) loginUsername.value = restoredUsername;
            if (loginPassword) loginPassword.value = '';
            if (loginSuccess) {
                loginSuccess.textContent = "Password reset successful! You can now log in with your new password.";
            }
        } catch (err) {
            console.error("Password reset save failed:", err);
            if (forgotError) {
                forgotError.textContent = "Failed to save new password. Please try again.";
            }
        } finally {
            if (confirmResetPasswordBtn) confirmResetPasswordBtn.disabled = false;
        }
    });
}

// --- Profile Modal ---
function openProfileModal() {
    if (!activeUser || !profileModal) return;
    if (profileModalMsg) {
        profileModalMsg.textContent = '';
        profileModalMsg.classList.remove('error');
    }
    if (editDisplayName) editDisplayName.value = activeUser.displayName || activeUser.username || '';
    if (editEmail) editEmail.value = activeUser.email || '';
    if (editGameRole) editGameRole.value = activeUser.gameRole || '';
    if (editIdNumber) editIdNumber.value = activeUser.idNumber || '';
    if (editBio) editBio.value = activeUser.bio || '';
    if (currentPasswordInput) currentPasswordInput.value = '';
    if (newPasswordInput) newPasswordInput.value = '';
    profileModal.classList.add('open');
}

function closeProfileModal() {
    if (profileModal) profileModal.classList.remove('open');
}

if (profileIconBtn) profileIconBtn.addEventListener('click', openProfileModal);
if (openProfileModalBtn) openProfileModalBtn.addEventListener('click', openProfileModal);
if (closeProfileModalBtn) closeProfileModalBtn.addEventListener('click', closeProfileModal);
if (cancelProfileBtn) cancelProfileBtn.addEventListener('click', closeProfileModal);

if (profileModal) {
    profileModal.addEventListener('click', (e) => {
        if (e.target === profileModal) closeProfileModal();
    });
}

if (profileForm) {
    profileForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!activeUser) return;

        const nextDisplayName = editDisplayName.value.trim();
        const nextEmail = editEmail.value.trim().toLowerCase();
        const nextGameRole = editGameRole.value.trim() || "Global Player";
        const nextIdNumber = editIdNumber.value.trim();
        const nextBio = editBio.value.trim();
        const curPass = currentPasswordInput.value;
        const nextPass = newPasswordInput.value;

        if (profileModalMsg) {
            profileModalMsg.textContent = '';
            profileModalMsg.classList.remove('error');
        }

        if (!isValidGmail(nextEmail)) {
            if (profileModalMsg) {
                profileModalMsg.textContent = "Please enter a valid @gmail.com address.";
                profileModalMsg.classList.add('error');
            }
            return;
        }

        const emailConflict = accounts.some(
            a => a.username.toLowerCase() !== activeUser.username.toLowerCase() &&
                a.email &&
                a.email.toLowerCase() === nextEmail
        );
        if (emailConflict) {
            if (profileModalMsg) {
                profileModalMsg.textContent = "That Gmail address is already used by another account.";
                profileModalMsg.classList.add('error');
            }
            return;
        }

        let updatedPassword = activeUser.password;
        if (nextPass) {
            if (!curPass || curPass !== activeUser.password) {
                if (profileModalMsg) {
                    profileModalMsg.textContent = "Enter your current password accurately to set a new password.";
                    profileModalMsg.classList.add('error');
                }
                return;
            }
            if (nextPass.length < 4) {
                if (profileModalMsg) {
                    profileModalMsg.textContent = "New password must be at least 4 characters.";
                    profileModalMsg.classList.add('error');
                }
                return;
            }
            updatedPassword = nextPass;
        }

        const updatedAccount = {
            ...activeUser,
            displayName: nextDisplayName,
            email: nextEmail,
            gameRole: nextGameRole,
            idNumber: nextIdNumber,
            bio: nextBio,
            password: updatedPassword
        };

        try {
            const idx = accounts.findIndex(
                a => a.username.toLowerCase() === activeUser.username.toLowerCase()
            );
            if (idx !== -1) {
                accounts[idx] = updatedAccount;
            } else {
                accounts.push(updatedAccount);
            }
            await saveAccounts(updatedAccount);
            localStorage.setItem('astral_accounts', JSON.stringify(accounts));
            activeUser = { ...updatedAccount };
            localStorage.setItem('astral_active_user', JSON.stringify(activeUser));
            renderProfileUI();
            if (profileModalMsg) {
                profileModalMsg.textContent = "Profile updated!";
                profileModalMsg.classList.remove('error');
            }
            setTimeout(closeProfileModal, 500);
        } catch (err) {
            console.error("Failed to update profile:", err);
            if (profileModalMsg) {
                profileModalMsg.textContent = "Could not save profile changes.";
                profileModalMsg.classList.add('error');
            }
        }
    });
}

// --- Global Chat (Firebase Realtime Database + Media + Reply/Edit/Delete) ---
let replyingToMessage = null;
let replyBannerEl = null;
let pendingChatMedia = null;
let mediaBannerEl = null;

function getChatDbRef() {
    if (chatDbRef) return chatDbRef;
    if (
        window.firebase &&
        firebaseConfig &&
        firebaseConfig.databaseURL &&
        firebaseConfig.databaseURL.startsWith("https://")
    ) {
        if (!firebase.apps.length) {
            firebase.initializeApp(firebaseConfig);
        }
        chatDbRef = firebase.database().ref('astral_xero/global_chat');
    }
    return chatDbRef;
}

function ensureReplyBanner() {
    if (replyBannerEl || !chatForm || !chatForm.parentNode) return;
    replyBannerEl = document.createElement('div');
    replyBannerEl.className = 'chat-reply-banner';
    replyBannerEl.style.display = 'none';
    chatForm.parentNode.insertBefore(replyBannerEl, chatForm);
}

function ensureMediaBanner() {
    if (mediaBannerEl || !chatForm || !chatForm.parentNode) return;
    mediaBannerEl = document.createElement('div');
    mediaBannerEl.className = 'chat-reply-banner';
    mediaBannerEl.style.display = 'none';
    chatForm.parentNode.insertBefore(mediaBannerEl, chatForm);
}

function clearPendingMedia() {
    pendingChatMedia = null;
    if (chatMediaInput) chatMediaInput.value = '';
    if (mediaBannerEl) {
        mediaBannerEl.style.display = 'none';
        mediaBannerEl.innerHTML = '';
    }
}

function showPendingMediaPreview(media) {
    ensureMediaBanner();
    pendingChatMedia = media;
    if (!mediaBannerEl) return;

    const previewEl = media.type === 'video'
        ? `<video src="${media.src}" muted playsinline style="max-height:44px;border-radius:6px;"></video>`
        : `<img src="${media.src}" alt="${escapeHTML(media.name)}" style="max-height:44px;border-radius:6px;">`;

    mediaBannerEl.style.display = 'flex';
    mediaBannerEl.innerHTML = `
        <span style="display:flex;align-items:center;gap:8px;overflow:hidden;">
            ${previewEl}
            <span style="text-overflow:ellipsis;overflow:hidden;white-space:nowrap;">${escapeHTML(media.name)}</span>
        </span>
        <button type="button" id="cancelMediaBtn" class="chat-action-mini" title="Remove media">✕</button>
    `;
    const cancelBtn = document.getElementById('cancelMediaBtn');
    if (cancelBtn) {
        cancelBtn.addEventListener('click', clearPendingMedia);
    }
}

if (attachMediaBtn && chatMediaInput) {
    attachMediaBtn.addEventListener('click', () => chatMediaInput.click());

    chatMediaInput.addEventListener('change', () => {
        const file = chatMediaInput.files && chatMediaInput.files[0];
        if (!file) return;

        const isImage = file.type.startsWith('image/');
        const isVideo = file.type.startsWith('video/');
        if (!isImage && !isVideo) {
            alert('Please choose an image or video file.');
            clearPendingMedia();
            return;
        }

        const maxBytes = isImage ? 1.5 * 1024 * 1024 : 3 * 1024 * 1024;
        if (file.size > maxBytes) {
            alert(
                isImage
                    ? 'Please select an image smaller than 1.5 MB for live chat sync.'
                    : 'Please select a short video clip smaller than 3 MB for live chat sync.'
            );
            clearPendingMedia();
            return;
        }

        const reader = new FileReader();
        reader.onload = () => {
            showPendingMediaPreview({
                type: isVideo ? 'video' : 'image',
                src: reader.result,
                name: file.name
            });
        };
        reader.readAsDataURL(file);
    });
}

function setReplyTarget(msg) {
    ensureReplyBanner();
    replyingToMessage = msg ? {
        id: msg.id,
        authorName: msg.authorName || msg.authorUsername || 'Player',
        text: msg.text || (msg.media ? `[${msg.media.type === 'video' ? 'Video' : 'Photo'}]` : '')
    } : null;

    if (!replyBannerEl) return;
    if (!replyingToMessage) {
        replyBannerEl.style.display = 'none';
        replyBannerEl.innerHTML = '';
        return;
    }

    const preview = replyingToMessage.text.length > 55
        ? `${replyingToMessage.text.slice(0, 55)}...`
        : replyingToMessage.text;

    replyBannerEl.style.display = 'flex';
    replyBannerEl.innerHTML = `
        <span>Replying to <strong>${escapeHTML(replyingToMessage.authorName)}</strong>: "${escapeHTML(preview)}"</span>
        <button type="button" id="cancelReplyBtn" class="chat-action-mini" title="Cancel reply">✕</button>
    `;
    const cancelBtn = document.getElementById('cancelReplyBtn');
    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => setReplyTarget(null));
    }
    if (chatInput) chatInput.focus();
}

function closeAllMessageMenus() {
    document.querySelectorAll('.msg-menu-dropdown.open').forEach(menu => {
        menu.classList.remove('open');
    });
}

document.addEventListener('click', (e) => {
    if (!e.target.closest('.msg-menu-wrap')) {
        closeAllMessageMenus();
    }
});

function renderChatMessages() {
    if (!chatMessagesContainer) return;
    const currentUname = activeUser ? activeUser.username.toLowerCase() : '';

    if (!teamChatMessages.length) {
        chatMessagesContainer.innerHTML = `
            <div style="text-align:center;color:#c4b5fd;font-size:0.8rem;margin:auto;padding:1rem;">
                No messages yet. Say hi, share a clip, or drop your Game ID to team up!
            </div>
        `;
        return;
    }

    chatMessagesContainer.innerHTML = teamChatMessages.map(msg => {
        const isOwn = currentUname && msg.authorUsername &&
            msg.authorUsername.toLowerCase() === currentUname;
        const displayName = msg.authorName || msg.authorUsername || 'Player';
        const initial = displayName.charAt(0).toUpperCase();
        const roleBadge = msg.authorRole ? ` • ${msg.authorRole}` : '';

        const quoteHtml = msg.replyTo
            ? `<div class="bubble-quote"><strong>${escapeHTML(msg.replyTo.authorName)}:</strong> ${escapeHTML(msg.replyTo.text)}</div>`
            : '';

        let mediaHtml = '';
        if (msg.media && msg.media.src) {
            if (msg.media.type === 'video') {
                mediaHtml = `<video src="${msg.media.src}" controls playsinline preload="metadata" style="max-width:100%;max-height:180px;border-radius:8px;display:block;margin-bottom:${msg.text ? '6px' : '0'};"></video>`;
            } else {
                mediaHtml = `<img src="${msg.media.src}" alt="Shared photo" style="max-width:100%;max-height:180px;border-radius:8px;display:block;margin-bottom:${msg.text ? '6px' : '0'};">`;
            }
        }

        const textHtml = msg.text
            ? `<span class="bubble-text">${escapeHTML(msg.text)}${msg.edited ? ' <small style="opacity:0.65;">(edited)</small>' : ''}</span>`
            : '';

        const editBtnHtml = isOwn && msg.text
            ? `<button type="button" class="msg-menu-item msg-edit-btn" data-id="${escapeHTML(msg.id)}"><i class="fas fa-pen"></i> Edit</button>`
            : '';
        const removeBtnHtml = isOwn
            ? `<button type="button" class="msg-menu-item remove msg-remove-btn" data-id="${escapeHTML(msg.id)}"><i class="fas fa-trash"></i> Remove</button>`
            : '';

        return `
            <div class="bubble-row ${isOwn ? 'own' : ''}" data-msg-id="${escapeHTML(msg.id)}">
                <div class="bubble-avatar">${escapeHTML(initial)}</div>
                <div class="bubble-wrap">
                    <div class="bubble-meta">${escapeHTML(displayName)}${escapeHTML(roleBadge)}</div>
                    <div class="bubble-main-row">
                        <div class="bubble-box">
                            ${quoteHtml}
                            ${mediaHtml}
                            ${textHtml}
                        </div>
                        <div class="bubble-side-controls">
                            <button type="button" class="msg-quick-reply-btn" data-id="${escapeHTML(msg.id)}" title="Reply">
                                <i class="fas fa-reply"></i>
                            </button>
                            <div class="msg-menu-wrap">
                                <button type="button" class="msg-dots-btn" data-id="${escapeHTML(msg.id)}" title="More actions">
                                    <i class="fas fa-ellipsis-vertical"></i>
                                </button>
                                <div class="msg-menu-dropdown" data-menu-id="${escapeHTML(msg.id)}">
                                    <button type="button" class="msg-menu-item msg-reply-menu-btn" data-id="${escapeHTML(msg.id)}">
                                        <i class="fas fa-reply"></i> Reply
                                    </button>
                                    ${editBtnHtml}
                                    ${removeBtnHtml}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
}

if (chatMessagesContainer) {
    chatMessagesContainer.addEventListener('click', (e) => {
        const quickReply = e.target.closest('.msg-quick-reply-btn');
        const menuReply = e.target.closest('.msg-reply-menu-btn');
        const dotsBtn = e.target.closest('.msg-dots-btn');
        const editBtn = e.target.closest('.msg-edit-btn');
        const removeBtn = e.target.closest('.msg-remove-btn');

        const targetBtn = quickReply || menuReply || dotsBtn || editBtn || removeBtn;
        if (!targetBtn) return;

        const msgId = targetBtn.getAttribute('data-id');
        const msgObj = teamChatMessages.find(m => m.id === msgId);
        if (!msgObj) return;

        if (quickReply || menuReply) {
            closeAllMessageMenus();
            setReplyTarget(msgObj);
            return;
        }

        if (dotsBtn) {
            e.stopPropagation();
            const menu = chatMessagesContainer.querySelector(`.msg-menu-dropdown[data-menu-id="${CSS.escape(msgId)}"]`);
            const wasOpen = menu && menu.classList.contains('open');
            closeAllMessageMenus();
            if (menu && !wasOpen) {
                menu.classList.add('open');
            }
            return;
        }

        if (editBtn) {
            closeAllMessageMenus();
            const updatedText = prompt("Edit your message:", msgObj.text);
            if (updatedText !== null && updatedText.trim() !== "" && updatedText.trim() !== msgObj.text) {
                const cleanText = updatedText.trim();
                msgObj.text = cleanText;
                msgObj.edited = true;
                localStorage.setItem('astral_team_chat', JSON.stringify(teamChatMessages));
                renderChatMessages();
                const ref = getChatDbRef();
                if (ref) {
                    ref.child(msgId).update({ text: cleanText, edited: true })
                        .catch(err => console.error("Firebase chat edit error:", err));
                }
            }
            return;
        }

        if (removeBtn) {
            closeAllMessageMenus();
            teamChatMessages = teamChatMessages.filter(m => m.id !== msgId);
            if (replyingToMessage && replyingToMessage.id === msgId) {
                setReplyTarget(null);
            }
            localStorage.setItem('astral_team_chat', JSON.stringify(teamChatMessages));
            renderChatMessages();
            const ref = getChatDbRef();
            if (ref) {
                ref.child(msgId).remove()
                    .catch(err => console.error("Firebase chat remove error:", err));
            }
        }
    });
}

function sendChatText(rawText) {
    if (!activeUser) {
        if (chatSyncStatus) chatSyncStatus.textContent = "Please log in first to send chat.";
        return;
    }

    const text = String(rawText || '').trim();
    if (!text && !pendingChatMedia) return;

    const newMsg = {
        id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        authorUsername: activeUser.username,
        authorName: activeUser.displayName || activeUser.username,
        authorRole: activeUser.gameRole || '',
        text,
        media: pendingChatMedia ? { type: pendingChatMedia.type, src: pendingChatMedia.src } : null,
        replyTo: replyingToMessage ? { ...replyingToMessage } : null,
        createdAt: Date.now()
    };

    teamChatMessages.push(newMsg);
    localStorage.setItem('astral_team_chat', JSON.stringify(teamChatMessages));
    clearPendingMedia();
    setReplyTarget(null);
    renderChatMessages();

    const ref = getChatDbRef();
    if (!ref) {
        console.warn("Firebase database ref not initialized.");
        if (chatSyncStatus) chatSyncStatus.textContent = "Saved locally (Firebase not ready)";
        return;
    }

    if (newMsg.media && typeof newMsg.media.src === 'string' && newMsg.media.src.length > 1100000) {
        if (chatSyncStatus) chatSyncStatus.textContent = "Media too large for Realtime DB (< 800 KB)";
        return;
    }

    ref.child(newMsg.id).set(newMsg)
        .then(() => {
            console.log("Saved message to Firebase global_chat:", newMsg.id);
            if (chatSyncStatus) chatSyncStatus.textContent = "Live Messenger sync active";
        })
        .catch((err) => {
            console.error("Failed to write global_chat to Firebase:", err);
            if (chatSyncStatus) {
                chatSyncStatus.textContent = `Firebase write error: ${err.code || err.message}`;
            }
        });
}

if (chatForm) {
    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!activeUser) {
            if (chatSyncStatus) chatSyncStatus.textContent = "Log in first to send chat messages";
            return;
        }
        const val = chatInput ? chatInput.value.trim() : '';
        if (!val && !pendingChatMedia) return;
        sendChatText(val);
        if (chatInput) chatInput.value = '';
    });
}

if (teamTagButtons && teamTagButtons.length) {
    teamTagButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const preset = btn.getAttribute('data-msg');
            if (preset) sendChatText(preset);
        });
    });
}

if (dropIdBtn) {
    dropIdBtn.addEventListener('click', () => {
        if (!activeUser) return;
        const idText = activeUser.idNumber
            ? `🆔 My ID: ${activeUser.idNumber} (${activeUser.gameRole || 'Player'})`
            : `🆔 Gamer Tag: @${activeUser.username} (Set Game ID in Profile)`;
        sendChatText(idText);
    });
}

if (chatBubbleBtn && chatDrawer) {
    chatBubbleBtn.addEventListener('click', () => {
        chatDrawer.classList.toggle('open');
        if (chatDrawer.classList.contains('open')) {
            unreadCount = 0;
            if (unreadBadge) {
                unreadBadge.textContent = '0';
                unreadBadge.style.display = 'none';
            }
            if (chatMessagesContainer) {
                chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
            }
        }
    });
}

if (closeChatBtn && chatDrawer) {
    closeChatBtn.addEventListener('click', () => {
        chatDrawer.classList.remove('open');
    });
}

// --- Music Player & Synced Center Lyrics ---
let filteredSongs = [...songs];

function getFilteredSongs() {
    const q = songSearchInput ? songSearchInput.value.trim().toLowerCase() : '';
    if (!q) return [...songs];
    return songs.filter(
        s => s.title.toLowerCase().includes(q) || s.artist.toLowerCase().includes(q)
    );
}

function renderSongPickerList() {
    if (!songPickerList) return;
    filteredSongs = getFilteredSongs();

    if (!filteredSongs.length) {
        songPickerList.innerHTML = `
            <li style="text-align:center;color:#cbd5e1;font-size:0.8rem;padding:1rem;">
                No songs match your search.
            </li>
        `;
        return;
    }

    const currentSong = songs[currentSongIndex];
    songPickerList.innerHTML = filteredSongs.map(song => {
        const isActive = currentSong && currentSong.id === song.id;
        return `
            <li class="song-choice ${isActive ? 'active' : ''}" data-song-id="${song.id}">
                <img src="${escapeHTML(song.cover)}" alt="${escapeHTML(song.title)}">
                <div class="song-choice-meta">
                    <h4>${escapeHTML(song.title)}</h4>
                    <p>${escapeHTML(song.artist)}</p>
                </div>
            </li>
        `;
    }).join('');
}

if (songPickerList) {
    songPickerList.addEventListener('click', (e) => {
        const item = e.target.closest('.song-choice');
        if (!item) return;
        const songId = Number(item.getAttribute('data-song-id'));
        const idx = songs.findIndex(s => s.id === songId);
        if (idx !== -1) {
            loadSong(idx, true);
        }
    });
}

if (songSearchInput) {
    songSearchInput.addEventListener('input', renderSongPickerList);
}
if (songSearchBtn) {
    songSearchBtn.addEventListener('click', renderSongPickerList);
}

function updatePlayPauseIcon() {
    if (!playPauseSongBtn) return;
    playPauseSongBtn.innerHTML = isPlaying
        ? '<i class="fas fa-pause"></i>'
        : '<i class="fas fa-play"></i>';
}

function updateLyricsDisplay(currentTime) {
    const song = songs[currentSongIndex];
    if (!centerLyricsOverlay) return;

    if (!isPlaying || !song || !Array.isArray(song.lyrics) || !song.lyrics.length) {
        centerLyricsOverlay.classList.remove('visible');
        return;
    }

    centerLyricsOverlay.classList.add('visible');
    if (centerLyricsSongLabel) {
        centerLyricsSongLabel.textContent = `${song.title} • ${song.artist}`;
    }

    let activeIdx = -1;
    for (let i = 0; i < song.lyrics.length; i++) {
        if (currentTime >= song.lyrics[i].time) {
            activeIdx = i;
        } else {
            break;
        }
    }

    if (activeIdx === -1) {
        if (centerPrevLine) centerPrevLine.textContent = '';
        if (centerActiveLine) centerActiveLine.textContent = '♪ ♪ ♪';
        if (centerNextLine) centerNextLine.textContent = song.lyrics[0]?.text || '';
    } else {
        if (centerPrevLine) {
            centerPrevLine.textContent = activeIdx > 0 ? song.lyrics[activeIdx - 1].text : '';
        }
        if (centerActiveLine) {
            centerActiveLine.textContent = song.lyrics[activeIdx].text;
        }
        if (centerNextLine) {
            centerNextLine.textContent = activeIdx < song.lyrics.length - 1
                ? song.lyrics[activeIdx + 1].text
                : '';
        }
    }
}

function loadSong(index, autoPlay = false) {
    if (!songs.length) return;
    currentSongIndex = (index + songs.length) % songs.length;
    const song = songs[currentSongIndex];

    if (nowPlayingArt) nowPlayingArt.src = song.cover;
    if (nowPlayingTitle) nowPlayingTitle.textContent = song.title;
    if (nowPlayingArtist) nowPlayingArtist.textContent = song.artist;
    if (progressBarFill) progressBarFill.style.width = '0%';
    if (currentTimeLabel) currentTimeLabel.textContent = '0:00';
    if (durationLabel) durationLabel.textContent = '0:00';

    if (audioPlayer) {
        audioPlayer.src = song.audioSrc;
        audioPlayer.load();
    }

    renderSongPickerList();
    updateLyricsDisplay(0);

    if (autoPlay && audioPlayer) {
        audioPlayer.play().then(() => {
            isPlaying = true;
            updatePlayPauseIcon();
            updateLyricsDisplay(audioPlayer.currentTime);
        }).catch(() => {
            isPlaying = false;
            updatePlayPauseIcon();
            updateLyricsDisplay(0);
        });
    } else {
        isPlaying = false;
        updatePlayPauseIcon();
        updateLyricsDisplay(0);
    }
}

if (playPauseSongBtn && audioPlayer) {
    playPauseSongBtn.addEventListener('click', () => {
        if (!audioPlayer.src) {
            loadSong(currentSongIndex, true);
            return;
        }
        if (audioPlayer.paused) {
            audioPlayer.play().then(() => {
                isPlaying = true;
                updatePlayPauseIcon();
                updateLyricsDisplay(audioPlayer.currentTime);
            }).catch(() => {});
        } else {
            audioPlayer.pause();
            isPlaying = false;
            updatePlayPauseIcon();
            updateLyricsDisplay(audioPlayer.currentTime);
        }
    });
}

if (prevSongBtn) {
    prevSongBtn.addEventListener('click', () => loadSong(currentSongIndex - 1, isPlaying));
}

if (nextSongBtn) {
    nextSongBtn.addEventListener('click', () => loadSong(currentSongIndex + 1, isPlaying));
}

if (audioPlayer) {
    if (volumeSlider) {
        audioPlayer.volume = Number(volumeSlider.value) || 0.75;
        volumeSlider.addEventListener('input', () => {
            audioPlayer.volume = Number(volumeSlider.value);
        });
    }

    audioPlayer.addEventListener('loadedmetadata', () => {
        if (durationLabel) {
            durationLabel.textContent = formatTime(audioPlayer.duration);
        }
    });

    audioPlayer.addEventListener('timeupdate', () => {
        if (!audioPlayer.duration) return;
        const pct = (audioPlayer.currentTime / audioPlayer.duration) * 100;
        if (progressBarFill) progressBarFill.style.width = `${Math.min(100, Math.max(0, pct))}%`;
        if (currentTimeLabel) currentTimeLabel.textContent = formatTime(audioPlayer.currentTime);
        updateLyricsDisplay(audioPlayer.currentTime);
    });

    audioPlayer.addEventListener('ended', () => {
        loadSong(currentSongIndex + 1, true);
    });

    audioPlayer.addEventListener('pause', () => {
        isPlaying = false;
        updatePlayPauseIcon();
        updateLyricsDisplay(audioPlayer.currentTime);
    });

    audioPlayer.addEventListener('play', () => {
        isPlaying = true;
        updatePlayPauseIcon();
        updateLyricsDisplay(audioPlayer.currentTime);
    });
}

if (progressBarContainer && audioPlayer) {
    progressBarContainer.addEventListener('click', (e) => {
        if (!audioPlayer.duration) return;
        const rect = progressBarContainer.getBoundingClientRect();
        const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
        audioPlayer.currentTime = ratio * audioPlayer.duration;
        updateLyricsDisplay(audioPlayer.currentTime);
    });
}

if (toggleMusicSlideBtn && musicSlidePanel) {
    toggleMusicSlideBtn.addEventListener('click', () => {
        musicSlidePanel.classList.toggle('collapsed');
    });
}

// --- Initial App Boot ---
loadSong(0, false);
if (activeUser) {
    enterHomePage();
} else {
    showAuthView('login');
}