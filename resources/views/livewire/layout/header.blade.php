<?php

use App\Livewire\Actions\Logout;
use Livewire\Volt\Component;

new class extends Component
{
    /**
     * Log the current user out of the application.
     */
    public function logout(Logout $logout): void
    {
        $logout();

        $this->redirect('/', navigate: true);
    }
}; ?>

<header id="navigation" class="navigation navbar navbar-default navbar-fixed-top sidebarNavigation sty-navigation"
   data-sidebarclass="navbar-inverse">
    <div class="navigation__topper">
        <div class="container">
            <div class="row">
                <div class="navigation__topper__ctn">
                    <div class="navigation__social__medias">
                        <h6 class="follow-txt">Suivez-nous</h6>
                        <ul>
                            <li class="">
                                <a class="" aria-label="Facebook" href="https://www.facebook.com/profile.php?id=61586272553386">
                                    <span class="icon-facebook-l"></span>
                                </a>
                            </li>
                            <li class="">
                                <a class="" aria-label="Twitter" href="https://x.com/OrrahOrg">
                                    <span class="icon-twitter-l"></span>
                                </a>
                            </li>
                            <li class="">
                                <a class="" aria-label="Instagram" href="https://www.instagram.com/orrahorg/">
                                    <span class="icon-instagram-l"></span>
                                </a>
                            </li>
                            <li class="">
                                <a class="" aria-label="YouTube" href="https://www.youtube.com/channel/UC9JRYP06bOWB_bCQrAZq4GA">
                                    <span class="icon-youtube-l"></span>
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div class="navigation__others">
                        <ul>
                            {{-- {/* <li class="">
                                <button id="search__btn" class="" aria-label="Facebook" href="#">
                                    <span class="icon-search"></span>
                                </button>
                            </li> */} --}}
                            <li class="">
                                <span class="icon-phone-call"></span>
                                <a class="" aria-label="Twitter" href="tel:+50947290959">+509 47 29 0959</a>/ 
                                <a class="" aria-label="Twitter" href="tel:+50929 43 0404">+509 29 43 0404</a>
                            </li>
                            <li class="">
                                <span class="icon-envelope"></span>
                                <a class="" aria-label="Instagram" href="mailto:orrahhumanitaire59@gmail.com">
                                    {{-- info@orrah.org --}}
                                    orrahhumanitaire59@gmail.com
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <div class="ctn__nav container">
        <div class="row">
            <div class="navbar-header">
                <button aria-label="Param&egrave;tre" id="btn_menu" class="navbar-toggle" type="button"
                   data-toggle="collapse" data-target=".navbar-collapse" aria-expanded="false">
                    <span class="icon-bar"></span>
                    <span class="icon-bar"></span>
                    <span class="icon-bar"></span>
                </button>

                <button aria-label="Menu de param&egrave;" disabled="true" class="btn navigation__btn btn__config">
                    <span class="icon-settings"></span>
                </button>
                {{-- <button aria-label="Bouton de recherche" class="btn navigation__btn mr btn__search">
                    <span class="icon-search"></span>
                </button> --}}

                <a wire:navigate id="for_logo" class="navbar-brand pull-left" href="{{ route("accueil") }}">
                    <div class="backside"></div>
                    <img class="vl" id="the_logo" src={{ asset("imgs/logo/orrah-logo.png") }} alt="ORRAH" />
                    <h4 id="logo__name">Organisation de Rapprochement d'A i d e Humanitaire</h4>
                </a>
            </div>
            <div class="navbar-collapse collapse" data-hover="dropdown">
                <ul class="navbar-nav nav navbar-left">
                    <li>
                        <a class="{{ request()->routeIs('accueil') ? "__active" : "" }}" href="{{ route("accueil") }}" wire:navigate>
                            Accueil
                        </a>
                    </li>
                    <li>
                        <a class="dropdown discover {{ request()->routeIs('discover.*') ? "__inner" : "" }}" data-toggle="dropdown" data-hover="dropdown" href="#" aria-expanded="false">Découvrir ORRAH <span class="caret_c"></span></a>
                        <ul role="menu" class="dropdown-menu dropdown-menu-left sous_menu">
                            <li><a href="{{ route("discover.about-us") }}" wire:navigate>Qui sommes-nous?</a></li>
                            <li><a href="{{ route("discover.about-us") }}" wire:navigate>Statuts ORRAH</a></li>
                            <li><a href="https://orrah.org/blog">Publications</a></li>
                        </ul>
                    </li>

                    <li>
                        <a href="https://www.paypal.com/paypalme/orrahIT?v=1&utm_source=unp&utm_medium=email&utm_campaign=RT000481&utm_unptid=776ea9f8-1ca6-11ef-aae1-40a6b79fe6a5&ppid=RT000481&cnac=CA&rsta=fr_CA%28fr-CA%29&cust=JQP5RF3QMSZNJ&unptid=776ea9f8-1ca6-11ef-aae1-40a6b79fe6a5&calc=f662031c19a35&unp_tpcid=ppme-social-business-profile-created&page=main%3Aemail%3ART000481&pgrp=main%3Aemail&e=cl&mchn=em&s=ci&mail=sys&appVersion=1.254.0&tenant_name=PAYPAL&xt=145585%2C104038%2C127632&link_ref=paypalme_orrahit">Agir avec ORRAH</a>
                    </li>
                    <li>
                        <a class="{{ request()->routeIs('blog.*') ? "__active" : "" }}" href="{{ route("blog.index") }}" wire:navigate>Blog</a>
                    </li>
                    <li>
                        <a class="{{ request()->routeIs('contact') ? "__active" : "" }}" href="{{ route("contact") }}" wire:navigate>Contact</a>
                    </li>
                </ul>

                <ul class="navbar-nav nav navbar-right">
                    <li>
                        <a class="donation__link" href="https://www.paypal.com/paypalme/orrahIT?v=1&utm_source=unp&utm_medium=email&utm_campaign=RT000481&utm_unptid=776ea9f8-1ca6-11ef-aae1-40a6b79fe6a5&ppid=RT000481&cnac=CA&rsta=fr_CA%28fr-CA%29&cust=JQP5RF3QMSZNJ&unptid=776ea9f8-1ca6-11ef-aae1-40a6b79fe6a5&calc=f662031c19a35&unp_tpcid=ppme-social-business-profile-created&page=main%3Aemail%3ART000481&pgrp=main%3Aemail&e=cl&mchn=em&s=ci&mail=sys&appVersion=1.254.0&tenant_name=PAYPAL&xt=145585%2C104038%2C127632&link_ref=paypalme_orrahit">
                            Faire un don
                        </a>
                    </li>
                </ul>

            </div>
        </div>
    </div>
</header>

@assets
{{-- <script src="https://cdn.jsdelivr.net/npm/pikaday/pikaday.js" defer></script> --}}
{{--
<link rel="stylesheet" type="text/css" href="https://cdn.jsdelivr.net/npm/pikaday/css/pikaday.css"> --}}
<link rel="stylesheet" type="text/css" href="{{ asset("css/client/header/header.css") }}">
@endassets

{{-- @script
<script>
alert("Ok");
let menus = document.querySelectorAll(".dropdown");

    const handleShowSubMenu = (e) => {
        e.preventDefault();
        const parent = e.currentTarget.parentNode;
        if (!parent.classList.contains("open")) {

            parent.classList.add("open");
        }
    }
    Array.prototype.forEach.call(document.querySelectorAll('li > a.dropdown'), function (el) {
        el.addEventListener('click', function (event) {
            event.preventDefault();
            const parent = el.parentNode;
            parent.classList.toggle('open');
        });
    });

</script>
@endscript --}}
