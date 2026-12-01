// Synthesised ambient bed (pad + wind + sparse bells). Starts muted; toggleMute() fades it.
(function () {
  const LEVEL = 0.8;
  const OPEN = 6000;
  const MUFFLED = 380;
  const PENTATONIC = [440, 493.88, 554.37, 659.25, 739.99, 880, 987.77, 1108.73];

  const A = {
    isInitialized: false,
    muted: true,
    ctx: null,
    master: null,
    filter: null,

    initAudio() {
      if (this.isInitialized) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = (this.ctx = new AC());

      this.master = ctx.createGain();
      this.master.gain.value = 0;
      this.filter = ctx.createBiquadFilter();
      this.filter.type = 'lowpass';
      this.filter.frequency.value = OPEN;
      this.filter.Q.value = 0.5;
      this.filter.connect(this.master).connect(ctx.destination);

      // Pad: detuned pairs with slow tremolo
      [110, 164.81, 220, 277.18, 329.63].forEach((f, i) => {
        const g = ctx.createGain();
        g.gain.value = 0.045;
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.frequency.value = 0.05 + i * 0.017;
        lfoGain.gain.value = 0.03;
        lfo.connect(lfoGain).connect(g.gain);
        lfo.start();
        [-4, 4].forEach((cents) => {
          const o = ctx.createOscillator();
          o.type = i % 2 ? 'triangle' : 'sine';
          o.frequency.value = f;
          o.detune.value = cents;
          o.connect(g);
          o.start();
        });
        g.connect(this.filter);
      });

      // Wind: looping noise through a drifting band-pass
      const len = ctx.sampleRate * 3;
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) {
        last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
        data[i] = last * 3.5;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buf;
      noise.loop = true;
      const band = ctx.createBiquadFilter();
      band.type = 'bandpass';
      band.frequency.value = 520;
      band.Q.value = 0.6;
      const wind = ctx.createGain();
      wind.gain.value = 0.35;
      const sweep = ctx.createOscillator();
      const sweepGain = ctx.createGain();
      sweep.frequency.value = 0.07;
      sweepGain.gain.value = 260;
      sweep.connect(sweepGain).connect(band.frequency);
      sweep.start();
      noise.connect(band).connect(wind).connect(this.filter);
      noise.start();

      // Bells into a feedback delay
      const delay = ctx.createDelay(1.5);
      delay.delayTime.value = 0.62;
      const fb = ctx.createGain();
      fb.gain.value = 0.45;
      delay.connect(fb).connect(delay);
      const wet = ctx.createGain();
      wet.gain.value = 0.5;
      delay.connect(wet).connect(this.filter);
      this.bellBus = ctx.createGain();
      this.bellBus.connect(this.filter);
      this.bellBus.connect(delay);
      this._bell();

      const wake = () => {
        if (ctx.state === 'suspended' && !this.muted) ctx.resume();
      };
      ['pointerdown', 'keydown', 'touchstart', 'wheel'].forEach((e) =>
        window.addEventListener(e, wake, { passive: true })
      );

      this.isInitialized = true;
    },

    _bell() {
      const ctx = this.ctx;
      if (ctx.state === 'running' && !document.hidden) {
        const t = ctx.currentTime;
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'sine';
        o.frequency.value = PENTATONIC[(Math.random() * PENTATONIC.length) | 0];
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.07, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 3.5);
        o.connect(g).connect(this.bellBus);
        o.start(t);
        o.stop(t + 3.6);
      }
      setTimeout(() => this._bell(), 3500 + Math.random() * 4500);
    },

    toggleMute() {
      this.muted = !this.muted;
      const ctx = this.ctx;
      if (!this.muted && ctx.state !== 'running') ctx.resume();
      this.master.gain.cancelScheduledValues(ctx.currentTime);
      this.master.gain.setTargetAtTime(this.muted ? 0 : LEVEL, ctx.currentTime, 0.6);
      return this.muted;
    },

    setMuffled(on) {
      if (!this.isInitialized) return;
      const now = this.ctx.currentTime;
      this.filter.frequency.cancelScheduledValues(now);
      this.filter.frequency.setTargetAtTime(on ? MUFFLED : OPEN, now, on ? 0.5 : 0.7);
    },
  };

  window.FernAudio = A;
})();
