<footer class="footer">
    <div class="container">
        <div class="row ctn__footer">
            <div class="abt__col_ctn col-md-5 col-sm-6">
                <div class="footer__copyright">
                    <span class="footer__span bg-gr">
                        &copy; <strong>2024</strong> &bull; ORRAH - Tous droits réservés
                    </span>
                    <br />
                    <span>Developed by <a target="_blank" href="">D&S TECH SYSTEM</a></span>
                </div>
            </div>
            <div class="rub__col_ctn col-md-7 col-sm-6 m-l">
                <ul class="footer__list_link">
                    <li>
                        <a href="https://orrah.org/decouvrir-orrah/qui-sommes-nous">Découvrir ORRAH</a>
                        {{-- <ul class="">
                            <li>
                                <a href="{{ route("discover.about-us") }}" wire:navigate>Qui sommes-nous?</a>
                            </li>
                        </ul> --}}
                    </li>
                    <li>
                        <a href="https://www.paypal.com/paypalme/orrahIT?v=1&utm_source=unp&utm_medium=email&utm_campaign=RT000481&utm_unptid=776ea9f8-1ca6-11ef-aae1-40a6b79fe6a5&ppid=RT000481&cnac=CA&rsta=fr_CA%28fr-CA%29&cust=JQP5RF3QMSZNJ&unptid=776ea9f8-1ca6-11ef-aae1-40a6b79fe6a5&calc=f662031c19a35&unp_tpcid=ppme-social-business-profile-created&page=main%3Aemail%3ART000481&pgrp=main%3Aemail&e=cl&mchn=em&s=ci&mail=sys&appVersion=1.254.0&tenant_name=PAYPAL&xt=145585%2C104038%2C127632&link_ref=paypalme_orrahit">Donation</a>
                    </li>
                    <li>
                        <a href="{{ route("blog.index") }}" wire:navigate>Blog</a>
                    </li>
                    <li>
                        <a href="{{ route("contact") }}" wire:navigate>Contact</a>
                    </li>
                    <li>
                        <a href="#">Confidentialité</a>
                    </li>
                </ul>
            </div>
        </div>
    </div>
</footer>

@assets
<link rel="stylesheet" type="text/css" href="{{ asset("css/client/footer/footer.css") }}">
@endassets
