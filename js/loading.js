// animate.js
function createAnimationOptions(delay = 0) {
  return {
    duration: 2000,
    easing: "ease",
    fill: "forwards",
    delay,
  };
}

const keyframes__screen = [
  { opacity: 1, transform: "translateY(0%)" },
  { opacity: 0.5, transform: "translateY(-100%)" },
];

// 로딩 애니메이션 함수
export function initLoadingAnimation() {
  const loading = document.querySelector("#loading");
  const loadingText = document.querySelector("#loadingText");
  const loadingScreen = document.querySelector("#loadingScreen");

  const option = createAnimationOptions(1000);
  const option2 = createAnimationOptions();

  window.addEventListener("load", () => {
    loadingText.animate([{ opacity: 1 }, { opacity: 0 }], option2);
    loading.animate(keyframes__screen, option);
    loadingScreen.animate(keyframes__screen, option);
  });
}
