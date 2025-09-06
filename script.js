 const magicWord = "iloveyou";

    let slideIndex = 0;
    let slides, dots;
    const transitionTime = 300;
    const slideIntervalTime = 1000;
    let slideInterval = null;

    function showSlide(index) {
      slides.forEach((slide, i) => {
        slide.style.opacity = (i === index) ? "1" : "0";
        slide.style.zIndex = (i === index) ? "2" : "1";
      });

      if (dots.length) {
        dots.forEach((dot, i) => {
          dot.classList.toggle("active", i === index);
        });
      }
    }

    function nextSlide() {
      slideIndex = (slideIndex + 1) % slides.length;
      showSlide(slideIndex);
    }

    function goToSlide(index) {
      slideIndex = index;
      showSlide(slideIndex);
      resetSlideInterval();
    }

    function resetSlideInterval() {
      if (slideInterval) {
        clearInterval(slideInterval);
      }
      slideInterval = setInterval(nextSlide, slideIntervalTime);
    }

    function initSlideshow() {
      slides = document.querySelectorAll(".slide");
      dots = document.querySelectorAll(".dot");

      slides.forEach(slide => {
        slide.style.opacity = "0";
        slide.style.transition = `opacity ${transitionTime}ms ease-in-out`;
        slide.style.position = "absolute";
        slide.style.top = "0";
        slide.style.left = "0";
        slide.style.width = "100%";
        slide.style.height = "100%";
      });

      slideIndex = 0;
      showSlide(slideIndex);
      slideInterval = setInterval(nextSlide, slideIntervalTime);
    }

    function checkMagicWord() {
      const input = document.getElementById("magicWordInput").value.trim().toLowerCase();
      const errorText = document.getElementById("errorText");

      if (input === magicWord) {
        errorText.textContent = "";
        const kissAlert = document.getElementById("kissAlert");
        kissAlert.style.display = "flex";

        setTimeout(() => {
          kissAlert.style.display = "none";
          document.getElementById("lockScreen").style.display = "none";
          document.getElementById("mainContent").style.display = "block";
          document.getElementById("bg-music").play();
          initSlideshow();
        }, 2500);
      } else {
        errorText.textContent = "Oops! That's not the magic word. Try again.";
      }
    }

    // Modal logic with Palangga message
    function openModalWithMessage() {
      const palanggaAlert = document.getElementById("palanggaAlert");
      palanggaAlert.style.display = "flex";
      setTimeout(() => {
        palanggaAlert.style.display = "none";
        openModal();
      }, 2000);
    }

    function openModal() {
      document.getElementById("modal").style.display = "flex";
    }

    function closeModal() {
      document.getElementById("modal").style.display = "none";
    }

    // Optional: Close modal when clicking outside the content
    window.onclick = function(event) {
      const modal = document.getElementById("modal");
      if (event.target === modal) {
        modal.style.display = "none";
      }
    }