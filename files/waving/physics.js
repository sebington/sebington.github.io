/* The maths of WAVING (1998), transcribed from the tokenised Visual Basic
   code in FRMSUPER, FOURIER, FRMPHASO, DIFFRAC and FRMPHOTO.
   Pure functions only, no DOM. */
const Physics = (() => {
  const PI = Math.PI;

  /* Superposition. Wave 1 carries the phase, wave 2 never does. */
  const wave = (a, om, phase, x) => a * Math.cos(om * x + phase);

  /* Resultant amplitude as FRMSUPER prints it; null is shown as "N/A". */
  function resultant(a1, om1, a2, om2, phase) {
    if (om1 === om2) return Math.hypot(a1 + a2 * Math.cos(phase), a2 * Math.sin(phase));
    if (a2 === 0) return a1;
    return null;
  }

  /* (sin a / a)^2 and (sin nd / sin d)^2. The original divided by zero on
     exact zeros and relied on Single rounding to miss them. Limits used here. */
  const sinc2 = a => (Math.abs(a) < 1e-9 ? 1 : (Math.sin(a) / a) ** 2);
  const grating2 = (n, d) => {
    const s = Math.sin(d);
    return Math.abs(s) < 1e-9 ? n * n : (Math.sin(n * d) / s) ** 2;
  };

  /* x is the deviation angle in degrees. */
  function intensity({ width, spacing, lambda, slits, i0 }, x) {
    const s = Math.sin(x * 2 * PI / 360);
    return i0 * sinc2(PI * width * s / lambda) * grating2(slits, PI * spacing * s / lambda);
  }
  function envelope({ width, lambda, slits, i0 }, x) {
    const s = Math.sin(x * 2 * PI / 360);
    return i0 * slits * slits * sinc2(PI * width * s / lambda);
  }

  /* Fourier partial sums. `terms` counts non-zero harmonics, 1 to 20.
     z and step are the original sample count and x increment. */
  const FOURIER = {
    square:   { z: 1256, step: 0.005, term: (k, x) => { const n = 2 * k - 1; return Math.sin(n * x) / n; } },
    triangle: { z: 314,  step: 0.05,  term: (k, x) => { const n = 2 * k - 1; return 2 * (-2 / (n * n * PI * PI)) * Math.cos(n * x); } },
    sawtooth: { z: 1256, step: 0.01,  term: (n, x) => ((-1) ** (n + 1)) / (n * PI) * Math.sin(n * x) }
  };
  function fourier(shape, terms) {
    const f = FOURIER[shape], out = [];
    for (let s = 0; s <= f.z; s++) {
      let y = 0;
      for (let k = 1; k <= terms; k++) y += f.term(k, s * f.step);
      out.push([s / f.z, y]);
    }
    return out;
  }

  /* One photon: a random angle, a random height on the screen, and a random
     number that must fall under the intensity curve. Null means rejected. */
  const PHOTON = { size: 60, tries: 100000, i0: 0.25, slits: 2 };
  function photon(p, rnd = Math.random) {
    const y1 = rnd(), y2 = rnd();
    const x = (2 * PHOTON.size + 1) * rnd() - PHOTON.size;
    return y1 < intensity({ ...p, slits: PHOTON.slits, i0: PHOTON.i0 }, x) ? [x, y2] : null;
  }

  return { PI, wave, resultant, intensity, envelope, fourier, photon, PHOTON };
})();
if (typeof module !== 'undefined') module.exports = Physics;
