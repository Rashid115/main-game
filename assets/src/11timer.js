function updateTimer() { }

function updateShotClock() {
    var t = playState.gameInfo;
    if (!t.shotRunning && t.gameRunning && !projectInfo.tutorial) {
        // Only count down when no balls are moving and it's a valid play state
        if (t.shotClockActive) {
            t.shotClockTime = Math.max(0, t.shotClockTime - game.time.physicsElapsed);

            // Update the shot clock display
            var timeLeft = Math.ceil(t.shotClockTime);
            if (t.domTimerValue) {
                t.domTimerValue.innerText = timeLeft.toString();

                // Color transitions based on time remaining via CSS classes
                t.domTimerValue.className = ''; // Reset classes

                if (timeLeft <= 3) {
                    t.domTimerValue.classList.add('critical');
                    if (!t.shotClockWarningPlayed && timeLeft == 3) {
                        Sound.Play("beep", 0.5);
                        t.shotClockWarningPlayed = true;
                    }
                } else if (timeLeft <= 5) {
                    t.domTimerValue.classList.add('warning');
                }
            }

            // Time expired - mark as foul
            if (t.shotClockTime <= 0) {
                if (t.domTimerValue) t.domTimerValue.innerText = "0";
                Sound.Play("buzzer", 0.7);
                t.fouled = true;
                t.foulMessage = "shot clock violation";
                t.foulDisplay3 = "SHOTCLOCK";
                t.shotClockActive = false;
                // We do NOT switch turns here immediately; 
                // The gameController loop will pick up 't.fouled' and handle the transition.
            }
        }
    }
}

function startShotClock() {
    var t = playState.gameInfo;
    t.shotClockTime = 10; // 10 second timer
    t.shotClockActive = true;
    t.shotClockWarningPlayed = false;

    if (t.domTimerContainer && projectInfo.mode == 2) {
        t.domTimerContainer.style.display = 'flex';
        // Reset classes
        if (t.domTimerValue) t.domTimerValue.className = '';
    }
}

function pauseShotClock() {
    var t = playState.gameInfo;
    t.shotClockActive = false;
}

function resumeShotClock() {
    var t = playState.gameInfo;
    t.shotClockActive = true;
    if (t.domTimerContainer && projectInfo.mode == 2) {
        t.domTimerContainer.style.display = 'flex';
    }
}

function startTimer() { playState.gameInfo.time = 0 }

function endTimer() { var t = playState.gameInfo; 1 == t.gameRunning && (t.timerText.scale = new Point(.5, .5), t.timerText.text = "", t.gameOver = !0) }

function increaseTime() { playState.gameInfo.timeRemaining += 600 }

// function switchPlayerTurn() removed - logic handled by gameController via foul flags
