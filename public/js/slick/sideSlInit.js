    $(document).ready(function(e){
        // function setHeight(){
        //     let asideParent = document.querySelector(".page__article_category .col-lg-3");

        //     if (asideParent) {
        //         let continuMainHeight = document.getElementById('continu__ctn').offsetHeight;

        //         asideParent.style.height = ""+continuMainHeight-10+"px";
        //         asideParent.style.height = `${continuMainHeight-10}px`;
        //     }
        // }

    });

    alert("Good");



    $(".side__selection_ctn").slick({
        // cssEase: 'none',
        dots: false,
        arrows: false,
        fade: true,
        // swipe:true,
        waitForAnimate:false,
        infinite: false,
        // adaptiveHeight: true,
        // edgeFriction: 1,
        // centerMode:false,
        slidesToScroll:1,
        slidesToShow: 1,
        autoplay:true,
        // pauseOnDotsHover:true,
        pauseOnFocus:true,
        pauseOnHover:true,
        responsive: [{
        breakpoint: 767,
        settings: {
          // appendArrows: $('.home__article-imgCtn'),
          // fade:false,
          slidesToScroll:1,
          slidesToShow: 1,
        }
      },
      {
        breakpoint: 991,
        settings: {
          // appendArrows: $('.home__article-imgCtn'),
          // fade:false,
          slidesToScroll:2,
          slidesToShow: 2,
        }
      },
      {
        breakpoint: 1199,
        settings: {
          // appendArrows: $('.home__article-imgCtn'),
          // fade:false,
          slidesToScroll:1,
          slidesToShow: 1,
        }
      }
    ]

    });
