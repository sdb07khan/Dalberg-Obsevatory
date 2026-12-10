var $ = jQuery;

if (window.location.hostname !== 'localhost') {
    console.log = function() {};
    console.warn = function() {};
    console.error = function() {};
    console.info = function() {};
    console.debug = function() {};
}

jQuery(document).ready(function($){


// document.querySelector('.downArrow').addEventListener('click', function(e) {
//   e.preventDefault();
// });







    document.querySelectorAll('.clientsMarqueeTrack').forEach(track => {

        if (track.dataset.cloned) return;

        track.dataset.cloned = 'true';

        const originalContent = track.innerHTML;

        while (track.scrollWidth < window.innerWidth * 4) {

            track.innerHTML += originalContent;

        }

        track.innerHTML += originalContent;

        // 150 pixels per second

        const duration = (track.scrollWidth / 2) / 150;

        track.style.animationDuration = `${duration}s`;

    });
    
    

  window.addEventListener("load", function () {
    setTimeout(function () {
        const script = document.createElement("script");
        script.src = "https://widgets.sociablekit.com/linkedin-page-posts/widget.js";
        script.defer = true;
        document.body.appendChild(script);
    }, 2000); // delay by 2 sec (adjust if needed)
  });
     


        if (document.body.classList.contains("page-id-37469")) {

        const lazyVideos = document.querySelectorAll("video.lazyVideo");
        let videosLoaded = false;

        function loadVideos() {
            if (videosLoaded) return;
            videosLoaded = true;

            lazyVideos.forEach(video => {
                if (!video.src && video.dataset.src) {
                    video.src = video.dataset.src;
                    video.load();
                    video.play().catch(() => {});
                }
            });
        }

        /* Trigger as soon as user starts scrolling (hero/top section) */
        function onFirstScroll() {
            loadVideos();
            window.removeEventListener("scroll", onFirstScroll);
        }

        window.addEventListener("scroll", onFirstScroll, { passive: true });

        /* Backup early preload when approaching the section */
        const impactSection = document.querySelector(".homeImpact");

        if ("IntersectionObserver" in window && impactSection) {
            const observer = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        loadVideos();
                        observer.disconnect();
                    }
                });
            }, {
                rootMargin: "800px" // start loading WAY before visible
            });

            observer.observe(impactSection);
        }
    }

    // advisor AOE page slider
   if (typeof $.fn.slick !== 'undefined' && $('.advisorsAOE .cardContainer').length) {
    $('.advisorsAOE .cardContainer').slick({
        slidesToShow: 4,
        slidesToScroll: 1,
        infinite: false,
        arrows: false,
        dots: false,
        speed: 800,
        responsive: [
            {
                breakpoint: 1200,
                settings: { slidesToShow: 3 }
            },
            {
                breakpoint: 992,
                settings: { slidesToShow: 2 }
            },
            {
                breakpoint: 576,
                settings: {
                    slidesToShow: 1.2,
                    slidesToScroll: 1
                }
            }
        ]
    });
}

      // Prev/Next buttons
      $(".advisorsAOE .prevBtn").on("click", function () {
        $('.advisorsAOE .cardContainer').slick("slickPrev");
      });

      $(".advisorsAOE .nextBtn").on("click", function () {
        $('.advisorsAOE .cardContainer').slick("slickNext");
      });

    
    // advisor recent work page slider
 if (typeof $.fn.slick !== 'undefined' && $('.advisorsRecentWork .cardContainer').length) {
    $('.advisorsRecentWork .cardContainer').slick({
        slidesToShow: 4,
        slidesToScroll: 1,
        infinite: false,
        arrows: false,
        dots: false,
        speed: 800,
        responsive: [
            {
                breakpoint: 1200,
                settings: { slidesToShow: 3 }
            },
            {
                breakpoint: 992,
                settings: { slidesToShow: 2 }
            },
            {
                breakpoint: 576,
                settings: {
                    slidesToShow: 1.2,
                    slidesToScroll: 1
                }
            }
        ]
    });
}

      // Prev/Next buttons
      $(".advisorsRecentWork .prevBtn").on("click", function () {
        $('.advisorsRecentWork .cardContainer').slick("slickPrev");
      });

      $(".advisorsRecentWork .nextBtn").on("click", function () {
        $('.advisorsRecentWork .cardContainer').slick("slickNext");
      });  



    // advisor Insights and Ideas page slider
 if (typeof $.fn.slick !== 'undefined' && $('.advisorsIdeas .cardContainer').length) {
    $('.advisorsIdeas .cardContainer').slick({
        slidesToShow: 4,
        slidesToScroll: 1,
        infinite: false,
        arrows: false,
        dots: false,
        speed: 800,
        responsive: [
            { breakpoint: 1200, settings: { slidesToShow: 3 } },
            { breakpoint: 992, settings: { slidesToShow: 2 } },
            { breakpoint: 576, settings: { slidesToShow: 1.2, slidesToScroll: 1 } }
        ]
    });
}
      // Prev/Next buttons
      $(".advisorsIdeas .prevBtn").on("click", function () {
        $('.advisorsIdeas .cardContainer').slick("slickPrev");
      });

      $(".advisorsIdeas .nextBtn").on("click", function () {
        $('.advisorsIdeas .cardContainer').slick("slickNext");
      }); 



    // press page slider
    const $pressSection = $(".pressAboutSection");
    const $cardsContainer = $pressSection.find(".cardsContainer");
    const $cards = $cardsContainer.find(".card");
    const cardCount = $cards.length;

    // If no cards, hide the entire section
    if (cardCount === 0) {
      $pressSection.hide();

    } 
    // Initialize Slick only if 4 or more cards exist
    else if (cardCount >= 4) {

      $cardsContainer.slick({
        slidesToShow: 4,
        slidesToScroll: 1,
        arrows: false,
        dots: false,
        infinite: true,
        autoplay: false,
        speed: 600,
        responsive: [
          {
            breakpoint: 1200,
            settings: {
              slidesToShow: 3,
            },
          },
          {
            breakpoint: 767,
            settings: {
              slidesToShow: 2,
            },
          },
          {
            breakpoint: 575,
            settings: {
              slidesToShow: 1,
              // dots: true,
            },
          },
        ],
      });

      // Optional external arrows (same pattern as profiles)
      $(".pressAboutSection .prevBtn").on("click", function () {
        $cardsContainer.slick("slickPrev");
      });

      $(".pressAboutSection .nextBtn").on("click", function () {
        $cardsContainer.slick("slickNext");
      });

    } 
    // Less than 4 cards → static layout
    else {
      $cardsContainer.addClass("static-layout");
    }

    

    /* 1️⃣ INIT MAP SLIDER (ONLY ONCE) */



  const $mapSlider = $('.mapSlider .slider');

  if ($mapSlider.length && !$mapSlider.hasClass('slick-initialized')) {

    $mapSlider.on('init', function () {
      $('.mapSlider').css('opacity', 1);
    });

    $mapSlider.slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: false,
      infinite: true,
      speed: 500,
      adaptiveHeight: true,
      fade: true,
      cssEase: 'linear'
    });
  }

  /* 2️⃣ NAV BUTTONS */
  $('.mapSlider .nav .left').on('click', function () {
    $mapSlider.slick('slickPrev');
  });

  $('.mapSlider .nav .right').on('click', function () {
    $mapSlider.slick('slickNext');
  });

  /* 3️⃣ TAB → MAP + SLIDER SYNC */
  $(".expImpact").on("click", ".areaTabs figure a", function (e) {
    e.preventDefault();

    const key     = $(this).data("key");      // slider key
    const pointer = $(this).attr("class");    // taxonomy slug

    if (!key) return;



    /* 🔥 SLIDER SYNC */
    let targetIndex = -1;

    $mapSlider.find(".block").each(function (index) {
      if ($(this).data("key") === key) {
        targetIndex = index;
        return false;
      }
    });

    if (targetIndex !== -1) {
      $mapSlider.slick("slickGoTo", targetIndex, true);
    }
  });



  /////////////////////////////////////////////////////////////

  const observer = new MutationObserver(() => {
    document
      .querySelectorAll('a[href*="elfsight.com"]')
      .forEach(el => {
        el.style.setProperty('display', 'none', 'important');
      });
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });


  // accodion click to filter on our ideas listings
const params = new URLSearchParams(window.location.search);
const typeFromURL = params.get("type");

// ONLY run when type param exists
if (typeFromURL) {
  // Scroll to ideas listing
  const ideasWrapper = document.querySelector(".ideasListingWrapper");
  if (ideasWrapper) {
    ideasWrapper.scrollIntoView({ behavior: "smooth" });
  }

  // Find matching filter tab (UPDATED taxonomy key)
  const targetTab = document.querySelector(
    `.filterTab[data-filter="idea-types"][data-value="${typeFromURL}"]`
  );

  if (targetTab) {
    // Remove existing active states (UPDATED taxonomy key)
    document
      .querySelectorAll('.filterTab[data-filter="idea-types"]')
      .forEach(btn => btn.classList.remove("active"));

    // Trigger your existing filter logic
    targetTab.click();
  }
}



 // our Ideas collapse filters HIGHLIGHT
if (document.body.classList.contains("page-id-38729") && !window._ideasFilterInit) {
    window._ideasFilterInit = true;

    document.addEventListener("click", function (e) {
        const title = e.target.closest(".ideasFilters .filterTitle");
        if (!title) return;

        const group = title.closest(".ideasFilters .filterGroup");
        group.classList.toggle("active");
    });
}

   /* OPEN POPUP (CLICK ANYWHERE ON POINTER) */
//   console.log("map v2 loaded");

  // CLICK POINTER
  $(document).on("click", ".experience-map-v2 .map-point", function (e) {
    e.stopPropagation();

    console.log("clicked pointer");

    // remove others
    $(".experience-map-v2 .map-point").removeClass("active");

    // activate current
    $(this).addClass("active");
  });

  // CLOSE BUTTON
  $(document).on("click", ".experience-map-v2 .closeX", function (e) {
    e.stopPropagation();
    $(this).closest(".map-point").removeClass("active");
  });

  // CLICK OUTSIDE → CLOSE
  $(document).on("click", function () {
    $(".experience-map-v2 .map-point").removeClass("active");
  });

  ///////////////////////////////////////////////////////////////////////////////
  // video play and pause - our story page
  document.querySelectorAll('.cardVideo').forEach(video => {

      video.addEventListener('click', function () {

          if (!document.fullscreenElement) {

              // Enable controls
              video.setAttribute('controls', true);

              // Enter fullscreen FIRST
              if (video.requestFullscreen) {
                  video.requestFullscreen();
              } else if (video.webkitRequestFullscreen) {
                  video.webkitRequestFullscreen();
              } else if (video.msRequestFullscreen) {
                  video.msRequestFullscreen();
              }
          }
      });

      // 🔥 KEY FIX: play AFTER fullscreen is active
      video.addEventListener('fullscreenchange', function () {
          if (document.fullscreenElement === video) {
              video.muted = false;
              video.play().catch(err => console.log(err));
          } else {
              // Optional reset when exiting fullscreen
              video.pause();
              video.removeAttribute('controls');
          }
      });

  });


  // press listing and filters HIGHLIGHT


  if (document.body.classList.contains('page-id-39002')) {

    const annGrid     = document.querySelector('#announcementGrid');
    const annLoadMore = document.querySelector('#announcementLoadMore');
    const annBusiness = document.querySelector('#announcementBusiness');
    const annMedium = document.querySelector('#announcementMedium');
    const annRegion   = document.querySelector('#announcementRegion');
    const annSearch   = document.querySelector('#announcementSearch');

    let annCount = 9;
    let annBusinessVal = '';
    let annRegionVal   = '';
    let annSearchVal   = '';
    let annMediumVal = '';

    fetchAnnouncements();

    function fetchAnnouncements() {
      $.ajax({
        type: 'post',
        url: `${window.location.origin}/wp-admin/admin-ajax.php`,
        data: {
          action: 'announcementsFilter',
          ajax_data: {
            postCount: annCount,
            business: annBusinessVal,
            medium: annMediumVal,
            region: annRegionVal,
            search: annSearchVal,
          }
        },
        beforeSend() {
          if (annGrid) {
            annGrid.innerHTML = '<p style="padding:2rem;">Loading...</p>';
          }
        },
        success(res) {
          if (!res.posts || !Array.isArray(res.posts)) {
            annGrid.innerHTML = '<p>No announcements found.</p>';
            annLoadMore.style.display = 'none';
            return;
          }

          annGrid.innerHTML = '';

          res.posts.forEach(post => {

            const businessText = (post.business && post.business.length)
              ? `from ${post.business.join(', ')}`
              : '';

            const metaLine = `
              <div class="announcementMeta">
                ${post.date ? `<span class="announcementDate">${post.date}</span>` : ''}
                ${businessText ? `<span class="announcementSeparator"> | </span>` : ''}
                ${businessText ? `<span class="announcementBusiness">${businessText}</span>` : ''}
              </div>
            `;

            annGrid.innerHTML += `
              <a href="${post.url}" class="announcementItem">
                <div class="announcementImage">
                  <img src="${post.image}" alt="${post.title}">
                </div>
                <div class="announcementContent">
                  ${metaLine}
                  <h4 class="announcementItemTitle">${post.title}</h4>
                  <p class="announcementExcerpt">
                    ${post.excerpt ? post.excerpt : ''}
                  </p>
                  <p class="announcementRead">
                    Read More
                    <span class="icon-arrow-right">
                    <svg width="18" height="12" viewBox="0 0 18 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0.75 4.77295C0.335786 4.77295 3.62117e-08 5.10874 0 5.52295C-3.62117e-08 5.93716 0.335786 6.27295 0.75 6.27295L0.75 5.52295L0.75 4.77295ZM17.2803 6.05328C17.5732 5.76039 17.5732 5.28551 17.2803 4.99262L12.5074 0.219649C12.2145 -0.073244 11.7396 -0.0732441 11.4467 0.219649C11.1538 0.512543 11.1538 0.987416 11.4467 1.28031L15.6893 5.52295L11.4467 9.76559C11.1538 10.0585 11.1538 10.5334 11.4467 10.8263C11.7396 11.1191 12.2145 11.1191 12.5074 10.8263L17.2803 6.05328ZM0.75 5.52295L0.75 6.27295L16.75 6.27295L16.75 5.52295L16.75 4.77295L0.75 4.77295L0.75 5.52295Z" fill="#881946"/>
                    </svg>

                    </span>
                  </p>
                </div>
              </a>`;
          });

          annLoadMore.style.display = res.more_posts ? 'block' : 'none';
        },
        error() {
          annGrid.innerHTML = '<p>No announcements found.</p>';
          annLoadMore.style.display = 'none';
        }
      });
    }

    annBusiness?.addEventListener('change', function () {
      annBusinessVal = this.value;
      annCount = 9;
      fetchAnnouncements();
    });

    annMedium?.addEventListener('change', function () {
      annMediumVal = this.value;
      annCount = 9;
      fetchAnnouncements();
    });

    annRegion?.addEventListener('change', function () {
      annRegionVal = this.value;
      annCount = 9;
      fetchAnnouncements();
    });

    annSearch?.addEventListener('keyup', function () {
      annSearchVal = this.value;
      annCount = 9;
      fetchAnnouncements();
    });

    annLoadMore?.addEventListener('click', function () {
      annCount += 6;
      fetchAnnouncements();
    });

  }




/////////////////////////////////////////////////////////////
// case studies filter and search - our exprience


  if (document.body.classList.contains("page-id-601")) {

    const csGrid      = document.querySelector('#caseGrid');
    const csLoadMore  = document.querySelector('#loadMoreCases');
    const csArea      = document.querySelector('#filterArea');
    const csRegion    = document.querySelector('#filterRegion');
    const csSearch    = document.querySelector('#caseSearch');

    let csPostCount = 9;
    let csAreaVal   = '';
    let csRegionVal = '';
    let csSearchVal = '';

    // initial fetch
    fetchCaseStudies();

    function fetchCaseStudies() {
      jQuery.ajax({
        type: 'post',
        url: `${window.location.origin}/wp-admin/admin-ajax.php`,
        data: {
          action: 'caseStudiesFilter',
          ajax_data: {
            postCount: csPostCount,
            area: csAreaVal,
            region: csRegionVal,
            search: csSearchVal,
          },
        },
        beforeSend: function () {
          if (csGrid) {
            csGrid.innerHTML = `
              <div style="padding:2rem;text-align:center;">
                Loading...
              </div>`;
          }
        },
        success: function (response) {
          if (!response.posts || !Array.isArray(response.posts)) {
            csGrid.innerHTML = '<p>No case studies found.</p>';
            csLoadMore.style.display = 'none';
            return;
          }

          csGrid.innerHTML = '';

          response.posts.forEach(post => {
            const tags = [
              ...(post.areas || []),
              ...(post.regions || [])
            ].map(t => `<span class="caseTag">${t}</span>`).join('');

            csGrid.innerHTML += `
              <a href="${post.url}" class="caseItem">
                <div class="caseImage">
                  <img src="${post.image}" alt="${post.title}">
                </div>
                <div class="caseContent">
                  ${tags ? `<div class="caseTags">${tags}</div>` : ''}
                  <h4 class="caseTitle">${post.title}</h4>
                  <p class="readBtn">
                    Read More
                    <span class="icon-arrow-right">
                    <svg width="18" height="12" viewBox="0 0 18 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0.75 4.77295C0.335786 4.77295 3.62117e-08 5.10874 0 5.52295C-3.62117e-08 5.93716 0.335786 6.27295 0.75 6.27295L0.75 5.52295L0.75 4.77295ZM17.2803 6.05328C17.5732 5.76039 17.5732 5.28551 17.2803 4.99262L12.5074 0.219649C12.2145 -0.073244 11.7396 -0.0732441 11.4467 0.219649C11.1538 0.512543 11.1538 0.987416 11.4467 1.28031L15.6893 5.52295L11.4467 9.76559C11.1538 10.0585 11.1538 10.5334 11.4467 10.8263C11.7396 11.1191 12.2145 11.1191 12.5074 10.8263L17.2803 6.05328ZM0.75 5.52295L0.75 6.27295L16.75 6.27295L16.75 5.52295L16.75 4.77295L0.75 4.77295L0.75 5.52295Z" fill="#881946"/>
                    </svg>
                    </span>
                  </p>
                </div>
              </a>`;
          });

          if (!response.more_posts) {
            csLoadMore.style.display = 'none';
          } else {
            csLoadMore.style.display = 'block';
          }
        },
        error: function () {
          csGrid.innerHTML = '<p>No case studies found.</p>';
          csLoadMore.style.display = 'none';
        }
      });
    }

    // Event handlers
    csArea?.addEventListener('change', function () {
      csAreaVal = this.value;
      csPostCount = 9;
      fetchCaseStudies();
    });

    csRegion?.addEventListener('change', function () {
      csRegionVal = this.value;
      csPostCount = 9;
      fetchCaseStudies();
    });

    csSearch?.addEventListener('keyup', function () {
      csSearchVal = this.value;
      csPostCount = 9;
      fetchCaseStudies();
    });

    csLoadMore?.addEventListener('click', function () {
      csPostCount += 6;
      fetchCaseStudies();
    });

  }




















  // people slider init
  const $peopleSlider = $(".peopleSlider");
  const $sliderWrapper = $peopleSlider.find(".sliderWrapper");
  const slideCount = $sliderWrapper.find(".slide").length;

  // If no slides, hide the entire section
  if (slideCount === 0) {
    $peopleSlider.hide();
  } else {
    // Initialize slider only if 3 or more slides exist
    if (slideCount >= 3) {
      $sliderWrapper.slick({
        slidesToShow: 3,
        slidesToScroll: 1,
        arrows: false,
        dots: false,
        infinite: true,
        autoplay: true,
        autoplaySpeed: 3000,
        pauseOnHover: false,
        pauseOnFocus: false,
        responsive: [
          {
            breakpoint: 991,
            settings: {
              slidesToShow: 2.5,
            },
          },
          {
            breakpoint: 575,
            settings: {
              slidesToShow: 1,
            },
          },
        ],
      });
    } else {
      // If less than 3 slides, don’t initialize slick (static layout)
      $sliderWrapper.addClass("static-layout");
    }
  }

  // related profiles slider init
  // related profiles slider init
  const $relatedProfiles = $(".profilesWrapper");
  const $profilesContainer = $relatedProfiles.find(".profilesContainer"); // optional inner wrapper if exists
  const $profileCards = $relatedProfiles.find(".profileCard");
  const profileCount = $profileCards.length;

  // If no profiles, hide the section
  if (profileCount === 0) {
    $relatedProfiles.hide();
  } else if (profileCount >= 4) {
    // Initialize Slick only if 3 or more profiles exist
    $relatedProfiles.slick({
      slidesToShow: 3,
      slidesToScroll: 1,
      arrows: false,
      dots: false,
      infinite: true,
      autoplay: false,
      autoplaySpeed: 3000,
      responsive: [
        {
          breakpoint: 991,
          settings: {
            slidesToShow: 2,
          },
        },
        {
          breakpoint: 575,
          settings: {
            slidesToShow: 1,
          },
        },
      ],
    });

    $(".peopleProfiles .btnLeft").on("click", function () {
      $(".peopleProfiles .profilesWrapper").slick("slickPrev");
    });

    $(".peopleProfiles .btnRight").on("click", function () {
      $(".peopleProfiles .profilesWrapper").slick("slickNext");
    });
  } else {
    // For fewer than 3 profiles, keep static layout
    $relatedProfiles.addClass("static-layout");
  }




  // home linkedIn slider 

  // $('.homeLinkedIn .linkedInSlider').slick({
  //   slidesToShow: 3,
  //   slidesToScroll: 1,
  //   arrows: true,
  //   prevArrow: $('.li-prev'),
  //   nextArrow: $('.li-next'),
  //   infinite: false,

  //   responsive: [
  //     {
  //       breakpoint: 991,
  //       settings: {
  //         slidesToShow: 2
  //       }
  //     },
  //     {
  //       breakpoint: 575,
  //       settings: {
  //         slidesToShow: 1
  //       }
  //     }
  //   ]
  // });


  // practice areas banner slider
  // $('.practiceBanner .practiceSlider').slick({
  //   slidesToShow: 1,
  //   slidesToScroll: 1,
  //   arrows: true,
  //   prevArrow: $('.li-prev'),
  //   nextArrow: $('.li-next'),
  //   fade: true,
  //   speed: 600,
  //   adaptiveHeight: true
  // });


  // practice areas insights and ideas slider

  const pracIdeasSlider = document.querySelector('.insightsIdeas .ideasSlider');

  if (pracIdeasSlider) {

    const cardCount = pracIdeasSlider.querySelectorAll('.ideaCard').length;

    if (
      cardCount > 4 &&
      window.jQuery &&
      jQuery.fn &&
      typeof jQuery.fn.slick === 'function'
    ) {

      if (!jQuery(pracIdeasSlider).hasClass('slick-initialized')) {
        jQuery(pracIdeasSlider).slick({
          slidesToShow: 4,
          slidesToScroll: 1,
          infinite: false,
          arrows: true,
          dots: false,
          prevArrow: jQuery('.insightsIdeas .ideas-prev'),
          nextArrow: jQuery('.insightsIdeas .ideas-next'),
          responsive: [
            { breakpoint: 1024, settings: { slidesToShow: 2 } },
            { breakpoint: 575, settings: { slidesToShow: 1 } }
          ]
        });
      }

    } else {
      document
        .querySelectorAll('.insightsIdeas .navArrows')
        .forEach(el => {
          el.style.display = 'none';
        });
    }
  }


  // practice areas webinar slider

  const webinarSlider = document.querySelector('.webinarsSection .webinarsSlider');

  if (webinarSlider) {

    const cards = webinarSlider.querySelectorAll('.webinarCard');

    if (
      cards.length > 4 &&
      window.jQuery &&
      jQuery.fn &&
      typeof jQuery.fn.slick === 'function'
    ) {

      jQuery(webinarSlider).slick({
        slidesToShow: 4,
        slidesToScroll: 1,
        infinite: false,
        arrows: true,
        dots: false,
        prevArrow: jQuery('.webinarsSection .webinars-prev'),
        nextArrow: jQuery('.webinarsSection .webinars-next'),
        responsive: [
          {
            breakpoint: 1024,
            settings: { slidesToShow: 2 }
          },
          {
            breakpoint: 575,
            settings: { slidesToShow: 1 }
          }
        ]
      });

    } else {
      document
        .querySelectorAll('.webinarsSection .navArrows')
        .forEach(el => el.style.display = 'none');
    }
  }





  // === INIT SLIDER ===

let $slider = $(".ideasListingBanner .ideasSlider");

// Check:
// 1. Element exists
// 2. Slick is loaded
// 3. NOT already initialized
// 4. Has slides
if (
  $slider.length &&
  typeof $.fn.slick !== "undefined" &&
  !$slider.hasClass("slick-initialized") &&
  $slider.children().length > 0
) {

  $slider.slick({
    arrows: false,
    dots: false,
    fade: true,
    autoplay: true,
    autoplaySpeed: 4000,
  });

  // Total slides
  const totalSlides = $slider.slick("getSlick").slideCount;
  $(".ideasListingBanner .sliderPagination .totalSlides").text(totalSlides);

  $(".ideasListingBanner .sliderPagination .currentSlide").text(1);

  // After change
  $slider.on("afterChange", function (event, slick, currentSlide) {
    $(".ideasListingBanner .sliderPagination .currentSlide").text(currentSlide + 1);
  });

  // Buttons (only bind if exist)
  $(".ideasListingBanner .sliderPagination .prevBtn").on("click", function () {
    $slider.slick("slickPrev");
  });

  $(".ideasListingBanner .sliderPagination .nextBtn").on("click", function () {
    $slider.slick("slickNext");
  });
}


  



  // === TABS SWITCH ===
  $(".ideasListingBanner .tabBtn").on("click", function () {
    $(".ideasListingBanner .tabBtn").removeClass("active");
    $(this).addClass("active");

    const tabId = $(this).data("tab");
    $(".ideasListingBanner .tabContent").removeClass("active");
    $("#" + tabId).addClass("active");
  });

  // === FILTERS & SEARCH ===
  const filterTabs = document.querySelectorAll(
    ".ideasListingWrapper .filterTab"
  );
  const postsContainer = document.getElementById("ideasPosts");
  const searchBox = document.querySelector(".searchBox input[name='s']");

  // UPDATED — added types + business
  let filters = {
    region: [],
    area: [],
    "idea-types": [],
    business: [],
    s: "",
  };
  // ---- FILTER BUTTON CLICKS ----
  filterTabs.forEach((tab) => {
    tab.addEventListener("click", function () {
      const filterType = this.dataset.filter; // region, area, types, business
      const filterValue = this.dataset.value;

      // Toggle active state
      this.classList.toggle("active");

      // Update filter values
      if (this.classList.contains("active")) {
        filters[filterType].push(filterValue);
      } else {
        filters[filterType] = filters[filterType].filter(
          (v) => v !== filterValue
        );
      }

      fetchFilteredPosts();
    });
  });

  // ---- SEARCH BOX ----
  searchBox?.addEventListener("keyup", function (e) {
    if (e.key === "Enter") {
      filters.s = this.value;
      fetchFilteredPosts();
      // console.log('typing');
    }
  });




  // ---- PAGINATION HIDE  ----
  function togglePagination() {
    const pagination = document.getElementById("ideasPagination");

    const hasFilters =
      filters.region.length > 0 ||
      filters.area.length > 0 ||
      filters["idea-types"].length > 0 ||
      filters.business.length > 0 ||
      filters.s.trim() !== "";

    if (hasFilters) {
      pagination.style.display = "none";
    } else {
      pagination.style.display = "block";
    }
  }



  // ---- AJAX CALL ----
  function fetchFilteredPosts() {
    togglePagination(); // <--- HIDE/SHOW pagination here

    const formData = new FormData();
    formData.append("action", "filter_ideas");
    formData.append("region", filters.region.join(","));
    formData.append("area", filters.area.join(","));
    formData.append("idea-types", filters["idea-types"].join(","));
    formData.append("business", filters.business.join(","));
    formData.append("s", filters.s);

    fetch('/wp-admin/admin-ajax.php', {
      method: "POST",
      body: formData,
    })
      .then((res) => res.text())
      .then((data) => {
        postsContainer.innerHTML = data;
      })
      .catch((err) => console.error("Error fetching posts:", err));
  }

  // OPTIONAL: Live search while typing (uncomment if you want instant search)

  let searchTimeout;
  searchBox?.addEventListener("keyup", function () {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      filters.s = this.value;
      fetchFilteredPosts();
    }, 400);
  });









  // map functionality



  // OUR EXPERIENCE - filter click (new design)
  $(".expImpact .areaTabs .filterTab").on("click", function (e) {
    e.preventDefault();

    const $pointer = $(this).attr("class").split(" ").pop(); // get the last class, e.g. "gender"

    // Toggle active class
    $(".expImpact .areaTabs .filterTab").removeClass("active");
    $(this).addClass("active");

    // Make pointers and projects update (like old code)
    $.ajax({
      type: "POST",
      url: wp_vars.ajax_url,
      data: {
        action: "our_experience_update_map",
        pointer: $pointer,
      },
      beforeSend: function () {
        $(".our-experience-map").addClass("loading");
      },
      success: function (data) {
        $(".our-experience-map .pointerContainer").html(data);
        $(".our-experience-map").removeClass("loading");
        initMap(); // reinit after new data loads
      },
      error: function (xhr, status, error) {
        console.error("Map AJAX Error:", error);
      },
    });

    // Optional: also update the project section (if you have it in new design)
    $.ajax({
      type: "POST",
      url: wp_vars.ajax_url,
      data: {
        action: "our_experience_update_projects",
        pointer: $pointer,
      },
      beforeSend: function () {
        $(".our-ideas").addClass("loading");
      },
      success: function (data) {
        // destroy and reinit Slick if applicable
        if ($(".our-ideas .slick").hasClass("slick-initialized")) {
          $(".our-ideas .slick").slick("unslick");
        }
        $(".our-ideas .slick").html(data);
        $(".our-ideas").removeClass("loading");
        if (typeof initFeaturedProjectSlick === "function") {
          initFeaturedProjectSlick();
        }
      },
      error: function (xhr, status, error) {
        console.error("Projects AJAX Error:", error);
      },
    });


  });



  // ideas listing - acordion functionality
  const accordionItems = document.querySelectorAll(".accordionItem");

  accordionItems.forEach((item) => {
    const header = item.querySelector(".accordionHeader");
    const content = item.querySelector(".accordionContent");

    // Click anywhere inside accordion item
    item.addEventListener("click", (e) => {
      e.stopPropagation(); // prevent bubbling to document
      const isOpen = item.classList.contains("open");

      // If it's already open and we clicked on header → close it
      if (isOpen && e.target.closest(".accordionHeader")) {
        item.classList.remove("open");
        header.classList.remove("active");
        content.classList.remove("open");
        return;
      }

      // Otherwise, open this accordion (and close others)
      accordionItems.forEach((i) => {
        i.classList.remove("open");
        i.querySelector(".accordionHeader").classList.remove("active");
        i.querySelector(".accordionContent").classList.remove("open");
      });

      item.classList.add("open");
      header.classList.add("active");
      content.classList.add("open");
    });
  });

  // Close all accordions when clicking outside
  document.addEventListener("click", (e) => {
    const clickedInside = e.target.closest(".accordionItem");
    if (!clickedInside) {
      accordionItems.forEach((i) => {
        i.classList.remove("open");
        i.querySelector(".accordionHeader").classList.remove("active");
        i.querySelector(".accordionContent").classList.remove("open");
      });
    }
  });


  // console.log('slider');
  
  









// console.log('to here');




})