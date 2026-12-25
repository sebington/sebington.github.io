// Generated from SUPER.RTF, DIFFRAC.RTF and POSTER.RTF (1998). Text is the authors'.
const HELP = {
 "super": {
  "contents": {
   "title": "CONTENTS",
   "html": "<p><a href=\"#\" data-t=\"Intro\">Introduction</a></p><p><a href=\"#\" data-t=\"WaveType\">Various types of waves</a></p><p><a href=\"#\" data-t=\"Maths\">Mathematical description</a></p><p><a href=\"#\" data-t=\"Fourier\">Fourier's idea</a></p><p><a href=\"#\" data-t=\"HowTo\">How to use this program</a></p><p><a href=\"#\" data-t=\"Suggestion\">Suggestions</a></p>"
  },
  "Intro": {
   "title": "Introduction",
   "html": "<p>This program is about wave superposition. Two sinusoidal waves are added together (i.e. they interfere) and their resultant is displayed. <b>The principle of superposition</b> states that the resultant amplitude of any number of interfering waves (at a particular point in space), is simply the sum of the individual amplitudes of each wave.</p><p>In other words, for a particular position in space,  if wave 1 has an amplitude of 2 and wave +2 has also an amplitude of +2, then the resultant amplitude will be equal to 4.  Conversely, if wave 1= +2 and wave 2= -2 then the resultant amplitude will be equal to zero. Of course all sorts of intermediary cases are possible according to the <a href=\"#\" data-t=\"x_popup_phasdif\">phase difference</a> between the interacting waves.</p><p>This program proposes to explore the various possibilities of wave addition. <a href=\"#\" data-t=\"x_popup_amplitude\">Amplitude</a>, <a href=\"#\" data-t=\"x_popup_frequency\">frequency</a>, and phase can be varied and the resultant wave is displayed together with an optional <a href=\"#\" data-t=\"x_popup_vector\">phasor</a> diagram of the resultant amplitude.</p><p>Another example of wave addition is given in the <b>Fourier</b> part of the program.</p>"
  },
  "x_popup_amplitude": {
   "title": "",
   "html": "<p>The <b>amplitude</b> of a (harmonic and sinusoidal) wave is the peak-to-peak distance divided by 2.</p>"
  },
  "x_popup_phasdif": {
   "title": "",
   "html": "<p>The <b>phase difference</b> is really the position of a wave with respect with the other. Two waves are said to be <b>in phase</b> if their peaks are lined up (in space or in time), and 180 degrees <b>out of phase</b> if a peak corresponds to a trough.</p>"
  },
  "x_popup_frequency": {
   "title": "",
   "html": "<p>The <b>frequency</b> of a wave is the number of crests passing a particular point per second. Strictly speaking this program deals with wavelengths not frequencies. But frequency is inversely proportional to wavelength and therefore we use frequency for sake of convenience.</p>"
  },
  "x_popup_vector": {
   "title": "",
   "html": "<p>The amplitude of each wave can be represented by a <b>vector</b>. The angle between these vectors is related to the phase difference between the 2 waves. By performing simple vector addition, the amplitude of the resultant wave can be found. This is done on a <b>phasor diagram</b>.</p>"
  },
  "WaveType": {
   "title": "Various sorts of waves",
   "html": "<p>A periodic wave form can have a spatial dependence and/or a temporal dependence. In other words the oscillation can be function of either space or time (or both). In the case of space, the vertical (up-and-down) displacement of  the medium is a function of the displacement along the x-axis. For each point along the x-axis there exist a discreet value of y (positive or negative).</p><p>In the case of time, the vertical displacement is a function of time, a quantity that is also displayed on the x-axis of a x-y graph. This can lead to confusion.The only way to represent a real wave (function of space <b>and</b> time) would be to run an animated program of a travelling wave with each peak moving along the x-axis in real time.</p><p>In this program, we are only dealing with the spatial aspect of waves.</p>"
  },
  "Maths": {
   "title": "Mathematical description",
   "html": "<p>Any harmonic wave can be described mathematically by an expression of the type:</p><p><span class=\"eq\"><i>y</i>(<i>x</i>) = <i>A</i> cos(<i>kx</i> + δ)</span></p><p>where A is the amplitude, k is called the wave number (k=2π/λ) and δ is how much the wave is shifted with respect to the co-ordinate system.</p><p>The <b>phase</b> of the wave is the argument(kx+δ) of the cos function. It is measured in radians. Two waves of same amplitude and out of phase by π radians will completely cancel each other out if added together.</p>"
  },
  "Fourier": {
   "title": "Fourier's idea",
   "html": "<p>By experimenting with <i>Superposition</i>, you should have noticed that when adding two harmonic sinewaves the resultant wave need not be harmonic. Indeed waves come in all sorts of shapes.</p><p>The French physicist Jean Baptiste Joseph, Baron de Fourier (1768-1830) realised that <b>any</b> wave can be constructed from a series, usually infinite, of sinusoidal functions whose amplitude, wavelengths and relative phases have been carefully chosen. He showed that any periodic function <i>f(x)</i> can be represented by the following series:</p><p><span class=\"eq\"><i>f</i>(<i>x</i>) = <i>A</i><sub>0</sub>/2 + Σ <i>A<sub>m</sub></i> cos(<i>mkx</i>) + Σ <i>B<sub>m</sub></i> sin(<i>mkx</i>)</span></p><p>where <i>A0, Am</i> and <i>Bm</i> are coefficients that are calculated from the knowledge of the<i> f(x)</i> function using integration.</p><p>For example, the square wave used in this program uses the following coefficients:</p><p><i>A0=0, Am=0 and Bm=(2/mp)(1-cosmp)</i></p><p>So the Fourier coefficients are:</p><p><i>B1=4/π, B2=0, B3=4/3π, B4=0, B5=4/5π, etc...</i></p><p>In the <b>fourier</b> program, you start with a simple sine wave and each time you click on the <b>term(s)</b> scroll bar, you are adding another wave to the system. Hence when you read “2 terms”, you have the original wave (fundamental) and the newly added wave (harmonic). What you observe is the resultant of those two waves. You can add up to 19 harmonics.</p>"
  },
  "HowTo": {
   "title": "How to use this program",
   "html": "<p>The main program lets you adjust the amplitude, frequency and phase of two waves. In order to do so first adjust these values using the scroll bars and <a href=\"#\" data-t=\"x_popup_phaseoption\">phase option buttons</a>. Then click on the <b>Plot </b>button. The results are plotted. The wave on the right hand side is the resultant of both waves on the left. The phase relationship between both  waves on the left is displayed on the top right hand corner as a <a href=\"#\" data-t=\"x_popup_Lissajous\">Lissajous figure</a>.</p><p>If wave1 and wave2 have the same frequency, it is possible to draw a vector diagram showing how their respective amplitudes combine into a resultant amplitude. Click on the <b>Phasors</b> menu.</p><p>Click on <b>Fourier</b> menu button to get a few more examples of wave superposition (and see <a href=\"#\" data-t=\"Fourier\">Fourier’s idea</a> in this help file).</p>"
  },
  "x_popup_Lissajous": {
   "title": "",
   "html": "<p>A <b>Lissajous figure</b> is obtained by plotting the vertical (y) displacements of wave1 and wave2 against each other. The pattern obtained depends on the amplitude, frequency and phase of each wave. (i.e. the pattern is small if the amplitude is small).</p>"
  },
  "x_popup_phaseoption": {
   "title": "",
   "html": "<p>The phase option buttons only change the phase of <b>wave1</b> as the phase <b>difference</b> between waves is what matters.</p>"
  },
  "Suggestion": {
   "title": "Suggestions",
   "html": "<p>[1] Try to add 2 waves with same frequency and phase but various amplitudes. What is the amplitude of the resultant wave?  <a href=\"#\" data-t=\"x_popup_Answer1\">Answer</a></p><p>[2] Now add 2 waves with same frequency and amplitude but vary the phase. Observe the results. What did you notice? What happens when the phase difference is equal to π?  <a href=\"#\" data-t=\"x_popup_Answer2\">Answer</a></p><p>[3] Add 2 waves with a small amplitude and in phase and with close but not equal frequencies (16 and 17 say). What do you observe? How is called this phenomenon? What happens as values of frequency increase?  <a href=\"#\" data-t=\"x_popup_Answer3\">Answer</a></p><p>[4] With 2 waves having the same frequency, experiment with various amplitudes and phases and see how the phasor diagram can be used to find the resultant amplitude.  <a href=\"#\" data-t=\"x_popup_Answer4\">Answer</a></p>"
  },
  "x_popup_Answer1": {
   "title": "",
   "html": "<p>The amplitude of the resultant wave is the sum of the individual amplitude of each wave.</p>"
  },
  "x_popup_Answer2": {
   "title": "",
   "html": "<p>The amplitude varies greatly: it is sometimes higher, sometimes lower than the original amplitude. In the case where the phase difference is π, the resultant amplitude becomes zero.</p>"
  },
  "x_popup_Answer3": {
   "title": "",
   "html": "<p>The amplitude of the resultant wave varies continuously as if it were modulated by another (invisible) wave. It forms “packets”. This phenomenon is know as <b>beats</b>. The beat frequency can be found from the frequencies of the waves forming it. As these frequencies increase, so does the beat period.</p>"
  },
  "x_popup_Answer4": {
   "title": "",
   "html": "<p>The waves’ amplitudes can be represented by vectors. The phase difference between two waves can be translated into an angle difference between two vectors. Then, by simple vector addition, the resultant amplitude can be found.</p>"
  }
 },
 "diffrac": {
  "contents": {
   "title": "CONTENTS",
   "html": "<p><a href=\"#\" data-t=\"intro\">Introduction</a></p><p><a href=\"#\" data-t=\"program_works\">How the program works</a></p><p><a href=\"#\" data-t=\"formulas\">Formulas</a></p><p><a href=\"#\" data-t=\"use_program\">How to use this program</a></p><p><a href=\"#\" data-t=\"suggestions\">Suggestions</a></p>"
  },
  "intro": {
   "title": "Introduction",
   "html": "<p>Light has a dual aspect. Sometimes it can be thought of as a <b>wave</b>, sometimes it behaves as if it consisted of <b>particles</b>. This computer program attempts to describe one phenomenon known as <a href=\"#\" data-t=\"x_popup_diffrac\">diffraction</a>. It uses the wave model of light and also shows a simulation of light behaving as a particle.</p><p>This program simulates the diffraction pattern obtained when light passes through a single slit, a double slit or a diffraction grating (an array of many slits) and then hits a screen. The <b>interference pattern</b> is symmetrical about its centre (highest peak). The peaks decrease in intensity as they go further away from the centre of the pattern. This phenomenon is characteristic of the <a href=\"#\" data-t=\"x_popup_interf\">interference</a> of light waves. Light waves can interfere constructively or destructively. They can reinforce or cancel each other according to the phase difference between them. In general for diffraction the phase difference is due to the path length difference between a particular point in the slit system and its neighbour.</p><p>Light can also be understood in terms of a particle or <b>photon</b> model. Each photon goes through one slit and then hits the screen. We cannot tell <b>where</b> it will strike the screen, we can only talk of probabilities. We say that each photon has a certain <b>probability amplitude</b> of striking the screen at a specific location. The concept of probability amplitude comes from the Quantum theory. The important thing here is that the wave intensity and the probability amplitude are the same. Therefore the intensity of a light wave at a point on our screen is directly related to the number of photons arriving at that point. Many photons arrive at a region of high intensity simply because they are more likely to arrive there.  Our program simulates this behaviour (click “Photons” on the menu bar).</p>"
  },
  "x_popup_diffrac": {
   "title": "",
   "html": "<p><b>Diffraction</b> can be thought of as the \"bending\" of light when it goes through a narrow gap.</p>"
  },
  "x_popup_interf": {
   "title": "",
   "html": "<p>When two or more waves interfere, the amplitude of the resultant wave is simply the sum of the amplitudes of each individual wave. This is known as the <b>principle of superposition</b>.</p>"
  },
  "program_works": {
   "title": "How the program works",
   "html": "<p>The program works by calculating the resultant intensity as a function of the deviation angle θ that the light makes with the normal to the grating. The \"screen\" on which the pattern is displayed is an x-y co-ordinate system. The x-axis represents the angle θ and the y-axis the intensity.</p><p>For the photon simulation, the intensity pattern is used and interpreted as a probability amplitude. Several random numbers are generated. They represent a possible location on the screen and a possible probability that the photon will finish there. If the photon’s own probability value agrees with that of the screen at that point then it will be plotted, otherwise it is “rejected” and another set of random numbers is generated.</p><p><img src=\"img/diffrac.png\" alt=\"diffrac figure from the original help file\"></p>"
  },
  "formulas": {
   "title": "Formulas",
   "html": "<p>The following equations are used to calculate the intensity as a function of angle for</p><p>a single slit:</p><p><span class=\"eq\"><i>I</i>(θ) = <i>I</i><sub>0</sub>(<span class=\"fr\"><span>sin α</span><span>α</span></span>)<sup>2</sup></span></p><p>a double slit:</p><p><span class=\"eq\"><i>I</i>(θ) = 4<i>I</i><sub>0</sub>(<span class=\"fr\"><span>sin α</span><span>α</span></span>)<sup>2</sup> cos<sup>2</sup> δ</span></p><p>n slits (this is the general case used in this program):</p><p><span class=\"eq\"><i>I</i>(θ) = <i>I</i><sub>0</sub>(<span class=\"fr\"><span>sin α</span><span>α</span></span>)<sup>2</sup>(<span class=\"fr\"><span>sin <i>n</i>δ</span><span>sin δ</span></span>)<sup>2</sup></span></p><p>where</p><p><span class=\"eq\">α = <span class=\"fr\"><span>π<i>w</i> sin θ</span><span>λ</span></span></span></p><p>and</p><p><span class=\"eq\">δ = <span class=\"fr\"><span>π<i>d</i> sin θ</span><span>λ</span></span></span></p><p>also</p><p><i>  w</i>=slit width</p><p><i>  d</i>=slit separation</p><p><i>  n</i>=number of slits</p><p>λ=wavelength of the light going through the slits</p><p><i>I</i><sub>0</sub>=intensity of the light source.</p>"
  },
  "use_program": {
   "title": "How to use this program",
   "html": "<p>This program allows you to vary the slit width, slit spacing, wavelength, intensity and number of slits of the system. When the program is started, all these parameters are at their lowest possible values. You can vary the parameters, press the <b>Draw Pattern</b> button and observe the results obtained. Each time a line is plotted, you are asked which colour should be used. Thus you can easily see the various results produced on the same screen.</p><p>The screen can be cleared at any moment using the <b>Clear Screen</b> button. It is also cleared when the <b>Reset</b> command is used (menu).</p><p>If you set the number of slits to any integer bigger than 1, you can also plot the <b>envelope</b> corresponding to the diffraction pattern produced with only 1 slit of the same size as one of the slits of your multislit system. It should cover and \"envelop\" the multislit pattern by following its peaks. Note that the <b>Draw Envelope</b> button and the <b>slit spacing</b> scroll bar are disabled when the number of slit is set to \"1\".</p><p>The parameters (value of each scroll bar) can be saved using the <b>file</b> menu and choose <b>save current settings</b>. They can later be recalled using the <b>recall settings</b> of the file menu.</p><p>A particle (photon) model of light is displayed by clicking on the <b>photons</b> menu. This simulates the arrival of individual photons on a screen after they have gone through a <b>double slit</b>. Press <b>Start</b>. As a great number of them arrives, one can see the diffraction pattern building up. As for wave diffraction, a certain number of parameters can be changed: slits width, slits spacing and wavelength. You can also stop the plotting of photons at any time by pressing the <b>Stop</b> button.</p>"
  },
  "suggestions": {
   "title": "Suggestions",
   "html": "<p>To get a better understanding of the what is going on, it is better to experiment with a certain logic. To see the effect of altering one parameters, it is best to keep the others unchanged. For example one can increase the number of slits and plot the result each time. That way, one can clearly see what effect the number of slits has on the diffraction pattern. The same can be done with the other variables. (Note that increasing the intensity does not alter the shape of the pattern, it just makes it higher. The intensity is only there to scale the pattern up or down.)</p><p>What do you observe when you:</p><p>[1] increase the number of slits? <a href=\"#\" data-t=\"x_popup_ans1\">Answer</a></p><p>[2] increase the slit width? <a href=\"#\" data-t=\"x_popup_ans2\">Answer</a></p><p>[3] increase the slit spacing? <a href=\"#\" data-t=\"x_popup_ans3\">Answer</a></p><p>[4] increase the wavelength? <a href=\"#\" data-t=\"x_popup_ans4\">Answer</a></p><p>[5] increase both the slit width and slit spacing? (Try a ratio 1:2 or 1:3 with a double or triple slit) <a href=\"#\" data-t=\"x_popup_ans5\">Answer</a></p><p>[6] repeat [3] and [5] and plot the envelope? <a href=\"#\" data-t=\"x_popup_ans6\">Answer</a></p>"
  },
  "x_popup_ans1": {
   "title": "",
   "html": "<p>The pattern gets higher: as more light gets through, the irradiance and therefore intensity increases. Also more peaks (or orders) can be seen. The pattern gets more complicated.</p>"
  },
  "x_popup_ans2": {
   "title": "",
   "html": "<p>The height of the pattern (intensity) does not change but it gets narrower with the subsidiary peaks decreasing.</p>"
  },
  "x_popup_ans3": {
   "title": "",
   "html": "<p>The intensity does not change but the pattern gets wider with more orders. All the peaks fit under the same envelope. Hence the rate of decrease of the peaks with angle is the same no matter what the slit spacing is.</p>"
  },
  "x_popup_ans4": {
   "title": "",
   "html": "<p>It makes the pattern wider. It has roughly the same effect as reducing the slit width.</p>"
  },
  "x_popup_ans5": {
   "title": "",
   "html": "<p>This makes the pattern more irregular. The peaks decrease first and then increase again and decrease as if they were modulated by something else.</p>"
  },
  "x_popup_ans6": {
   "title": "",
   "html": "<p>The \"something else\" of question 5 is the single slit interference. It act as a modulator for the interference pattern. This time we have interference (several slits) and diffraction (single slit) acting together. Sometimes an interference maximum and a diffraction minimum (zero) may correspond to the same angle value: this cancels one of the peaks as (due to diffraction) no light is available to partake in the interference process. This is the so called <b>missing order</b>.</p><p>A good example of missing order: Slit Width=3, Slit Spacing=7, λ=1, Intensity=15 and Number of slits=2 or 3. Plot Pattern+envelope.</p>"
  }
 },
 "poster": {
  "contents": {
   "title": "Contents",
   "html": "<p><a href=\"#\" data-t=\"introduction\">Introduction</a></p><p><a href=\"#\" data-t=\"language\">Which Language?</a></p><p><a href=\"#\" data-t=\"theory\">Theory</a></p><p><a href=\"#\" data-t=\"visualbasic\">Programming in Visual Basic</a></p><p><a href=\"#\" data-t=\"help\">Help!</a></p><p><a href=\"#\" data-t=\"advantages\">Advantages of Computer Assisted Learning</a></p><p><a href=\"#\" data-t=\"conclusion\">Conclusion</a></p>"
  },
  "introduction": {
   "title": "Introduction",
   "html": "<p>Computer Assisted Learning presents many advantages over traditional learning in the way the student interacts with the learning material. This results in increased curiosity and involvement from the student. In this project we have attempted to create a package that can be used as an aid in a first year course in physics: Waves &amp; Optics.</p><p>Our main program is called <b>Waving</b> and is subdivided into 2 parts:</p><p><b>Superposition</b> explains basic wave addition and introduces the concepts of amplitude, frequency, phase, phasor diagrams and Lissajous figures. It has a subset called <b>Fourier</b> that gives an example of Fourier series.</p><p><b>Diffraction</b> deals with multislit diffraction and interference by simulating a system where the slit width, slit spacing, wavelength, intensity and number of slits can be easily changed. <b>Diffraction</b> also possesses a sub-program called <b>Photons</b> that simulates how an interference pattern can be constructed from individual photons whose final location on the screen is modulated by the “classical” interference pattern when it is treated as probability amplitude.</p>"
  },
  "language": {
   "title": "Which Language?",
   "html": "<p>Visual Basic (VB) is our chosen programming language. It is very powerful and user friendly. VB allows the programmer to create window based applications that not only look very professional but also may interact with existing applications on a computer system. VB has evolved from Basic but is now modular. Modular means that instead of having one long list of code, it is broken up into various modules, each having its own function. Each block of code can be called by clicking the appropriate button on the “form” (the main window of our program). After having set out the aims, creating a new program starts by designing a form with controls on it. The next step is to assign bits of code to each control (buttons or others) and make sure that there is no conflict between the various components of the program.</p>"
  },
  "theory": {
   "title": "Theory",
   "html": "<p>For Superposition we use the basic wave equation</p><p>y=Acos(kx+δ)</p><p>where A is the amplitude, k is the wavenumber (2π/λ) and δ is the phase. We then use</p><p>the following expression for plotting the resultant wave:</p><p>y=A1cos(k1x+δ) + A2cos(k2x).</p><p>For slits interference/diffraction we use:</p><p><span class=\"eq\"><i>I</i>(θ) = <i>I</i><sub>0</sub>(<span class=\"fr\"><span>sin α</span><span>α</span></span>)<sup>2</sup>(<span class=\"fr\"><span>sin <i>n</i>δ</span><span>sin δ</span></span>)<sup>2</sup></span></p><p>where α=(πwSinθ)/λ and Δ=(πdSinθ)/λ and w=slit width, d=slits spacing, λ=wavelength, n=number of slits and I0=initial intensity of light source.</p><p>In our program the intensity is displayed on a x-y coordinates plot. The intensity value</p><p>varies as a function of x. Hence we use θ=x(2π/360) as the relationship between x and θ.</p><p>The program also displays some fourier series. The main equation for from which they derive is:</p><p><span class=\"eq\"><i>f</i>(<i>x</i>) = <i>A</i><sub>0</sub>/2 + Σ <i>A<sub>m</sub></i> cos(<i>mkx</i>) + Σ <i>B<sub>m</sub></i> sin(<i>mkx</i>)</span></p><p>with the appropriate values for the coefficients are calculated from the knowledge of  the function <i>f(x)</i> using integration. In our program, appropriate formulae for the coefficients are inserted in the code. The program computes N coefficients and stores them in a multidimensional array. When the wave is plotted, an appropriate set of values is used.</p><p>The ‘photons’ simulation works by using the interference pattern as a probability amplitude. Two random numbers between 0 and 1 are generated. They represent the x and y coordinates of a potential point P on the screen. P is then compared to the value f(x) of the probability amplitude (normalised between 0 and 1) for that same location. If P ≥ f(x) it is rejected, if not it is ‘kept’ and plotted somewhere along that value of x by generating a third random point. The ‘for-next’ loop executing the above is the following:</p><pre>For Nb = 1 To 50000&#10;    y1 = Rnd&#10;    y2 = Rnd&#10;    x = (size - (-size) + 1) * Rnd - size&#10;&#10;    theta = x * ((2 * pi) / 360)&#10;    alpha = (pi * SlitWidth * Sin(theta)) / Wavelength&#10;    delta = (pi * SlitSpacing * Sin(theta)) / Wavelength&#10;    y = Amplitude * (Sin(alpha) / (alpha)) ^ 2 * ((Sin(n * delta)) / Sin(delta)) ^ 2&#10;&#10;    If y1 &lt; y Then&#10;        frmPhotons.PicPhotons.PSet (x, y2)&#10;        Else&#10;    End If&#10;Next Nb</pre>"
  },
  "visualbasic": {
   "title": "Programming in Visual Basic",
   "html": "<p>Starting a new program (or <b>project</b>) in VB begins with thinking what it should do and what it should look like. Work starts on an empty window or <b>form</b> by putting <b>controls</b> on it. Controls are every objects seen on a form, for example command buttons (exit, plot, start), scroll bars, picture box (where results are displayed), option buttons, menus, labels, to mention a few. Each control has its own set of <b>properties</b> dealing many parameters like size, colour, aspect, font, icon, name, window state. Some of these parameters are automatically changed when the control is manipulated with the mouse, some are changed directly by typing in the properties box and the properties can be changed at any time in the programming code.</p><p><img src=\"img/form.png\" alt=\"form figure from the original help file\"></p><p>The next step is to write code and assign it to each control. That way each time a control is used it triggers a particular subroutine that does a particular job. Each form and each control have its on set of code. Thus access to any portion of code is straightforward. Once all the main code has been written, the program is tested (run) and debugged. The code is amended until the program works satisfactorily. Code in VB is in three colours, all code (functions, statements, operators, methods) that is an intrinsic part of the language is automatically printed in blue, the rest (variables, properties and events) is printed in black. All remarks (code labels that are not used when program runs) are printed in green. All this makes VB code clearer to read, understand and debug.</p><p><img src=\"img/code.png\" alt=\"code figure from the original help file\"></p>"
  },
  "help": {
   "title": "Help!",
   "html": "<p>By definition this project is about learning. Any program needs a <b>help file</b> to be properly understood and this program is no exception. But in this case we have taken particular care about developing help files that not only help in using the program but also can provide an insight into the subject and a set of suggestions or small experiments to try out in order to gain further understanding.</p><p>A window-compatible help file uses the <b>Windows help engine</b> to run and needs to be written as several particular files that are subsequently fed to a <b>compiler</b>. The compiler reads all the parameters, checks for errors and outputs a file with a .hlp extension that can be used anytime in the window environment. The minimum of files needed is 2. The main text help file, that can be written using a word processor such as Word for Windows and must be saved in <b>rich text format</b> (*.rtf). This file contains the main body of the file as well as extra code written as <b>footnotes</b> and <b>hidden font</b> that do not appear in the final file. The footnotes assign special links between the various topics so they can be called either by doing a search or by clicking on <b>hypertext</b> words in the final version (see appendix). The other file needed is another text file with a  .hpj extension. It contains parameters needed by the compiler to output the help file. These parameters are window size and location, title, whether the output file should be compressed or not, and the name of the *.rtf file needed. It may also contain the name of any drawings files (*.bmp) or tables needed. The document you are reading now has been made using the above technique.</p>"
  },
  "advantages": {
   "title": "Advantages of Computer Assisted Learning",
   "html": "<p>The main advantage of Computer Assisted Learning is the interaction between the subject and the object, that is between the user (student) and the topic. It provides an easy way of experimenting with various ideas as one is discovering them. The user can do some fast experimenting by quickly vary some parameters and observe the results. It is the ability to test the theory rather than just read passively about it that makes it powerful and interesting. It can also make the student more curious about a topic because the feeling of active discovery is stronger. The computer environment needs not be a substitute for real experiment but it provides some sort of ideal world where ideas can be tested on a theoretical platform and one can thus get a ‘feel’ for what to expect and observe in real experiments. For examples phenomena like beats or missing orders can be discovered together with the necessary conditions for their existence. These conditions can be recorded and reproduced during a real experiment. This is one of the reasons why computer modelling is so important today. As for learning, the computer cannot be used as a substitute for problem solving ‘on paper’ but rather as a complement to it as the approach is different.</p>"
  },
  "conclusion": {
   "title": "Conclusion",
   "html": "<p>This project has been very interesting and stimulating but also challenging. Learning VB was fun. The feeling of discovery was strong and the tools provided made programming efficient and enjoyable. Nevertheless some past experience in programming was very helpful. The advantage of VB is the fact that the finished program is a window application, easy to use and looking familiar to a potential user. This cannot be said of all the DOS based programs. The package we developed though cannot be used as a substitute to a first time introduction to the subject, but rather in conjunction with a lecture based course for example. We found out that if the student has already been exposed to the physics, he/she can gain more from the use of the program. As a developer's point of view, designing the package helped in further understanding of the physics and also of the logical thinking necessary for good programming.</p>"
  }
 }
};
