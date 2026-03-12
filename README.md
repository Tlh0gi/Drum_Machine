# Drum Machine

## Project Overview

The **Drum Machine** is a browser-based interactive sound pad that allows users to trigger drum sounds either by **clicking on pads** or by **pressing corresponding keyboard keys**.

Each drum pad plays a unique sound and displays the name of the sound currently being played. The project demonstrates fundamental front-end development concepts using **HTML**, **CSS**, and **JavaScript**, including DOM manipulation, event handling, and responsive design.

---

# Technologies Used

* **HTML5** – Defines the structure of the drum machine and audio elements.
* **CSS3** – Provides styling, layout, and responsive behavior.
* **JavaScript (Vanilla JS)** – Handles user interactions and sound playback.

---

# Project Structure

`drum-machine/
│
├── index.html
├── styles.css
├── script.js
├── README.md
│
└── assets/
    ├── screenshot1.png
    ├── screenshot2.png
    └── drum-machine.gif

---

# HTML Structure (index.html)

The HTML file defines the layout of the drum machine.

## Main Components

| Element         | Purpose                                      |
| --------------- | -------------------------------------------- |
| `#drum-machine` | Main container for the application           |
| `#pad-bank`     | Grid container holding all drum pads         |
| `.drum-pad`     | Interactive drum buttons                     |
| `audio.clip`    | Audio elements containing drum sounds        |
| `#display`      | Shows the name of the currently played sound |


## How It Works

### 1. Click Interaction
Users can click on any drum pad to play a sound.

![Click Interaction](assets/screenshot1.png)

### 2. Keyboard Support
Pressing keys **Q W E A S D Z X C** will trigger the corresponding sound.

![Keyboard Interaction](assets/screenshot2.png)

## Drum Pad Layout

Each drum pad contains:

* A **button element**
* An **audio element**
* A **keyboard key label**

Example:

```html
<button class="drum-pad" id="Heater-1">
  <audio class="clip" src="sound-url.mp3" id="Q"></audio>
  Q
</button>
```

Explanation:

* `id="Heater-1"` → sound name displayed on screen
* `id="Q"` on the audio element → key that triggers the sound
* `Q` → visible key label

---

# CSS Styling (styles.css)

The CSS file controls the visual appearance and layout of the drum machine.

## Layout

The drum pads are arranged using **CSS Grid**.

```css
#pad-bank {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
}
```

This creates a **3 × 3 grid layout** for the drum pads.

---

## Visual Design

The interface includes:

* Dark gradient background
* Elevated buttons with box shadows
* Hover and click animations

Example hover effect:

```css
.drum-pad:hover {
  transform: translateY(-2px);
}
```

This produces a small **lift animation when hovering over pads**.

---

## Screenshots

![Drum Machine Interface](assets/screenshot1.png)

![Drum Pads Interaction](assets/screenshot2.png)

## Demo

![Drum Machine Demo](assets/drum-machine.gif)

## Responsive Design

A media query improves usability on smaller screens.

```css
@media (max-width: 500px)
```

Changes include:

* Smaller drum pads
* Reduced font size
* Adjusted padding

---

# JavaScript Functionality (script.js)

The JavaScript file adds interactivity and sound playback.

---

## Selecting Drum Pads

```javascript
const pads = document.querySelectorAll(".drum-pad");
```

This selects all drum pad buttons and stores them in a NodeList.

---

## Click Event Handling

Each pad listens for a click event.

```javascript
pads.forEach((pad) => {
  pad.addEventListener("click", () => {})})
```

When a pad is clicked:

1. The audio element inside the pad is selected
2. The sound is played
3. The display updates with the sound name

---

## Playing Audio

```javascript
const audio = pad.querySelector("audio");
audio.currentTime = 0;
audio.play();
```

`currentTime = 0` ensures the sound restarts immediately if the pad is triggered repeatedly.

---

## Updating the Display

```javascript
display.textContent = pad.id;
```

The display shows the name of the sound currently being played.

---

# Keyboard Input Support

The drum machine also supports keyboard input.

```javascript
document.addEventListener("keydown", (event) => {
```

---

## Detecting the Key

```javascript
const key = event.key.toUpperCase();
```

This converts the pressed key to uppercase so it matches the audio element IDs.

---

## Finding the Corresponding Audio

```javascript
const audio = document.getElementById(key);
```

Each audio element has an ID matching the keyboard trigger.

Example mapping:

```
Q → Heater-1
W → Heater-2
E → Heater-3
```

---

## Playing the Sound

```javascript
audio.currentTime = 0;
audio.play();
```

---

## Updating the Display

```javascript
display.textContent = audio.parentElement.id;
```

The parent button contains the name of the drum sound, which is shown in the display.

---

# Features

* Click drum pads to play sounds
* Keyboard support (Q W E A S D Z X C)
* Real-time display of the sound name
* Responsive layout for smaller screens
* Hover and click animations

---

# Key Mapping

| Key | Sound      |
| --- | ---------- |
| Q   | Heater-1   |
| W   | Heater-2   |
| E   | Heater-3   |
| A   | Heater-4_1 |
| S   | Heater-6   |
| D   | Dsc-Oh     |
| Z   | Kick_n_Hat |
| X   | RP3_KICK_1 |
| C   | Cev-H2     |

---

# Learning Outcomes

This project demonstrates the following concepts:

* DOM selection
* Event listeners
* Keyboard event handling
* Audio playback in the browser
* CSS Grid layout
* Responsive design

---

# Author

Created as part of the **Responsive Web Design / Front-End JavaScript projects**.
