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
                    <img class="" src={{ asset("storage/couvertures/cover-2.jpg") }} alt="" />
                </a>
            </div>
        </div>
    </section>

    <section class="article__section c-pt">
        <div class="container">
            <div class="row">
                <div class="col-md-9">
                    <div class="title__page__ctn d-flex flex-column">
                    <h1 style="margin-top: 0">Qui sommes-nous?</h1>
                        {{-- <h1 style="margin-bottom: 0">{{ $article->post_title }}</h1> --}}
                        {{-- <p>{{ $article->post_excerpt }}</p> --}}
                        <p>L’Organisation de Rapprochement Aide Humanitaire (ORRAH) est une association haïtienne de caractère privé et d’intérêt général, à but non lucratif, apolitique, et non confessionnelle. Elle a été fondée en 2006 par des étudiants, avec pour objectif de <strong>promouvoir et défendre les droits humains</strong>, en particulier ceux des <strong>Haïtiens réfugiés, des victimes de violences et de catastrophes naturelles sur le sol haïtien et au niveau international</strong>. </p>
                    </div>
                </div>
            </div>
        </div>
    </section>
</main>
