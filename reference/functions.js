
var $ = jQuery;


if (window.location.hostname !== 'localhost') {
    console.log = function() {};
    console.warn = function() {};
    console.error = function() {};
    console.info = function() {};
    console.debug = function() {};
}




if (window.location.href == 'https://dalberg.com/documents/Catalyzing_Smallimage-container-sliderholder_Ag_Finance.pdf') {
  window.location.href = "https://dalberg.com/wp-content/uploads/2021/07/Catalyzing-Smallholder-Agricultural-Finance-Sep-2012.pdf";
}

/*if(window.location.href == 'https://dalberg.com/dalberg-catalyst/')
{
    window.location.href="https://www.dalbergcatalyst.org/";
}*/

$(window).on('load', function () {
  init();
  //$('body').addClass('is-loaded');	
});

function init() {
//   post_webinars();
//   post_filter();
  post_tab();
  post_slider();
  post_carousel();
  scroll_to_section();
  partner_carousel();
  acc_nav();
  acc_nav_qa();
  toggle_tips();
  replace_dom();
  wp_init();
  scrollAni();

//   AOS.init({
//     duration: 1000,
//     offset: 30,
//   });

  // all pt_functions	

  $('#sectionSectors').removeClass('is-hide');
  $('#psec_slider').removeClass('is-hide');
  $('#psec_sliderNav').removeClass('is-hide');

  $("select[name=category_name] option").filter(function () {
    return this.text == "Sem categoria";
  }).remove();

  /* is_pt_03();*/

  // fixing js

  $('body.page-template-business.page-id-3081 .business-menu ul li:last-child a').html('contacto');
  //$('body.page-template-business.page-id-3081 .our-ideas .item .col a').html('LEER MÃƒS Ã‚Â»');
  $('body.page-template-business.page-id-3081 .our-ideas .item .col a').html('LEER MÃS');
  $('body.page-template-business.page-id-3081 .our-ideas .button.load-more').hide();

  // expand-page-nav

  $('.expand-page-nav').click(function () {
    $('.sub-page-nav-wrapper').toggleClass('is-expand');
  });

  $('.sub-page-nav-wrapper .page-nav li a').click(function () {
    $('.sub-page-nav-wrapper').removeClass('is-expand');
  });


  // one page nav

  $('.sub-page-nav-wrapper .page-nav li a').click(function () {
    $('.sub-page-nav-wrapper .page-nav li').removeAttr('class');
    $(this).parent().addClass('is-active');
  });


  $(function () {
    $('#systemTab a').click(function () {

      // Check for active
      $('#systemTab li').removeAttr('class');
      $(this).parent().addClass('is-active');

      // Display active tab
      var current_sys_Tab = $(this).attr('data-tab');
      $('.system-tab-content-holder .system-tab-content').removeClass('is-active');
      $(current_sys_Tab).addClass('is-active');

      $('.system-tab-content-holder .system-tab-content .arrow-selected').fadeOut(500);
      $('.system-tab-content-holder .system-tab-content p').fadeOut(500);

      $(current_sys_Tab).find('.arrow-selected').fadeIn(500);
      $(current_sys_Tab).find('p').fadeIn(500);


      return false;
    });
  });

  // close notification

  $('.is-pt-03 .close-notification').click(function () {
    $('.is-pt-03 .notification-wrapper').addClass('is-hide-notification');
    //$('.covid-main.is-pt-03 .banner-wrapper').addClass('hide-noti');
  });

  // slider and slider nav
function safeSlick(selector, options) {
  if (typeof $.fn.slick !== 'undefined' && $(selector).length) {
    return $(selector).slick(options);
  }
  return null;
}








// Linked sliders
const psecMain = safeSlick('#psec_slider', {
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: true,
  infinite: true,
  fade: true,
  adaptiveHeight: true,
  asNavFor: '#psec_sliderNav',
  responsive: [{
    breakpoint: 580,
    settings: { arrows: false }
  }]
});

safeSlick('#psec_sliderNav', {
  slidesToShow: 6,
  slidesToScroll: 1,
  infinite: true,
  asNavFor: '#psec_slider',
  dots: false,
  arrows: true,
  focusOnSelect: true,
  responsive: [
    { breakpoint: 991, settings: { slidesToShow: 4 } },
    { breakpoint: 767, settings: { slidesToShow: 1, centerMode: true, variableWidth: true } }
  ]
});


// Insights Slider
safeSlick('#insights_slider', {
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: true,
  infinite: true,
  fade: true,
  prevArrow: $('.insights-prev'),
  nextArrow: $('.insights-next'),
});


// Full banner
safeSlick('#full-banner-slider', {
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: true,
  dots: false,
  infinite: true,
});


// Carousels
safeSlick('.carousel-3', {
  dots: false,
  arrows: true,
  infinite: false,
  speed: 300,
  slidesToShow: 3,
  slidesToScroll: 1,
  adaptiveHeight: true,
  responsive: [{
    breakpoint: 767,
    settings: { slidesToShow: 1, slidesToScroll: 1 }
  }]
});

safeSlick('.carousel-2', {
  dots: false,
  arrows: true,
  infinite: false,
  speed: 300,
  slidesToShow: 2,
  slidesToScroll: 1,
  adaptiveHeight: true,
  responsive: [{
    breakpoint: 767,
    settings: { slidesToShow: 1, slidesToScroll: 1 }
  }]
});

safeSlick('.carousel-4', {
  dots: false,
  arrows: true,
  infinite: false,
  speed: 300,
  slidesToShow: 4,
  slidesToScroll: 1,
  adaptiveHeight: true,
  responsive: [{
    breakpoint: 767,
    settings: { slidesToShow: 1, slidesToScroll: 1 }
  }]
});


}


function scrollAni() {
  var circles = $('.banner-img'),
    $window = $(window);
  $window.scroll(function () {
    var scrollTop = $window.scrollTop();
    circles.each(function () {
      var $this = $(this),
        scrollspeed = parseInt($this.data('scroll-speed')),
        val = -scrollTop / scrollspeed;
      $this.css('transform', 'translateY(' + val + 'px)');
    });
  });
}






var randomnumber = Math.random();

$('#worldMap').html('<img src="https://dalberg.com/wp-content/themes/dalberg/assets/images/world-map-1.gif?v=' + randomnumber + '" alt="">');

$('#animatedLine').html('<img src="https://dalberg.com/wp-content/themes/dalberg/assets/images/gif-line-1.gif?v=' + randomnumber + '" alt="">');


// function post_webinars() {
//   var $webinars_container = $('.plg-isotope-webinars');
//   $webinars_container.isotope({
//     //layoutMode: 'packery',
//     //layoutMode: 'fitRows',  
//     filter: '*',
//     masonry: {
//       horizontalOrder: true,
//     },
//     animationOptions: {
//       duration: 750,
//       easing: 'linear',
//       queue: false
//     }
//   });
// }


// function post_filter() {
//   var $container = $('.plg-isotope');
//   $container.isotope({
//     layoutMode: 'packery',
//     //layoutMode: 'fitRows',  
//     filter: '*',
//     //itemSelector: '.plg-isotope li',	  
//     masonry: {
//       // horizontalOrder: true,
//     },
//     animationOptions: {
//       duration: 750,
//       easing: 'linear',
//       queue: false
//     }
//   });

//   $('.post-filter a').click(function () {
//     $('.post-filter .is-active').removeClass('is-active');
//     $(this).parent().addClass('is-active');

//     var selector = $(this).attr('data-filter');
//     $container.isotope({
//       layoutMode: 'packery',
//       filter: selector,
//       //itemSelector: '.plg-isotope li',	
//       masonry: {
//         // horizontalOrder: true,
//       },
//       animationOptions: {
//         duration: 750,
//         easing: 'linear',
//         queue: false
//       }
//     });
//     return false;
//   });


//   // filter 


//   function getParameterByName(name, url) {
//     if (!url) url = window.location.href;
//     name = name.replace(/[\[\]]/g, "\\$&");
//     var regex = new RegExp("[?&]" + name + "(=([^&#]*)|&|#|$)"),
//       results = regex.exec(url);
//     if (!results) return null;
//     if (!results[2]) return '';
//     return decodeURIComponent(results[2].replace(/\+/g, " "));
//   }

//   var filter_id = getParameterByName('id');

//   //console.log(filter_id); 

//   $('.services-page-list li').each(function () {

//     var this_item = $(this);

//     if ($(this_item).attr("id") == filter_id) {

//       $('html, body').animate({
//         scrollTop: $('#' + filter_id).offset().top - 115 + 'px'
//       }, 800)

//     }

//   });

//   $('.is-fix-header').click(function () {

//     var this_href = $(this).attr('href');


//     $('html, body').animate({
//       scrollTop: $(this_href).offset().top - 115 + 'px'
//     }, 800)

//   });


//   $('.post-filter li').each(function () {

//     var this_item = $(this);

//     if ($(this_item).attr("id") == filter_id) {

//       $('html, body').animate({
//         scrollTop: $('#filterProjects').offset().top - 86 + 'px'
//       }, 800);


//       $('.post-filter .is-active').removeClass('is-active');

//       $(this_item).addClass('is-active');

//       var selector = $(this_item).find('a').attr('data-filter');
//       $container.isotope({
//         filter: selector,
//         animationOptions: {
//           duration: 750,
//           easing: 'linear',
//           queue: false
//         }
//       });
//       return false;

//     }

//   });

//   // Services and projects	


// }


function post_tab() {
  $(function () {

    $('.post-nav li:nth-child(1)').addClass('is-active');
    $('.post-content .single-post:nth-child(1)').addClass('is-active');

    $('.post-nav a').click(function () {

      // Check for active
      $('.post-nav li').removeClass('is-active');
      $(this).parent().addClass('is-active');

      // Display active tab
      var currentTab = $(this).attr('href');
      $('.post-content div.single-post').hide();
      $(currentTab).show();

      return false;

    });
  });

  $(function () {

    $('.post-type-tab-nav li:nth-child(1)').addClass('is-active');
    $('.post-type-content .post-type-single-content:nth-child(1)').addClass('is-active');

    $('.post-type-tab-nav a').click(function (event) {
      event.preventDefault();
      // Check for active
      $('.post-type-tab-nav li').removeClass('is-active');
      $(this).parent().addClass('is-active');

      // Display active tab
      var currentTab = $(this).attr('data-tab');
      $('.post-type-content .post-type-single-content').removeClass('is-active');
      $(currentTab).addClass('is-active');

      return false;

    });
  });
}

function post_slider() {

  function getParameterByName(name, url) {
    if (!url) url = window.location.href;
    name = name.replace(/[\[\]]/g, "\\$&");
    var regex = new RegExp("[?&]" + name + "(=([^&#]*)|&|#|$)"),
      results = regex.exec(url);
    if (!results) return null;
    if (!results[2]) return '';
    return decodeURIComponent(results[2].replace(/\+/g, " "));
  }

  var modal_id = getParameterByName('id');


if (typeof $.fn.slick !== 'undefined' && $('#modalItems').length) {

  $('#modalItems').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    fade: false,
    infinite: true,
    speed: 300,
    adaptiveHeight: true,
    appendArrows: '.modal-btn-holder',
    prevArrow: '<a class="modal-btn-prev btn-modal" href="javascript:void(0);"><svg width="26" height="8" viewBox="0 0 26 8" fill="none"><path d="M0.646447 4.35355C0.451184 4.15829 0.451184 3.84171 0.646447 3.64645L3.82843 0.464466C4.02369 0.269204 4.34027 0.269204 4.53553 0.464466C4.7308 0.659728 4.7308 0.976311 4.53553 1.17157L1.70711 4L4.53553 6.82843C4.7308 7.02369 4.7308 7.34027 4.53553 7.53553C4.34027 7.7308 4.02369 7.7308 3.82843 7.53553L0.646447 4.35355ZM26 4.5H1V3.5H26V4.5Z" fill="#871845"/></svg><span>Previous</span></a>',
    nextArrow: '<a class="modal-btn-next btn-modal" href="javascript:void(0);"><span>Next</span><svg width="26" height="8" viewBox="0 0 26 8" fill="none"><path d="M25.3536 4.35355C25.5488 4.15829 25.5488 3.84171 25.3536 3.64645L22.1716 0.464466C21.9763 0.269204 21.6597 0.269204 21.4645 0.464466C21.2692 0.659728 21.2692 0.976311 21.4645 1.17157L24.2929 4L21.4645 6.82843C21.2692 7.02369 21.2692 7.34027 21.4645 7.53553C21.6597 7.7308 21.9763 7.7308 22.1716 7.53553L25.3536 4.35355ZM0 4.5H25V3.5H0V4.5Z" fill="#871845"/></svg></a>'
  });

}

  $('.steps .single-step a[data-slide]').click(function (e) {
    e.preventDefault();
    var slideno = $(this).data('slide');
    $('#modalItems').slick('slickGoTo', slideno - 1);
  });

  var headerHeight = $('header').height() + 40;

  if (modal_id == 'UNGC') {
    $('html,body').addClass('is-modal-show');
    $('#modalItems').slick('slickGoTo', 0);
  } else if (modal_id == 'Gender') {
    $('html,body').addClass('is-modal-show');
    $('#modalItems').slick('slickGoTo', 1);
  } else if (modal_id == 'Climate') {
    $('html,body').addClass('is-modal-show');
    $('#modalItems').slick('slickGoTo', 2);
  } else if (modal_id == 'our-values') {
    $('html, body').animate({
      scrollTop: $('#cardWrapper').offset().top - headerHeight + 'px'
    }, 800)
  } else if (modal_id == 'our-commitments') {
    $('html, body').animate({
      scrollTop: $('#modalWrapper').offset().top - headerHeight + 'px'
    }, 800)
  }

if (typeof $.fn.slick !== 'undefined' && $('.post-slider').length) {
  $('.post-slider').slick({
    dots: true,
    arrows: false,
    infinite: true,
    speed: 300,
    slidesToShow: 1,
    adaptiveHeight: true
  });
}
  $('.post-slider').removeClass('is-hidden');

}

function post_carousel() {


if (typeof $.fn.slick !== 'undefined' && $('.post-carousel').length) {
  $('.post-carousel').slick({
    dots: false,
    arrows: true,
    appendArrows: ".append-arrows",
    infinite: false,
    speed: 300,
    slidesToShow: 3,
    slidesToScroll: 3,
    adaptiveHeight: true,
    responsive: [{
      breakpoint: 767,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        centerMode: true
      }
    }]
  });
}


}

function partner_carousel() {

  if (window.matchMedia('(max-width: 767px)').matches) {

    $('.partner-carousel').slick({
      dots: false,
      arrows: true,
      infinite: true,
      speed: 300,
      slidesToShow: 4,
      slidesToScroll: 4,
      adaptiveHeight: true,
      responsive: [{
        breakpoint: 767,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2
        }
      }]
    });


  }


}

function scroll_to_section() {
  $('.scroll-section').click(function (e) {
    e.preventDefault();
    var target = $($(this).attr('href'));
    if (target.length) {
      var scrollTo = target.offset().top;
      var fixedHeight = 86;
      $('body, html').animate({
        scrollTop: scrollTo - fixedHeight + 'px'
      }, 800);
    }
  });
}

function acc_nav() {
  $('.acc__title').click(function (j) {

    var dropDown = $(this).closest('.acc__card').find('.acc__panel');
    $(this).closest('.acc').find('.acc__panel').not(dropDown).slideUp();

    if ($(this).hasClass('active')) {
      $(this).removeClass('active');
    } else {
      $(this).closest('.acc').find('.acc__title.active').removeClass('active');
      $(this).addClass('active');
    }

    dropDown.stop(false, true).slideToggle();
    j.preventDefault();
  });
}


function acc_nav_qa() {
  $('.acc__title_qa').click(function (q) {

    var dropDown_qa = $(this).closest('.acc__card_qa').find('.acc__panel_qa');
    $(this).closest('.acc_qa').find('.acc__panel_qa').not(dropDown_qa).slideUp();

    if ($(this).hasClass('active')) {
      $(this).removeClass('active');
    } else {
      $(this).closest('.acc_qa').find('.acc__title.active_qa').removeClass('active');
      $(this).addClass('active');
    }

    dropDown_qa.stop(false, true).slideToggle();
    q.preventDefault();
  });
}


function toggle_tips() {
  $('.btn-tips').click(function () {
    $('.tips-wrapper').toggleClass('is-expand');
  });
  $('.btn-headline').click(function () {
    $('.tips-wrapper').toggleClass('is-expand');
  });
}

function replace_dom() {
  $('.postid-9714 .flex.metadata .item:nth-child(2)').html('<p>DANIELLE SWEENEY, <a href="https://dalberg.com/who-we-are/our-leadership/marcus-haymon/">MARCUS HAYMON</a>, <a href="https://dalberg.com/who-we-are/our-leadership/shruthi-jayaram/">SHRUTHI JAYARAM</a>,</p><p><a href="https://dalberg.com/what-we-do/dalberg-advisors">Dalberg Advisors</a></p><p><a href="https://dalberg.com/explore-snapshot-our-experience?area=investing-for-development">Investing for Development</a>, <a href="https://dalberg.com/explore-snapshot-our-experience?area=strategy">Strategy</a>, <a href="https://dalberg.com/explore-snapshot-our-experience?area=gender">Gender</a></p>');
}


var wpcf7Elm_1 = document.querySelector('#page-modal-1 .modal-container .wpcf7');

wpcf7Elm_1.addEventListener('wpcf7mailsent', function () {
  //console.log('mail send');

  var url = 'https://dalberg.com/wp-content/uploads/2020/09/Shifting-practices-sharing-power_How-the-US-philanthropic-sector-is-responding-to-the-2020-crises_Sep-2020-public.pdf';

  window.open(url, '_blank');
  //window.open(url);
  // window.opener.open(url, '_blank');


}, false);

var wpcf7Elm_2 = document.querySelector('#page-modal-2 .modal-container .wpcf7');

wpcf7Elm_2.addEventListener('wpcf7mailsent', function () {

  var url = 'https://dalberg.com/wp-content/uploads/2021/04/Wearables-Opportunity-In-Colombia.pdf';

  window.open(url, '_blank');

}, false);

var wpcf7Elm_3 = document.querySelector('#page-modal-3 .modal-container .wpcf7');
wpcf7Elm_3.addEventListener('wpcf7mailsent', function () {

  var url = 'https://dalberg.com/wp-content/uploads/2022/11/Corporate-Grantmaking-with-a-Racial-Equity-Lens.pdf';

  window.open(url, '_blank');

}, false);


var wpcf7Elm_4 = document.querySelector('#page-modal-4 .modal-container .wpcf7');
wpcf7Elm_4.addEventListener('wpcf7mailsent', function () {

  //var url = 'https://dalberg.com/wp-content/uploads/2022/11/Corporate-Grantmaking-with-a-Racial-Equity-Lens.pdf';
  var url = $('#page-modal-4').attr('data-url');

  window.open(url, '_blank');

}, false);


// radio

// #page-modal-1
$("#page-modal-1 input[type=radio]").change(function () {
  $('#page-modal-1 .form-group.is-radio').addClass('is-check');
});

// #page-modal-2
$("#page-modal-2 input[type=radio]").change(function () {
  $('#page-modal-2 .form-group.is-radio').addClass('is-check');
});
// #page-modal-3
$("#page-modal-3 input[type=radio]").change(function () {
  $('#page-modal-3 .form-group.is-radio').addClass('is-check');
});

// #page-modal-4
$("#page-modal-4 input[type=radio]").change(function () {
  $('#page-modal-4 .form-group.is-radio').addClass('is-check');
});


// for global study

var global_data = document.querySelector('#page-modal-is-global .modal-container .wpcf7');

global_data?.addEventListener('wpcf7mailsent', function () {

  var global_url = $('#page-modal-is-global').attr('data-url');

  window.open(global_url, '_blank');

}, false);

// for us study

var us_data = document.querySelector('#page-modal-is-us .modal-container .wpcf7');

us_data?.addEventListener('wpcf7mailsent', function () {

  var us_url = $('#page-modal-is-us').attr('data-url');

  window.open(us_url, '_blank');

}, false);

// for africa study

var africa_data = document.querySelector('#page-modal-is-africa .modal-container .wpcf7');

africa_data?.addEventListener('wpcf7mailsent', function () {

  var africa_url = $('#page-modal-is-africa').attr('data-url');

  window.open(africa_url, '_blank');

}, false);

// for latam study

var latam_data = document.querySelector('#page-modal-is-latam .modal-container .wpcf7');

latam_data?.addEventListener('wpcf7mailsent', function () {

  var latam_url = $('#page-modal-is-latam').attr('data-url');

  window.open(latam_url, '_blank');

}, false);

// Download PDF for all Our Ideas single page

var pdf_download_data = document.querySelector('#pdf-download-modal .modal-container .wpcf7');

pdf_download_data?.addEventListener('wpcf7mailsent', function () {
  var pdf_download_url = $('#pdf-download-modal').attr('data-url');
  window.open(pdf_download_url, '_blank');
}, false);


wp_init();

function wp_init() {

  // page-modal-1

  $('.postid-9714 .download-pdf').html('<strong>DOWNLOAD:</strong><a class="btn-modal-1" href="javascript:void(0);"><i class="fas fa-file-pdf"></i></a>');

  /*  $('.download-pdf').click(function () {
      $('#pdf-download-modal').addClass('is-show');
    });*/

  $('#pdf-download-modal #pageTitle input').attr('value', $('#InputpageTitle').val());

  $('.btn-modal-1').click(function () {
    $('#page-modal-1').addClass('is-show');
  });

  // page-modal-1	

  $('.postid-12991 .download-pdf').html('<strong>DOWNLOAD:</strong><a class="btn-modal-2" href="javascript:void(0);"><i class="fas fa-file-pdf"></i></a>');

  $('.btn-modal-2').click(function () {
    $('#page-modal-2').addClass('is-show');
  });


  // page-modal-3

  $('.postid-18080 .social-icons .is-download').html('<a class="btn-modal-3" href="javascript:void(0);">');

  $('.btn-modal-3').click(function () {
    $('#page-modal-3').addClass('is-show');
  });


  $('#is-btn-global').click(function () {
    $('#page-modal-is-global').addClass('is-show');
  });

  $('#is-btn-us').click(function () {
    $('#page-modal-is-us').addClass('is-show');
  });
  $('#is-btn-africa').click(function () {
    $('#page-modal-is-africa').addClass('is-show');
  });
  $('#is-btn-latam').click(function () {
    $('#page-modal-is-latam').addClass('is-show');
  });

  $('.btn-d-pdf').click(function () {
    $('#page-modal-4').addClass('is-show');
    var this_url_text = $(this).text();
    var this_data_pdf = $(this).attr('data-pdf');
    $('#page_url input[type="text"]').val(this_url_text);
    $('#page-modal-4').attr('data-url', this_data_pdf);
    //console.log(this_url_text);
  });


  $('.close-modal').click(function () {
    $('.section-modal').removeClass('is-show');
  });

  // Privacy Policy URL Wrap Word

  var pattern = /\b(Privacy Policy)/gi; // words you want to wrap
  var replaceWith = '<a target="_blank" href="https://dalberg.com/privacy-policy/">$1</a>'; // Here's the wap

  $('.wrap-radio-url .wpcf7-list-item-label').each(function () {

    var this_target_url = $(this);

    $(this_target_url).html($(this).html().replace(pattern, replaceWith));
  });

if (typeof $.fn.slick !== 'undefined' && $('.image-container-slider').length) {
  $('.image-container-slider').slick({
    dots: false,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 2000,
    infinite: true,
    speed: 500,
    fade: true,
    cssEase: 'linear'
  });
}
  var $status = $('.home-slider-paging');
  var $slickElement = $('#homeSlider');

  //$slickElement.on('init reInit afterChange', function (event, slick, currentSlide, nextSlide) {
  $slickElement.on('init reInit afterChange', function (event, slick, currentSlide) {
    //currentSlide is undefined on init -- set it to 0 in this case (currentSlide is 0 based)
    if (!slick.$dots) {
      return;
    }

    var i = (currentSlide ? currentSlide : 0) + 1;
    $status.text(i + '/' + (slick.$dots[0].children.length));
  });

if (typeof $.fn.slick !== 'undefined' && $slickElement.length) {
  $slickElement.slick({
    appendArrows: ".home-slider-arrows",
    slidesToShow: 1,
    slidesToScroll: 1,
    //fade: true,
    arrows: true,
    dots: true,
    autoplay: true,
    autoplaySpeed: 4000,
    infinite: true
  });
}


}
