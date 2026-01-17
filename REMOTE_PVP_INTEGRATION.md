# Remote PvP Integration Guide

## Overview
This game has been configured for **remote multiplayer integration**. The website/platform can control game behavior, player information, and receive game events through a simple configuration interface.

---

## Quick Start

### 1. Basic Setup (Auto-Start Game)
```html
<!DOCTYPE html>
<html>
<head>
    <title>8 Ball Pool - Remote Multiplayer</title>
</head>
<body>
    <script>
        // Configure BEFORE loading the game
        window.ini tRemotePvP({
            autoStart: true,                    // Skip menu, start immediately
            playerNumber: 1,                    // This client is player 1
            player1Name: "Alice",
            player2Name: "Bob",
            matchId: "match_12345",
            onGameEnd: function(result) {
                console.log("Game ended!", result);
                // Handle game over: show results, start new match, etc.
            }
        });
    </script>
    
    <!-- Load the game -->
    <script src="path/to/game/index.html"></script>
</body>
</html>
```

---

## Configuration Options

###`window.RemotePvPConfig` Object

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `autoStart` | Boolean | `false` | If `true`, skips main menu and starts game immediately |
| `playerNumber` | Number | `1` | Which player this client is (1 or 2) |
| `player1Name` | String | `"Player 1"` | Display name for player 1 |
| `player2Name` | String | `"Player 2"` | Display name for player 2 |
| `matchId` | String | `null` | Optional match identifier |
| `roomId` | String | `null` | Optional room/session identifier |
| `onGameReady` | Function | `null` | Called when game is loaded |
| `onGameStart` | Function | `null` | Called when match actually starts |
| `onGameEnd` | Function | `null` | **IMPORTANT**: Called when game ends |
| `onTurnChange` | Function | `null` | Called when turn changes |
| `websocket` | WebSocket | `null` | Optional WebSocket for real-time sync |
| `apiEndpoint` | String | `null` | Optional REST API endpoint |

---

## Event Callbacks

### `onGameEnd(result)`
Called when the game finishes with a winner.

**Parameters:**
```javascript
{
    winner: "p1" | "p2",      // Which player won
    player1: boolean,          // true if player 1 won
    player2: boolean           // true if player 2 won
}
```

**Example:**
```javascript
onGameEnd: function(result) {
    if (result.winner === "p1") {
        console.log(`${window.RemotePvPConfig.player1Name} wins!`);
    } else {
        console.log(`${window.RemotePvPConfig.player2Name} wins!`);
    }
    
    // Notify your server
    fetch('/api/match/end', {
        method: 'POST',
        body: JSON.stringify({
            matchId: window.RemotePvPConfig.matchId,
            winner: result.winner
        })
    });
}
```

---

## Complete Integration Example

```javascript
// 1. Set up configuration
window.initRemotePvP({
    autoStart: true,
    playerNumber: 1,  // Determin ed by your matchmaking
    player1Name: currentUser.name,
    player2Name: opponent.name,
    matchId: matchData.id,
    roomId: matchData.roomId,
    
    onGameReady: function() {
        console.log("Game loaded and ready!");
        hideLoadingScreen();
    },
    
    onGameStart: function() {
        console.log("Match started!");
        startMatchTimer();
    },
    
    onGameEnd: function(result) {
        console.log("Match ended:", result);
        
        // Show results UI
        showGameOverScreen({
            winner: result.winner === "p1" ? player1Name : player2Name,
            loser: result.winner === "p1" ? player2Name : player1Name
        });
        
        // Update player stats
        updatePlayerStats(result.winner);
        
        // Notify server
        socket.emit('gameEnd', {
            matchId: matchData.id,
            winner: result.winner
        });
        
        // Give players options
        setTimeout(() => {
            showOptions(['Rematch', 'New Match', 'Quit']);
        }, 3000);
    },
    
    onTurnChange: function(player) {
        console.log(`It's now ${player}'s turn`);
        updateTurnIndicator(player);
    }
});

// 2. Handle matchmaking
function startMatch(player1, player2, matchId) {
    // Configure for this specific match
    window.RemotePvPConfig.player1Name = player1.name;
    window.RemotePvPConfig.player2Name = player2.name;
    window.RemotePvPConfig.matchId = matchId;
    window.RemotePvPConfig.autoStart = true;
    
    // Load game (it will auto-start)
    loadGameFrame();
}

// 3. Handle rematch
function handleRematch() {
    // Create new match with same players
    const newMatchId = generateMatchId();
    
    window.RemotePvPConfig.matchId = newMatchId;
    window.RemotePvPConfig.autoStart = true;
    
    // Reload game
    location.reload();  // or reload iframe
}
```

---

## WebSocket Integration (Real-Time)

```javascript
const socket = new WebSocket('wss://your-server.com/game');

window.initRemotePvP({
    autoStart: true,
    websocket: socket,
    
    onGameEnd: function(result) {
        // Send result to server
        socket.send(JSON.stringify({
            type: 'gameEnd',
            winner: result.winner,
            matchId: window.RemotePvPConfig.matchId
        }));
    }
});

// Listen for server Events
socket.onmessage = function(event) {
    const data = JSON.parse(event.data);
    
    switch(data.type) {
        case 'opponentDisconnected':
            handleOpponentDisconnect();
            break;
        case 'matchStarting':
            prepareForMatch(data);
            break;
    }
};
```

---

## Testing Locally

```html
<!DOCTYPE html>
<html>
<head>
    <title>Test - 8 Ball Pool</title>
</head>
<body>
    <h1>Local PvP Test</h1>
    <button onclick="startGame()">Start Game</button>
    
    <div id="gameContainer"></div>
    
    <script>
        function startGame() {
            // Configure
            window.initRemotePvP({
                autoStart: true,
                player1Name: "Player 1 (You)",
                player2Name: "Player 2 (Friend)",
                matchId: "test_match_" + Date.now(),
                
                onGameEnd: function(result) {
                    alert(result.winner + " wins!");
                    
                    // Ask for rematch
                    if (confirm("Play again?")) {
                        location.reload();
                    }
                }
            });
            
            // Load game
            document.getElementById('gameContainer').innerHTML = 
                '<iframe src="index.html" width="100%" height="800px"></iframe>';
        }
    </script>
</body>
</html>
```

---

## Key Behavioral Changes

1. **Menu Bypass**: When `autoStart: true`, game skips main menu and starts immediately
2. **No Rematch Button**: Game over screen fades out and calls `onGameEnd()` callback
3. **PvP Only**: Game runs exclusively in Player vs Player mode
4. **Auto-Redirect**: After 3 seconds, game calls your callback instead of returning to menu

---

## Troubleshooting

### Game doesn't auto-start
- Ensure `window.RemotePvPConfig.autoStart = true` is set **BEFORE** loading the game
- Check browser console for errors

### Callback not firing
- Verify callback is assigned: `window.RemotePvPConfig.onGameEnd = function(result) {...}`
- Check that function is defined before game over occurs

### Player names not showing
- The game uses the names from `player1Name` and `player2Name`
- Update these properties before starting each match

---

## Support

For issues or questions, refer to:
- Configuration file: `assets/src/00remotePvPConfig.js`
- Game setup: `assets/src/14setup.js`
- Game over logic: `assets/src/15gameController.js` (function `c`)
