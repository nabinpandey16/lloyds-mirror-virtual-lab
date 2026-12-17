# Lloyd’s Mirror — Interactive Virtual Physics Lab

**Nabin Pandey | B.Sc. Physics, Tri-Chandra Multiple Campus, Tribhuvan University**

I developed this virtual laboratory with AI assistance after working on the Lloyd’s mirror practical in my fourth-year physics laboratory. We used a sodium lamp, a slit at the 0 cm mark and a plane mirror positioned 13.5 cm from the slit. I wanted to understand how the experimental geometry influences the interference pattern, especially when the lamp stopped working during the practical.

This project is an educational **theoretical simulation**, not an experimental dataset or a claim that I measured the sodium wavelength.

## Run the simulation

Open [index.html](index.html) locally in a modern browser after downloading the repository, or clone the repository and open the file. No dependencies or server are required.

1. Adjust the slit-to-eyepiece distance, slit height, mirror position and length, wavelength and lamp distance.
2. Observe the changing ray geometry, fringe pattern and intensity graph.
3. Toggle the ideal infinite-mirror approximation to compare with the finite mirror.
4. Switch the lamp on/off, animate the ray markers or reset the original configuration.

## How I created it

I first discussed the experimental setup and interference equations with ChatGPT and supplied the laboratory configuration. I asked it to develop an interactive model with adjustable parameters and a theory panel, then to convert the prototype into a standalone web application and improve the geometry. The resulting implementation separates the optical equations from the rendering code.

| Tool | Role |
|---|---|
| HTML5 | Semantic page structure and accessible controls |
| CSS3 | Responsive interface and schematic ray animation |
| JavaScript | Optical calculations, controls and live updates |
| SVG | Optical bench, virtual source, rays and intensity plot |
| Canvas API | Pixel-based interference pattern |
| Node.js | Automated analytical validation |
| ChatGPT (OpenAI) | AI-assisted code generation, theoretical discussion, documentation and visualization development |
| GitHub | Version control, source hosting and publication |

The animation uses SVG stroke motion as a visual aid; it is not an electromagnetic time-domain simulation. The Canvas fringe pattern is calculated again whenever a parameter changes.

## Physical model

Let the mirror lie along the x-axis. The real slit is S = (0,h), its virtual image S′ = (0,−h), and the observation point P = (D,y). The exact geometric difference is

    Δ = sqrt(D² + (y+h)²) − sqrt(D² + (y−h)²).

The small-angle approximation gives Δ ≈ 2hy/D. The ideal reflection introduces a π phase shift, so equal-amplitude coherent illumination yields

    I/Imax = sin²(πΔ/λ)
    β ≈ λD/(2h)
    λ ≈ βd/D, where d = 2h.

The specular point is x_r = Dh/(h+y). A mirror centred at m with length L contributes only if x_r lies within [m−L/2, m+L/2]. Thus the overlapping interval is y ∈ [h(D/(m+L/2)−1), h(D/(m−L/2)−1)]. Outside it, direct light alone has relative intensity 1/4 in this equal-amplitude normalization.

## Initial configuration and assumptions

| Parameter | Value | Status |
|---|---:|---|
| Slit position | 0 cm | Lab configuration |
| Slit-to-mirror centre | 13.5 cm | Reported in lab |
| Slit-to-eyepiece distance | 70 cm | Suggested starting position |
| Lamp-to-slit distance | 10 cm | Illustrative; actual distance >5 cm |
| Slit height | 0.5 mm | Assumption |
| Mirror length | 8 cm | Assumption |
| Sodium wavelength | 589.3 nm | Representative reference value |

At the illustrative default settings, the predicted paraxial fringe spacing is 0.41251 mm. The finite mirror overlap spans approximately 1.50–3.18 mm, or about four fringe intervals. The ideal pattern can be displayed separately.

The model assumes monochromatic coherent illumination, equal beam amplitudes, a planar mirror and an ideal π phase reversal. It neglects diffraction, the sodium doublet, polarization and reflectance effects, imperfect alignment, the eyepiece transfer function and electrical lamp behavior. Diagram scales and displayed colours are illustrative.

## Theoretical validation

Run `node test.js` from the project directory. Tests compare default fringe width, scaling with D and h, dark/bright conditions, exact path difference, specular geometry, mirror-overlap boundaries and direct-light intensity against analytical expectations. These tests validate the equations numerically, not the experimental apparatus.

## Files

- `index.html`: interface and theory
- `style.css`: layout and animation
- `physics.js`: optical model
- `app.js`: interactive rendering
- `test.js`: analytical checks

## Acknowledgment

I provided the experimental context and geometry and directed the development of this project. I used OpenAI’s ChatGPT to discuss the theory, generate and refine the code, design the visualizations, and prepare this documentation. I acknowledge that the coding and documentation were AI-assisted; I do not claim to have written every line independently. The numerical values are theoretical unless explicitly identified as laboratory configuration.

I hope this project helps other physics students explore interference intuitively before or alongside laboratory work.
