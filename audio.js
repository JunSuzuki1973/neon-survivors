class RetroAudio {
    constructor() {
        this.ctx = null;
        this.muted = false;
        this.volume = 0.3; // Default master volume
        this.bgm = null;
    }

    init() {
        if (!this.ctx) {
            // Lazy initialization on first user interaction
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (AudioContextClass) {
                this.ctx = new AudioContextClass();
            }
        }
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
        if (!this.bgm) {
            this.bgm = new Audio('The_Last_Jump.mp3');
            this.bgm.loop = true;
        }
    }

    playBGM() {
        this.init();
        if (this.bgm) {
            this.bgm.volume = this.muted ? 0 : this.volume;
            this.bgm.play().catch(e => console.log("BGM play failed", e));
        }
    }

    stopBGM() {
        if (this.bgm) {
            this.bgm.pause();
            this.bgm.currentTime = 0;
        }
    }

    setVolume(val) {
        this.volume = val;
        this.syncBGMVolume();
    }

    syncBGMVolume() {
        if (this.bgm) {
            this.bgm.volume = this.muted ? 0 : this.volume;
        }
    }

    // Helper to create master gain node and connect to destination
    createSoundChain(duration) {
        this.init();
        if (!this.ctx) return null;

        const osc = this.ctx.createOscillator();
        const gainNode = this.ctx.createGain();

        osc.connect(gainNode);
        gainNode.connect(this.ctx.destination);

        // Apply master volume
        gainNode.gain.setValueAtTime(0, this.ctx.currentTime);
        
        return { osc, gainNode, time: this.ctx.currentTime };
    }

    // White noise generator helper
    createNoiseChain(duration) {
        this.init();
        if (!this.ctx) return null;

        const bufferSize = this.ctx.sampleRate * duration;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }

        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = this.ctx.createBiquadFilter();
        const gainNode = this.ctx.createGain();

        noise.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(this.ctx.destination);

        gainNode.gain.setValueAtTime(0, this.ctx.currentTime);

        return { noise, filter, gainNode, time: this.ctx.currentTime };
    }

    playJump() {
        if (this.muted) return;
        const chain = this.createSoundChain(0.15);
        if (!chain) return;

        const { osc, gainNode, time } = chain;
        osc.type = 'triangle';

        // Sweep pitch upwards
        osc.frequency.setValueAtTime(150, time);
        osc.frequency.exponentialRampToValueAtTime(600, time + 0.15);

        // Volume envelope
        gainNode.gain.setValueAtTime(0.01, time);
        gainNode.gain.linearRampToValueAtTime(this.volume * 0.8, time + 0.02);
        gainNode.gain.exponentialRampToValueAtTime(0.01, time + 0.15);

        osc.start(time);
        osc.stop(time + 0.15);
    }

    playShoot() {
        if (this.muted) return;
        const chain = this.createSoundChain(0.12);
        if (!chain) return;

        const { osc, gainNode, time } = chain;
        osc.type = 'square';

        // Sweep pitch downwards
        osc.frequency.setValueAtTime(880, time);
        osc.frequency.exponentialRampToValueAtTime(110, time + 0.12);

        // Volume envelope
        gainNode.gain.setValueAtTime(0.01, time);
        gainNode.gain.linearRampToValueAtTime(this.volume * 0.5, time + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.01, time + 0.12);

        osc.start(time);
        osc.stop(time + 0.12);
    }

    playMelee() {
        if (this.muted) return;
        // Melee is a quick low-pass noise whoosh
        const chain = this.createNoiseChain(0.15);
        if (!chain) return;

        const { noise, filter, gainNode, time } = chain;
        
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1000, time);
        filter.frequency.exponentialRampToValueAtTime(100, time + 0.15);

        gainNode.gain.setValueAtTime(0.01, time);
        gainNode.gain.linearRampToValueAtTime(this.volume * 1.2, time + 0.03);
        gainNode.gain.exponentialRampToValueAtTime(0.01, time + 0.15);

        noise.start(time);
        noise.stop(time + 0.15);
    }

    playHit() {
        if (this.muted) return;
        // Enemy hit is a short blunt thud
        const chain = this.createSoundChain(0.08);
        if (!chain) return;

        const { osc, gainNode, time } = chain;
        osc.type = 'sawtooth';

        osc.frequency.setValueAtTime(180, time);
        osc.frequency.linearRampToValueAtTime(60, time + 0.08);

        gainNode.gain.setValueAtTime(0.01, time);
        gainNode.gain.linearRampToValueAtTime(this.volume * 0.7, time + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.01, time + 0.08);

        osc.start(time);
        osc.stop(time + 0.08);
    }

    playGem() {
        if (this.muted) return;
        // Chime: two high pitched notes in quick succession (B5 -> E6)
        this.init();
        if (!this.ctx) return;

        const playNote = (freq, delay, duration) => {
            const osc = this.ctx.createOscillator();
            const gainNode = this.ctx.createGain();
            osc.connect(gainNode);
            gainNode.connect(this.ctx.destination);

            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, this.ctx.currentTime + delay);
            
            gainNode.gain.setValueAtTime(0, this.ctx.currentTime + delay);
            gainNode.gain.linearRampToValueAtTime(this.volume * 0.6, this.ctx.currentTime + delay + 0.02);
            gainNode.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + delay + duration);

            osc.start(this.ctx.currentTime + delay);
            osc.stop(this.ctx.currentTime + delay + duration);
        };

        playNote(987.77, 0, 0.08);   // B5
        playNote(1318.51, 0.06, 0.15); // E6
    }

    playLevelUp() {
        if (this.muted) return;
        // Ascending arpeggio: C5 -> E5 -> G5 -> C6
        this.init();
        if (!this.ctx) return;

        const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
        const noteDuration = 0.08;
        
        notes.forEach((freq, idx) => {
            const delay = idx * 0.06;
            const osc = this.ctx.createOscillator();
            const gainNode = this.ctx.createGain();
            osc.connect(gainNode);
            gainNode.connect(this.ctx.destination);

            osc.type = 'square';
            osc.frequency.setValueAtTime(freq, this.ctx.currentTime + delay);

            gainNode.gain.setValueAtTime(0, this.ctx.currentTime + delay);
            gainNode.gain.linearRampToValueAtTime(this.volume * 0.7, this.ctx.currentTime + delay + 0.01);
            gainNode.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + delay + 0.2);

            osc.start(this.ctx.currentTime + delay);
            osc.stop(this.ctx.currentTime + delay + 0.2);
        });
    }

    playDamage() {
        if (this.muted) return;
        // Harsh noise crash for player damage
        const chain = this.createNoiseChain(0.25);
        if (!chain) return;

        const { noise, filter, gainNode, time } = chain;
        
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(300, time);
        filter.frequency.linearRampToValueAtTime(80, time + 0.25);

        gainNode.gain.setValueAtTime(0.01, time);
        gainNode.gain.linearRampToValueAtTime(this.volume * 1.5, time + 0.05);
        gainNode.gain.exponentialRampToValueAtTime(0.01, time + 0.25);

        noise.start(time);
        noise.stop(time + 0.25);
    }

    playBoss() {
        if (this.muted) return;
        // Low scary rumble for boss spawns
        const chain = this.createSoundChain(0.6);
        if (!chain) return;

        const { osc, gainNode, time } = chain;
        osc.type = 'sawtooth';

        // Descending pitch
        osc.frequency.setValueAtTime(90, time);
        osc.frequency.linearRampToValueAtTime(35, time + 0.6);

        // Add low frequency oscillator (tremolo)
        const lfo = this.ctx.createOscillator();
        const lfoGain = this.ctx.createGain();
        lfo.frequency.value = 10; // 10Hz wobble
        lfoGain.gain.value = 20;

        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);

        gainNode.gain.setValueAtTime(0.01, time);
        gainNode.gain.linearRampToValueAtTime(this.volume * 1.3, time + 0.1);
        gainNode.gain.exponentialRampToValueAtTime(0.01, time + 0.6);

        lfo.start(time);
        osc.start(time);
        
        lfo.stop(time + 0.6);
        osc.stop(time + 0.6);
    }

    playGameOver() {
        if (this.muted) return;
        // Descending sad scale
        this.init();
        if (!this.ctx) return;

        const notes = [392.00, 349.23, 311.13, 261.63]; // G4 -> F4 -> Eb4 -> C4 (Minor sweep)
        
        notes.forEach((freq, idx) => {
            const delay = idx * 0.2;
            const osc = this.ctx.createOscillator();
            const gainNode = this.ctx.createGain();
            osc.connect(gainNode);
            gainNode.connect(this.ctx.destination);

            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, this.ctx.currentTime + delay);

            gainNode.gain.setValueAtTime(0, this.ctx.currentTime + delay);
            gainNode.gain.linearRampToValueAtTime(this.volume * 0.8, this.ctx.currentTime + delay + 0.05);
            gainNode.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + delay + 0.4);

            osc.start(this.ctx.currentTime + delay);
            osc.stop(this.ctx.currentTime + delay + 0.45);
        });
    }
}

// Global audio object
const gameAudio = new RetroAudio();
window.gameAudio = gameAudio;
