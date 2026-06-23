const launchBtn = document.getElementById('launch-btn');
const rocket = document.getElementById('rocket');
const fire = document.getElementById('fire');
const starfield = document.getElementById('starfield');

// Elements for the sequence tracking updates
const checkRow = document.getElementById('check-row');
const igniteRow = document.getElementById('ignite-row');
const launchRow = document.getElementById('launch-row');

launchBtn.addEventListener('click', startMissionSequence);

async function startMissionSequence() {
  launchBtn.disabled = true;
  launchBtn.innerText = "LAUNCHING...";

  try {
    // ---- STAGE 1: Systems Check ----
    checkRow.classList.add('active-stage');
    // We animate the row blinking slightly to indicate a processing check
    await checkRow.animate([
      { opacity: 0.4 }, { opacity: 1 }
    ], { duration: 500, iterations: 3 }).finished;
    
    checkRow.classList.remove('active-stage');
    checkRow.classList.add('complete-stage');

    // ---- STAGE 2: Booster Ignition ----
    igniteRow.classList.add('active-stage');
    fire.style.opacity = '1'; // Show flames
    
    // Create a rattling rumble effect on the rocket
    await rocket.animate([
      { transform: 'translate(1px, 1px) rotate(0deg)' },
      { transform: 'translate(-1px, -2px) rotate(-1deg)' },
      { transform: 'translate(-3px, 0px) rotate(1deg)' },
      { transform: 'translate(0px, 2px) rotate(0deg)' }
    ], { duration: 100, iterations: 15 }).finished;

    igniteRow.classList.remove('active-stage');
    igniteRow.classList.add('complete-stage');

    // ---- STAGE 3: Rocket Liftoff ----
    launchRow.classList.add('active-stage');
    
    // Shoot the rocket upward past the top border frame
    await rocket.animate([
      { bottom: '40px' },
      { bottom: '600px', opacity: 0 }
    ], { duration: 2500, easing: 'ease-in' }).finished;
    
    rocket.style.display = 'none'; // Rocket left atmosphere

    // ---- STAGE 4: Orbit Entry (Warp speed stars!) ----
    // Animate background stars falling quickly to simulate traveling up through deep space
    await starfield.animate([
      { backgroundPositionY: '0px' },
      { backgroundPositionY: '1000px' }
    ], { duration: 1500, iterations: 2, easing: 'linear' }).finished;

    launchRow.classList.remove('active-stage');
    launchRow.classList.add('complete-stage');

    // Sequence wrap up
    launchBtn.innerText = "MISSION SUCCESS";
    
  } catch (error) {
    console.error("Mission Aborted:", error);
    launchBtn.innerText = "MISSION ABORTED";
  }
}