function startHeroAnimation() {
  const headerFront = document.getElementById("header-front");
  const heroHeading = document.getElementById("hero-heading");
  const heroFullscreen = document.getElementById("hero-fullscreen");
  const bentoContainer = document.getElementById("bento-container");
  const headerFrontContainer = document.getElementById(
    "header-front-container"
  );
  const bentoLeftTop = document.getElementById("bento-left-top");
  const bentoRightTop = document.getElementById("bento-right-top");

  const screenHeight = window.innerHeight;
  const screenWidth = window.innerWidth;

  const scrollDistance = screenHeight;
  let animationDone = false;
  let clonedImage = null;
  bentoLeftTop.style.opacity = "0";
  bentoRightTop.style.opacity = "0";
  function onScroll() {
    const scrollY = window.scrollY;
    const progress = Math.min(scrollY / scrollDistance, 1);

    if (animationDone && scrollY < scrollDistance) {
      animationDone = false;
      heroFullscreen.style.display = "block";
      heroFullscreen.style.visibility = "visible";
      heroFullscreen.style.opacity = "1";
      heroFullscreen.style.pointerEvents = "auto";

      headerFront.style.display = "block";
      headerFront.style.position = "absolute";
      headerFront.style.top = "0";
      headerFront.style.left = "0";
      headerFront.style.width = "100vw";
      headerFront.style.height = "100vh";
      headerFront.style.transform = "";
      headerFront.style.minHeight = "18.75rem";
      headerFront.style.minWidth = "18.75rem";
      headerFront.style.objectFit = "cover";

      heroHeading.style.opacity = "1";

      if (clonedImage && clonedImage.parentNode) {
        clonedImage.parentNode.removeChild(clonedImage);
        clonedImage = null;
      }
      bentoLeftTop.style.opacity = "0";
      bentoRightTop.style.opacity = "0";
      bentoLeftTop.style.transform = "";
      bentoRightTop.style.transform = "";
    }

    // Check if animation should complete
    if (progress >= 1 && !animationDone) {
      animationDone = true;
      heroFullscreen.style.display = "none";
      heroFullscreen.style.visibility = "hidden";
      heroFullscreen.style.opacity = "0";
      heroFullscreen.style.pointerEvents = "none";
      headerFront.style.position = "";
      headerFront.style.top = "";
      headerFront.style.left = "";
      headerFront.style.width = "";
      headerFront.style.height = "";
      headerFront.style.display = "none";

      clonedImage = headerFront.cloneNode(true);
      clonedImage.style.position = "relative";
      clonedImage.style.width = "100%";
      clonedImage.style.height = "100%";
      clonedImage.style.transform = "none";
      clonedImage.style.zIndex = "30";
      clonedImage.style.display = "block";
      clonedImage.style.opacity = "1";
      clonedImage.id = "header-front-clone";
      headerFrontContainer.appendChild(clonedImage);
      bentoLeftTop.style.transform = "translateX(0)";
      bentoLeftTop.style.opacity = "1";
      bentoRightTop.style.transform = "translateX(0)";
      bentoRightTop.style.opacity = "1";
      return;
    }
    if (animationDone) {
      return;
    }
    if (scrollY < scrollDistance) {
      const smoothProgress = 1 - Math.pow(1 - progress, 3);
      const container = headerFrontContainer.getBoundingClientRect();
      const endX = container.left + container.width / 2;
      const endY = container.top + container.height / 2;

      const startX = screenWidth / 2;
      const startY = screenHeight / 2;
      const moveX = (endX - startX) * smoothProgress;
      const moveY = (endY - startY) * smoothProgress;

      const fixedFinalSize = 300;
      const startSize = 1;
      const endSize = fixedFinalSize / screenWidth;
      const currentSize = startSize - (startSize - endSize) * smoothProgress;

      headerFront.style.position = "fixed";
      headerFront.style.top = "50%";
      headerFront.style.left = "50%";
      headerFront.style.transform = `translate(${-screenWidth / 2 + moveX}px, ${
        -screenHeight / 2 + moveY
      }px) scale(${currentSize})`;
      headerFront.style.borderRadius = `${progress * 16}px`;

      heroHeading.style.opacity = Math.max(0, 1 - progress*1.2);
      if (progress > 0.2) {
        const slideProgress = (progress - 0.2) / 0.8;
        const slideSmooth = 1 - Math.pow(1 - slideProgress, 3);

        const slideDistance = screenWidth * (1 - slideSmooth);

        bentoLeftTop.style.transform = `translateX(${-slideDistance}px)`;
        bentoLeftTop.style.opacity = slideSmooth;
        bentoRightTop.style.transform = `translateX(${slideDistance}px)`;
        bentoRightTop.style.opacity = slideSmooth;
      }
    }
  }
  window.addEventListener("scroll", onScroll);
  setTimeout(onScroll, 100);
}
function initBgExpandAnimation() {
  const bgExpandDiv = document.getElementById("bg-expand-div");
  const bgCard = document.getElementById("bg-card");
  if (!bgExpandDiv || !bgCard) {
    setTimeout(initBgExpandAnimation, 100);
    return;
  }

  const screenHeight = window.innerHeight;
  const screenWidth = window.innerWidth;
  let startWidth = 0;
  let startHeight = 0;

  function getStartSize() {
    const style = window.getComputedStyle(bgExpandDiv);
    startWidth = parseFloat(style.width);
    startHeight = parseFloat(style.height);
  }

  let expansionStarted = false;
  let scrollPositionWhenStarted = 0;
  let expansionComplete = false;

  // This runs on every scroll
  function onScroll() {
    const scrollY = window.scrollY;

    // Get initial size if we don't have it yet
    if (startWidth === 0) {
      getStartSize();
    }

    // Check if the div has reached the top of the screen
    const divRect = bgExpandDiv.getBoundingClientRect();
    const hasReachedTop = divRect.top <= 0;

    // Start expansion when div reaches top
    if (hasReachedTop && !expansionStarted) {
      expansionStarted = true;
      scrollPositionWhenStarted = scrollY;
      getStartSize();
    }

    // Expand the div as user scrolls
    if (expansionStarted && !expansionComplete) {
      // How far we've scrolled since expansion started
      const scrollDistance = scrollY - scrollPositionWhenStarted;

      // Progress from 0 to 1 (over one screen height)
      const progress = Math.min(scrollDistance / screenHeight, 1);

      // Smooth the animation
      const smoothProgress = 1 - Math.pow(1 - progress, 3);

      // Calculate new size - from start size to full screen
      const newWidth = startWidth + (screenWidth - startWidth) * smoothProgress;
      const newHeight =
        startHeight + (screenHeight - startHeight) * smoothProgress;

      // Apply the new size
      bgExpandDiv.style.position = "fixed";
      bgExpandDiv.style.top = "50%";
      bgExpandDiv.style.left = "50%";
      bgExpandDiv.style.width = `${newWidth}px`;
      bgExpandDiv.style.height = `${newHeight}px`;
      bgExpandDiv.style.transform = "translate(-50%, -50%)";
      bgExpandDiv.style.zIndex = "40";

      if (progress >= 1) {
        expansionComplete = true;

        bgExpandDiv.style.opacity = "0";
        bgExpandDiv.style.transition = "opacity 0.5s";
        bgExpandDiv.style.pointerEvents = "none";

        bgCard.style.opacity = "1";
        bgCard.style.transition = "opacity 0.5s";
      }
    }
    if (scrollY < scrollPositionWhenStarted && expansionStarted) {
      expansionStarted = false;
      expansionComplete = false;
      scrollPositionWhenStarted = 0;
      bgExpandDiv.style.position = "";
      bgExpandDiv.style.top = "";
      bgExpandDiv.style.left = "";
      bgExpandDiv.style.width = "";
      bgExpandDiv.style.height = "";
      bgExpandDiv.style.transform = "";
      bgExpandDiv.style.zIndex = "";
      bgExpandDiv.style.opacity = "";
      bgExpandDiv.style.transition = "";
      bgExpandDiv.style.pointerEvents = "";
      bgCard.style.opacity = "0";
      bgCard.style.transition = "";
    }
  }
  window.addEventListener("scroll", onScroll);
  setTimeout(() => {
    getStartSize();
    onScroll();
  }, 100);
}

function startAllAnimations() {
  startHeroAnimation();
  initBgExpandAnimation();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startAllAnimations);
} else {
  setTimeout(startAllAnimations, 100);
}
