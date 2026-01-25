

//document.addEventListener("visibilitychange", function() {
  //console.log("visibility changed");
//});

// Also handle the case where the page is already visible on load (e.g., opened in foreground tab)



//if (document.visibilityState === "visible") {
//}

//if (document.hasFocus()) {
//  console.log(true);
//} else {
//  console.log(false);
//}

let animationRan = false;

let ruledLines = new Map([
  ["lineLeft", "animate-vertical-left"], 
  ["lineRight", "animate-vertical-right"], 
  ["lineTop", "animate-horizontal"], 
  ["lineBottom", "animate-horizontal"], 
  ["miniLineLeftTop", "animate-mini-horizontal"], 
  ["miniLineLeftBottom", "animate-mini-horizontal"], 
  ["miniLineRightTop", "animate-mini-horizontal"], 
  ["miniLineRightBottom", "animate-mini-horizontal"], 
]);

function hasAnimationRunThisSession() {
    return sessionStorage.getItem('portfolioAnimationRan') === 'true';
}

function markAnimationAsRun() {
    sessionStorage.setItem('portfolioAnimationRan', 'true');
}

function applyFinalState() {
    ruledLines.forEach((value, key) => {
        const line = document.getElementById(key);
        // Check for mini lines first (most specific)
        if (key.startsWith('miniLine')) {
            line.style.width = 'var(--cool-line-offset)';
            // Keep original height (should already be set by CSS: var(--cool-line-thickness))
        } else if (key.includes('Left') || key.includes('Right')) {
            line.style.height = '100vh';  // Vertical lines
        } else if (key.includes('Top') || key.includes('Bottom')) {
            line.style.width = '100%';     // Main horizontal lines
        }
    });
    console.log('Lines applied with final state (no animation)');
}

function runAnimation() {
    if (animationRan) return;
    
    ruledLines.forEach((value, key) => {
        const line = document.getElementById(key);
        line.classList.add(value);
    });
    animationRan = true;
    markAnimationAsRun();
    console.log('Animation triggered for first time this session');
}

function checkAndRunAnimation() {
    // Check if page is visible and has focus
    if (document.visibilityState === 'visible' && !document.hidden && document.hasFocus()) {
        runAnimation();
    }
}

function initializeLines() {
    if (hasAnimationRunThisSession()) {
        // Instant appearance, no animation
        applyFinalState();
    } else {
        // First time - use existing cross-browser animation logic
        checkAndRunAnimation();
    }
}

// Multiple event listeners for cross-browser compatibility
document.addEventListener('DOMContentLoaded', initializeLines);
document.addEventListener('visibilitychange', function() {
    if (!hasAnimationRunThisSession()) {
        console.log('Visibility changed:', document.visibilityState, 'Hidden:', document.hidden, 'Focus:', document.hasFocus());
        checkAndRunAnimation();
    }
});
window.addEventListener('focus', function() {
    if (!hasAnimationRunThisSession()) {
        console.log('Window focus event fired. Document has focus: ' + document.hasFocus()); 
        checkAndRunAnimation();
    }
});

window.addEventListener('blur', function() {
    console.log('Window blur event fired. Document has focus: ' + document.hasFocus()); 
});

// Fallback: Check periodically for browsers that need it (Chromium compatibility)
let fallbackCheck = setInterval(() => {
    if (!hasAnimationRunThisSession() && document.visibilityState === 'visible' && document.hasFocus() && !animationRan) {
        runAnimation();
        clearInterval(fallbackCheck);
    }
}, 500);

// Clear fallback check after 10 seconds to prevent indefinite checking
setTimeout(() => {
    clearInterval(fallbackCheck);
}, 10000);
