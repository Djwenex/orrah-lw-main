<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0">
        <meta name="csrf-token" content="{{ csrf_token() }}">

        <title>{{ $title ?? "Organisation de Rapprochement d'Aide Humanitaire - ORRAH" }}</title>

        <meta name="description" content="{{ $description ?? "L’Organisation de Rapprochement Aide Humanitaire (ORRAH) est une association haïtienne de caractère privé et d’intérêt général, à but non lucratif, apolitique, et non confessionnelle. Elle a été fondée en 2006 par des étudiants, avec pour objectif de promouvoir et défendre les droits humains, en particulier ceux des Haïtiens réfugiés, des victimes de violences et de catastrophes naturelles sur le sol haïtien et au niveau international."}}"/>
		<meta name="keywords" content=""/>
		<meta property="og:site_name" content="Organisation de Rapprochement d'Aide Humanitaire - ORRAH">
		<meta property="og:title" content="{{ $title ?? "Organisation de Rapprochement d'Aide Humanitaire - ORRAH" }}"/>
		<meta property="og:description" content="{{ $description ?? "L’Organisation de Rapprochement Aide Humanitaire (ORRAH) est une association haïtienne de caractère privé et d’intérêt général, à but non lucratif, apolitique, et non confessionnelle. Elle a été fondée en 2006 par des étudiants, avec pour objectif de promouvoir et défendre les droits humains, en particulier ceux des Haïtiens réfugiés, des victimes de violences et de catastrophes naturelles sur le sol haïtien et au niveau international."}}" />
		<meta property="og:image" content="@isset($cover)@if (file_exists(public_path("storage/couvertures/$cover"))){{ asset("storage/couvertures/$cover") }} @elseif(file_exists(public_path("imgs/lcn_uploads/$cover"))){{ asset("imgs/lcn_uploads/$cover") }}@else {{ asset("imgs/no-image-3.jpg") }}@endif @else {{ asset("imgs/no-image-3.jpg") }} @endisset"/>
		<meta property="og:type" content="{{ $typeSite ?? "blog" }}" />
		<meta property="og:url" content="https://www.orrah.org<?php echo $_SERVER['REQUEST_URI']; ?>"/>
		<meta property="fb:app_id" content="your_app_id" />

		<!-- Twitter -->
		<meta name="twitter:site" content="@orrah">
		<meta name="twitter:image:alt" content="{{ $title ?? "Organisation de Rapprochement d'Aide Humanitaire - ORRAH"}}">
		<meta property="twitter:card" content="summary_large_image">
		<meta property="twitter:title" content="{{ $title ?? "Organisation de Rapprochement d'Aide Humanitaire - ORRAH"}}">
		<meta property="twitter:description" content="{{ $description ?? "L’Organisation de Rapprochement Aide Humanitaire (ORRAH) est une association haïtienne de caractère privé et d’intérêt général, à but non lucratif, apolitique, et non confessionnelle. Elle a été fondée en 2006 par des étudiants, avec pour objectif de promouvoir et défendre les droits humains, en particulier ceux des Haïtiens réfugiés, des victimes de violences et de catastrophes naturelles sur le sol haïtien et au niveau international."}}">
		<meta property="twitter:url" content="https://www.orrah.org<?php echo $_SERVER['REQUEST_URI']; ?>">
		<meta property="twitter:image" content="@isset($cover)@if (file_exists(public_path("storage/couvertures/$cover"))){{ asset("storage/couvertures/$cover") }} @elseif(file_exists(public_path("imgs/lcn_uploads/$cover"))){{ asset("imgs/lcn_uploads/$cover") }}@else {{ asset("imgs/no-image-3.jpg") }}@endif @else {{ asset("imgs/no-image-3.jpg") }} @endisset">

        {{-- Favicons --}}

        <link rel="apple-touch-icon" sizes="180x180" href="{{ asset("imgs/favicon/apple-touch-icon.png") }}">
        <link rel="icon" type="image/png" sizes="32x32" href="{{ asset("imgs/favicon/favicon-32x32.png") }}">
        <link rel="icon" type="image/png" sizes="16x16" href="{{ asset("imgs/favicon/favicon-16x16.png") }}">
        <link rel="manifest" href="{{ asset("imgs/favicon/site.webmanifest") }}">
        <link rel="mask-icon" href="{{ asset("imgs/favicon/safari-pinned-tab.svg") }}" color="#fff">
        <meta name="msapplication-TileColor" content="#00a300">
        <meta name="msapplication-TileImage" content="{{ asset("imgs/favicon/mstile-144x144.png") }}">
        <meta name="theme-color" content="#ffffff">

        <link rel="shortcut icon" href="{{ asset("imgs/favicon/favicon.ico?v=1") }}">
        <meta name="apple-mobile-web-app-status-bar-style" content="#ffffff">
        {{-- End of favicons --}}

        <!-- Fonts -->
        <link rel="preconnect" href="https://fonts.bunny.net">
        {{-- <link href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap" rel="stylesheet" /> --}}
        <link rel="stylesheet" type="text/css" href="{{ asset("css/style.min.css") }}">
        <link rel="stylesheet" type="text/css" href="{{ asset("css/client/main/main.css") }}">
        <link rel="stylesheet" type="text/css" href="{{ asset("css/client/queries/queries.css") }}">
        <link rel="stylesheet" type="text/css" href="{{ asset("css/client/__icostyle.css") }}">

        <link rel="stylesheet" type="text/css" href="{{ asset("css/side.css") }}"/>

    {{-- <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.6.0/jquery.min.js" integrity="sha512-894YE6QWD5I59HgZOGReFYm4dnWc1Qt5NtvYSaNcOP+u1T9qYdvdihz0PPSiiqn/+/3e7Jo4EaG7TubfWGUrMQ==" crossorigin="anonymous" referrerpolicy="no-referrer"></script> --}}

        <!-- Scripts -->
        @vite([
            // 'resources/js/app.js',
            // 'public/css/style.min.css',
            // 'public/css/client/main/main.css',
            // 'public/css/client/queries/queries.css',
            // 'public/css/client/__icostyle.css'
        ])
         {{-- @vite([
            'resources/js/app.js',
            'public/css/style.min.css',
            'public/css/client/main/main.css',
            'public/css/client/queries/queries.css',
            'public/css/client/__icostyle.css'
        ]) --}}
        {{-- @vite(['resources/css/app.css', 'resources/js/app.js']) --}}


        @livewireStyles
    </head>

    <body id="__body" class="font-sans antialiased">
        {{-- @persist('header') --}}
        <livewire:layout.header />
        {{-- @endpersist --}}
        {{-- @livewire('layout.header') --}}

        <!-- Page Content -->
        {{-- <main> --}}
        {{ $slot }}
            {{-- </main> --}}

        <livewire:layout.footer />
        <x-go-top-btn />
        {{-- @livewire('layout.footer') --}}
        <script data-navigate-once src="{{ asset("js/jquery-3.6.0.min.js") }}"></script>
        <script src="{{ asset("js/lazyload.min.js") }}"></script>
        {{-- <script src="https://cdn.jsdelivr.net/npm/vanilla-lazyload@18.0.0/dist/lazyload.min.js"></script> --}}

        <script data-navigate-once src="{{ asset("js/slick/slick.min.js") }}"></script>
        <script>
                var lazyLoadInstance = new LazyLoad({
                elements_selector: ".vl",
                // Your custom settings go here

                    callback_error: (img) => {
                        // Use the following line only if your images have the `srcset` attribute
                        // img.setAttribute("srcset", "fallback_image@1x.jpg 1x, fallback_image@2x.jpg 2x");
                        img.setAttribute("src", "{{ asset('imgs/no-image-3.jpg') }}");
                        // img.setAttribute("src", "imgs/img-error.jpg");
                    }
                });
        </script>



        @stack('script-rub')
        {{-- @stack('js-slick-include') --}}
        @stack('js-rub-click')
        @stack('js-slick')
        <script>

            document.addEventListener('livewire:navigated', () => {


                document.body.setAttribute("data-scroll-x", window.scrollX);
                window.scrollTo({top: 0, behavior: "smooth"});
                // lazyLoadInstance.update();
            }, { once: true });

            document.addEventListener('livewire:initialized', () => {

                lazyLoadInstance.update();
            });

            window.jQuery?$(document).ready(function(){$(".sidebarNavigation .navbar-collapse").hide().clone().appendTo("body").removeAttr("class").addClass("sideMenu").show(),$("body").append("<div class='overlay'></div>"),$(".navbar-toggle").on("click",function(){$(".sideMenu").addClass($(".sidebarNavigation").attr("data-sidebarClass")),$(".sideMenu, .overlay").toggleClass("open"),$(".overlay").on("click",function(){$(this).removeClass("open"),$(".sideMenu").removeClass("open")})}),$(window).resize(function(){$(".navbar-toggle").is(":hidden")?$(".sideMenu, .overlay").hide():$(".sideMenu, .overlay").show()}),
            $("#btn_menu").click(function(e){
                menu = document.getElementById("btn_menu");
                body = document.getElementById("__body");
                menu.classList.toggle("navbar-collapsed");
                body.classList.toggle("side-active");
            });

            $(".navbar-nav > li > a.dropdown__link").click(function(e){
                // alert("Click good");
                e.preventDefault();
                $(this).parent().toggleClass('opened');
            });

            }):console.log("The side menu requires jQuery to work")


            // Livewire.hook('element.init', ({ component, cleanup }) => {
            //     lazyLoadInstance.update();
            // });

        </script>

        <script>
            $(document).ready(function(){
                Array.prototype.forEach.call(document.querySelectorAll('li > a.dropdown'), function (el) {
                    el.addEventListener('click', function (event) {
                        event.preventDefault();
                        const parent = el.parentNode;
                        parent.classList.toggle('open');
                    });
                });

                $(function() {
					$(".top__btn").click(function(e){
						e.preventDefault();
						$("html, body").stop().animate({scrollTop: 0}, 1000);
					});
				});
            });

            $(document).scroll(function(){
                var valScroll = $(window).scrollTop();
                if (valScroll > 799) {
                    $(".top__btn_ctn").show();
                }
                else{
                    $(".top__btn_ctn").fadeOut();
                }
            });
        // Initializing lazyload library







            // document.addEventListener('livewire:initialized', () => {

            // });


            document.addEventListener('livewire:init', () => {
                Livewire.hook('request', ({ uri, options, payload, respond, succeed, fail }) => {
                    succeed(({ status, json }) => {
                        // alert("Test");
                        // lazyLoadInstance.update();
                        if (status === 200) {
                            // alert("Test");
                            // lazyLoadInstance.update();
                        }
                    })
                });

                Livewire.hook('request', ({ fail }) => {
                    fail(({ status, preventDefault }) => {
                        if (status === 419) {
                            confirm('Your custom page expiration behavior...')

                            preventDefault()
                        }
                    })
                })
            })


        </script>
        @stack('rub-pagination-script')
        {{-- @livewireScriptConfig --}}

    </body>
</html>
