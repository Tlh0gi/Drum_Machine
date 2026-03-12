
const pads = document.querySelectorAll(".drum-pad");

//Set each pad to play the corresponding audio and update the display when clicked
pads.forEach((pad) => {
  pad.addEventListener("click", () => {
  const audio = pad.querySelector("audio");
  audio.currentTime = 0;
  audio.play();

  // Display the name of the sound 
  const display = document.getElementById("display");
  display.textContent = pad.id;
  });
});

document.addEventListener("keydown", (event) => {
  const key = event.key.toUpperCase();
  const audio = document.getElementById(key);

  if (audio) {
    audio.currentTime = 0;
    audio.play();

    const display = document.getElementById("display");
    display.textContent = audio.parentElement.id; 
  }
});
