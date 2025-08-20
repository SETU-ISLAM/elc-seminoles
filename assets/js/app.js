$(document).ready(function() {
 
$(".header__bar , .offcanvas-overlay").click(function () {
    $(".offcanvas-area , .offcanvas-overlay").addClass("active");
  });
  $(".menu-close , .offcanvas-overlay").click(function () {
    $(".offcanvas-area , .offcanvas-overlay").removeClass("active");
  });


 $(".readiness__sliders").owlCarousel({
    items: 1,
    nav: true,
    dot: true,
    navText: [
      '<img src="assets/img/angle-arrow.png" alt="">',
      '<img src="assets/img/angle-arrow.png" alt="">',
    ],
    loop: true,
    autoplay: false,
    autoplayTimeout: 3000,
    smartSpeed: 1000,
    responsiveClass: true,
    responsive: {
        0: {
            items: 1,
            margin: 10
        },
        600: {
            items: 2,
            margin: 15
        },
        1000: {
            items: 2,
            margin: 18,
            stagePadding: 50,
        }
        ,
        1400: {
            items: 2,
            margin: 28,
            stagePadding: 90,
        }
    }
  });

  $(".readiness__sliders2").owlCarousel({
    items: 1,
    nav: true,
    dot: true,
    navText: [
      '<img src="assets/img/angle-arrow.png" alt="">',
      '<img src="assets/img/angle-arrow.png" alt="">',
    ],
    loop: true,
    autoplay: false,
    autoplayTimeout: 3000,
    smartSpeed: 1000,
    responsiveClass: true,
    responsive: {
        0: {
            items: 1,
            margin: 10
        },
        600: {
            items: 1,
            margin: 15
        },
        700: {
            items: 1,
            margin: 18,
            stagePadding: 150,
        },
        1000: {
            items: 1,
            margin: 18,
            stagePadding: 250,
        },
        1100: {
            items: 1,
            margin: 18,
            stagePadding: 350,
        }
        ,
        1400: {
            items: 1,
            margin: 28,
            stagePadding: 450,
        }
    }
  });
});