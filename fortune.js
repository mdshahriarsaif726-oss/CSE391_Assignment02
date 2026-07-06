// Fortune Generator
const fortunes = [
  "The best time to plant a tree was 20 years ago. The second best time is now.",
  "A journey of a thousand miles begins with a single step.",
  "Believe you can and you're halfway there.",
  "Do not wait for the perfect moment, take the moment and make it perfect.",
  "Success is not final, failure is not fatal.",
  "Your only limit is your mind.",
  "Great things never come from comfort zones.",
  "Dream it, wish it, do it.",
  "Small steps every day lead to big results.",
  "Hard work beats talent when talent doesn't work hard.",
  "The future depends on what you do today.",
  "Push yourself, because no one else is going to do it for you."
];

const themes = {
  green: {
    color: "#155724",
    background: "#d4edda",
    border: "#28a745",
    fontSize: "18px",
    fontFamily: "Georgia, serif"
  },
  yellow: {
    color: "#856404",
    background: "#fff3cd",
    border: "#ffc107",
    fontSize: "20px",
    fontFamily: "Verdana, sans-serif"
  },
  blue: {
    color: "#0c3547",
    background: "#d1ecf1",
    border: "#17a2b8",
    fontSize: "16px",
    fontFamily: "Courier New, monospace"
  },
  orange: {
    color: "#7d2e00",
    background: "#ffe5d0",
    border: "#fd7e14",
    fontSize: "19px",
    fontFamily: "Tahoma, sans-serif"
  }
};

const fortuneBox = document.getElementById("fortune-box");
const fortuneText = document.getElementById("fortune-text");

function showRandomFortune() {
  const randomIndex = Math.floor(Math.random() * fortunes.length);
  fortuneText.textContent = fortunes[randomIndex];
}

function applyTheme(themeName) {
  const theme = themes[themeName];
  fortuneText.style.color = theme.color;
  fortuneText.style.fontSize = theme.fontSize;
  fortuneText.style.fontFamily = theme.fontFamily;
  fortuneBox.style.backgroundColor = theme.background;
  fortuneBox.style.borderColor = theme.border;
}

showRandomFortune();