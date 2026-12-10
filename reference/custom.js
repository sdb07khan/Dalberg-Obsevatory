jQuery(document).ready(function ($) {
	
	
  // ALIGNFULL
  $(".alignfull").each(function () {
    if ($(this).hasClass("wp-block-group")) {
      $("iframe", this).css("width", function () {
        return $(this).attr("width");
      });
    }
    var innerWidth = $(window).innerWidth();
    var $this = $(this);
    $this = $(this).hasClass("wp-block-image") ? $("img", this) : $this;
    $this = $(this).hasClass("wp-block-embed-youtube")
      ? $("iframe", this)
      : $this;
    var thisWidth = $this.outerWidth(true);
    var margin = "auto -" + (innerWidth - thisWidth) / 2 + "px";
    $this.css({
      margin: margin,
      maxWidth: innerWidth,
      width: innerWidth,
    });
  });

  // SUBMENU
if (
  $(window).width() >= 1200 &&
  !$("body").hasClass("page-template-business")
) {
  $("header nav li").on("mouseenter", function () {
    $(this)
      .addClass("active")
      .children("ul")
      .stop(true, true)
      .fadeIn(200);
  });

  $("header nav li").on("mouseleave", function () {
    $(this)
      .removeClass("active")
      .children("ul")
      .stop(true, true)
      .fadeOut(200);
  });
} else {
$("header nav li").on("click", function (e) {
  const $li = $(this);

  if (!$li.children("ul").length) return;

  // If anchor itself is clicked → allow normal navigation
  if ($(e.target).closest("a").length) return;

  e.preventDefault();
  $li.toggleClass("active");
  $li.children("ul").stop(true, true).fadeToggle(200);
});
}


  // SEARCH
  $("header .search input[type=submit]").each(function () {
    var form = $(this).parent();
    $(this).bind("click", function () {
      if (!form.hasClass("open")) form.toggleClass("open");
    });
    $("input[type=search]", form).on("blur", function () {
      form.removeClass("open");
    });
  });

  $(".page-template-business header .search input[type=submit]").each(function () {
    var form = $(this).parent();
    $(this).bind("click", function () {
      if (!form.hasClass("open")) form.toggleClass("open");
    });
    $("input[type=search]", form).on("blur", function () {
      form.removeClass("open");
    });
  });

  // HAMBURGUER - menu click
  $("header .hamburguer").bind("click", function () {
    $("header").toggleClass("open");
  });

  // WINDOW - scroll
  $(window).scroll(function () {
    $("header").removeClass("open");
  });

  // SLIDER
  $(".slider").each(function () {
    var $this = $(this);
    $(".slick.image", $this).slick({
      arrows: false,
      autoplay: true,
      fade: true,
      pauseOnHover: false,
      asNavFor: ".slider .slick",
      speed: 500,
      autoplaySpeed: 10000,
        focusOnChange: false,
  accessibility: false
    });
    $(".text .slick", $this).slick({
        focusOnChange: false,
  accessibility: false,
      asNavFor: ".slider .slick",
      responsive: [
        {
          breakpoint: 768,
          settings: {
            arrows: false,
          },
        },
      ],
    });
    $(".tag .slick", $this).slick({
      arrows: false,
      vertical: true,
      centerMode: true,
      slidesToShow: 3,
      asNavFor: ".slider .slick",
        focusOnChange: false,
  accessibility: false
    });
    $(".tag .item").bind("click", function () {
      var index = $(this).data("slick-index");
      index = index.toString().replace("-2", "3");
      $(".tag .slick").slick("slickGoTo", index);
    });
    function textHeight() {
      $(".text .row", $this).css({
        "min-height": $(".text", $this).outerHeight() - 60,
      });
    }
    textHeight();
    $(window).resize(textHeight);
    function tagHeight() {
      $(".tag .row", $this).css({
        height: 700 - $(".text", $this).outerHeight(),
        "max-height": "calc(100vh - " + $(".text", $this).outerHeight() + "px)",
      });
    }
    tagHeight();
    $(window).resize(tagHeight);
  });

  // WHAT WE DO - services
  $(".services p").each(function (index) {
    index++;
    var thisP = $(this);
    thisP.prepend("<span>0" + index + "</span>");
    thisP.attr("data-fancybox", "true");
    thisP.attr("id", "fancybox-item-" + index);
    thisP.addClass("fancybox-item");
    $("span", thisP).after(
      '<h3 class="fancy-title">' + thisP.siblings().text() + "</h3>"
    );
  });
  function services(number) {
    if (checkView()) return;
    var height = $(".services .active h3").height() + 50;
    height += $(".services .active p").height() + 40;
    $(".services").height(height);
  }
  $(".services").ready(function () {
    services(0);
    if (checkView()) $(".services .active").removeClass("active");
  });
  $(".services h3").hover(function () {
    if ($(this).parent().hasClass("active")) return;
    if (checkView()) return;
    var number = $(".services .active p").height() + 60;
    $(".services .active").removeClass("active");
    $(this).parent().addClass("active");
    services(number);
  });
  $(window).resize(function () {
    if (!checkView()) return;
    $(".services .wp-block-column").removeClass("active");
  });
  function checkView() {
    // if mobile return true, else return false
    if ($(window).width() < 768) return true;
    return false;
  }
  $(".services h3").on("click", function () {
    if (!checkView()) return false;
    var id = $(this).siblings().attr("id");
    // $('span',$(this).siblings()).after('<h3>'+$(this).text()+'</h3>');
    $.fancybox.open(
      [
        {
          src: "#" + id,
          slideClass: "fancy-service",
        },
      ],
      {
        loop: false,
      }
    );
    // console.log('mobile');
  });

  // GEOGRAPHY SLIDER
 if (typeof $.fn.slick !== 'undefined' && $(".map.geography .slick").length) {
  $(".map.geography .slick").slick({
    dots: true,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          arrows: false,
        },
      },
    ],
  });
}

  // SINGLE DALBERG MEDIA
  function isMobile(number) {
    if ($(window).width() <= number) {
      return true;
    }
    return false;
  }

  function sidebarDalbergMedia(boolRight = false) {
    if (!isMobile(768)) {
      if ($(".sidebar").hasClass("mobile")) {
        $(".sidebar").removeClass("mobile");
      }
      var pageWidth = $(window).width();
      var sidebarLeft = $("main .sidebar").length
        ? $("main .sidebar").offset().left + 15
        : false;
      var sidebarWidth = $("main .sidebar").width();
      var right = pageWidth - sidebarLeft - sidebarWidth;
      // console.log('wP: '+pageWidth+' sW: '+sidebarWidth+' sL: '+sidebarLeft+' r: '+right);

      var headerHeight = $("header").height();
      var sidebar = $(".sidebar").length
        ? $(".sidebar").offset().top - headerHeight - 30
        : false;
      // var share = $('.share').length ? $('.share').offset().top - headerHeight : false;

      $(window).on("scroll", function () {
        var top = $("header").offset().top;
        // console.log(top);
        if (top > sidebar) {
          $(".sidebar").addClass("fixed");
          $(".sidebar").css("right", right - 15);
          $(".sidebar").css("max-width", sidebarWidth + 30);
        } else {
          $(".sidebar").css("right", "auto");
          $(".sidebar").removeClass("fixed");
        }
      });
    } else {
      $(".sidebar").addClass("mobile");
      var share = $(".sidebar .share").length
        ? $(".sidebar .share").offset().top + 16
        : false;
      // console.log(share);
      $(window).on("scroll", function () {
        var top = $("header").offset().top;
        // console.log(top);
        if (top > share) {
          $(".sidebar .titles").addClass("fixed");
          $(".sidebar .share").css("margin-bottom", "145px");
          $(".sidebar .titles").css("top", 48);
        } else {
          $(".sidebar .titles").removeClass("fixed");
          $(".sidebar .share").css("margin-bottom", "30px");
        }
      });
    }
  }

  $("main.single-dalberg-media").each(function () {
    $(window).on("load", sidebarDalbergMedia());
    $(window).on("resize", function () {
      sidebarDalbergMedia(true);
    });
  });

  // OUR EXPERIENCE (DALBERG MEDIA) - single
  if ($("main").hasClass("single-dalberg-media")) {
    var titles = [];
    $("article h4").each(function (index) {
      var i = index + 1;
      titles.push($(this).text());
      $(this).attr("id", "title-" + index);
      var html = "<span>0" + i + "</span>";
      $(this).prepend(html);
    });
    var html = "";
    for (var i = 0; i < titles.length; i++) {
      var index = i + 1;
      html +=
        '<li><a href="' +
        "#title-" +
        i +
        '"><span>0' +
        index +
        "</span><br>" +
        titles[i] +
        "</a></li>";
    }
    $(".titles").prepend(html);
  }

  // OUR EXPERIENCE - home
if (typeof $.fn.slick !== 'undefined' && $(".home .our-experience .slick").length) {
  $(".home .our-experience .slick").slick({
    dots: true,
    infinite: false,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          arrows: false,
        },
      },
    ],
  });
}

  if ($(window).width() > 1198) {
    // OUR EXPERIENCE - filter > slick
if (typeof $.fn.slick !== 'undefined' && $(".page-id-601 .our-experience .slick").length) {

  $(".page-id-601 .our-experience .slick").slick({
    slidesToShow: 10,
    slidesToScroll: 10,
    infinite: false,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 8,
          slidesToScroll: 8,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 6,
          slidesToScroll: 6,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 4,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          asNavFor: $(".page-id-601 .our-experience-description .slick").length
            ? ".page-id-601 .our-experience-description .slick"
            : null,
        },
      },
    ],
  });

}

    // OUR EXPERIENCE - filter > click
    // existing click handler
  $(".page-id-601 .our-experience figure a").on("click", function () {
    var pointer = $(this).attr("class");
    $(".our-experience figure").removeClass("active");
    $(this).parents("figure").addClass("active");

    $.ajax({
      type: "POST",
      url: ajaxobject.ajaxurl,
      data: {
        action: "our_experience_update_map",
        pointer: pointer,
      },
      beforeSend: function () {
        $(".our-experience-map").addClass("loading");
      },
      success: function (data) {
        $(".our-experience-map div").html(data);
        $(".our-experience-map").removeClass("loading");
        initMap();
      },
    });

    $.ajax({
      type: "POST",
      url: ajaxobject.ajaxurl,
      data: {
        action: "our_experience_update_projects",
        pointer: pointer,
      },
      beforeSend: function () {
        $(".our-ideas").addClass("loading");
      },
      success: function (data) {
        $(".our-ideas .slick").slick("unslick").html(data);
        initFeaturedProjectSlick();
      },
    });
  });

  // trigger first automatically
  $(".page-id-601 .our-experience figure a").first().trigger("click");

    // OUR EXPERIENCE - filter > hover
    $(".page-id-601 .our-experience figure a")
      .mouseenter(function () {
        $pointer = $(this).attr("class");
        $(".our-experience-description .item").hide();
        return $(".our-experience-description .item." + $pointer).fadeIn();
      })
      .mouseleave(function () {
        return $(".our-experience-description .item").hide();
      });


    // OUR EXPERIENCE - map
function initMap() {

  // Show caption for the current active (from filters/ajax)
  $(".page-id-601 .our-experience figure.active").each(function () {
    var pointer = $("a", this).attr("class");
    $(".our-experience-map ." + pointer).fadeIn();
  });

  // Hover behavior inside the map
  var $map = $(".our-experience-map");

  $map.find("figure img").off("mouseenter").on("mouseenter", function () {

    // remove existing active markers
    $map.find("figure").removeClass("active");
    $map.find("figcaption").hide();

    // activate the hovered marker
    var $parent = $(this).closest("figure");
    $parent.addClass("active");

    // show caption
    $parent.find("figcaption").fadeIn();
  });

  // Close button inside caption
  $map.find("figcaption .closeX").off("click").on("click", function (e) {
    e.stopPropagation();
    var $parent = $(this).closest("figure");
    $parent.removeClass("active");
    $parent.find("figcaption").fadeOut();
  });
}



    
    // OUR EXPERIENCE - page > featured projects > slick
    function initFeaturedProjectSlick() {
      $(".our-ideas").each(function () {
        $(".slick", this).slick({
          arrows: true,
          slidesToShow: 4,
          slidesToScroll: 4,
          infinite: false,
          responsive: [
            {
              breakpoint: 992,
              settings: {
                slidesToShow: 3,
                slidesToScroll: 3,
                arrows: false,
                dots: true,
              },
            },
            {
              breakpoint: 768,
              settings: "unslick",
            },
          ],
        });
        return $(this).removeClass("loading");
      });
    }
    initFeaturedProjectSlick();

    // OUR EXPERIENCE - go to active slide
   const $slider = $(".page-id-601 .our-experience .slick");

if (
  typeof $.fn.slick !== 'undefined' &&
  $slider.length &&
  $slider.hasClass('slick-initialized')
) {
  const index = $slider
    .find("figure.active")
    .parents(".item")
    .attr("data-slick-index");

  if (index !== undefined) {
    $slider.slick("slickGoTo", parseInt(index));
  }
}
  }

  // OUR EXPERIENCE - mobile > select > change
  $(".select").each(function () {
    var url = window.location.href;
    if (url.indexOf("?area=") != "-1") {
      our_experience_mobile_popup();
    }
    $("select", this).change(function () {
      our_experience_mobile_popup();
      our_experience_mobile_featured_projects();
    });
    function our_experience_mobile_popup() {
      $.ajax({
        type: "POST",
        url: ajaxobject.ajaxurl,
        data: {
          action: "our_experience_popup_projects",
          pointer: $(".select select").val(),
        },
        beforeSend: function () {
          $(".popup-projects .title span").html(function () {
            return $(".select option:selected").text();
          });
        },
        success: function (data) {
          $(".popup-projects").each(function () {
            $(this).fadeIn();
            $(".posts", this).html(data);
            $("h3 a", this).bind("click", function () {
              $(".popup-projects").fadeOut();
            });
            $("h4", this).bind("click", function () {
              $parent = $(this).parents(".item");
              $others = $(".popup-projects .item").not($parent);
              $("p", $others).slideUp();
              $("p", $parent).slideToggle();
            });
          });
        },
      });
    }
    function our_experience_mobile_featured_projects() {
      $.ajax({
        type: "POST",
        url: ajaxobject.ajaxurl,
        data: {
          action: "our_experience_update_projects",
          pointer: $(".select select").val(),
        },
        beforeSend: function () {
          $(".our-ideas").addClass("loading");
        },
        success: function (data) {
          $(".our-ideas .slick").html(data);
          return $(".our-ideas").removeClass("loading");
        },
      });
    }
  });

  // ScrollMagic

  function runScrollMagic() {
    var controller = new ScrollMagic.Controller();
    var scene = new ScrollMagic.Scene({
      triggerElement: "#trigger1",
      duration: $(window).height(),
    })
      .setPin("#pin0")
      .addTo(controller);
    var scene = new ScrollMagic.Scene({
      triggerElement: "#trigger2",
      duration: $(window).height(),
    })
      .setPin("#pin1")
      .addTo(controller);
    var scene = new ScrollMagic.Scene({
      triggerElement: "#trigger3",
      duration: $(window).height(),
    })
      .setPin("#pin2")
      .addTo(controller);
  }
  $(".ScrollMagic").each(function () {
    if ($(window).width() >= 600) {
      var $this = $(this);
      $this.prepend('<div id="trigger1"></div>');
      $this.prepend('<div id="trigger2"></div>');
      $this.prepend('<div id="trigger3"></div>');
      $(".wp-block-column .wp-block-cover").each(function (index) {
        $(this).attr("id", "pin" + index);
      });
      return runScrollMagic();
    }
  });

  // AREAS OF EXPERTISE - more
  $(".areas-of-expertise .item .more").bind("click", function () {
    $(".areas-of-expertise .item .excerpt").slideDown();
    $(".areas-of-expertise .item .content").slideUp();
    $(".areas-of-expertise .item .more").show();
    $(".areas-of-expertise .item .less").hide();
    $item = $(this).parents(".item");
    $(".excerpt", $item).slideUp();
    $(".content", $item).slideDown();
    $(".more", $item).hide();
    $(".less", $item).show();
  });

  // AREAS OF EXPERTISE - less
  $(".areas-of-expertise .item .less").bind("click", function () {
    $item = $(this).parents(".item");
    $(".excerpt", $item).slideDown();
    $(".content", $item).slideUp();
    $(".more", $item).show();
    $(".less", $item).hide();
  });

  // AREAS OF EXPERTISE - slick
if (typeof $.fn.slick !== 'undefined' && $(".areas-of-expertise .slick").length) {

  $(".areas-of-expertise .slick").slick({
    infinite: false,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          arrows: false,
        },
      },
      {
        breakpoint: 576,
        settings: "unslick",
      },
    ],
  });

}

  // AREAS OF EXPERTISE - slick swipe (next/prev)
  $(".areas-of-expertise .slick").on("beforeChange", function () {
    $(".areas-of-expertise .item .excerpt").slideDown();
    $(".areas-of-expertise .item .content").slideUp();
    $(".areas-of-expertise .item .more").show();
    $(".areas-of-expertise .item .less").hide();
  });

  // AREAS OF EXPERTISE - mobile
  $(".areas-of-expertise .list").each(function () {
    var $this = $(this);

    // click
    $("h4", $this).bind("click", function () {
      $item = $(this).parents(".item");
      $(".item", $this)
        .not($item)
        .each(function () {
          $(this).removeClass("active");
          $(".text", this).slideUp();
        });
      $item.toggleClass("active");
      $(".text", $item).slideToggle();
    });
  });

  // RECENT WORK - slick
if (typeof $.fn.slick !== 'undefined' && $(".recent-work .slick").length) {
  $(".recent-work .slick").slick({
    slidesToShow: 4,
    slidesToScroll: 4,
    infinite: false,
    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          arrows: false,
          dots: true,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          arrows: false,
          dots: true,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  });
}

  // OUR IDEAS - filter
  $(".post-type-archive-our-ideas .filter form").each(function () {
    var $this = $(this);
    $this.submit(function () {
      our_ideas_filter();
      return false;
    });
    $(".post-type-archive-our-ideas .filter form select").change(
      our_ideas_filter
    );
    function our_ideas_filter() {
      $.ajax({
        type: "POST",
        url: ajaxobject.ajaxurl,
        data: new FormData($this[0]),
        processData: false,
        contentType: false,
        beforeSend: function () {
          $(".posts").addClass("loading");
        },
        success: function (data) {
          $(".posts").html(data);
          $(".paginate nav").html(function () {
            $paginate = $(".paginate-temp").html();
            $(".paginate-temp").remove();
            return $paginate;
          });
          return $(".posts").removeClass("loading");
        },
      });
    }
  });

  // OUR IDEAS - filter New
  $(".post-type-archive-our-ideas .filter-idea form").each(function () {
    var $this = $(this);
    $this.submit(function () {
      our_ideas_filter();
      return false;
    });
    $(".post-type-archive-our-ideas .filter-idea form select").change(
      our_ideas_filter
    );
    function our_ideas_filter() {
      $.ajax({
        type: "POST",
        url: ajaxobject.ajaxurl,
        data: new FormData($this[0]),
        processData: false,
        contentType: false,
        beforeSend: function () {
          $(".posts").addClass("loading");
        },
        success: function (data) {
          $(".posts").html(data);
          $(".paginate nav").html(function () {
            $paginate = $(".paginate-temp").html();
            $(".paginate-temp").remove();
            return $paginate;
          });
          return $(".posts").removeClass("loading");
        },
      });
    }
  });

  // OUR LEADERSHIP - filter
  $(".page-id-192 .filter form select").change(function () {
    $(this).parents("form").submit();
  });

  // CAROUSEL - block
 if (typeof $.fn.slick !== 'undefined') {

  // Virtuepress carousel (basic)
  if ($(".virtuepress-carousel .slick").length) {
    $(".virtuepress-carousel .slick").slick();
  }

  // OUR PEOPLE slider
  if ($(".our-people .slick").length) {
    $(".our-people .slick").slick({
      dots: false,
      adaptiveHeight: false,
      infinite: true,
      speed: 800,
      arrows: false,
      slidesToShow: 4,
      slidesToScroll: 1,
      responsive: [
        {
          breakpoint: 1200,
          settings: { slidesToShow: 3, slidesToScroll: 1 },
        },
        {
          breakpoint: 767.98,
          settings: { slidesToShow: 2, slidesToScroll: 1 },
        },
        {
          breakpoint: 530,
          settings: { slidesToShow: 1, slidesToScroll: 1 },
        },
      ],
    });
  }

}

        // Optional external arrows (same pattern as profiles)
      $(".our-people .leftBtn").on("click", function () {
        $(".our-people .slick").slick("slickPrev");
      });

      $(".our-people .rightBtn").on("click", function () {
        $(".our-people .slick").slick("slickNext");
      });


      //////////////////////////////////////////////////////////////////////
      // our story commitment slider
   if (typeof $.fn.slick !== 'undefined' && $(".storyMission .cardsContainer").length) {
  $(".storyMission .cardsContainer").slick({
    dots: false,
    infinite: true,
    speed: 800,
    arrows: false,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 1400,
        settings: { slidesToShow: 3, slidesToScroll: 1 },
      },
      {
        breakpoint: 991,
        settings: { slidesToShow: 2, slidesToScroll: 1 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 2, slidesToScroll: 1 },
      },
      {
        breakpoint: 575,
        settings: { slidesToShow: 1, slidesToScroll: 1 },
      },
    ],
  });
}



      //////////////////////////////////////////////////////////////////////

  var draggable = $(".map figcaption");
  draggable.on("mousedown", function (e) {
    var dr = $(this).addClass("drag").css("cursor", "move");
    height = dr.outerHeight();
    width = dr.outerWidth();
    (ypos = dr.offset().top + height - e.pageY),
      (xpos = dr.offset().left + width - e.pageX);
    $(document.body)
      .on("mousemove", function (e) {
        var itop = e.pageY + ypos - height;
        var ileft = e.pageX + xpos - width;
        if (dr.hasClass("drag")) {
          dr.offset({ top: itop, left: ileft });
        }
      })
      .on("mouseup", function (e) {
        dr.removeClass("drag");
      });
  });

  // ACCORDION
  function accordion() {
    $(".accordion").each(function () {
      $("li", this).bind("click", function () {
        if ($(this).hasClass("active")) {
          $("ul", this).slideUp();
          $(this).removeClass("active");
        } else {
          $(".accordion li").removeClass("active");
          $(".accordion ul").slideUp();
          $("ul", this).slideDown();
          $(this).addClass("active");
        }
      });
    });
  }
  accordion();

  // FAQ - accordion open first item
  $(".page-id-2085").each(function () {
    $(".accordion li:first-child", this).addClass("active");
    $(".accordion li:first-child ul", this).slideDown();
  });

  // // BUSINESS SUBMENU & SOCIAL ICONS
  // $(".page-template-business").each(function () {
  //   var $this = $(this);
  //   // $("header .search li").not(":last-child").remove();
  //   $("section,h1,h2,h3,h4,h5,h6,.wp-block-group").each(function () {
  //     var slug = $(this).attr("id");
  //     if (!slug) return;
  //     var name = slug.replace(/-/g, " ");
  //     $(".business-menu nav ul").append(
  //       '<li><a href="#' + slug + '">' + name + "</a></li>"
  //     );
  //   });
  // });


  // BUSINESS SUBMENU & SOCIAL ICONS
  $(".page-template-business").each(function () {
    var $this = $(this);
    var $menu = $this.find(".business-menu nav ul");

    $menu.empty();

    // 🔤 Capitalize function (clean + consistent)
    function capitalizeWords(str) {
      return str
        .replace(/-/g, " ")
        .toLowerCase()
        .replace(/\b\w/g, char => char.toUpperCase());
    }

    // ✅ Check if Lazy Blocks exist
    var hasLazyBlocks = $this.find('[class*="lazyblock"]').length > 0;

    if (hasLazyBlocks) {
      // 👉 Lazy Block Logic
      $this.find('[class*="lazyblock"] > div[id]').each(function () {
        var slug = $(this).attr("id");
        if (!slug) return;

        var name = capitalizeWords(slug);

        $menu.append(`
          <li><a href="#${slug}">${name}</a></li>
        `);
      });

    } else {
      // 👉 OLD LOGIC (Gutenberg)
      $this.find("section,h1,h2,h3,h4,h5,h6,.wp-block-group").each(function () {
        var slug = $(this).attr("id");
        if (!slug) return;

        var name = capitalizeWords(slug);

        $menu.append(`
          <li><a href="#${slug}">${name}</a></li>
        `);
      });
    }
  });

  // FANCYBOX
//   $("a:not([data-fancybox])").each(function () {
//     var href = $(this).attr("href");
//     if (
//       href.search(".jpg") != "-1" ||
//       href.search(".jpeg") != "-1" ||
//       href.search(".png") != "-1"
//     ) {
//       $(this).parents(".wp-block-image").addClass("fancybox");
//       return $(this).fancybox();
//     }
//   });

  // FANCYBOX - ajax
//   $(".fancybox-ajax").fancybox({
//     type: "ajax",
//     maxWidth: 600,
//     maxHeight: 400,
//     afterLoad: function () {
//       cookies();
//       return accordion();
//     },
//   });

  // LOAD MORE - button
  $(".load-more").bind("click", function () {
    var post_type = $(this).data("post_type");
    var posts_per_page = $(this).data("posts_per_page");
    var taxonomy = $(this).data("taxonomy");
    var terms = $(this).data("terms");
    var section = $(this).parents("section");
    var offset = $(".item", section).length;
    $.ajax({
      type: "POST",
      url: ajaxobject.ajaxurl,
      data: {
        action: "load_more",
        post_type: post_type,
        posts_per_page: posts_per_page,
        taxonomy: taxonomy,
        terms: terms,
        offset: offset,
      },
      beforeSend: function () {
        $(".posts", section).addClass("loading");
      },
      success: function (data) {
        if (data === "0") {
          $(".load-more", section).hide();
          $(".posts", section).removeClass("loading");
        } else {
          $(".posts", section).append(data).removeClass("loading");
        }
      },
    });
  });

//   // POPUP - newsletter
//   $(".popup-newsletter").each(function () {
//     if (getCookie("newsletter") === "") {
//       $(".popup-newsletter").animate(
//         {
//           right: 15,
//           opacity: 1,
//         },
//         3000
//       );
//     }
//     $(".popup-newsletter:before,.popup-newsletter button").bind(
//       "click",
//       function () {
//         $(".popup-newsletter").animate({
//           right: "-100vw",
//           opacity: 0,
//         });
//         return setCookie("newsletter", 1, 365);
//       }
//     );
//   });

	
//   // COOKIES
//   function cookies() {
//     $(".cookies").each(function () {
//       var $this = $(this);
//       $(".accept", $this).bind("click", function () {
//         setCookie("cookies", 1, 365);
//         $(".cookies").fadeOut();
//         $.fancybox.close();
//       });

//       // Disable button functionality
//       $(".disable", $this).bind("click", function () {
//         setCookie("cookies", "", -1); // Delete the cookie by setting an expired date
//         deleteAllCookies(); // Function to delete all cookies
//         //alert('Cookies have been disabled.');
//         //$('.cookies').fadeIn('slow');  // Optionally show the cookie banner again
//         $(".cookies").fadeOut();
//         $.fancybox.close();
//       });

//       if (getCookie("cookies") !== "1") {
//         $this.fadeIn("slow");
//       }
//     });
//   }
//   cookies();

// $(".popupWrap").each(function () {

// 	if (getCookie("newsletter") === "") {

// 	$(this)
// 		.css("display", "flex")
// 		.animate(
// 			{
// 				right: 25,
// 				opacity: 1,
// 			},
// 			1000
// 		);

// 	}

// 	$(".popup-close").on("click", function () {

// 		$(".popupWrap").animate(
// 			{
// 				right: "-100vw",
// 				opacity: 0,
// 			},
// 			1000,
//     		function () {
//     			$(this).css("display", "none");
//     		}
// 		);

// 		setCookie("newsletter", 1, 365);

// 	});

// });

// // COOKIES
// function cookies() {

// 	$(".cookies").each(function () {

// 		var $this = $(this);

// 		$(".accept", $this).on("click", function () {

// 			setCookie("cookies", 1, 365);

// 			$this.fadeOut();

// 			$.fancybox.close();

// 		});

// 		$(".disable", $this).on("click", function () {

// 			setCookie("cookies", "", -1);

// 			deleteAllCookies();

// 			$this.fadeOut();

// 			$.fancybox.close();

// 		});

// 		if (getCookie("cookies") !== "1") {

// 			$this.fadeIn("slow");

// 		}

// 	});

// }

// cookies();

// Hide the entire popup wrapper
function hidePopupWrap() {
	$(".popupWrap").animate(
		{
			right: "-100vw",
			opacity: 0,
		},
		1000,
		function () {
			$(this).css("display", "none");
		}
	);
}

// NEWSLETTER POPUP
$(".popupWrap").each(function () {

	var $popupWrap = $(this);

	// If newsletter cookie exists, never show the popup
	if (getCookie("newsletter") === "1") {

		$popupWrap.hide();

	} else {

		$popupWrap
			.css({
				display: "flex",
				right: "-100vw",
				opacity: 0,
			})
			.animate(
				{
					right: 25,
					opacity: 1,
				},
				1000
			);

	}

	// Close button
	$(".popup-close").on("click", function () {

		setCookie("newsletter", 1, 365);

		hidePopupWrap();

	});

});


// COOKIES
function cookies() {

	$(".cookies").each(function () {

		var $this = $(this);

		// Accept cookies
		$(".accept", $this).on("click", function () {

			setCookie("cookies", 1, 365);
			setCookie("newsletter", 1, 365);

			hidePopupWrap();

			$.fancybox.close();

		});

		// Reject cookies
		$(".disable", $this).on("click", function () {

			setCookie("cookies", "", -1);
			setCookie("newsletter", 1, 365);

			deleteAllCookies();

			hidePopupWrap();

			$.fancybox.close();

		});

		// Show cookie banner only if cookie hasn't been accepted
		if (getCookie("cookies") !== "1") {

			$this.show();

		} else {

			$this.hide();

		}

	});

}

cookies();


  // CONTACT
  $("form[name=contact]").submit(function () {
    if (!$(this).valid()) return false;
    var $this = $(this);
    $.ajax({
      method: "POST",
      url: ajaxobject.ajaxurl,
      data: {
        action: "contact",
        name: $("input[name=name]", $this).val(),
        email: $("input[name=email]", $this).val(),
        business: $("select[name=business]", $this).val(),
        topic: $("select[name=topic]", $this).val(),
        message: $("textarea[name=message]", $this).val(),
      },
      beforeSend: function () {
        $("input[type=submit]", $this).attr("disabled", "disabled");
      },
      success: function (data) {
        $(".msg", $this).html(data).fadeIn();
        $("input[type=submit]", $this).removeAttr("disabled");
        setTimeout(function () {
          $(".msg", $this).fadeOut();
        }, 5000);
      },
    });
    return false;
  });
});

function setCookie(cname, cvalue, exdays) {
  var d = new Date();
  d.setTime(d.getTime() + exdays * 24 * 60 * 60 * 1000);
  var expires = "expires=" + d.toUTCString();
  document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
}

function getCookie(cname) {
  var name = cname + "=";
  var ca = document.cookie.split(";");
  for (var i = 0; i < ca.length; i++) {
    var c = ca[i];
    while (c.charAt(0) == " ") {
      c = c.substring(1);
    }
    if (c.indexOf(name) == 0) {
      return c.substring(name.length, c.length);
    }
  }
  return "";
}

function checkCookie() {
  var user = getCookie("username");
  if (user != "") {
    alert("Welcome again " + user);
  } else {
    user = prompt("Please enter your name:", "");
    if (user != "" && user != null) {
      setCookie("username", user, 365);
    }
  }
}

// Helper function to delete all cookies
function deleteAllCookies() {
  const cookies = document.cookie.split(";");

  for (let i = 0; i < cookies.length; i++) {
    const cookie = cookies[i];
    const eqPos = cookie.indexOf("=");
    const name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie;
    document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";
  }
}

// Handle Accept Cookies button click
/*document.getElementById('accept-cookies').onclick = function () {
	localStorage.setItem('cookie_consent', 'accepted');
	loadGoogleAnalytics(); // Load GA only when the user accepts
	document.getElementById('cookie-banner').style.display = 'none';
};*/

// Handle Reject Cookies button click
document.getElementById("reject-cookies").onclick = function () {
  localStorage.setItem("cookie_consent", "rejected");
  rejectGoogleAnalytics(); // Delete cookies and block GA
  $(".cookies").fadeOut();
  $.fancybox.close();
};

function loadGoogleAnalytics() {
  // Load the Google Analytics script only when user consents
  var script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=GTM-KQRSRGZ";
  document.head.appendChild(script);

  script.onload = function () {
    window.dataLayer = window.dataLayer || [];
    function gtag() {
      dataLayer.push(arguments);
    }
    gtag("js", new Date());
    gtag("config", "GTM-KQRSRGZ");
  };
}

function rejectGoogleAnalytics() {
  // Delete Google Analytics cookies if they exist
  var cookies = ["_ga", "_gid", "_gat"];
  cookies.forEach(function (cookieName) {
    document.cookie =
      cookieName +
      "=; Max-Age=-99999999; path=/; domain=" +
      window.location.hostname;
    document.cookie =
      cookieName +
      "=; Max-Age=-99999999; path=/; domain=." +
      window.location.hostname;
  });
}

// Check if the user has already consented or rejected cookies
if (localStorage.getItem("cookie_consent") === "accepted") {
  loadGoogleAnalytics();
}

if (localStorage.getItem("cookie_consent") === "rejected") {
  rejectGoogleAnalytics();
}

document.querySelectorAll(".bold-first-word a").forEach((el) => {
  const words = el.innerHTML.trim().split(" ");
  if (words.length > 0) {
    words[0] = `<strong>${words[0]}</strong>`;
    el.innerHTML = words.join(" ");
  }
});

// !slick slider home

// jQuery(document).ready(function ($) {
//   $(".homeAnc .ancontainer").slick({
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     arrows: false,
//     dots: true,
//     customPaging: function () {
//       return "";
//     }, // make dots empty circles
//     responsive: [
//       {
//         breakpoint: 9999,
//         settings: "unslick", // disable above mobile
//       },
//       {
//         breakpoint: 768,
//         settings: { slidesToShow: 1 },
//       },
//     ],
//   });
// });

// jQuery(document).ready(function ($) {
//   // Main banner slider
//   $(".bannerContainer").slick({
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     arrows: false,
//     fade: true, // fade effect for .bannerBlock
//     autoplay: true,
//     autoplaySpeed: 4000,
//     asNavFor: ".ancontainer",
//   });

//   // Bottom navigation slider
//   $(".homeAnc .ancontainer").slick({
//     slidesToShow: 4,
//     slidesToScroll: 1,
//     asNavFor: ".bannerContainer",
//     dots: true,
//     customPaging: function () {
//       return "";
//     },
//     arrows: false,
//     focusOnSelect: true,
//     responsive: [
//       {
//         breakpoint: 1024,
//         settings: {
//           slidesToShow: 3,
//         },
//       },
//       {
//         breakpoint: 768,
//         settings: {
//           slidesToShow: 2,
//         },
//       },
//       {
//         breakpoint: 480,
//         settings: {
//           slidesToShow: 1,
//         },
//       },
//     ],
//   });
// });
