const happyImage = document.getElementById("happy-cake-img");
const sadImage = document.getElementById("sad-cake-img");
const videoContainer = document.getElementById("video-container");
const iframe = document.getElementById("embedded-iFrame");
const player = new Vimeo.Player(iframe);
const body = document.body;
const mainSection = document.querySelector(".main-section");

let allowHover = true; // Add this flag

// Listen for when video ends
player.on('ended', function() {
  revertToInitialState();
});

function handleMouseover() {
  if (!allowHover) return; // Check the flag
  
  happyImage.classList.add("hidden");
  videoContainer.classList.remove("hidden");
  body.classList.add("dark-background");
}

function handleMouseout() {
  if (!allowHover) return; // Check the flag
  
  // Only revert the state (show happy image, remove dark background) if the sad image hasn't been clicked/hidden yet.
  if (!sadImage.classList.contains("hidden")) {
    happyImage.classList.remove("hidden");
    videoContainer.classList.add("hidden");
    body.classList.remove("dark-background");
  }
}

function revertToInitialState() {
  allowHover = false; // Disable hover temporarily
  
  sadImage.classList.remove("hidden");
  videoContainer.classList.add("hidden");
  happyImage.classList.remove("hidden");
  body.classList.remove("dark-background");

  player.setCurrentTime(0).catch(function (error) {
    console.error("Vimeo Seek Error:", error.name, error.message);
  });

  sadImage.addEventListener("click", handleImageClick);
  
  // Re-enable hover after the user moves their mouse
  setTimeout(function() {
    allowHover = true;
  }, 500); // Small delay to ensure smooth transition
}

mainSection.addEventListener("mouseover", handleMouseover);
mainSection.addEventListener("mouseout", handleMouseout);

function handleImageClick() {
  sadImage.classList.add("hidden");
  player.play().catch(function (error) {
    console.error("Vimeo Playback Error:", error.name, error.message);
  });

  sadImage.removeEventListener("click", handleImageClick);
}

sadImage.addEventListener("click", handleImageClick);