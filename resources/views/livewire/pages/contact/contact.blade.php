<main class="contact" id="contact">
    <section wire:ignore id="slider" class="slides">
        <div class="slide__ctn">
            <div class="container">
                <div class="row">
                    <div class="col-lg-8 p-absolute">
                        <div class="hover__ctn">
                            {{-- <h2 class="slide__title">
                                Rejoignez-nous
                            </h2> --}}
                            {{-- <a class="slide__cta" href="#">
                                Faire un don
                            </a> --}}
                        </div>
                    </div>
                </div>
            </div>

            <div class="banner__imgs">
                <a href="#">
                    <img class="" src={{ asset("imgs/banner/orrah-employees.jpg") }} alt="" />
                </a>
            </div>
        </div>
    </section>

    <section class="contact__section">
        <div class="container">

            <div class="row">
                <div class="col-md-7">
                    <section class="contact__form">
                        <div class="row">
                            <div class="col-md-12">
                                <h2 style="margin-bottom: 0">Nous contacter</h2>
                            </div>
                            <div class="col-md-12">
                                <p>Les champs notés d'un astérisque (*) sont obligatoires.</p>
                            </div>
                        </div>

                        {{-- <h4>Merci de bien remplir ce formulaire pour nous contacter.</h4> --}}

                            <form wire:submit="sendMessage">
                                {{-- @method("POST") --}}
                                {{-- @csrf --}}

                                <div class="form-row d-flex">
                                    <div class="col-md-6 col-sm-12 col-xs-12 p-0 pe-5px-forced">
                                        <div class="form-group">
                                            <label for="nom">
                                                Nom
                                                <span class="__ast">
                                                    *
                                                </span>
                                            </label>
                                            <input
                                                required
                                                wire:model="nom"
                                                class="input-brand-sm form-control br-xs @error('nom') input-error @enderror"
                                                type="text"
                                                name="nom"
                                                id="nom"
                                                placeholder=
                                                    "Nom"

                                                {{-- value={
                                                    data.vic_famille_autres
                                                } --}}
                                                {{-- onChange={(e) =>
                                                    setData(
                                                        "vic_famille_autres",
                                                        e
                                                            .currentTarget
                                                            .value
                                                    )
                                                } --}}
                                            />
                                            {{-- {errors.vic_famille_autres && (
                                                <span class="error-msg">
                                                    {
                                                        errors.vic_famille_autres
                                                    }
                                                </span>
                                            )} --}}
                                            @error('nom')
                                                <span class="error">{{ $message }}</span>
                                            @enderror
                                        </div>
                                    </div>
                                    <div class="col-md-6 col-sm-12 col-xs-12 p-0 pe-5px-forced">
                                        <div class="form-group">
                                            <label for="courrier">
                                                Mail
                                                <span class="__ast">
                                                    *
                                                </span>
                                            </label>
                                            <input
                                                required
                                                wire:model="courrier"
                                                class="input-brand-sm form-control br-xs @error('courrier') input-error @enderror"
                                                type="text"
                                                name="courrier"
                                                id="courrier"
                                                placeholder=
                                                    "Courrier"

                                                {{-- value={
                                                    data.vic_famille_autres
                                                } --}}
                                                {{-- onChange={(e) =>
                                                    setData(
                                                        "vic_famille_autres",
                                                        e
                                                            .currentTarget
                                                            .value
                                                    )
                                                } --}}
                                            />
                                            {{-- {errors.vic_famille_autres && (
                                                <span class="error-msg">
                                                    {
                                                        errors.vic_famille_autres
                                                    }
                                                </span>
                                            )} --}}
                                            @error('courrier')
                                                <span class="error">{{ $message }}</span>
                                            @enderror
                                        </div>
                                    </div>
                                </div>
                                <div class="form-row d-flex">
                                    <div class="col-md-12 col-sm-12 col-xs-12 p-0 pe-5px-forced">
                                        <div class="form-group">
                                            <label for="objet">
                                                Objet
                                                {{-- <span class="__ast">
                                                    *
                                                </span> --}}
                                            </label>
                                            <input
                                                wire:model="objet"
                                                class="input-brand-sm form-control br-xs @error('objet') input-error @enderror"
                                                type="text"
                                                name="objet"
                                                id="objet"
                                                placeholder=
                                                    "Objet de votre message"

                                                {{-- value={
                                                    data.vic_famille_autres
                                                } --}}
                                                {{-- onChange={(e) =>
                                                    setData(
                                                        "vic_famille_autres",
                                                        e
                                                            .currentTarget
                                                            .value
                                                    )
                                                } --}}
                                            />
                                            {{-- {errors.vic_famille_autres && (
                                                <span class="error-msg">
                                                    {
                                                        errors.vic_famille_autres
                                                    }
                                                </span>
                                            )} --}}
                                            @error('objet')
                                                <span class="error">{{ $message }}</span>
                                            @enderror
                                        </div>
                                    </div>
                                </div>
                                <div class="form-row d-flex">
                                    <div class="col-md-12 col-sm-12 col-xs-12 p-0 pe-5px-forced">
                                        <div class="form-group">
                                            <label for="message">
                                                Message
                                                <span class="__ast">
                                                    *
                                                </span>
                                            </label>
                                            <textarea
                                                required
                                                wire:model="message"
                                                class="input-brand-sm form-control br-xs @error('message') input-error @enderror"
                                                type="text"
                                                name="message"
                                                id="message"
                                                placeholder=
                                                    "Votre message"

                                                {{-- value={
                                                    data.vic_famille_autres
                                                } --}}
                                                {{-- onChange={(e) =>
                                                    setData(
                                                        "vic_famille_autres",
                                                        e
                                                            .currentTarget
                                                            .value
                                                    )
                                                } --}}
                                            ></textarea>
                                            {{-- {errors.vic_famille_autres && (
                                                <span class="error-msg">
                                                    {
                                                        errors.vic_famille_autres
                                                    }
                                                </span>
                                            )} --}}

                                            @error('message')
                                                <span class="error">{{ $message }}</span>
                                            @enderror
                                        </div>
                                    </div>

                                </div>
                                {{-- <div class="row"> --}}
                                    <div class="col-md-6">
                                        <button wire:loading.attr="disabled" wire:dirty.class="__activating" class="btn-brand-sm br" type="submit">
                                            Envoyer message
                                        </button>
                                        {{-- wire:dirty.class="__activating"  --}}
                                        {{-- <div wire:dirty>Unsaved...</div> --}}
                                    </div>
                                {{-- </div> --}}
                            </form>

                    </section>
                </div>
                <div class="col-md-5">
                    <section class="contact__coordonnees">
                        <div class="row">
                            <div class="col-md-12">
                                <h2 style="margin-bottom: 0">Nos coordonnées</h2>
                            </div>
                            <div class="col-md-12">
                                <ul class="coord__ul">
                                    <li class="">
                                        <span class="icon-phone-call"></span>
                                        <span class="" aria-label="Twitter" href="tel:+50938315395">
                                            Rue Acalor, Fragneauvil 10, Delmas 75 (Siège social), <br/> Angle Cassagnol 10 & 20, Delmas 75 (Logistique)
                       </span>
                                    </li>
                                    <li class="">
                                        <span class="icon-phone-call"></span>
                                        <a class="" aria-label="Twitter" href="tel:+50947290959">+509 47 29 0959</a>   
                                        <a class="" aria-label="Twitter" href="tel:+50929 43 0404">/  +509 29 43 0404</a>
                            </li>
                                    </li>
                                    <li class="">
                                        <span class="icon-envelope"></span>
                                        <a class="" aria-label="Instagram" href="mailto:orrahhumanitaire59@gmail.com">
                                            {{-- info@orrah.org --}}
                                            orrahhumanitaire59@gmail.com
                                        </a>
                                    </li>
                                </ul>
                                {{-- <p>Les champs marques d'un asterisque (*) sont obligatoires.</p> --}}
                            </div>
                        </div>
                    </section>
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
