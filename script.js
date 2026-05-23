const videoElement = document.getElementsByClassName('input_video')[0];
const canvasElement = document.getElementsByClassName('output_canvas')[0];
const canvasCtx = canvasElement.getContext('2d');
const gestureOutput = document.getElementById('gestureOutput');
const sentenceLog = document.getElementById('sentenceLog');
const autoSpeakToggle = document.getElementById('autoSpeakToggle');
const speakBtn = document.getElementById('speakBtn');
const clearBtn = document.getElementById('clearBtn');
const loadingOverlay = document.getElementById('loading');
const detectionBox = document.querySelector('.detection-box');

// ============================================
// Gesture Setup 
// ============================================

const knownGestures = [
    fp.Gestures.VictoryGesture,    // Recognizes 'V' or Peace sign
    fp.Gestures.ThumbsUpGesture    // Recognizes Thumbs Up
];

// Define Custom 'Hello' Gesture (Open Palm)
const helloGesture = new fp.GestureDescription('Hello');
for(let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    helloGesture.addCurl(finger, fp.FingerCurl.NoCurl, 1.0);
}
helloGesture.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 1.0);
knownGestures.push(helloGesture);

// Define Custom 'No' Gesture (Thumbs Down)
const thumbsDownGesture = new fp.GestureDescription('No');
thumbsDownGesture.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 1.0);
thumbsDownGesture.addDirection(fp.Finger.Thumb, fp.FingerDirection.VerticalDown, 1.0);
thumbsDownGesture.addDirection(fp.Finger.Thumb, fp.FingerDirection.DiagonalDownLeft, 1.0);
thumbsDownGesture.addDirection(fp.Finger.Thumb, fp.FingerDirection.DiagonalDownRight, 1.0);
for(let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    thumbsDownGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}
knownGestures.push(thumbsDownGesture);

// Define Custom 'I Love You' Gesture
const ilyGesture = new fp.GestureDescription('ILY');
ilyGesture.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 1.0);
ilyGesture.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
ilyGesture.addCurl(fp.Finger.Pinky, fp.FingerCurl.NoCurl, 1.0);
for(let finger of [fp.Finger.Middle, fp.Finger.Ring]) {
    ilyGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
    ilyGesture.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
}
knownGestures.push(ilyGesture);

// Define Custom 'Point' Gesture
const pointGesture = new fp.GestureDescription('Point');
pointGesture.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
for(let finger of [fp.Finger.Thumb, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    pointGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
    pointGesture.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
}
knownGestures.push(pointGesture);

// Define Custom 'Call Me' Gesture
const callMeGesture = new fp.GestureDescription('CallMe');
callMeGesture.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 1.0);
callMeGesture.addCurl(fp.Finger.Pinky, fp.FingerCurl.NoCurl, 1.0);
for(let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring]) {
    callMeGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
    callMeGesture.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
}
knownGestures.push(callMeGesture);

// Define Custom 'Fist' Gesture
const fistGesture = new fp.GestureDescription('Fist');
for(let finger of [fp.Finger.Thumb, fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    fistGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
    fistGesture.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
}
knownGestures.push(fistGesture);

// Define Custom 'Ok' Gesture
const okGesture = new fp.GestureDescription('Ok');
okGesture.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 1.0);
okGesture.addCurl(fp.Finger.Index, fp.FingerCurl.HalfCurl, 1.0);
for(let finger of [fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    okGesture.addCurl(finger, fp.FingerCurl.NoCurl, 1.0);
}
knownGestures.push(okGesture);

// Define Custom 'L' Gesture
const lGesture = new fp.GestureDescription('L_Sign');
lGesture.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 1.0);
lGesture.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
for(let finger of [fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    lGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
    lGesture.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
}
knownGestures.push(lGesture);

// Define Custom 'Rock On' Gesture
const rockOnGesture = new fp.GestureDescription('RockOn');
rockOnGesture.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
rockOnGesture.addCurl(fp.Finger.Pinky, fp.FingerCurl.NoCurl, 1.0);
for(let finger of [fp.Finger.Thumb, fp.Finger.Middle, fp.Finger.Ring]) {
    rockOnGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
    rockOnGesture.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
}
knownGestures.push(rockOnGesture);

// Define Custom 'Three' Gesture
const threeGesture = new fp.GestureDescription('Three');
threeGesture.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
threeGesture.addCurl(fp.Finger.Middle, fp.FingerCurl.NoCurl, 1.0);
threeGesture.addCurl(fp.Finger.Ring, fp.FingerCurl.NoCurl, 1.0);
for(let finger of [fp.Finger.Thumb, fp.Finger.Pinky]) {
    threeGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
    threeGesture.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
}
knownGestures.push(threeGesture);

// Initialize Fingerpose Estimator
// Define Custom 'Hi' Gesture
const hiGesture = new fp.GestureDescription('Hi');
hiGesture.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 1.0);
for(let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    hiGesture.addCurl(finger, fp.FingerCurl.NoCurl, 1.0);
}
knownGestures.push(hiGesture);

// Define Custom 'Thank You' Gesture
const thankYouGesture = new fp.GestureDescription('ThankYou');
for(let finger of [fp.Finger.Thumb, fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    thankYouGesture.addCurl(finger, fp.FingerCurl.NoCurl, 1.0);
    thankYouGesture.addDirection(finger, fp.FingerDirection.VerticalDown, 1.0);
}
knownGestures.push(thankYouGesture);

// Define Custom 'Welcome' Gesture
const welcomeGesture = new fp.GestureDescription('Welcome');
for(let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    welcomeGesture.addCurl(finger, fp.FingerCurl.HalfCurl, 1.0);
}
welcomeGesture.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 1.0);
knownGestures.push(welcomeGesture);

// Define Custom 'Sorry' Gesture
const sorryGesture = new fp.GestureDescription('Sorry');
for(let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    sorryGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}
sorryGesture.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 1.0);
sorryGesture.addDirection(fp.Finger.Thumb, fp.FingerDirection.HorizontalLeft, 1.0);
sorryGesture.addDirection(fp.Finger.Thumb, fp.FingerDirection.HorizontalRight, 1.0);
knownGestures.push(sorryGesture);

// Define Custom 'Please' Gesture
const pleaseGesture = new fp.GestureDescription('Please');
for(let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    pleaseGesture.addCurl(finger, fp.FingerCurl.NoCurl, 1.0);
    pleaseGesture.addDirection(finger, fp.FingerDirection.DiagonalUpRight, 1.0);
    pleaseGesture.addDirection(finger, fp.FingerDirection.DiagonalUpLeft, 1.0);
}
pleaseGesture.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 1.0);
knownGestures.push(pleaseGesture);

// Define Custom 'Excuse Me' Gesture
const excuseMeGesture = new fp.GestureDescription('ExcuseMe');
for(let finger of [fp.Finger.Thumb, fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    excuseMeGesture.addCurl(finger, fp.FingerCurl.HalfCurl, 1.0);
}
knownGestures.push(excuseMeGesture);

const GE = new fp.GestureEstimator(knownGestures);

// ============================================
// State & Speech Logic
// ============================================

let currentGesture = '';
let gestureConfirmCount = 0;
const GESTURE_CONFIRM_THRESHOLD = 8; // User must hold sign for 8 consecutive frames
let lastSpokenGesture = '';

const synth = window.speechSynthesis;

function speak(text) {
    if (text && text !== "Waiting...") {
        // Cancel any ongoing speech to ensure immediate playback
        synth.cancel();

        // Try playing native TTS
        const utterThis = new SpeechSynthesisUtterance(text);
        
        // Settings to try and emulate a softer, more "actress-like" tone
        utterThis.pitch = 1.2; // Slightly higher pitch for a softer voice
        utterThis.rate = 0.95; // Smooth, natural pacing
        utterThis.volume = 1.0; 
        
        const voices = synth.getVoices();
        
        // Search specifically for a "Samantha" voice if the OS/Browser has it installed
        // otherwise fallback to Tamil Female (Heera)
        let taVoice = voices.find(v => v.lang.startsWith('ta') && v.name.includes('Samantha'));
        if (!taVoice) taVoice = voices.find(v => v.lang.startsWith('ta') && (v.name.includes('Heera') || v.name.toLowerCase().includes('female')));
        if (!taVoice) taVoice = voices.find(v => v.lang.startsWith('ta'));
        
        if (taVoice) {
            utterThis.voice = taVoice;
            utterThis.lang = 'ta-IN';
        } else {
            // Fall back to phonetic pronunciation using an English Female voice prioritizing "Samantha"
            const fallbackText = phoneticMap[text] || text;
            utterThis.text = fallbackText;
            
            let enVoice = voices.find(v => v.lang.startsWith('en') && v.name.includes('Samantha'));
            if (!enVoice) enVoice = voices.find(v => v.lang.startsWith('en') && (v.name.includes('Zira') || v.name.toLowerCase().includes('female') || v.name.includes('Victoria')));
            if (!enVoice) enVoice = voices.find(v => v.lang.startsWith('en'));
            
            if (enVoice) {
                utterThis.voice = enVoice;
            }
            utterThis.lang = 'en-US';
        }
        
        synth.speak(utterThis);
        
        // Log to UI
        const logEntry = document.createElement('div');
        logEntry.className = 'log-entry';
        const date = new Date();
        logEntry.innerText = `[${date.toLocaleTimeString()}] Translated: "${text}"`;
        sentenceLog.appendChild(logEntry);
        sentenceLog.scrollTop = sentenceLog.scrollHeight;
    }
}

// Format API string names to user-friendly text (mapped to Tamil)
const gestureMap = {
    'thumbs_up': 'ஆம்',
    'Hi': 'ஹாய்',
    'Hello': 'ஹலோ',
    'victory': 'அமைதி',
    'No': 'இல்லை',
    'ILY': 'நான் உன்னை நேசிக்கிறேன்',
    'Point': 'அங்கே பார்',
    'CallMe': 'என்னை கூப்பிடு',
    'Fist': 'பிடி',
    'Ok': 'அருமை',
    'L_Sign': 'நெருக்கடி',
    'RockOn': 'சூப்பர்',
    'Three': 'மூன்று',
    'Prayer': 'நமஸ்தே',
    'ThankYou': 'நன்றி',
    'Welcome': 'நல்வரவு',
    'Sorry': 'மன்னிக்கவும்',
    'Please': 'தயவுசெய்து',
    'ExcuseMe': 'என்னை மன்னிக்கவும்',
    'DoubleThumbsUp': 'மிகவும் நன்று',
    'DoublePeace': 'இரட்டை வெற்றி',
    'DoubleNo': 'மிகவும் மோசம்', 
    'DoublePoint': 'அனைவரும் பாருங்கள்',
    'DoubleFist': 'வலுவான பிடி', 
    'DoubleL': 'பெரிய தோல்வி'
};

const phoneticMap = {
    'ஆம்': 'Aam',
    'ஹாய்': 'Hai',
    'ஹலோ': 'Hello',
    'அமைதி': 'Amaidhi',
    'இல்லை': 'Illai',
    'நான் உன்னை நேசிக்கிறேன்': 'Naan unnai nesikkiren',
    'அங்கே பார்': 'Angay paar',
    'என்னை கூப்பிடு': 'Ennai kooppidu',
    'பிடி': 'Pidi',
    'சரி': 'Sari',
    'நெருக்கடி': 'Nerukkadi',
    'சூப்பர்': 'Super',
    'மூன்று': 'Moondru',
    'வணக்கம்': 'Vanakkam',
    'நமஸ்தே': 'Namaste',
    'நன்றி': 'Nandri',
    'நல்வரவு': 'Nalvaravu',
    'மன்னிக்கவும்': 'Mannikkavum',
    'தயவுசெய்து': 'Thayavuseithu',
    'என்னை மன்னிக்கவும்': 'Ennai mannikkavum',
    'அருமை': 'Arumai',
    'மிகவும் நன்று': 'Migavum nandru',
    'இரட்டை வெற்றி': 'Erattai vetri',
    'மிகவும் மோசம்': 'Migavum mosam',
    'அனைவரும் பாருங்கள்': 'Anaivarum paarungal',
    'வலுவான பிடி': 'Valuvaana pidi',
    'பெரிய தோல்வி': 'Periya tholvi'
};

// ============================================
// MediaPipe Integration
// ============================================

function onResults(results) {
    // Hide loading overlay once we get our first frame parsed
    loadingOverlay.style.display = 'none';

    canvasCtx.save();
    canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);
    
    // Draw Hand Landmarks
    if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
        let activeGestures = [];
        
        for (const landmarks of results.multiHandLandmarks) {
            // Draw skeleton
            drawConnectors(canvasCtx, landmarks, HAND_CONNECTIONS, {color: '#38bdf8', lineWidth: 4});
            drawLandmarks(canvasCtx, landmarks, {color: '#f8fafc', lineWidth: 2, radius: 4});
            
            // Format 3D landmarks for Fingerpose
            const fpLandmarks = landmarks.map(lm => [lm.x * canvasElement.width, lm.y * canvasElement.height, lm.z * 100]);
            
            // Lower threshold slightly to 7.0 for better hand detection
            const estimatedGestures = GE.estimate(fpLandmarks, 7.0); 
            
            if (estimatedGestures && estimatedGestures.gestures.length > 0) {
                const bestGesture = estimatedGestures.gestures.reduce((p, c) => { 
                    return (p.score > c.score) ? p : c;
                });
                activeGestures.push(bestGesture.name);
            } else {
                activeGestures.push("Unknown");
            }
        }
        
        let finalRawGesture = "Waiting...";
        
        if (results.multiHandLandmarks.length === 2) {
            // We have two hands visible. Check if at least one matches to trigger a double gesture.
            let hands = activeGestures.filter(g => g !== 'Unknown');
            
            // This is forgiving since Fingerpose often struggles with the less dominant hand.
            if (hands.includes('Hello')) {
                finalRawGesture = 'Prayer';
            } else if (hands.includes('thumbs_up')) {
                finalRawGesture = 'DoubleThumbsUp';
            } else if (hands.includes('victory')) {
                finalRawGesture = 'DoublePeace';
            } else if (hands.includes('No')) {
                finalRawGesture = 'DoubleNo';
            } else if (hands.includes('Point')) {
                finalRawGesture = 'DoublePoint';
            } else if (hands.includes('Fist')) {
                finalRawGesture = 'DoubleFist';
            } else if (hands.includes('L_Sign')) {
                finalRawGesture = 'DoubleL';
            } else {
                // Fallback to whichever hand is recognized
                finalRawGesture = hands.length > 0 ? hands[0] : "Waiting...";
            }
        } else if (results.multiHandLandmarks.length === 1) {
            finalRawGesture = activeGestures[0] === 'Unknown' ? "Waiting..." : activeGestures[0];
        }

        if (finalRawGesture !== "Waiting...") {
            const uiGestureName = gestureMap[finalRawGesture] || finalRawGesture;
            
            if (uiGestureName === currentGesture) {
                gestureConfirmCount++;
            } else {
                currentGesture = uiGestureName;
                gestureConfirmCount = 0;
            }
            
            if (gestureConfirmCount === GESTURE_CONFIRM_THRESHOLD) {
                gestureOutput.innerText = uiGestureName;
                detectionBox.classList.add('detected');
                
                if (autoSpeakToggle.checked && uiGestureName !== lastSpokenGesture) {
                    speak(uiGestureName);
                    lastSpokenGesture = uiGestureName;
                }
                
                gestureConfirmCount = 0;
            }
        } else {
            detectionBox.classList.remove('detected');
        }
    } else {
        // No hands detected in frame
        gestureOutput.innerText = "Waiting...";
        detectionBox.classList.remove('detected');
        
        // Re-arm the auto-speaker when hand leaves view
        lastSpokenGesture = '';
        currentGesture = '';
        gestureConfirmCount = 0;
    }
    canvasCtx.restore();
}

const hands = new Hands({locateFile: (file) => {
  return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
}});

hands.setOptions({
  maxNumHands: 2, // Track up to 2 hands for double hand signs
  modelComplexity: 1,
  minDetectionConfidence: 0.7,
  minTrackingConfidence: 0.7
});

hands.onResults(onResults);

const camera = new Camera(videoElement, {
  onFrame: async () => {
    await hands.send({image: videoElement});
  },
  width: 640,
  height: 480
});

// Boot up!
camera.start();

// ============================================
// UI Listeners
// ============================================

speakBtn.addEventListener('click', () => {
    const text = gestureOutput.innerText;
    speak(text);
});

clearBtn.addEventListener('click', () => {
    sentenceLog.innerHTML = '';
});

// Ensures voices load on browsers that load them asynchronously
window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices();
};
