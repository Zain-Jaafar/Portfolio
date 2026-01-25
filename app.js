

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

function runAnimation() {
    if (animationRan) return;
    
    ruledLines.forEach((value, key) => {
        const line = document.getElementById(key);
        line.classList.add(value);
    });
    animationRan = true;
    console.log('Animation triggered');
}

function checkAndRunAnimation() {
    // Check if page is visible and has focus
    if (document.visibilityState === 'visible' && !document.hidden && document.hasFocus()) {
        runAnimation();
    }
}

// Multiple event listeners for cross-browser compatibility
document.addEventListener('DOMContentLoaded', checkAndRunAnimation);
document.addEventListener('visibilitychange', function() {
    console.log('Visibility changed:', document.visibilityState, 'Hidden:', document.hidden, 'Focus:', document.hasFocus());
    checkAndRunAnimation();
});
window.addEventListener('focus', function() {
    console.log('Window focus event fired. Document has focus: ' + document.hasFocus()); 
    checkAndRunAnimation();
});

window.addEventListener('blur', function() {
    console.log('Window blur event fired. Document has focus: ' + document.hasFocus()); 
});

// Fallback: Check periodically for browsers that need it (Chromium compatibility)
let fallbackCheck = setInterval(() => {
    if (document.visibilityState === 'visible' && document.hasFocus() && !animationRan) {
        runAnimation();
        clearInterval(fallbackCheck);
    }
}, 500);

// Clear fallback check after 10 seconds to prevent indefinite checking
setTimeout(() => {
    clearInterval(fallbackCheck);
}, 10000);
