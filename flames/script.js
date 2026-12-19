function getnum(s1, s2) {
    let v1 = Array(26).fill(0);
    let v2 = Array(26).fill(0);
  
    s1 = s1.toLowerCase();
    s2 = s2.toLowerCase();
  
    for (let char of s1) {
      if (/[a-z]/.test(char)) v1[char.charCodeAt(0) - 97]++;
    }
  
    for (let char of s2) {
      if (/[a-z]/.test(char)) v2[char.charCodeAt(0) - 97]++;
    }
  
    for (let i = 0; i < 26; i++) {
      while (v1[i] > 0 && v2[i] > 0) {
        v1[i]--;
        v2[i]--;
      }
    }
  
    return v1.reduce((a, b) => a + b, 0) + v2.reduce((a, b) => a + b, 0);
  }
  
  function playGame() {
    const boy = document.getElementById("boyName").value.trim();
    const girl = document.getElementById("girlName").value.trim();
    const resultDisplay = document.getElementById("result");
  
    if (boy === "" || girl === "") {
      resultDisplay.textContent = "Please enter both names!";
      return;
    }
  
    if (boy.toLowerCase() === girl.toLowerCase()) {
      resultDisplay.textContent = "Same names! Try different ones for a meaningful result.";
      return;
    }
  
    let num = getnum(boy, girl) - 1;
  
    if (num < 0) {
      resultDisplay.textContent = "Oops! The names canceled each other out completely.";
      return;
    }
  
    let flames = "flames".split("");
    let rem = num % flames.length;
    flames.splice(rem, 1);
  
    let i = rem;
    let count = 4;
    while (count--) {
      if (i >= flames.length) i = 0;
      rem = num % flames.length;
      i = (i + rem) % flames.length;
      flames.splice(i, 1);
    }
  
    const map = {
      f: "Friends",
      l: "Lovers",
      a: "Affectionate",
      m: "Marriage",
      e: "Enemies",
      s: "Sibling"
    };
  
    const result = map[flames[0]];
    resultDisplay.textContent = `Result: ${result}`;
  
    // Show effect
    triggerEffect(flames[0]);
  }
  
  

  function triggerEffect(type) {
    const container = document.getElementById("effect-container");
    container.innerHTML = ""; // Clear old effects
  
    const emojis = {
      f: "💬",
      l: "❤️",
      a: "✨",
      m: "🎉",
      e: "😠",
      s: "⭐"
    };
  
    const classMap = {
      f: "bubble",
      l: "heart",
      a: "sparkle",
      m: "confetti",
      e: "angry",
      s: "star"
    };
  
    for (let i = 0; i < 25; i++) {
      const el = document.createElement("div");
      el.className = classMap[type] || "defaultEffect";
      el.innerHTML = emojis[type] || "✨";
  
      el.style.left = Math.random() * window.innerWidth + "px";
      el.style.top = Math.random() * window.innerHeight + "px";
  
      container.appendChild(el);
    }
  }
  