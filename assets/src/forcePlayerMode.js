// Override game mode to force 2-player only
window.addEventListener('load', function() {
    if (typeof projectInfo !== 'undefined') {
        // Force 2-player mode
        projectInfo.mode = 2;
        projectInfo.levelName = "2players";
        
        // Disable AI-related UI elements
        if (window.menuState && menuState.menuInfo) {
            const menu = menuState.menuInfo;
            if (menu.pVAIButton) {
                menu.pVAIButton.visible = false;
                menu.pVAIButton.inputEnabled = false;
            }
            // Modify play button to go straight to 2-player game
            if (menu.playButton) {
                menu.playButton.events.onInputDown.removeAll();
                menu.playButton.events.onInputDown.add(function() {
                    projectInfo.mode = 2;
                    game.state.start("play");
                });
            }
        }
    }
});