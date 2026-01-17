// Auto-start override for Remote PvP
// This file intercepts the game flow and skips to play state when RemotePvP is configured

(function () {
    // Store original loadState.create
    const originalLoadStateCreate = function () {
        var e = loadState.loaderInfo;

        function startGame() {
            projectInfo.levelComplete = false;

            // Check if RemotePvP auto-start is enabled
            if (window.RemotePvPConfig && window.RemotePvPConfig.autoStart === true) {
                console.log('🎮 RemotePvP: Auto-starting game...');
                projectInfo.mode = 2;  // Force PvP mode

                // Call onGameReady callback if provided
                if (typeof window.RemotePvPConfig.onGameReady === 'function') {
                    window.RemotePvPConfig.onGameReady();
                }

                // Start game directly
                game.state.start("play");
            } else {
                // Normal flow: go to main menu
                game.state.start("mainMenu");
            }
        }

        game.time.events.add(2 * Phaser.Timer.SECOND, (function () {
            game.add.tween(e.loaderCanvas).to({ alpha: 0 }, 1000, Phaser.Easing.Linear.None, true)
                .onComplete.add(startGame, this);
        }), this);
    };

    // Wait for loadState to be defined, then override
    const checkAndOverride = setInterval(function () {
        if (typeof loadState !== 'undefined' && loadState.create) {
            loadState.create = originalLoadStateCreate;
            console.log('✅ RemotePvP: Auto-start handler installed');
            clearInterval(checkAndOverride);
        }
    }, 50);

    // Timeout after 5 seconds
    setTimeout(function () {
        clearInterval(checkAndOverride);
    }, 5000);
})();
