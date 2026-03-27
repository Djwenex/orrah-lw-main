<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0">

        <title inertia>{{ config('app.name', 'BPMSYS') }}</title>
        <meta name="description" content="Systeme de gestion BPM">

        {{--
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/nprogress/0.2.0/nprogress.min.css" /> --}}



        <!-- Fonts -->
        {{--
        <link rel="preconnect" href="https://fonts.bunny.net"> --}}
        {{--
        <link href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap" rel="stylesheet" /> --}}


        {{--
        <link rel="apple-touch-icon" sizes="180x180" href="{{ asset(" imgs/favicon/square/apple-touch-icon.png?v=1")
           }}">
        <link rel="icon" type="image/png" sizes="32x32" href="{{ asset(" imgs/favicon/square/favicon-32x32.png?v=1")
           }}">
        <link rel="icon" type="image/png" sizes="16x16" href="{{ asset(" imgs/favicon/square/favicon-16x16.png?v=1")
           }}">
        <link rel="manifest" href="{{ asset(" imgs/favicon/admin/site.webmanifest?v=1") }}">
        <link rel="mask-icon" href="{{ asset(" imgs/favicon/square/safari-pinned-tab.svg?v=1") }}" color="#0c5884">
        <link rel="shortcut icon" href="{{ asset(" imgs/favicon/square/favicon.ico?v=1") }}">
        <meta name="msapplication-TileColor" content="#2b5797">
        <meta name="msapplication-TileImage" content="{{ asset(" imgs/favicon/mstile-144x144.png?v=1") }}">
        <meta name="apple-mobile-web-app-status-bar-style" content="#ffffff">
        <meta name="theme-color" content="#ffffff"> --}}

        {{-- Favicons --}}
        <link rel="apple-touch-icon" sizes="180x180" href="{{ asset("imgs/favicon_v0.20/apple-touch-icon.png") }}">
        <link rel="icon" type="image/png" sizes="32x32" href="{{ asset("imgs/favicon_v0.20/favicon-32x32.png") }}">
        <link rel="icon" type="image/png" sizes="16x16" href="{{ asset("imgs/favicon_v0.20/favicon-16x16.png") }}">
        <link rel="manifest" href="{{ asset("imgs/favicon_v0.20/site.webmanifest") }}">
        <link rel="mask-icon" href="{{ asset("imgs/favicon_v0.20/safari-pinned-tab.svg") }}" color="#fff">
        <meta name="msapplication-TileColor" content="#00a300">
        <meta name="msapplication-TileImage" content="{{ asset("imgs/favicon_v0.20/mstile-144x144.png") }}">
        <meta name="theme-color" content="#ffffff">

        <link rel="shortcut icon" href="{{ asset("imgs/favicon_v0.20/favicon.ico?v=1") }}">
        <meta name="apple-mobile-web-app-status-bar-style" content="#ffffff">
        {{-- End of favicons --}}


        {{-- <link rel="stylesheet" type="text/css" href="../../resources/css/admin/main.css" /> --}}

        <!-- Scripts -->
        @routes
        @viteReactRefresh
        @vite(['resources/js/app.jsx', "resources/js/Pages/{$page['component']}.jsx"])
        @inertiaHead
        <style>
            /* Include fonts for app */
            /* @font-face {
                font-family: 'le-courrier-de-la-nation';
                src: url('../../../public/fonts/le-courrier-de-la-nation.eot?1wahbr');
                src: url('../fonts/lcn/le-courrier-de-la-nation.eot?1wahbr#iefix') format('embedded-opentype'),
                    url('../fonts/lcn/le-courrier-de-la-nation.ttf?1wahbr') format('truetype'),
                    url('../fonts/lcn/le-courrier-de-la-nation.woff?1wahbr') format('woff'),
                    url('../fonts/lcn/le-courrier-de-la-nation.svg?1wahbr#le-courrier-de-la-nation') format('svg');
                font-weight: normal;
                font-style: normal;
                font-display: block;
            } */

            /* @font-face {
    font-family: 'Poppins';
    src: url('../../../public/fonts/Poppins/Poppins-Bold.ttf') format('truetype');
    font-weight: bold;
    font-style: normal;
    font-display: block;
} */

            /* @font-face {
                font-family: 'PoppinsBlack';
                src: url('../../public/fonts/Poppins/Poppins-Black.ttf') format('truetype');
                font-weight: 900;
                font-style: normal;
                font-display: swap;
            } */

            @font-face {
                font-family: 'PoppinsExtraBold';
                /* src: url('../../build/assets/Poppins-ExtraBold-94a215f8.ttf') format('truetype'); */
                src: url('../../public/fonts/Poppins/Poppins-ExtraBold.ttf') format('truetype');
                font-weight: bold;
                font-style: normal;
                font-display: block;
            }

            @font-face {
                font-family: 'PoppinsBold';
                src: url('../../public/fonts/Poppins/Poppins-Bold.ttf') format('truetype');
                font-weight: bold;
                font-style: normal;
                font-display: block;
            }

            @font-face {
                font-family: 'PoppinsSemiBold';
                src: url('../../public/fonts/Poppins/Poppins-SemiBold.ttf') format('truetype');
                font-weight: bold;
                font-style: normal;
                font-display: block;
            }

            @font-face {
                font-family: 'Poppins';
                src: url('../../public/fonts/Poppins/Poppins-Regular.ttf') format('truetype');
                font-weight: normal;
                font-style: normal;
                font-display: block;
            }

            @font-face {
                font-family: 'Inter';
                src: url('../../public/fonts/Inter/Inter-VariableFont_slnt_wght-b9a8e5e2.ttf') format('truetype');
                /* src: url('../../build/assets/Inter-VariableFont_slnt_wght-b9a8e5e2.ttf') format('truetype'); */
                font-weight: normal;
                font-style: normal;
                font-display: block;
            }

            /* End including fonts */



            html {
                --color-overlay: rgb(250 250 250 / 95%);
                --color-bg: #ffffff;
                --color-light-bg: #f3f3f3;
                --color-dark: #333333;
                --color-txt: #057cb3;
                --color-red: #e01924;
                --color-header: #fafafa;
                --color-txt-white: #ffffff;
                --color-txt-dark: #333333;

                --color-stroke: #057cb3;
                --color-border-bottom: #e4e4e4;

                --color-stroke-bloc: #d8d8d8;
                --bg-secondary-light: #e6f2f7;
                --bg-secondary-light-2: #96c8de;

                margin: 0 !important;

                --brand-shadow: 5px -5px 25px rgb(0 0 0 / 3%);
                /* overflow-y: scroll; */

            }

            @media(prefers-color-scheme: dark) {
                html {
                    --color-overlay: rgb(44 44 44 / 95%);
                    --color-bg: #222222;
                    --color-light-bg: #383838;
                    --color-dark: #e7e7e7;
                    --color-txt: #017ac0;
                    --color-red: #e01924;
                    --color-header: #2c2c2c;
                    --color-border-bottom: #4d4d4d;
                    --color-txt-white: #f1f1f1;
                    --color-txt-dark: #333333;
                    --color-stroke: #efefef;

                    --color-stroke-bloc: #5e5e5e;
                    --bg-secondary-light-2: #96c8de;

                    --brand-shadow: 5px -5px 25px rgb(0 0 0 / 3%);
                }

                html .orange__theme {
                    --color-overlay: rgb(44 44 44 / 95%);
                    --color-bg: #222222;
                    --color-light-bg: #383838;
                    --color-dark: #e7e7e7;
                    --color-txt: #f7a50f;
                    --color-red: #e01924;
                    --color-header: #2c2c2c;
                    --color-border-bottom: #4d4d4d;
                    --color-txt-white: #f1f1f1;
                    --color-txt-dark: #333333;
                    --color-stroke: #efefef;

                    --color-stroke-bloc: #5e5e5e;
                    --bg-secondary-light: #fff9ef;
                    --bg-secondary-light-2: #f5cf89;

                    --brand-shadow: 5px -5px 25px rgb(0 0 0 / 3%);
                }
            }


            .dark__mode {
                --color-overlay: rgb(44 44 44 / 95%);
                --color-bg: #222222;
                --color-light-bg: #383838;
                --color-dark: #e7e7e7;
                --color-txt: #017ac0;
                --color-red: #e01924;
                --color-header: #2c2c2c;
                --color-border-bottom: #4d4d4d;
                --color-txt-white: #f1f1f1;
                --color-txt-dark: #333333;
                --color-stroke: #efefef;

                --color-stroke-bloc: #5e5e5e;
                --bg-secondary-light: #e6f2f7;
                --bg-secondary-light-2: #96c8de;

                --brand-shadow: 5px -5px 25px rgb(0 0 0 / 3%);
            }

            .light__mode {
                --color-overlay: rgb(250 250 250 / 95%);
                --color-bg: #ffffff;
                /* --color-light-bg: #efefef; */
                --color-light-bg: #f3f3f3;
                --color-dark: #333333;
                --color-txt: #057cb3;
                --color-red: #e01924;
                --color-header: #fafafa;
                --color-txt-white: #f1f1f1;
                --color-txt-dark: #333333;

                --color-stroke: #057cb3;
                --color-stroke-bloc: #d8d8d8;
                --color-border-bottom: #e4e4e4;
                --bg-secondary-light: #e6f2f7;
                --bg-secondary-light-2: #96c8de;

                --brand-shadow: 5px -5px 25px rgb(0 0 0 / 3%);
            }


            /* Orange theme added */
            .orange__theme,
            .light__mode.orange__theme{
                --color-overlay: rgb(250 250 250 / 95%);
                --color-bg: #ffffff;
                /* --color-light-bg: #efefef; */
                --color-light-bg: #f3f3f3;
                --color-dark: #333333;
                --color-txt: #f7a50f;
                --color-red: #e01924;
                --color-header: #fafafa;
                --color-txt-white: #f1f1f1;
                --color-txt-dark: #333333;

                --color-stroke: #f7a50f;
                --color-stroke-bloc: #d8d8d8;
                --color-border-bottom: #e4e4e4;
                --bg-secondary-light: #fff9ef;
                --bg-secondary-light-2: #f5cf89;

                --brand-shadow: 5px -5px 25px rgb(0 0 0 / 3%);
            }

            .dark__mode.orange__theme {
                --color-overlay: rgb(44 44 44 / 95%);
                --color-bg: #222222;
                --color-light-bg: #383838;
                --color-dark: #e7e7e7;
                --color-txt: #f7a50f;
                --color-red: #e01924;
                --color-header: #2c2c2c;
                --color-border-bottom: #4d4d4d;
                --color-txt-white: #f1f1f1;
                --color-txt-dark: #333333;
                --color-stroke: #efefef;

                --color-stroke-bloc: #5e5e5e;
                --bg-secondary-light: #fff9ef;
                --bg-secondary-light-2: #f5cf89;

                --brand-shadow: 5px -5px 25px rgb(0 0 0 / 3%);
            }

            * {
                box-sizing: border-box
            }

            html {
                font-family: 'PoppinsBold', sans-serif !important;
                /* font-family: sans-serif; */
                -webkit-text-size-adjust: 100%;
                -ms-text-size-adjust: 100%
            }

            body {
                font-family: 'PoppinsBold', sans-serif !important;
                margin: 0;
                font-size: 14px;
                line-height: 1.42857143

            }

            body::scrollbar {
                width: 5px !important;
            }

            body::-webkit-scrollbar {
                width: 5px !important;
            }

            @-webkit-keyframes rotating {
                0% {
                    transform: rotate(0deg);
                    opacity: 1;
                }

                25% {
                    transform: rotate(100deg);
                    opacity: .9;
                }

                50% {
                    transform: rotate(200deg);
                    opacity: .7;
                }

                100% {
                    transform: rotate(360deg);
                    opacity: 1;
                }
            }

            @keyframes rotating {
                0% {
                    transform: rotate(0deg);
                    opacity: 1;
                }

                25% {
                    transform: rotate(100deg);
                    opacity: .9;
                }

                50% {
                    transform: rotate(200deg);
                    opacity: .7;
                }

                100% {
                    transform: rotate(360deg);
                    opacity: 1;
                }
            }

            #chargement {
                /* border: 1px solid red; */
                background: var(--color-header) !important;
                position: fixed !important;
                display: flex;
                /* display: none; */
                flex-direction: column !important;
                align-items: center !important;
                justify-content: center !important;
                width: 100vw !important;
                height: 100vh !important;
                top: 0 !important;
                bottom: 0 !important;
                left: 0 !important;
                right: 0 !important;
                opacity: 1;
                transition: all .3s ease
            }

            #chargement.to-remove {
                /* opacity: 0; */
            }

            #chargement.removed {
                display: none !important;
            }

            .chargement__inner {
                position: relative;
                display: flex;
                flex-direction: column;
                align-items: center !important;
                justify-content: center !important;
                /* transform: scale(1); */
                transform: scale(1) translateY(0);
                opacity: 1;
                transition: all .9s ease
            }

            #chargement.to-remove>.chargement__inner {
                position: relative;
                transform: scale(.6) translateY(100px);
                /* transform: scale(0); */
                opacity: 0;
            }

            .chargement__inner>h2 {
                /* font-family: "PoppinsBlack", sans-serif !important; */
                font-family: "PoppinsExtraBold", sans-serif !important;
                font-size: 1.6em !important;
                font-weight: 800 !important;
                font-variation-settings: 'wght' 800 !important;
                color: var(--color-dark);
                margin-top: 0;
                margin-bottom: 0;

            }

            .chargement__inner>h2>strong {
                font-family: "PoppinsExtraBold", sans-serif !important;
                color: var(--color-txt);
                font-weight: 800 !important;
                font-variation-settings: 'wght' 800 !important;
            }

            .chargement__inner>.txt {
                font-family: "Inter" !important;
                position: relative;
                display: inline-block;
                text-align: center;
                width: 100%;
                font-size: .9em !important;
                font-weight: 400 !important;
                -webkit-font-variation-settings: 'wght' 400 !important;
                -ms-font-variation-settings: 'wght' 400 !important;
                -moz-font-variation-settings: 'wght' 400 !important;
                -o-font-variation-settings: 'wght' 400 !important;
                font-variation-settings: 'wght' 400 !important;
                color: var(--color-dark);
                margin-top: 3px !important;
                margin-bottom: 0;
                opacity: 1;
                transform: translateY(0);
                transition: all .3s ease
            }

            .chargement__inner>.c-spinner {
                position: relative;
                display: inline-block;
                width: 30px;
                height: 30px;
                border-width: 3px;
                border-color: var(--color-stroke);
                border-left: transparent;
                border-style: solid;
                border-radius: 100%;
                margin-top: 10px;
                opacity: 1;
                transform: scale(1);
                transition: all .3s ease;
                animation: rotating .6s infinite linear;
            }

            #chargement.to-remove>.chargement__inner>.c-spinner {
                margin-top: 0;
                opacity: 0;
                transform: scale(0);
            }

            #chargement.to-remove>.chargement__inner>.txt {
                opacity: 0;
                transform: translateY(160px);
            }
        </style>
        <noscript>
            <style>
                #chargement {
                    display: none
                }
            </style>
        </noscript>
    </head>

    <body class="font-sans antialiased orange__theme" id="__body">
        <noscript style="text-align: center">
            <h3 style="margin-bottom: 0">Javascript error !</h3>
            <p>Please activate Javascript in your browser settings to run the application.</p>
        </noscript>

        <div id="chargement" {{-- style="display: none" --}} class="">
            <div class="chargement__inner">
                <h2>ORRAH&bull;<strong>ADMIN</strong></h2>
                <span class="txt">{{ __("Chargement") }}</span>
                <span class="c-spinner"></span>
            </div>
        </div>
        @inertia
    </body>

</html>
