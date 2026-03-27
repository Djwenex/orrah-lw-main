<main class="blog__page">
    <section wire:ignore id="slider" class="slides">
        <div class="slide__ctn">
            <div class="container">
                <div class="row">
                    <div class="col-lg-5 p-absolute">
                        <div class="hover__ctn">
                            <h2 style="margin-bottom: 0">Notre blog</h2>
                            <p>En savoir davantage sur nos activités</p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="banner__imgs">
                <a href="#">
                    <img class="vl" src={{ asset("imgs/banner/orrah-employees.jpg") }} alt="" />
                </a>
            </div>
        </div>
    </section>

    @if ($rubriques->count() > 0)
    @foreach ($rubriques as $rubrique)

    @if ($rubrique->getArticlesRelation->count() > 0)
    <section wire:ignore class="rubrique__sct {{ $loop->index === 0 ? " c-pt" : "" }}">
        <div class="container">
            <div class="row" style="margin-bottom: 13px">
                <div class="col-md-12 d-flex align-items-baseline justify-content-between">
                    <h2 class="latest__news__title" style="margin-top: 0">
                        {{ $rubrique->rub_libelle }}
                    </h2>
                    <a wire:navigate class="btn-brand-sm br visible-md visible-lg see__all__btn"
                       href="{{ route('blog.rubriques.show', $rubrique->rub_slug) }}">
                        Voir tout
                    </a>
                </div>
            </div>
            <div class="row latest__news__row">

                <div class="col-md-12 col__news" style="padding: 0">
                    <div class="posts__ctn">
                        {{-- @foreach ($rubrique->getArticlesRelation->take(12) as $article) --}}
                        @foreach ($rubrique->getArticlesRelation as $article)
                        <div class="col-md-3">
                            <x-article.article :articleType="$article->post_type == 'post' ? 'article' : $article->post_type"
                               :rubrique="$article::seoCategorieLink($article, true)"
                               :rubriqueSlug="$article::seoCategorieLink($article)" :articleSlug="$article->post_name"
                               :cover="$article->post_cover"
                               :title="$article->post_title" :isExcerptShown="true"
                               :excerpt="$article->post_excerpt" />
                        </div>
                        @break($loop->iteration >= 10)
                        @endforeach
                    </div>
                </div>
            </div>
        </div>
    </section>
    @endif
    @endforeach
    @else
    <section wire:ignore class="rubrique__sct c-pt">
        <div class="container">

            <div class="row latest__news__row">
                <div class="col-md-12">Pas encore d'articles publiés.</div>
            </div>
        </div>
    </section>
    @endif
</main>

@assets
<link rel="stylesheet" type="text/css" href="{{ asset("css/client/home/home.css") }}" />
<link rel="stylesheet" type="text/css" href="{{ asset("css/slick/slick.css") }}" />
<link rel="stylesheet" type="text/css" href="{{ asset("css/slick/slick-theme.css") }}" />
@endassets

@push('js-slick')
{{-- <script src="{{ asset(" js/slick/slick.min.js") }}"></script> --}}
{{-- <script wire:ignore data-navigate-once src="{{ asset(" js/slick/slick.min.js") }}"></script> --}}

<script>
    $(".posts__ctn").slick({
        dots: true,
        waitForAnimate:false,
        infinite: false,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        adaptiveHeight: true,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1,
                    infinite: true,
                    dots: true,
                },
            },
            {
                breakpoint: 767,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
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
</script>
@endpush
