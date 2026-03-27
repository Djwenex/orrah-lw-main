{{-- <div>{{ $paginator->currentPage() }}</div> --}}

@if ($paginator->hasPages())
{{-- @php(isset($this->numberOfPaginatorsRendered[$paginator->getPageName()]) ? $this->numberOfPaginatorsRendered[$paginator->getPageName()]++ : $this->numberOfPaginatorsRendered[$paginator->getPageName()] = 1) --}}
    <nav>
        <ul class="pagination_custom">
            {{-- Previous Page Link --}}
            @if ($paginator->onFirstPage())
                <li class="page-item disabled" aria-disabled="true" aria-label="@lang('pagination.previous')">
                    <span class="page-link btn-brand-sm br" aria-hidden="true"><span class="icon-prev-arrow"></span></span>
                    {{-- <span class="page-link btn-brand btn-outlined br" aria-hidden="true"><span class="icon-go-arrow-2 prev"></span></span> --}}
                </li>
            @else
                <li class="page-item">
                    <button type="button" class="page-link btn-brand-sm br" href="{{ $paginator->previousPageUrl() }}" dusk="previousPage{{ $paginator->getPageName() == 'page' ? '' : '.' . $paginator->getPageName() }}" wire:loading.attr="disabled" wire:click.prevent="previousPage('{{ $paginator->getPageName() }}')" wire:loading.attr="disabled" rel="prev" aria-label="@lang('pagination.previous')"><span class="icon-prev-arrow"></span></button>
                </li>
            @endif

            {{-- Pagination Elements --}}
            @foreach ($elements as $element)
                {{-- "Three Dots" Separator --}}
                @if (is_string($element))
                    <li class="page-item p_item_custom disabled @if($loop->last)last__item @endif" aria-disabled="true"><span class="page-link dots">{{ $element }}</span></li>
                @endif

                {{-- Array Of Links --}}
                @if (is_array($element))
                    @foreach ($element as $page => $url)
                        @if ($page == $paginator->currentPage())
                            <li class="page-item p_item_custom active @if($loop->last)last__item @endif" aria-current="page"><span class="page-link">{{ $page }}</span></li>
                        @else
                            <li class="page-item p_item_custom @if($loop->last)last__item @endif"><button class="page-link" href="{{ $url }}" wire:click.prevent="gotoPage({{ $page }}, '{{ $paginator->getPageName() }}')">{{ $page }}</button></li>
                        @endif
                    @endforeach
                @endif
            @endforeach

            {{-- Next Page Link --}}
            @if ($paginator->hasMorePages())
                <li class="page-item">
                    <button type="button" dusk="nextPage{{ $paginator->getPageName() == 'page' ? '' : '.' . $paginator->getPageName() }}" class="page-link btn-brand-sm br" href="{{ $paginator->nextPageUrl() }}" wire:click.prevent="nextPage('{{ $paginator->getPageName() }}')" wire:loading.attr="disabled" rel="next" aria-label="@lang('pagination.next')">
                    {{-- <span class="icon-go-arrow-2"></span>  --}}
                    <span class="btn__txt">Suivant</span>
                    </button>
                </li>
            @else
                <li class="page-item disabled" aria-disabled="true" aria-label="@lang('pagination.next')">
                    <span class="page-link btn-brand-sm br" aria-hidden="true">
                    {{-- <span class="icon-go-arrow-2"></span>  --}}
                    <span class="btn__txt">Suivant</span>
                    </span>
                </li>
            @endif
        </ul>
    </nav>
@endif

{{-- {{ dd($paginator) }} --}}
