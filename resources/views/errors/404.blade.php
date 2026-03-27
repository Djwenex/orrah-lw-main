@extends('errors::minimal')
{{-- @extends('layouts.app', ['title' => 'La page que vous avez demandée n\'existe pas - Le Courrier de la Nation', 'robots' => 'noindex, nofollow']) --}}

@section('title', __('Not Found'))
@section('code', '404')
@section('message', __('Not Found'))
{{-- @section('content')
<main>Not found</main>
@endsection --}}
