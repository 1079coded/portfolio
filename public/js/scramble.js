// Simple Progressive Scramble Effect using GSAP
function useProgressiveScramble(element, initialText) {
    if (!element) {
        console.error('Element not found for scramble effect');
        return null;
    }
    
    element.textContent = initialText;
    let currentText = initialText;
    let scrambleTween = null;
    
    function scrambleTo(targetText, forward = true, speed = 0.02) {
        // Kill any existing animation
        if (scrambleTween) {
            scrambleTween.kill();
        }
        
        const startText = currentText;
        const maxLength = Math.max(startText.length, targetText.length);
        const chars = "!@#$%^&*()_+-=[]{}|;':\",./<>?~`";
        
        let step = forward ? 0 : maxLength;
        
        // Function to create scrambled text with max 2 symbols, non-consecutive
        function createScrambledText(step, targetText, forward, maxLength) {
            let result = '';
            let symbolCount = 0;
            let lastWasSymbol = false;
            const maxSymbols = 1;
            
            for (let i = 0; i < maxLength; i++) {
                if (forward) {
                    if (i < step) {
                        // Character is revealed
                        result += targetText[i] || '';
                        lastWasSymbol = false;
                    } else {
                        // Character needs scrambling
                        if (symbolCount < maxSymbols && !lastWasSymbol && Math.random() > 0.3) {
                            result += chars[Math.floor(Math.random() * chars.length)];
                            symbolCount++;
                            lastWasSymbol = true;
                        } else {
                            // Use a letter instead of symbol
                            result += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[Math.floor(Math.random() * 26)];
                            lastWasSymbol = false;
                        }
                    }
                } else {
                    if (i >= step) {
                        // Character is revealed  
                        result += targetText[i] || '';
                        lastWasSymbol = false;
                    } else {
                        // Character needs scrambling
                        if (symbolCount < maxSymbols && !lastWasSymbol && Math.random() > 0.3) {
                            result += chars[Math.floor(Math.random() * chars.length)];
                            symbolCount++;
                            lastWasSymbol = true;
                        } else {
                            // Use a letter instead of symbol
                            result += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[Math.floor(Math.random() * 26)];
                            lastWasSymbol = false;
                        }
                    }
                }
            }
            return result;
        }
        
        scrambleTween = gsap.to({}, {
            repeat: maxLength,
            repeatDelay: 0,
            duration: speed * maxLength, // Use the speed parameter
            onRepeat: () => {
                if (forward) {
                    step++;
                } else {
                    step--;
                }
                
                element.textContent = createScrambledText(step, targetText, forward, maxLength);
            },
            onStart: () => {
                // Set starting state
                element.textContent = forward ? startText : startText;
            },
            onComplete: () => {
                element.textContent = targetText;
                currentText = targetText;
            },
            ease: 'none'
        });
    }
    
    function getText() {
        return currentText;
    }
    
    return {
        scrambleTo,
        getText
    };
}

// Make it globally available
window.useProgressiveScramble = useProgressiveScramble;
