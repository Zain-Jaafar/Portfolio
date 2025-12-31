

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


window.addEventListener('focus', function() {
  console.log('Document has focus: ' + document.hasFocus()); 
  if (animationRan == false) {
    ruledLines.forEach((value, key, mapObject) => {
      line = document.getElementById(key);
      line.classList.add(value);
    });
  }
  animationRan = true;

});

window.addEventListener('blur', function() {
  console.log('Document has focus: ' + document.hasFocus()); 
});
