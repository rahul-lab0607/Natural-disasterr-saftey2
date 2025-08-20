const tips = [
  "Prepare an emergency kit with food, water, and medicine.",
  "Know the nearest safe shelter and evacuation route.",
  "Stay tuned to weather alerts and disaster warnings.",
  "Keep power banks charged for communication.",
  "Practice emergency drills with your family."
];

function showTip() {
  const randomTip = tips[Math.floor(Math.random() * tips.length)];
  document.getElementById('tip').textContent = randomTip;
}
