{{-- @persist('scrollbar') --}}
<main class="home__page">
    <section wire:ignore id="slider" class="slides">

    {{-- :articleType="$article->post_type == 'post' ? 'article' : $article->post_type"
                                    :rubrique="$article::seoCategorieLink($article, true)"
                                    :rubriqueSlug="$article::seoCategorieLink($article)"
                                    :articleSlug="$article->post_name" --}}
        @if ($laune->count() > 0)
        @foreach ($laune->take(8) as $une)
        <div class="slide__ctn transition">
            <div class="container">
                <div class="row" style="height: 0">
                    <div class="col-md-8" style="height: 0">
                        <div class="hover__ctn">
                            <h2 class="slide__title">
                                <a wire:navigate class="" href="{{ route('blog.articles.show', [$une::seoCategorieLink($une), $une->post_type == 'post' ? 'article' : $une->post_type, $une->post_name]) }}">
                                {!! Str::limit($une->post_title, 80, '...') !!}
                                </a>
                                {{-- {{ $une->post_title }} --}}
                                {{-- {!! Str::limit($une->post_title, 80, '...') !!} --}}
                            </h2>
                            <a wire:navigate class="slide__cta" href="{{ route('blog.articles.show', [$une::seoCategorieLink($une), $une->post_type == 'post' ? 'article' : $une->post_type, $une->post_name]) }}">
                                <span class="icon-go-arrow-2"></span>
                                En savoir plus
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <div class="banner__img__ctn">
                <a wire:navigate href="{{ route('blog.articles.show', [$une::seoCategorieLink($une), $une->post_type == 'post' ? 'article' : $une->post_type, $une->post_name]) }}">
                    @if ($une->post_cover)
                        @if (file_exists(public_path("storage/couvertures/$une->post_cover")))
                        <img class="vl" src="{{ asset("imgs/placeholder/placeholder.jpg") }}" data-src="{{ asset("storage/couvertures/$une->post_cover") }}" alt="{!! $une->post_title !!}">
                        @else
                        <img class="vl" src="{{ asset("imgs/placeholder.jpg") }}" data-src="{{ asset("imgs/no-image-3.jpg") }}"
                        alt="{!! $une->post_title !!}">
                        @endif
                    @else
                    {{-- <div class="r_article_img__ctn"> --}}
                    <img class="vl" src="{{ asset("imgs/placeholder.jpg") }}" data-src="{{ asset("imgs/no-image-3.jpg") }}"
                        alt="{!! $une->post_title !!}">
                    {{-- </div> --}}
                    @endif
                </a>
            </div>
        </div>
        @endforeach
        @endif
        {{-- <div class="slide__ctn">
            <div class="container">
                <div class="row">
                    <div class="col-lg-8 p-absolute">
                        <div class="hover__ctn">
                            <h2 class="slide__title">
                                Rejoignez-nous
                            </h2>
                            <a class="slide__cta" href="#">
                                Faire un don
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <div class="banner__img__ctn">
                <a href="#">
                    <img class="" src={{ asset("storage/couvertures/cover-2.jpg") }} alt="" />
                </a>
            </div>
        </div> --}}
    </section>

    <section wire:ignore class="under__slide">
        <div class="container">
            <div class="row">
                <div class="col-md-12">
                    <div class="blocs__ctn">
                        <div class="bloc__ctn">
                            <span class="icon-phone-call"></span>
                            <h3 class="bloc__title">
                                Rejoignez-nous
                            </h3>
                            <p class="p__title">
                                Devenez bénévoles
                            </p>
                            <a class="slide__cta" href="https://orrah.org/contact">
                                En savoir plus
                            </a>
                        </div>
                        <div class="bloc__ctn">
                            <span class="icon-phone-call"></span>
                            <h3 class="bloc__title">
                                Faire un don
                            </h3>
                            <p class="p__title">
                                Soutenez nos activités
                            </p>
                            <a class="slide__cta" href="https://www.paypal.com/paypalme/orrahIT?v=1&utm_source=unp&utm_medium=email&utm_campaign=RT000481&utm_unptid=776ea9f8-1ca6-11ef-aae1-40a6b79fe6a5&ppid=RT000481&cnac=CA&rsta=fr_CA%28fr-CA%29&cust=JQP5RF3QMSZNJ&unptid=776ea9f8-1ca6-11ef-aae1-40a6b79fe6a5&calc=f662031c19a35&unp_tpcid=ppme-social-business-profile-created&page=main%3Aemail%3ART000481&pgrp=main%3Aemail&e=cl&mchn=em&s=ci&mail=sys&appVersion=1.254.0&tenant_name=PAYPAL&xt=145585%2C104038%2C127632&link_ref=paypalme_orrahit">
                                En savoir plus
                            </a>
                        </div>
                        <div class="bloc__ctn">
                            <span class="icon-phone-call"></span>
                            <h3 class="bloc__title">
                                S'engager
                            </h3>
                            <p class="p__title">
                                sur le terrain avec nous
                            </p>
                            <a class="slide__cta" href="https://orrah.org/blog/actualites">
                                En savoir plus
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            @if ($latestNews->count() > 0)

            <div class="row latest__news__row">
                <div class="col-md-2">
                    <h2 class="latest__news__title">
                        Dernières <strong>actualités</strong>
                    </h2>
                    <a wire:navigate class="btn-brand-sm br visible-md visible-lg" href="{{ route('blog.rubriques.show', "actualites") }}">
                        <span class="icon-go-arrow-2"></span>
                        Voir tout
                    </a>
                </div>
                <div class="col-md-10 col__news" style="padding: 0; padding-left:40px">
                    <div id="latest__news" class="post__ctn">
                        @foreach ($latestNews as $article)
                            <div class="col-md-4">
                                <x-article.article
                                    :articleType="$article->post_type == 'post' ? 'article' : $article->post_type"
                                    :rubrique="$article::seoCategorieLink($article, true)"
                                    :rubriqueSlug="$article::seoCategorieLink($article)"
                                    :articleSlug="$article->post_name"
                                    :cover="$article->post_cover"
                                    :title="$article->post_title"
                                    {{-- :isExcerptShown="true" --}}
                                    :excerpt="$article->post_excerpt"
                                />
                            </div>
                        @endforeach
                    </div>
                </div>


            </div>

            <div class="row visible-sm visible-xs" style="margin-top: 94px">
                <div class="col-md-12">
                    <a wire:navigate class="btn-brand-sm br" href="{{ route('blog.rubriques.show', "actualites") }}" style="display: inline-block; width: fit-content">
                        <span class="icon-go-arrow-2"></span>
                        Voir tout
                    </a>
                </div>
            </div>
            @endif

        </div>
    </section>

    <section class="engagez__vous">
        <div class="container">
            <div class="row d-flex">
                <div class="col-md-4 col-xs-12 d-flex flex-column align-items-start justify-content-center">
                    <h2 class="sct__title">
                        <strong>Engagez-vous</strong>
                        <br /> à nos cotés
                    </h2>
                    <a class="btn-brand-sm br" href="#">
                        <span class="icon-go-arrow-2"></span>
                        Découvrez comment
                    </a>
                </div>
                <div class="col-md-8 col-xs-12">
                    <div class="engaging__img__ctn">
                        <img src={{ asset("imgs/engaging.png") }} alt="Engagez-vous a nos cotes" />
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section class="faire__don">
        <div class="container">
            <div class="row d-flex">
                <div class="col-md-7 d-flex flex-column align-items-start justify-content-center"
                   style="padding-bottom:40px">
                    <h2 class="sct__title">
                        <strong>Faites un don</strong> aujourd’hui
                        <strong>pour sauver</strong> les
                        <strong>Haïtiens réfugiés</strong>, victimes
                        de <strong>violences</strong>, de
                        <strong>catasrophes naturelles</strong>.
                    </h2>
                    {{-- {/* <a class="btn-brand-sm br" href="#">
                        Découvrez comment
                    </a> */} --}}
                </div>
                <div class="col-md-5 d-flex">
                    <div class="dons__form__ctn">
                        <h2 class="form__title">
                            Stop la violence en Haiti !
                        </h2>
                        <form onSubmit={handleMakeDonation} action="">
                            <div class="form-group">
                                <div class="input-group d-flex" style="width: 200px">
                                    <div class="input-group-prepend">
                                        <span disabled class="input-brand-sm br-xs" id="categorie_parente"
                                           name="categorie_parente">
                                            <span style="
                                                                font-weight:
                                                                    bold" class="icon-user">
                                                $
                                            </span>
                                        </span>
                                    </div>
                                    <input // ref={zonePlainteRef} id="inc_zone" name="inc_zone"
                                       class="input-brand-sm form-control br-xs" type="number" placeholder="Montant"
                                       value="" />
                                </div>
                                {{-- {errors.inc_zone && (
                                <span class="error-msg">
                                    <span style="font-weight:bold" class="icon-calendar"></span>
                                    {errors.inc_zone}
                                </span>
                                )} --}}
                            </div>
                            <button class="btn-brand-sm br" type="submit" disabled="">
                                <span class="icon-go-arrow-2"></span>
                                Donner maintenant
                            </button>
                        </form>
                        {{-- {/*
                        <Link type="submit" as="button" class="btn-brand-sm br">
                        Faire un don maintenant
                        </Link> */} --}}
                    </div>
                </div>
            </div>
        </div>
    </section>

    @if ($articles->count() > 0)
    <section class="blog">
        <div class="container">
            <div class="row">
                <div class="col-md-12 txt-center">
                    <h2 class="sct__title txt-center">
                        Notre <strong>blog</strong>
                    </h2>
                </div>
            </div>

            <div class="row">
                <div class="col-md-12 txt-center">
                    <button type="button" wire:click="getCategory('')" wire:model.live="category" class="rubriques {{ $category == null ? "rub__active" : "" }}">Tout</button>
                    @foreach ($rubriques as $rubrique)
                        <button wire:key="{{ $rubrique->ID }}" type="button" wire:click="getCategory('{{ $rubrique->rub_slug }}')" wire:model.live="category" class="rubriques {{ $category === $rubrique->rub_slug ? "rub__active" : "" }}">{!! $rubrique->rub_libelle !!}</button>
                    @endforeach
                </div>
            </div>
            <br/>

            <div class="row">
                <div class="posts__ctn">
                        @foreach ($articles as $article)
                            <div class="col-md-3">
                                <x-article.article wire:key="{{ $article->ID }}"
                                    :articleType="$article->post_type == 'post' ? 'article' : $article->post_type"
                                    :rubrique="$article::seoCategorieLink($article, true)"
                                    :rubriqueSlug="$article::seoCategorieLink($article)"
                                    :articleSlug="$article->post_name"
                                    :cover="$article->post_cover"
                                    {{-- :cover="'cover-1.png'" --}}
                                    :title="$article->post_title"
                                    :isExcerptShown="true"
                                    :excerpt="$article->post_excerpt"
                                />
                            </div>
                        @endforeach


                </div>
            </div>

            <div class="row" style="margin-top: 40px">
                <div class="col-md-12 txt-center">
                    {{-- <h2 class="sct__title txt-center">
                        Notre <strong>blog</strong>
                    </h2> --}}
                    @if($category != null)
                    <a class="btn-brand-sm br" href="{{ route('blog.rubriques.show', $category) }}" wire:navigate>
                        <span class="icon-go-arrow-2"></span>
                        Voir plus
                    </a>
                    @else
                    <a class="btn-brand-sm br" href="{{ route('blog.index') }}" wire:navigate>
                        <span class="icon-go-arrow-2"></span>
                        Consultez notre blog
                    </a>
                    @endif
                </div>
            </div>
        </div>
    </section>
    @endif


    <section wire:ignore class="partenaires">
        <div class="container">
            <div class="row">
                <div class="col-md-12 txt-center">
                    <h2 class="sct__title txt-center">
                        Nos <strong>partenaires</strong>
                    </h2>
                </div>
            </div>

            <div class="row partners__ctn">
                <div class="col-md-2">
                    <div class="partner__ctn">
                        <img src="{{ asset("imgs/sponsors/unicef.jpg") }}" alt="">
                    </div>
                </div>
                <div class="col-md-2">
                    <div class="partner__ctn">
                        <img src="{{ asset("imgs/sponsors/diakonie.jpg") }}" alt="">
                    </div>
                </div>
                <div class="col-md-2">
                    <div class="partner__ctn">
                        <img src="{{ asset("imgs/sponsors/onu-femmes.jpg") }}" alt="">
                    </div>
                </div>
                <div class="col-md-2">
                    <div class="partner__ctn">
                        <img src="{{ asset("imgs/sponsors/eu.jpg") }}" alt="">
                    </div>
                </div>
                {{-- <div class="col-md-2">
                    <div class="partner__ctn">
                        <img src="{{ asset("imgs/sponsors/mspp.jpg") }}" alt="">
                    </div>
                </div> --}}
                <div class="col-md-2">
                    <div class="partner__ctn">
                        <img src="{{ asset("imgs/sponsors/women-peace.jpg") }}" alt="">
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section class="join__us">
        <div class="container">
            <div class="row d-flex justify-content-center">
                <div class="col-md-6 txt-center">
                    <h3 class="sct__title">
                        <strong>
                            ORRAH, un bateau de sauvetage.
                        </strong>
                    </h3>
                </div>
            </div>

            <div class="row d-flex justify-content-center">
                <div class="col-md-12 txt-center">
                    <a class="btn-brand-sm br" href="#">
                        <span class="icon-go-arrow-2"></span>
                        Rejoignez-nous
                    </a>
                </div>
            </div>
        </div>
    </section>
</main>
{{-- @endpersist --}}

@assets
<link rel="stylesheet" type="text/css" href="{{ asset("css/client/home/home.css") }}" />
<link rel="stylesheet" type="text/css" href="{{ asset("css/slick/slick.css") }}" />
<link rel="stylesheet" type="text/css" href="{{ asset("css/slick/slick-theme.css") }}" />
@endassets


@push('js-slick-include')
<script data-navigate-once src="{{ asset("js/slick/slick.min.js") }}"></script>
@endpush
@push('js-slick')
{{-- <script src="{{ asset("js/slick/slick.min.js") }}"></script> --}}
{{-- <script wire:ignore data-navigate-once src="{{ asset("js/slick/slick.min.js") }}"></script> --}}

<script>
// document.addEventListener('livewire:navigated', () => {

    $("#slider").slick({
            autoplay: true,
            waitForAnimate:true,
            dots: true,
            infinite: false,
            speed: 900,
            cssEase: 'ease-out',
            slidesToShow: 1,
            slidesToScroll: 1,
            responsive: [

            {
                breakpoint: 480,
                settings: {
                    arrows: false,

                },
            },
        ],
        }
    )

    $("#latest__news").slick({
        dots: true,
        waitForAnimate:false,
        infinite: false,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        // adaptiveHeight: true,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 3,
                    infinite: true,
                    dots: true,
                },
            },
            {
                breakpoint: 767,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                    initialSlide: 2,
                    arrows: false,

                },
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    arrows: false,

                },
            },
        ],
    });

    $(".partners__ctn").slick({
        arrows: false,
        dots: false,
        waitForAnimate:false,
        infinite: false,
        speed: 500,
        slidesToShow: 6,
        slidesToScroll: 1,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 6,
                    slidesToScroll: 1,
                    infinite: false,
                    dots: false,
                },
            },
            {
                breakpoint: 767,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1,
                    // initialSlide: 2,
                    arrows: false,

                },
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    arrows: false,
                },
            },
        ],
    });
// });

</script>
@endpush

@push('js-rub-click')
<script>

    document.addEventListener('livewire:navigated', () => {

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

        // lazyLoadInstance.update();
        const rubriques = document.querySelectorAll(".rubriques");
        const blog_section = document.querySelectorAll(".blog")[0];

        rubriques.forEach(rubrique => {
            rubrique.addEventListener('click', (e) => {
                e.preventDefault();
                window.scrollTo({top: blog_section.offsetTop+20, behavior: "smooth"});
                // lazyLoadInstance.update();

                // Tryng to reinit the lazyload library
                // lazyLoadInstance.update();
                // $wire.$refresh()
            })
        });
    }, { once: true });



</script>
@endpush


@script
<script>
    // document.addEventListener('livewire:init', () => {
    //     Livewire.hook('morph.updated', ({ el, component }) => {
    //         lazyLoadInstance.update();
    //     });
    // });

    document.addEventListener('livewire:initialized', () => {
        Livewire.hook('morph.updated', ({ el, component }) => {
            lazyLoadInstance.update();
        });
    });
</script>
{{-- @endpush --}}
@endscript


