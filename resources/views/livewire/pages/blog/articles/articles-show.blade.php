<main class="blog__page article__page">
    <section wire:ignore id="slider" class="slides">
        <div class="slide__ctn">
            <div class="container">
                <div class="row">
                    {{-- <div class="col-lg-6 p-absolute">
                        <div class="hover__ctn">
                            <h2 style="margin-bottom: 0">{{ $article->post_title }}</h2>
                            <p>{{ $article->excerpt }}</p>
                        </div>
                    </div> --}}
                </div>
            </div>

            <div class="banner__imgs">
                @if ($article->post_cover)
                    @if (file_exists(public_path("storage/couvertures/$article->post_cover")))
                    <img class="vl" src="{{ asset("imgs/placeholder/placeholder.jpg") }}" data-src="{{ asset("storage/couvertures/$article->post_cover") }}" alt="{!! $article->post_title !!}">
                    @else
                    <img class="vl" src="{{ asset("imgs/placeholder.jpg") }}" data-src="{{ asset("imgs/no-image-3.jpg") }}"
                    alt="{!! $article->post_title !!}">
                    @endif
                @else
                {{-- <div class="r_article_img__ctn"> --}}
                <img class="vl" src="{{ asset("imgs/placeholder.jpg") }}" data-src="{{ asset("imgs/no-image-3.jpg") }}"
                       alt="{!! $article->post_title !!}">
                {{-- </div> --}}
                @endif
            </div>
        </div>
    </section>

    <section class="article__section c-pt">
        <div class="container">
            <div class="row">
                <div class="col-md-9">
                    <div class="article__title__ctn d-flex flex-column">
                        <h1 style="margin-bottom: 0">{{ $article->post_title }}</h1>
                        <p>{{ $article->post_excerpt }}</p>

                        @if($article->getAuthorRelation)
                        <small class="article_intro__author"><span>Par </span><a href="#">{!! $article->getAuthorRelation->name !!}</a></small>

                        <time itemprop="datePublished" datetime="{{ date('Y-m-d', strtotime($article->post_date)) }}" class="article_intro__date">Publi&eacute; @if(date('Y-m-d', strtotime($article->post_date)) == date('Y-m-d', strtotime(now()->subDays(1)))) {{ "hier, à ".date('h:i A', strtotime($article->post_date)) }} @elseif($article->post_date > now()->subDays(2)) {{ $article->post_date->diffForHumans() }} @else {{ "".$article->post_date->translatedFormat('l jS F Y').", à ".date('h:i A', strtotime($article->post_date)) }} @endif</time>
                        @endif
                    </div>
                </div>
            </div>

            <div class="row">
                <div class="col-md-9">
                    <div class="article__body">
                        {!! $article->post_content !!}
                    </div>
                </div>

                <div class="col-md-3">
                </div>
            </div>
        </div>
    </section>


</main>

@assets
<link rel="stylesheet" type="text/css" href="{{ asset("css/client/home/home.css") }}" />
<link rel="stylesheet" type="text/css" href="{{ asset("css/slick/slick.css") }}" />
<link rel="stylesheet" type="text/css" href="{{ asset("css/slick/slick-theme.css") }}" />
@endassets
