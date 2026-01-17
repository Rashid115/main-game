// Remote PvP Configuration Interface
// Set this configuration BEFORE loading the game to enable remote multiplayer

window.RemotePvPConfig = window.RemotePvPConfig || {
    // Auto-start game without showing menu
    autoStart: false,

    // Player information
    playerNumber: 1,        // 1 or 2 - which player this client is
    player1Name: "Player 1",
    player2Name: "Player 2",

    // Optional match information
    matchId: null,          // Unique identifier for this match
    roomId: null,           // Game room identifier

    // Callbacks for game events
    onGameReady: null,      // function() - called when game is loaded and ready
    onGameStart: null,      // function() - called when game actually starts
    onGameEnd: null,        // function(result) - called when game ends
    onTurnChange: null,     // function(player) - called on turn changes

    // Network integration (optional)
    websocket: null,        // WebSocket connection for real-time sync
    apiEndpoint: null       // REST API endpoint for game updates
};

// Helper function to initialize RemotePvP
window.initRemotePvP = function (config) {
    if (config) {
        Object.assign(window.RemotePvPConfig, config);
    }
    console.log("RemotePvP initialized:", window.RemotePvPConfig);
};

// Helper to check if remote mode is active
window.isRemotePvPActive = function () {
    return window.RemotePvPConfig && window.RemotePvPConfig.autoStart === true;
};
