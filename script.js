// Mobile Menu Toggle

// ================= MOBILE MENU =================

const hamburger =
  document.getElementById("hamburger");

const navMenu =
  document.getElementById("navMenu");

hamburger.addEventListener("click", () => {

  navMenu.classList.toggle("active");

});

// ================= MOBILE DROPDOWN =================

const dropdown =
  document.getElementById("dropdown");

const dropdownToggle =
  dropdown.querySelector(".dropdown-toggle");

dropdownToggle.addEventListener("click", () => {

  // Only for mobile
  if(window.innerWidth <= 768){

    dropdown.classList.toggle("active");

  }

});
// ================= IMAGE CAROUSEL =================

const images =
  document.querySelectorAll(".carousel-image");

const thumbnails =
  document.querySelectorAll(".thumbnail");

const prevBtn =
  document.getElementById("prevBtn");

const nextBtn =
  document.getElementById("nextBtn");

let current = 0;

// ================= SHOW IMAGE =================

function showImage(index){

  images.forEach((img) => {
    img.classList.remove("active");
  });

  thumbnails.forEach((thumb) => {
    thumb.classList.remove("active-thumb");
  });

  images[index].classList.add("active");

  thumbnails[index].classList.add("active-thumb");

  current = index;
}

// ================= NEXT BUTTON =================

nextBtn.addEventListener("click", () => {

  current =
    (current + 1) % images.length;

  showImage(current);

});

// ================= PREV BUTTON =================

prevBtn.addEventListener("click", () => {

  current =
    (current - 1 + images.length) % images.length;

  showImage(current);

});

// ================= THUMBNAIL CLICK =================

thumbnails.forEach((thumb, index) => {

  thumb.addEventListener("click", () => {

    showImage(index);

  });

});

// ================= AUTO SLIDE =================

setInterval(() => {

  current =
    (current + 1) % images.length;

  showImage(current);

}, 4000);


// ================= FLOATING ZOOM PREVIEW =================

const imageContainer =
  document.getElementById("imageContainer");

const zoomPreview =
  document.getElementById("zoomPreview");

const zoomLevel = 2.5;

imageContainer.addEventListener("mousemove", (e) => {

   
  
    const activeImage =
      document.querySelector(".carousel-image.active");
  
    const rect =
      activeImage.getBoundingClientRect();
  
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
  
    zoomPreview.style.display = "block";
  
    // FIXED POSITION
    zoomPreview.style.left =
      `${e.clientX + 20}px`;
  
    zoomPreview.style.top =
      `${e.clientY + 20}px`;
  
    zoomPreview.style.backgroundImage =
      `url(${activeImage.src})`;
  
    zoomPreview.style.backgroundSize =
      `${rect.width * zoomLevel}px ${rect.height * zoomLevel}px`;
  
    zoomPreview.style.backgroundPosition =
      `-${x * zoomLevel - 90}px -${y * zoomLevel - 90}px`;
  
  });




// Hide preview
imageContainer.addEventListener(
  "mouseleave",
  () => {

    zoomPreview.style.display = "none";

  }
);


imageContainer.addEventListener("touchmove", (e) => {

    e.preventDefault();
  
    const touch = e.touches[0];
  
    const activeImage =
      document.querySelector(".carousel-image.active");
  
    const rect =
      activeImage.getBoundingClientRect();
  
    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;
  
    zoomPreview.style.display = "block";
  
    zoomPreview.style.left =
      `${touch.clientX + 15}px`;
  
    zoomPreview.style.top =
      `${touch.clientY + 15}px`;
  
    zoomPreview.style.backgroundImage =
      `url(${activeImage.src})`;
  
    zoomPreview.style.backgroundSize =
      `${rect.width * zoomLevel}px ${rect.height * zoomLevel}px`;
  
    zoomPreview.style.backgroundPosition =
      `-${x * zoomLevel - 60}px -${y * zoomLevel - 60}px`;
  
  }, { passive:false });

  imageContainer.addEventListener("touchend", () => {

    zoomPreview.style.display = "none";
  
  });

// ================= STICKY NAVBAR =================

const navbar =
  document.querySelector(".navbar");

let lastScrollTop = 0;

window.addEventListener("scroll", () => {

  const currentScroll =
    window.scrollY;

  // At top always show navbar
  if(currentScroll <= 0){

    navbar.classList.remove("hide");

    return;

  }

  // SCROLL DOWN → SHOW NAVBAR
  if(currentScroll > lastScrollTop){

    navbar.classList.remove("hide");

  }

  // SCROLL UP → HIDE NAVBAR
  else{

    navbar.classList.add("hide");

  }

  lastScrollTop = currentScroll;

});


  const track = document.querySelector(".logo-track");
  const items = Array.from(track.children);

  items.forEach(item => {
    track.appendChild(item.cloneNode(true));
  });


  (function () {
    const tsgModal = document.getElementById('tsgModal');
    const tsgOpenBtn = document.getElementById('tsgOpenModal');
    const tsgCloseBtn = document.getElementById('tsgCloseModal');
  
    if (!tsgModal || !tsgOpenBtn || !tsgCloseBtn) return;
  
    // Open modal
    tsgOpenBtn.addEventListener('click', function () {
      tsgModal.classList.add('tsg-modal-active');
      document.body.style.overflow = 'hidden';
    });
  
    // Close modal function
    function tsgCloseModal() {
      tsgModal.classList.remove('tsg-modal-active');
      document.body.style.overflow = '';
    }
  
    // Close button
    tsgCloseBtn.addEventListener('click', tsgCloseModal);
  
    // Close on overlay click
    tsgModal.addEventListener('click', function (e) {
      if (e.target === tsgModal) {
        tsgCloseModal();
      }
    });
  
    // Close on ESC key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && tsgModal.classList.contains('tsg-modal-active')) {
        tsgCloseModal();
      }
    });
  })();

  /* ==========================================
   REQUEST A QUOTE MODAL
========================================== */

// Open button (the button already in your Why section)
const quoteOpenBtn = document.querySelector('.why-btn');

// Modal elements
const quoteModal = document.getElementById('quoteModal');
const quoteModalClose = document.getElementById('quoteModalClose');
const quoteForm = document.getElementById('quoteForm');

// Open modal
if (quoteOpenBtn && quoteModal) {
  quoteOpenBtn.addEventListener('click', () => {
    quoteModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
}

// Close modal function
function closeQuoteModal() {
  quoteModal.classList.remove('active');
  document.body.style.overflow = '';
}

// Close button
if (quoteModalClose) {
  quoteModalClose.addEventListener('click', closeQuoteModal);
}

// Close on overlay click
if (quoteModal) {
  quoteModal.addEventListener('click', (e) => {
    if (e.target === quoteModal) {
      closeQuoteModal();
    }
  });
}

// Close on ESC key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && quoteModal.classList.contains('active')) {
    closeQuoteModal();
  }
});

// Form submit
if (quoteForm) {
  quoteForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Add your API call or form handling here
    alert('Form submitted successfully!');

    quoteForm.reset();
    closeQuoteModal();
  });
}

// ================= FAQ ACCORDION =================

document.querySelectorAll('.faq-question').forEach((button) => {
    button.addEventListener('click', () => {
      const currentItem = button.parentElement;
  
      // Close all other items
      document.querySelectorAll('.faq-item').forEach((item) => {
        if (item !== currentItem) {
          item.classList.remove('active');
          item.querySelector('.faq-icon').textContent = '⌄';
        }
      });
  
      // Toggle current item
      currentItem.classList.toggle('active');
  
      // Change icon
      const icon = currentItem.querySelector('.faq-icon');
      icon.textContent = currentItem.classList.contains('active')
        ? '⌃'
        : '⌄';
    });
  });

// ==========================================
// APPLICATIONS SLIDER - WORKING VERSION
// Replace your existing applications slider JS
// ==========================================

(function () {
    const slider = document.getElementById("applicationsSlider");
    const cards = document.querySelectorAll(".application-card");
    const prevBtn = document.querySelector(".app-prev");
    const nextBtn = document.querySelector(".app-next");
  
    // Stop if elements are missing
    if (!slider || !cards.length || !prevBtn || !nextBtn) {
      console.log("Applications slider elements not found.");
      return;
    }
  
    let currentIndex = 0;
    const GAP = 18;
  
    // Number of visible cards based on screen size
    function getVisibleCards() {
      if (window.innerWidth <= 768) return 1;
      if (window.innerWidth <= 1200) return 2;
      return 4;
    }
  
    // Maximum slide position
    function getMaxIndex() {
      return Math.max(0, cards.length - getVisibleCards());
    }
  
    // Move the slider
    function updateSlider() {
      const cardWidth = cards[0].offsetWidth + GAP;
      slider.style.transform =
        `translateX(-${currentIndex * cardWidth}px)`;
  
      // Disable arrows at limits
      prevBtn.disabled = currentIndex === 0;
      nextBtn.disabled = currentIndex >= getMaxIndex();
    }
  
    // Next button
    nextBtn.onclick = function () {
      if (currentIndex < getMaxIndex()) {
        currentIndex++;
        updateSlider();
      }
    };
  
    // Previous button
    prevBtn.onclick = function () {
      if (currentIndex > 0) {
        currentIndex--;
        updateSlider();
      }
    };
  
    // Reset on window resize
    window.addEventListener("resize", function () {
      currentIndex = 0;
      updateSlider();
    });
  
    // Initialize after layout is ready
    setTimeout(updateSlider, 100);
  })();


// ================= MANUFACTURING PROCESS SECTION =================

const processData = [
    {
      step: 'Raw Material',
      title: 'High-Grade Raw Material Selection',
      description:
        'Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.',
      features: [
        'PE100 grade material',
        'Optimal molecular weight distribution'
      ],
      image: './assets/fishnet.png'
    },
    {
      step: 'Extrusion',
      title: 'Precision Extrusion Process',
      description:
        'Molten polymer is processed through advanced extrusion systems to form pipes with consistent dimensions and superior mechanical properties.',
      features: [
        'Computer-controlled temperature zones',
        'Uniform melt flow'
      ],
      image: './assets/fishnet.png'
    },
    {
      step: 'Cooling',
      title: 'Controlled Cooling',
      description:
        'Carefully regulated cooling preserves structural integrity and dimensional stability throughout the pipe length.',
      features: [
        'Water bath cooling',
        'Stress minimization'
      ],
      image: './assets/fishnet.png'
    },
    {
      step: 'Sizing',
      title: 'Accurate Pipe Sizing',
      description:
        'Vacuum sizing ensures precise diameter and wall thickness uniformity for every pipe produced.',
      features: [
        'Exact tolerances',
        'Consistent roundness'
      ],
      image: './assets/fishnet.png'
    },
    {
      step: 'Quality Control',
      title: 'Rigorous Quality Control',
      description:
        'Each pipe is tested to ensure compliance with industry standards and performance requirements.',
      features: [
        'Pressure testing',
        'Dimensional inspection'
      ],
      image: './assets/fishnet.png'
    },
    {
      step: 'Marking',
      title: 'Product Identification',
      description:
        'Pipes are clearly marked with specifications, standards, and traceability information.',
      features: [
        'Batch traceability',
        'Permanent ink marking'
      ],
      image: './assets/fishnet.png'
    },
    {
      step: 'Cutting',
      title: 'Precision Cutting',
      description:
        'Automated cutting systems ensure exact lengths and clean pipe ends.',
      features: [
        'Custom lengths',
        'Burr-free finishing'
      ],
      image: './assets/fishnet.png'
    },
    {
      step: 'Packaging',
      title: 'Safe Packaging & Dispatch',
      description:
        'Finished pipes are bundled and packaged securely for storage and transportation.',
      features: [
        'Protective wrapping',
        'Ready for shipment'
      ],
      image: './assets/fishnet.png'
    }
  ];
  
  (function () {
    const tabs = document.querySelectorAll('.process-tab');
    const title = document.getElementById('processTitle');
    const description = document.getElementById('processDescription');
    const features = document.getElementById('processFeatures');
    const image = document.getElementById('processImage');
    const mobileStep = document.getElementById('processMobileStep');
  
    const prevButtons = [
      document.getElementById('processPrev'),
      document.getElementById('processPrevMobile')
    ].filter(Boolean);
  
    const nextButtons = [
      document.getElementById('processNext'),
      document.getElementById('processNextMobile')
    ].filter(Boolean);
  
    if (!title || !description || !features || !image) return;
  
    let currentIndex = 0;
  
    function renderStep(index) {
      const item = processData[index];
  
      title.textContent = item.title;
      description.textContent = item.description;
      image.src = item.image;
  
      features.innerHTML = item.features
        .map(feature => `<li>${feature}</li>`)
        .join('');
  
      if (mobileStep) {
        mobileStep.textContent = `Step ${index + 1}/${processData.length}: ${item.step}`;
      }
  
      tabs.forEach((tab, i) => {
        tab.classList.toggle('active', i === index);
      });
  
      prevButtons.forEach(btn => {
        btn.disabled = index === 0;
      });
  
      nextButtons.forEach(btn => {
        btn.disabled = index === processData.length - 1;
      });
  
      currentIndex = index;
    }
  
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => renderStep(index));
    });
  
    prevButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        if (currentIndex > 0) {
          renderStep(currentIndex - 1);
        }
      });
    });
  
    nextButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        if (currentIndex < processData.length - 1) {
          renderStep(currentIndex + 1);
        }
      });
    });
  
    renderStep(0);
  })();
  

   const tpprSlider = document.getElementById('tpprSlider');
    const tpprPrevBtn = document.getElementById('tpprPrevBtn');
    const tpprNextBtn = document.getElementById('tpprNextBtn');

    function getTpprCardWidth() {
      const card = tpprSlider.querySelector('.tppr-card');
      const styles = getComputedStyle(tpprSlider);
      const gap = parseFloat(styles.columnGap || styles.gap || 24);
      return card ? card.offsetWidth + gap : 340;
    }

    tpprPrevBtn?.addEventListener('click', () => {
      tpprSlider.scrollBy({ left: -getTpprCardWidth(), behavior: 'smooth' });
    });

    tpprNextBtn?.addEventListener('click', () => {
      tpprSlider.scrollBy({ left: getTpprCardWidth(), behavior: 'smooth' });
    });

    // ================= COMPLETE PIPING SOLUTIONS PORTFOLIO =================

const cppfTalkBtn = document.getElementById("cppfTalkBtn");

if (cppfTalkBtn) {
  cppfTalkBtn.addEventListener("click", () => {
    alert("Our expert will contact you shortly.");
  });
}

// Optional: Learn More buttons
document.querySelectorAll(".cppf-card-btn").forEach((button) => {
  button.addEventListener("click", () => {
    alert("More details coming soon.");
  });
});

// ================= RESOURCES & DOWNLOADS SECTION =================

document.querySelectorAll(".rds-item").forEach((item) => {
    item.addEventListener("click", () => {
      console.log("Downloading:", item.querySelector(".rds-item-title").textContent.trim());
    });
  });

  // ================= CONTACT CTA FORM =================

const ctcForm = document.getElementById("ctcForm");

if (ctcForm) {
  ctcForm.addEventListener("submit", function (e) {
    e.preventDefault();

    alert("Thank you! Our team will contact you shortly.");

    ctcForm.reset();
  });
}