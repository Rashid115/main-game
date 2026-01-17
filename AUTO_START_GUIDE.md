# Quick Start Guide - Auto-Start Game

## ✅ YES! The game can auto-start without showing the menu!

Just set `autoStart: true` in the configuration **BEFORE** loading the game.

---

## Simple Example

```html
<!DOCTYPE html>
<html>
<head>
    <title>Auto-Start Example</title>
</head>
<body>
    <!-- Configure BEFORE loading game -->
    <script>
        window.initRemotePvP({
            autoStart: true,           // ← This makes it skip the menu!
            player1Name: "Alice",
            player2Name: "Bob",
            onGameEnd: function(result) {
                alert(result.winner + " wins!");
            }
        });
    </script>
    
    <!-- Now load the game - it will start automatically -->
    <iframe src="game/index.html" width="100%" height="800px"></iframe>
</body>
</html>
```

---

## What Happens

### With `autoStart: true`:
```
Game Loads → (2 second loader) → Game Starts Immediately → Play!
```

### With `autoStart: false` (or not set):
```
Game Loads → (2 second loader) → Main Menu Shown → Player clicks Play → Game Starts
```

---

## Complete Flow Example

```javascript
// Step 1: Configure auto-start
window.initRemotePvP({
    autoStart: true,                    // Skip menu
    player1Name: "Player 1",
    player2Name: "Player 2",
    matchId: "match_123",
    
    onGameReady: function() {
        console.log("Game loaded!");
        // Called when game finishes loading
    },
    
    onGameStart: function() {
        console.log("Match started!");
        // Called when gameplay actually begins
    },
    
    onGameEnd: function(result) {
        console.log("Winner:", result.winner);
        // Handle game over
    }
});

// Step 2: Load game
// Game will auto-start after 2-second loader!
document.getElementById('game').src = 'index.html';
```

---

## Event Timeline

When `autoStart: true`:

1. **Game loads** (assets loading)
2. **2-second loader animation**
3. **`onGameReady()` called** ← Game ready
4. **Game starts automatically** ← No menu!
5. **`onGameStart()` called** ← Match begins
6. **Players play...**
7. **`onGameEnd(result)` called** ← Match ends

---

## Testing

Open `test-remote-pvp.html` in your browser:

1. ✅ **"Auto-start game" checkbox is CHECKED** by default
2. Click "Start Match"
3. Game loads and starts **immediately** - no menu!

Try **UNCHECKING** the auto-start box to see the difference.

---

## Common Issues

### Game still shows menu?
**Problem:** Configuration set after game loads  
**Solution:** Set `window.RemotePvPConfig` **BEFORE** loading `index.html`

```javascript
// ❌ WRONG - too late!
iframe.src = 'index.html';
window.initRemotePvP({ autoStart: true });

// ✅ CORRECT - config first!
window.initRemotePvP({ autoStart: true });
iframe.src = 'index.html';
```

### How to disable auto-start?
```javascript
window.initRemotePvP({
    autoStart: false  // or just don't set it
});
```

---

## For Your Website

```javascript
// When user joins a match
function startMatch(matchData) {
    // Configure auto-start
    window.initRemotePvP({
        autoStart: true,  // ← Skip menu!
        player1Name: matchData.player1.name,
        player2Name: matchData.player2.name,
        matchId: matchData.id,
        
        onGameEnd: function(result) {
            // Send to server
            sendMatchResult(matchData.id, result.winner);
            
            // Show result screen
            showMatchResult(result);
        }
    });
    
    // Load game - starts automatically!
    gameIframe.src = 'game/index.html';
}
```

---

## That's It!

**TL;DR:** Set `autoStart: true` before loading the game, and it skips straight to gameplay! 🎮
