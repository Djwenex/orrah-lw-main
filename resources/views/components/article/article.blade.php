@props([
'categories',
'rubrique',
'rubriqueSlug',
'articleType' => 'article',
'articleSlug',
'cover',
'title',
'date',
'excerpt',
'isExcerptShown' => false
])

<div class="post__item" {{ $attributes->merge() }}>
    <a href="{{ route('blog.rubriques.show', $rubriqueSlug) }}" class="post__item__category" wire:navigate>
        {{ $rubrique}}
    </a>
    <div class="cover__ctn">
        <a href="{{ route('blog.articles.show', [$rubriqueSlug, $articleType, $articleSlug]) }}" wire:navigate>
            {{-- <img class="" src={{ asset("storage/couvertures/$cover") }} alt="{{ $title }}" /> --}}
            @if (file_exists(public_path("storage/couvertures/$cover")))
                <img class="vl" src="{{ asset("imgs/placeholder/placeholder.jpg") }}" data-src="{{ asset("storage/couvertures/$cover") }}" alt="{!! $title !!}"/>
            @else
                <img class="vl" src="{{ asset("imgs/placeholder/placeholder.jpg") }}" data-src="{{ asset("imgs/no-image-3.jpg") }}" alt="{!! $title !!}"/>
            @endif
        </a>
    </div>
    <div class="txts__ctn">
        <h4 class="post__title">
            <a href="{{ route('blog.articles.show', [$rubriqueSlug, $articleType, $articleSlug]) }}" wire:navigate>
                {!! Str::limit($title, 120, '...') !!}
            </a>
        </h4>
        @if($isExcerptShown)
        <p>
            <a href="{{ route('blog.articles.show', [$rubriqueSlug, $articleType, $articleSlug]) }}" wire:navigate>
                {!! Str::limit($excerpt, 140, '...') !!}
            </a>
        </p>

        @endif

        {{-- <small>
            Publié le 5 février
            2024, à 03:34 PM • Annie
            Francois • 2 min de
            lecture
        </small> --}}
    </div>
</div>

