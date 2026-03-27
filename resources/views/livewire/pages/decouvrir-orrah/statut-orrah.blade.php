<main class="about__page">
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
                <a href="#">
                    <img class="" src={{ asset("imgs/banner/orrah-employees.jpg") }} alt="" />
                </a>
            </div>
        </div>
    </section>

    <section class="article__section c-pt">
        <div class="container">
            <div class="row">
                <div class="col-md-9">
                    <div class="title__page__ctn d-flex flex-column">
                        <h1 style="margin-top: 0">Qui sommes-</h1>
                        {{-- <h1 style="margin-bottom: 0">{{ $article->post_title }}</h1> --}}
                        {{-- <p>{{ $article->post_excerpt }}</p> --}}
                        <p>
                        L’Organisation de Rapprochement Aide Humanitaire (ORRAH) est une association haïtienne de caractère privé et d’intérêt général, à but non lucratif, apolitique, et non confessionnelle. Elle a été fondée en 2006 par des étudiants, avec pour objectif de <strong>promouvoir et défendre les droits humains</strong>, en particulier ceux des <strong>, Haïtiens réfugiés, des victimes de violences et de catastrophes naturelles sur le sol haïtien et au niveau international.</strong>.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <section class="article__section">
        <div class="container">
            <div class="row">
                <div class="col-md-9">
                    {{-- <h1 style="margin-top: 0">Qui sommes-nous?</h1> --}}
                    {{-- <h1 style="margin-bottom: 0">{{ $article->post_title }}</h1> --}}
                    {{-- <p>{{ $article->post_excerpt }}</p> --}}
                    <p style="margin-bottom: 25px">Depuis sa création, l’ORRAH s’inscrit dans une démarche de développement et de solidarité en Haïti. Elle est impliquée activement dans ses actions pour l’atteinte de 5 des 17 objectifs du programme de développement durable des Nations Unies, à l’horizon 2030. L’ORRAH s’efforce de contribuer à une société haïtienne moins pauvre, plus sûre et solidaire, dans laquelle chaque citoyen (en particulier les filles et les femmes) peut jouir de ses droits, bénéficier de conditions de vie saines et d’un environnement favorable nécessaires à son épanouissement.</p>
                </div>
            </div>
        </div>
    </section>
    <section class="" style="border-top: 1px solid #333">
        <div class="container">
            <div class="row">
                <div class="col-md-9">
                    {{-- <h1 style="margin-top: 0">Qui sommes-nous?</h1> --}}
                    {{-- <h1 style="margin-bottom: 0">{{ $article->post_title }}</h1> --}}
                    {{-- <p>{{ $article->post_excerpt }}</p> --}}
                    <p style="margin-top: 25px; margin-bottom: 25px">Les valeurs de l’ORRAH reposent sur le respect de la dignité de chacune et chacun, sans discrimination, le refus d’accepter la pauvreté, la précarité et l’exclusion comme une fatalité, la conception d’une solidarité partenaire, opposée à l’assistanat. Nous défendons les principes d’humanité, de neutralité, d’impartialité de non-discrimination, d’indépendance. Nous mettons également un point d’honneur à faire preuve de PROFESSIONNALISME et de TRANSPARENCE dans nos actions.
                </div>
            </div>
        </div>
    </section>
    <section class="" style="background:#ecf9f3; border-top: 1px solid #333">
        <div class="container">
            <div class="row">
                <div class="col-md-9">
                    {{-- <h1 style="margin-top: 0">Qui sommes-nous?</h1> --}}
                    {{-- <h1 style="margin-bottom: 0">{{ $article->post_title }}</h1> --}}
                    {{-- <p>{{ $article->post_excerpt }}</p> --}}
                    <p style="margin-top: 25px; margin-bottom: 25px">Nous donnons de l’importance aux solidarités et à la collectivisation des problèmes et des réponses. Nous misons sur le potentiel des individus, groupes et communautés pour prendre en main leurs difficultés et chercher des solutions : il s’agit pour l’ORRAH de développer l’autonomie et le pouvoir d’agir des personnes et communautés, contre la dépendance dans laquelle elles se trouvent. Nous intervenons dans cinq grands domaines  :</p>
                    <ol style="margin-bottom: 30px">
                        <li>Aide humanitaire</li>
                        <li>éducation de qualité</li>
                        <li>Bonne santé et Bien-Être</li>
                        <li>égalité de genres</li>
                        <li>Paix, Justice et Institutions Efficaces</li>
                    </ol>

                    <p style="margin-top: 25px; margin-bottom: 25px">Pour cela, nous travaillons à développer des partenariats avec des institutions et organisations locales, nationales et internationales, susceptibles d'apporter des compétences et des outils à la réponse nationale contre l'ineffectivité de l'accès aux droits et contre la violence. Notre approche des problèmes est globale ; nous essayons d'apporter une réponse la plus complète possible, qui intégre plusieurs problématiques.</p>
                    <p style="margin-top: 25px; margin-bottom: 25px">ORRAH s’appuie sur le savoir-faire et les compétences des personnes physiques et morales sensibles aux besoins des réfugiés et migrants haïtiens à travers le monde. L’expertise de l’association couvre 5 secteurs:</p>
                    
                    <ul style="margin-bottom: 30px">
                           <strong>
                                <li>Aide humanitaire</li>
                                <li>Education de qualité</li>
                                <li>Bonne santé et Bien-Être</li>
                                <li>Egalité entre les Sexes</li>
                                <li>Paix, Justice et Institutions Efficaces</li>
                       </strong>
                    </ul>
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

