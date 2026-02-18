const video = document.getElementById('video'); 
const canvas = document.getElementById('overlay'); 
const ctx = canvas.getContext('2d'); 
const predLabel = document.getElementById('predLabel'); 
const confFill = document.getElementById('confFill'); 
const confPercent = document.getElementById('confPercent'); 
const subtitle = document.getElementById('subtitle'); 
const camStatus = document.getElementById('camStatus'); 
const demoAudio = document.getElementById('demoAudio'); 
 
let hands, camera; 
 
function onResults(results) { 
  ctx.clearRect(0, 0, canvas.width, canvas.height); 
  ctx.drawImage(results.image, 0, 0, canvas.width, canvas.height); 

 
  if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) { 
    predLabel.textContent = "Hello          "; 
    confFill.style.width = "80%"; 
    confPercent.textContent = "80%"; 
    subtitle.textContent = "Hello          "; 
  } else { 
    predLabel.textContent = "—"; 
    confFill.style.width = "0%"; 
    confPercent.textContent = "0%"; 
    subtitle.textContent = "No hand detected"; 
  } 
} 
 
document.getElementById('startBtn').addEventListener('click', async () => { 
  hands = new Hands({ locateFile: file => 
`https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}` }); 
  hands.setOptions({ maxNumHands: 1, minDetectionConfidence: 0.5, 
minTrackingConfidence: 0.5 }); 
  hands.onResults(onResults); 
 
  camera = new Camera(video, { 
    onFrame: async () => { await hands.send({ image: video }); }, 
    width: 640, height: 480 
  }); 
  await camera.start(); 
  camStatus.textContent = "running"; 
}); 
 
document.getElementById('stopBtn').addEventListener('click', () => { 
  if (camera) camera.stop(); 
  camStatus.textContent = "stopped"; 
}); 