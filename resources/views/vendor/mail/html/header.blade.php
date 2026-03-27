@props(['url'])
<tr>
<td class="header">
<a href="https://orrah.org" style="display: inline-block;">
@if (trim($slot) === 'Laravel')
<img src="https://laravel.com/img/notification-logo.png" class="logo" alt="ORRAH">
{{-- <img src="https://laravel.com/img/notification-logo.png" class="logo" alt="ORRAH"> --}}
@else
{{ $slot }}
@endif
</a>
</td>
</tr>
