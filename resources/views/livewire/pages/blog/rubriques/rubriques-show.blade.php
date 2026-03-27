{{-- @php
    dd($articles)
@endphp --}}
<main class="blog__page">
    <section id="slider" class="slides">
        <div class="slide__ctn">
            <div class="container">
                <div class="row">
                    <div class="col-lg-5 p-absolute">
                        <div class="hover__ctn">
                            <h2 style="margin-bottom: 0">{{ $rubrique->rub_libelle }}</h2>
                            {{-- <p>En savoir davantages sur nos activites</p> --}}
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

    <section id="rubrique" class="rubrique c-pt">
        <div class="container">
            <div class="row">
                <div class="col-md-12">
                    {{-- Pagination here --}}
                    {{-- {{ $articles->links() }} --}}

                    {{ $articles->links('vendor.livewire.pagination.custom') }}



                </div>
            </div>
            <div class="row">
                <div class="col-md-9 d-flex flex-column" style="padding: 0">
                    {{-- <div class="row"> --}}
                        {{-- <div class="col-md-12">
                            <h2 class="sct__title">
                                Notre <strong>blog</strong>
                            </h2>
                        </div> --}}
                    {{-- </div> --}}

                    {{-- <div class="row"> --}}
                        @if ($articles->count() > 0)
                        <div class="posts__ctn">
                            @foreach ($articles as $article)
                            <div class="col-md-4">
                                <x-article.article wire:key="{{ $article->ID }}" :articleType="'article'"
                                   :rubrique="$article::seoCategorieLink($article, true)"
                                   :rubriqueSlug="$article::seoCategorieLink($article)"
                                   :articleSlug="$article->post_name"
                                   :cover="$article->post_cover"
                                   :title="$article->post_title"
                                   :isExcerptShown="true"
                                   :excerpt="$article->post_excerpt" />
                            </div>
                            @endforeach
                        </div>
                        @else
                        <div class="col-md-12">
                            <p>Pas encore d'articles publiés</p>
                        </div>
                        @endif
                    {{-- </div> --}}
                </div>
                {{-- <div class="col-md-3">Aside</div> --}}
            </div>
            <div class="row">
                <div class="col-md-12">
                    {{-- Pagination here --}}
                    {{-- {{ $articles->links() }} --}}

                    {{ $articles->onEachSide(3)->links('vendor.livewire.pagination.custom', ['scrollTo' => '#rubrique']) }}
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





@script
<script>
    document.addEventListener('livewire:init', () => {
        Livewire.hook('morph.updated', ({ el, component }) => {
            lazyLoadInstance.update();
        });
    });

    document.addEventListener('livewire:initialized', () => {
        Livewire.hook('morph.updated', ({ el, component }) => {
            lazyLoadInstance.update();
        });
    });
</script>
{{-- @endpush --}}
@endscript
