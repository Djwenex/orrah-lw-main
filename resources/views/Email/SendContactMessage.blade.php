<x-mail::message>
## Message de {{ $nom }}: {{ $courrier }}
### Objet: {{ $objet }}

{{-- The body of your message. --}}
{{ $message }}

{{-- <x-mail::button :url="''">
Button Text
</x-mail::button> --}}

<small>Mail envoyé depuis le site web: <strong><a href="https://orrah.org" target="_blank">https://orrah.org</a></strong></small>
{{-- <br/> --}}
{{-- {{ "Organisation de Rapprochement d'Aide Humanitaire - ORRAH" }} --}}
</x-mail::message>
