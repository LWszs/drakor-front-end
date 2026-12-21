
function DetailFilm(){
    return(
        <main class="min-h-dvh p-4 xsm:m-5 text-blue-text font-bold">
            <a href="javascript:history.back()" class="mb-6 inline-block link-hover">&#8592; Kembali</a>

            <section class="grid gap-8 md:grid-cols-[300px_1fr]">
                <img
                src="KDRAMA COVER/Hellbound 2.jpg"
                alt="Hellbound Season 2"
                class="list-img"/>

                <section>
                    <h2 class="mb-2 text-2xl">
                        Hellbound Season 2
                    </h2>

                    <p class="leading-8">
                        <strong class="data-drama">Genre :</strong>
                        <a href="fantasy.html" class="link-hover">Fantasy</a>,
                        <a href="horror.html" class="link-hover">Horror</a>
                        <br/>
                        <strong class="data-drama">Episode :</strong> 6
                        <br/>
                        <strong class="data-drama">Hangul :</strong> 지옥 시즌2
                        <br/>
                        <strong class="data-drama">Release :</strong>
                        <a href="2024.html" class="link-hover">2024</a>
                        <br/>
                        <strong class="data-drama">IMDb Rating :</strong>
                        <a href="https://www.imdb.com/title/tt12235718/?ref_=nv_sr_srsg_2_tt_8_nm_0_in_0_q_hellbound" 
                        class="link-hover">&#9733; 6.4/10</a>
                        <br/>
                        <strong class="data-drama">More :</strong>
                        <a href="https://asianwiki.com/Hellbound_2"
                        class="text-blue-600 link-hover">click here</a>
                    </p>

                    <h2 class="mb-2 mt-4 text-xl font-extrabold text-slate-900">Sinopsis</h2>
                    <p class="max-w-3xl leading-7 text-slate-600">
                        Hellhound 2 begins with the resurrection of Jung Jin-Su and Park Jung-Ja. Min Hey-Jin continues her fight against Saejinrihwe and The Arrowheads. The secret group Sodo appears that opposes Saejinrihwe. They are led by a mysterious man.
                    </p>
                </section>
            </section>
            
            <section class="mt-10">
                <h2 class="mb-4 text-2xl font-extrabold text-slate-900">Tonton Drama</h2>

                <section class="grid gap-5 md:grid-cols-[1fr_220px]">
                    <section>
                        <video
                            id="videoPlayer"
                            class="w-full rounded-xl bg-black shadow"
                            controls>
                            <source
                                src="KDRAMA TRAILER/Hellbound 2.mp4"
                                type="video/mp4"
                            />
                        </video>
                        <h3 id="judulVideo" class="mt-3">Trailer</h3>
                    </section>

                    <section>
                        <h3 class="mb-3">Daftar Episode</h3>               
                        <ol class="flex flex-col gap-2 max-h-167.5 overflow-y-auto">
                            <li>
                                <button
                                    type="button"
                                    onclick="gantiVideo(this, 'Trailer', 'KDRAMA TRAILER/Hellbound 2.mp4')"
                                    class="episode-click episode-button">
                                    Trailer
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    onclick="gantiVideo(this, 'Episode 1', 'KDRAMA TRAILER/Hellbound.mp4')"
                                    class="episode-unclick episode-button">
                                    Episode 1
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    onclick="gantiVideo(this, 'Episode 2', 'KDRAMA TRAILER/A Shop for Killers.mp4')"
                                    class="episode-unclick episode-button">
                                    Episode 2
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    onclick="gantiVideo(this, 'Episode 3', 'KDRAMA TRAILER/All of Us Are Dead.mp4')"
                                    class="episode-unclick episode-button">
                                    Episode 3
                                </button>
                            </li>
                        </ol>   
                    </section>  
                </section>
            </section>

            <section class="mt-10">
                <h2 class="text-2xl font-extrabold text-slate-900">Aktor & Aktris</h2>
                <p class="mt-1 mb-4 text-sm text-slate-500">
                    Klik foto atau nama untuk melihat profil pemeran.
                </p>

                <ul class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-5 gap-y-7">
                    <li class="list-aktris">
                        <a href="detail-imsungjae.html" class="nama-aktor">
                            <img src="ACTOR AND ACTRESS/Im Sung Jae.jpg" alt="Im Sung Jae" class="gambar-aktor"/>
                            <h3>Im Sung Jae</h3>
                            <p class="nama-karakter">Cheon Se Hyeong</p>
                        </a>
                    </li>

                    <li class="list-aktris">
                        <a href="detail-kimhyunjoo.html" class="nama-aktor">
                            <img src="ACTOR AND ACTRESS/Kim Hyun Joo.jpg" alt="Kim Hyun Joo" class="gambar-aktor"/>
                            <h3>Kim Hyun Joo</h3>
                            <p class="nama-karakter">Min Hey Jin</p>
                        </a>
                    </li>

                    <li class="list-aktris">
                        <a href="detail-hongeuijoon.html" class="nama-aktor">
                            <img src="ACTOR AND ACTRESS/Hong Eui Joon.jpg" alt="Hong Eui Joon" class="gambar-aktor"/>
                            <h3>Hong Eui Joon</h3>
                            <p class="nama-karakter">Kim Sung Jib</p>
                        </a>
                    </li>
                </ul>
            </section>
        </main>
    );
}

export default DetailFilm;