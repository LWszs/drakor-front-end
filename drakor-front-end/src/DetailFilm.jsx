import { Link, useNavigate, useParams } from "react-router";
import {FaChevronLeft , FaStar , FaPlay , FaBookmark , FaRegBookmark} from "react-icons/fa";
import {LuBookOpen , LuExternalLink} from "react-icons/lu"
import {MdPlaylistPlay} from "react-icons/md"
import { useRef, useState } from "react";

function DetailFilm(){

    /* Navigate */
    const navigate = useNavigate();

    /* Params */
    const {judul} = useParams();

    /* List*/
    const dramas = [
        {
            slug: "a-shop-for-killers",
            judul: "A Shop for Killers",
            hangul: "킬러들의 쇼핑몰",
            genre: ["Action", "Thriller"],
            jumlahEpisode: 8,
            tahunRilis: 2024,
            ratingIMDb: 7.8,
            linkIMDb: "https://www.imdb.com/title/tt26450613/?ref_=nv_sr_srsg_0_tt_8_nm_0_in_0_q_a%20shop",
            linkAsianWiki: "https://asianwiki.com/A_Shop_for_Killers",
            cover: "/KDRAMACOVER/AShopForKillers.webp",
            sinopsis: "When Jeong Ji-An was little, her mother was murdered by her father and her father took his own life on the day of her grandmother's funeral. Jung Ji-An was suddenly left all alone. Her uncle, Jeong Jin-Man, took her in and they lived together. While raising Jeong Ji-An, Jeong Jin-Man ran a mysterious shopping mall. Jeong Ji-An eventually enrolled in a university and left her uncle's home. She began to live by herself. One day, Jeong Ji-An hears that her uncle has suddenly passed away. She goes back to her uncle's home, where she lived with him. She becomes to know about the real identity of the shopping mall that Jeong Jin-Man ran.",
            episodes: [
                { label: "Trailer", video: "/KDRAMATRAILER/AShopForKillers.mp4", thumbnail: "/KDRAMATHUMBNAIL/AShopForKillers.webp" },
                { label: "Episode 1", video: "/KDRAMATRAILER/AShopForKillers2.mp4", thumbnail: "/KDRAMATHUMBNAIL/AShopForKillers2.webp" },
                { label: "Episode 2", video: "/KDRAMATRAILER/Hellbound.mp4", thumbnail: "/KDRAMATHUMBNAIL/Hellbound.webp" },
                { label: "Episode 3", video: "/KDRAMATRAILER/Hellbound2.mp4", thumbnail: "/KDRAMATHUMBNAIL/Hellbound2.webp" },
            ],
            pemeran: [
                { slug: "lee-dong-wook", nama: "Lee Dong Wook", karakter: "Jeong Jin Man", foto: "/ACTORANDACTRESS/LeeDongWook.webp", profil: "/detailPemeran/lee-dong-wook" },
                { slug: "kim-hye-jun", nama: "Kim Hye Jun", karakter: "Jeong Ji An", foto: "/ACTORANDACTRESS/KimHyeJun.webp", profil: "/detailPemeran/kim-hye-jun" },
                { slug: "jung-yun-ha", nama: "Jung Yun Ha", karakter: "Jin Kusanagi", foto: "/ACTORANDACTRESS/JungYunHa.webp", profil: "/detailPemeran/jung-yun-ha" },
                { slug: "jo-han-sun", nama: "Jo Han Sun", karakter: "Bale", foto: "/ACTORANDACTRESS/JoHanSun.webp", profil: "/detailPemeran/jo-han-sun" },
                { slug: "hyun-ri", nama: "Hyun Ri", karakter: "Q", foto: "/ACTORANDACTRESS/Hyunri.webp", profil: "/detailPemeran/hyun-ri" },
            ]
        },
        {
            slug: "a-shop-for-killers-season-2",
            judul: "A Shop for Killers Season 2",
            hangul: "킬러들의 쇼핑몰 시즌2",
            genre: ["Action", "Thriller"],
            jumlahEpisode: 8,
            tahunRilis: 2026,
            ratingIMDb: 8.2,
            linkIMDb: "https://www.imdb.com/title/tt26450613/?ref_=nv_sr_srsg_0_tt_8_nm_0_in_0_q_a%20shop",
            linkAsianWiki: "https://asianwiki.com/A_Shop_for_Killers_S2",
            cover: "/KDRAMACOVER/AShopForKillersSeason2.webp",
            sinopsis: "Jeong Ji-An is the new CEO for shopping mall Murthehelp. She teams up with her uncle, Jeong Jin-Man, who has returned, and launches a counterattack against Babylon.",
            episodes: [
                { label: "Trailer", video: "/KDRAMATRAILER/AShopForKillers2.mp4", thumbnail: "/KDRAMATHUMBNAIL/AShopForKillers2.webp" },
                { label: "Episode 1", video: "/KDRAMATRAILER/AShopForKillers.mp4", thumbnail: "/KDRAMATHUMBNAIL/AShopForKillers.webp" },
                { label: "Episode 2", video: "/KDRAMATRAILER/Hellbound.mp4", thumbnail: "/KDRAMATHUMBNAIL/Hellbound.webp" },
                { label: "Episode 3", video: "/KDRAMATRAILER/Hellbound2.mp4", thumbnail: "/KDRAMATHUMBNAIL/Hellbound2.webp" },
            ],
            pemeran: [
                { slug: "lee-dong-wook", nama: "Lee Dong Wook", karakter: "Jeong Jin Man", foto: "/ACTORANDACTRESS/LeeDongWook.webp", profil: "/detailPemeran/lee-dong-wook" },
                { slug: "kim-hye-jun", nama: "Kim Hye Jun", karakter: "Jeong Ji An", foto: "/ACTORANDACTRESS/KimHyeJun.webp", profil: "/detailPemeran/kim-hye-jun" },
                { slug: "jung-yun-ha", nama: "Jung Yun Ha", karakter: "Jin Kusanagi", foto: "/ACTORANDACTRESS/JungYunHa.webp", profil: "/detailPemeran/jung-yun-ha" },
                { slug: "jo-han-sun", nama: "Jo Han Sun", karakter: "Bale", foto: "/ACTORANDACTRESS/JoHanSun.webp", profil: "/detailPemeran/jo-han-sun" },
                { slug: "hyun-ri", nama: "Hyun Ri", karakter: "Q", foto: "/ACTORANDACTRESS/Hyunri.webp", profil: "/detailPemeran/hyun-ri" },
            ]
        },
        {
            slug: "alchemy-of-souls",
            judul: "Alchemy of Souls",
            hangul: "환혼",
            genre: ["Fantasy", "Romance"],
            jumlahEpisode: 20,
            tahunRilis: 2022,
            ratingIMDb: 8.7,
            linkIMDb: "https://www.imdb.com/title/tt20859920/?ref_=nv_sr_srsg_0_tt_8_nm_0_in_0_q_alchemy%20of%20sou",
            linkAsianWiki: "https://asianwiki.com/Alchemy_of_Souls",
            cover: "/KDRAMACOVER/AlchemyOfSouls.webp",
            sinopsis: "The fate of these people become twisted due to \"hwanhonsool\" (the soul of the dead return to the living). In the country of Daeho, Jang Uk comes from the noble Jang family. He holds an unpleasant secret about his birth, which people all around the country talk about. He is troublemaker. Jang Uk happens to meet Mu-Deok. She is an elite warrior, but her soul is trapped in a physically weak body. She becomes Jang Uk's servant, but she also secretly teaches him how to fight. Seo Yul comes from the noble Seo family. He seems perfect with good appearance, intelligence, and strong martial arts skills. Go Won is the crown prince of Daeho. He hopes to become a generous king.",
            episodes: [
                { label: "Trailer", video: "/KDRAMATRAILER/AlchemyOfSouls.mp4", thumbnail: "/KDRAMATHUMBNAIL/AlchemyOfSouls.webp" },
                { label: "Episode 1", video: "/KDRAMATRAILER/AlchemyOfSoulsLightAndShadow.mp4", thumbnail: "/KDRAMATHUMBNAIL/AlchemyOfSoulsLightAndShadow.webp" },
                { label: "Episode 2", video: "/KDRAMATRAILER/CanThisLoveBeTranslated.mp4", thumbnail: "/KDRAMATHUMBNAIL/CanThisLoveBeTranslated.webp" },
                { label: "Episode 3", video: "/KDRAMATRAILER/Hellbound.mp4", thumbnail: "/KDRAMATHUMBNAIL/Hellbound.webp" },
            ],
            pemeran: [
                { slug: "lee-jae-wook", nama: "Lee Jae Wook", karakter: "Jang Uk", foto: "/ACTORANDACTRESS/LeeJaeWook.webp", profil: "/detailPemeran/lee-jae-wook" },
                { slug: "go-youn-jung", nama: "Go Youn Jung", karakter: "Jin Bu Yeon", foto: "/ACTORANDACTRESS/GoYounJung.webp", profil: "/detailPemeran/go-youn-jung" },
                { slug: "hwang-min-hyun", nama: "Hwang Min Hyun", karakter: "Seo Yul", foto: "/ACTORANDACTRESS/HwangMinHyun.webp", profil: "/detailPemeran/hwang-min-hyun" },
            ]
        },
        {
            slug: "alchemy-of-souls-light-and-shadow",
            judul: "Alchemy of Souls: Light and Shadow",
            hangul: "환혼: 빛과 그림자",
            genre: ["Fantasy", "Romance"],
            jumlahEpisode: 10,
            tahunRilis: 2022,
            ratingIMDb: 8.6,
            linkIMDb: "https://www.imdb.com/title/tt20859920/?ref_=nv_sr_srsg_0_tt_8_nm_0_in_0_q_alchemy%20of%20sou",
            linkAsianWiki: "https://asianwiki.com/Alchemy_of_Souls:_Light_and_Shadow",
            cover: "/KDRAMACOVER/AlchemyOfSoulsLightAndShadow.webp",
            sinopsis: "3 years later, in the country of Daeho, Jang Uk spends his lonely days hunting soul shifters. He carries the ice stone within him that allowed him to be reborn. In Jinyowon, Jin Bu-Yeon has lost all of her memories and divine powers. She was pulled out of Lake Gyeongcheondaeho and brought back to life with the help of Master Lee Cheol. Jin Bu-Yeon is now kept hidden in a secret room within Jinyowon. One evening, Jang Uk chases a soul shifter running rampant into Jinyowon. He meets Jin Bu-Yeon and believes she is an imprisoned Jinyowon priestess. Meanwhile, Jin family leader Jin Ho-Gyeong plans to wed her eldest daughter Jin Bu-Yeon to someone from the Seo Family. She will also keep her within the same room for the rest of her life. Seo Yul and his cousin Seo Yoon-O travel from the distant Seoho Fortress for the wedding. Jin Bu-Yeon, wanting to get a glimpse of her possible future husband, escapes from her room to see him at Chwiseonru. On the way there, fate has Jin Bu-Yeon meeting Jang Uk once again. They both share a connection and also have something the other person could use. On a whim, Jin Bu-Yeon asks Jang Uk to marry her.",
            episodes: [
                { label: "Trailer", video: "/KDRAMATRAILER/AlchemyOfSoulsLightAndShadow.mp4", thumbnail: "/KDRAMATHUMBNAIL/AlchemyOfSoulsLightAndShadow.webp" },
                { label: "Episode 1", video: "/KDRAMATRAILER/AlchemyOfSouls.mp4", thumbnail: "/KDRAMATHUMBNAIL/AlchemyOfSouls.webp" },
                { label: "Episode 2", video: "/KDRAMATRAILER/CanThisLoveBeTranslated.mp4", thumbnail: "/KDRAMATHUMBNAIL/CanThisLoveBeTranslated.webp" },
                { label: "Episode 3", video: "/KDRAMATRAILER/Hellbound.mp4", thumbnail: "/KDRAMATHUMBNAIL/Hellbound.webp" },
            ],
            pemeran: [
                { slug: "lee-jae-wook", nama: "Lee Jae Wook", karakter: "Jang Uk", foto: "/ACTORANDACTRESS/LeeJaeWook.webp", profil: "/detailPemeran/lee-jae-wook" },
                { slug: "go-youn-jung", nama: "Go Youn Jung", karakter: "Jin Bu Yeon", foto: "/ACTORANDACTRESS/GoYounJung.webp", profil: "/detailPemeran/go-youn-jung" },
                { slug: "hwang-min-hyun", nama: "Hwang Min Hyun", karakter: "Seo Yul", foto: "/ACTORANDACTRESS/HwangMinHyun.webp", profil: "/detailPemeran/hwang-min-hyun" },
            ]
        },
        {
            slug: "all-of-us-are-dead",
            judul: "All of Us Are Dead",
            hangul: "지금 우리 학교는",
            genre: ["Horror", "Thriller"],
            jumlahEpisode: 12,
            tahunRilis: 2022,
            ratingIMDb: 7.6,
            linkIMDb: "https://www.imdb.com/title/tt14169960/?ref_=nv_sr_srsg_3_tt_8_nm_0_in_0_q_all%20of%20us",
            linkAsianWiki: "https://asianwiki.com/All_of_Us_Are_Dead",
            cover: "/KDRAMACOVER/AllOfUsAreDead.webp",
            sinopsis: "A virus outbreak occurs at Hyosan High School. The infected quickly turn into human eating zombies. Students at the high school must now fight for their lives, while they look for a way out. Nam On-Jo & Lee Cheong-San have been friends since they were children. They are two of the students trapped in a classroom and surrounded by flesh eating zombies. Meanwhile, the Korean military work to isolate the outbreak and protect the country from an even larger outbreak.",
            episodes: [
                { label: "Trailer", video: "/KDRAMATRAILER/AllOfUsAreDead.mp4", thumbnail: "/KDRAMATHUMBNAIL/AllOfUsAreDead.webp" },
                { label: "Episode 1", video: "/KDRAMATRAILER/AShopForKillers.mp4", thumbnail: "/KDRAMATHUMBNAIL/AShopForKillers.webp" },
                { label: "Episode 2", video: "/KDRAMATRAILER/Hellbound.mp4", thumbnail: "/KDRAMATHUMBNAIL/Hellbound.webp" },
                { label: "Episode 3", video: "/KDRAMATRAILER/Hellbound2.mp4", thumbnail: "/KDRAMATHUMBNAIL/Hellbound2.webp" },
            ],
            pemeran: [
                { slug: "park-ji-hu", nama: "Park Ji Hu", karakter: "Nam On Jo", foto: "/ACTORANDACTRESS/ParkJiHu.webp", profil: "/detailPemeran/park-ji-hu" },
                { slug: "lee-yoo-mi", nama: "Lee Yoo Mi", karakter: "Lee Na Yeon", foto: "/ACTORANDACTRESS/LeeYooMi.webp", profil: "/detailPemeran/lee-yoo-mi" },
                { slug: "cho-yi-hyun", nama: "Cho Yi Hyun", karakter: "Choi Nam Ra", foto: "/ACTORANDACTRESS/ChoYiHyun.webp", profil: "/detailPemeran/cho-yi-hyun" },
            ]
        },
        {
            slug: "business-proposal",
            judul: "Business Proposal",
            hangul: "사내맞선",
            genre: ["Romance", "Comedy"],
            jumlahEpisode: 12,
            tahunRilis: 2022,
            ratingIMDb: 8.1,
            linkIMDb: "https://www.imdb.com/title/tt14819828/?ref_=nv_sr_srsg_0_tt_7_nm_1_in_0_q_business",
            linkAsianWiki: "https://asianwiki.com/Business_Proposal",
            cover: "/KDRAMACOVER/BusinessProposal.webp",
            sinopsis: "Shin Ha-Ri is a single woman and works for a company. She has a male friend and she has held a crush on him for a long time, but she learns that her friend has a girlfriend. Shin Ha-Ri feels sad and decides to meet her friend Jin Young-Seo, who is a daughter of a chaebol family. Jin Young-Seo then asks Shin Ha-Ri to take her place in a blind date and even offers some money for her time. Shin Ha-Ri accepts her friend's offer. She goes out on the blind date as Jin Young-Seo, while having the intention to get rejected by her date. When she sees her blind date, Shin Ha-Ri is dumbfounded. Her blind date is Kang Tae-Moo. He is the CEO of the company where she works. Kang Tae-Moo is the CEO of a company that his grandfather founded. One day, his grandfather informed him of an upcoming blind date that he set up for him. Kang Tae-Moo is a workaholic and he is annoyed that his grandfather sets up blind dates for him. He decides to marry the next woman whom he meets at a blind date, so he won't be disturbed from his work anymore. That woman is Shin Ha-Ri, but pretending to be Jin Young-Seo. On the following day, Shin Ha-Ri receives a phone call from Kang Tae-Moo. He asks her to marry him.",
            episodes: [
                { label: "Trailer", video: "/KDRAMATRAILER/BusinessProposal.mp4", thumbnail: "/KDRAMATHUMBNAIL/BusinessProposal.webp" },
                { label: "Episode 1", video: "/KDRAMATRAILER/ItaewonClass.mp4", thumbnail: "/KDRAMATHUMBNAIL/ItaewonClass.webp" },
                { label: "Episode 2", video: "/KDRAMATRAILER/InYourRadiantSeason.mp4", thumbnail: "/KDRAMATHUMBNAIL/InYourRadiantSeason.webp" },
                { label: "Episode 3", video: "/KDRAMATRAILER/CanThisLoveBeTranslated.mp4", thumbnail: "/KDRAMATHUMBNAIL/CanThisLoveBeTranslated.webp" },
            ],
            pemeran: [
                { slug: "kim-se-jeong", nama: "Kim Se Jeong", karakter: "Shin Ha Ri", foto: "/ACTORANDACTRESS/KimSeJeong.webp", profil: "/detailPemeran/kim-se-jeong" },
                { slug: "ahn-hyo-seop", nama: "Ahn Hyo Seop", karakter: "Kang Tae Moo", foto: "/ACTORANDACTRESS/AhnHyoSeop.webp", profil: "/detailPemeran/ahn-hyo-seop" },
                { slug: "kim-min-kyu", nama: "Kim Min Kyu", karakter: "Cha Sung Hoon", foto: "/ACTORANDACTRESS/KimMinKyu.webp", profil: "/detailPemeran/kim-min-kyu" },
            ]
        },
        {
            slug: "can-this-love-be-translated",
            judul: "Can This Love Be Translated?",
            hangul: "이 사랑 통역 되나요?",
            genre: ["Romance", "Comedy"],
            jumlahEpisode: 12,
            tahunRilis: 2026,
            ratingIMDb: 7.8,
            linkIMDb: "https://www.imdb.com/title/tt30293074/?ref_=nv_sr_srsg_0_tt_8_nm_0_in_0_q_can%20this%20love",
            linkAsianWiki: "https://asianwiki.com/Can_This_Love_Be_Translated%3F",
            cover: "/KDRAMACOVER/CanThisLoveBeTranslated.webp",
            sinopsis: "Joo Ho-Jin is a multilingual interpreter with extraordinary language skills including English, Japanese and Italian. He begins to work for star Cha Mu-Hee as her interpreter. She has bright charms and is always confident.",
            episodes: [
                { label: "Trailer", video: "/KDRAMATRAILER/CanThisLoveBeTranslated.mp4", thumbnail: "/KDRAMATHUMBNAIL/CanThisLoveBeTranslated.webp" },
                { label: "Episode 1", video: "/KDRAMATRAILER/AlchemyOfSoulsLightAndShadow.mp4", thumbnail: "/KDRAMATHUMBNAIL/AlchemyOfSoulsLightAndShadow.webp" },
                { label: "Episode 2", video: "/KDRAMATRAILER/InYourRadiantSeason.mp4", thumbnail: "/KDRAMATHUMBNAIL/InYourRadiantSeason.webp" },
                { label: "Episode 3", video: "/KDRAMATRAILER/BusinessProposal.mp4", thumbnail: "/KDRAMATHUMBNAIL/BusinessProposal.webp" },
            ],
            pemeran: [
                { slug: "kim-seon-ho", nama: "Kim Seon Ho", karakter: "Joo Ho Jin", foto: "/ACTORANDACTRESS/KimSeonHo.webp", profil: "/detailPemeran/kim-seon-ho" },
                { slug: "go-youn-jung", nama: "Go Youn Jung", karakter: "Cha Mu Hee", foto: "/ACTORANDACTRESS/GoYounJung.webp", profil: "/detailPemeran/go-youn-jung" },
                { slug: "choi-woo-sung", nama: "Choi Woo Sung", karakter: "Kim Yong U", foto: "/ACTORANDACTRESS/ChoiWooSung.webp", profil: "/detailPemeran/choi-woo-sung" },
            ]
        },
        {
            slug: "flex-x-cop",
            judul: "Flex X Cop",
            hangul: "재벌X형사",
            genre: ["Action", "Comedy"],
            jumlahEpisode: 16,
            tahunRilis: 2024,
            ratingIMDb: 7.8,
            linkIMDb: "https://www.imdb.com/title/tt30413181/?ref_=nv_sr_srsg_3_tt_5_nm_3_in_0_q_flex",
            linkAsianWiki: "https://asianwiki.com/Flex_X_Cop",
            cover: "/KDRAMACOVER/FlexXCop.webp",
            sinopsis: "Jin I Su has everything in life. Being a third-generation conglomerate heir, he never requires others' assistance. However, things start changing when he gets entangled in a case. Jin I Su joins the violent investigative team at the Kangha Police Station that specializes in catching robbers. He aims to use his wealth and personal connections to his advantage. He works under Detective Lee Gang Hyeon. Gang Hyeon is dedicated and a smooth-talker and doesn't care for I Su's presence when they begin working as partners.",
            episodes: [
                { label: "Trailer", video: "/KDRAMATRAILER/FlexXCop.mp4", thumbnail: "/KDRAMATHUMBNAIL/FlexXCop.webp" },
                { label: "Episode 1", video: "/KDRAMATRAILER/AShopForKillers.mp4", thumbnail: "/KDRAMATHUMBNAIL/AShopForKillers.webp" },
                { label: "Episode 2", video: "/KDRAMATRAILER/AShopForKillers2.mp4", thumbnail: "/KDRAMATHUMBNAIL/AShopForKillers2.webp" },
                { label: "Episode 3", video: "/KDRAMATRAILER/Hellbound.mp4", thumbnail: "/KDRAMATHUMBNAIL/Hellbound.webp" },
            ],
            pemeran: [
                { slug: "ahn-bo-hyun", nama: "Ahn Bo Hyun", karakter: "Jin I Soo", foto: "/ACTORANDACTRESS/AhnBoHyun.webp", profil: "/detailPemeran/ahn-bo-hyun" },
                { slug: "kim-shin-bi", nama: "Kim Shin Bi", karakter: "Choi Kyung Jin", foto: "/ACTORANDACTRESS/KimShinBi.webp", profil: "/detailPemeran/kim-shin-bi" },
                { slug: "kang-sang-joon", nama: "Kang Sang Joon", karakter: "Park Jun Yeong", foto: "/ACTORANDACTRESS/KangSangJoon.webp", profil: "/detailPemeran/kang-sang-joon" },
            ]
        },
        {
            slug: "hellbound",
            judul: "Hellbound",
            hangul: "지옥",
            genre: ["Thriller", "Horror"],
            jumlahEpisode: 6,
            tahunRilis: 2021,
            ratingIMDb: 7.0,
            linkIMDb: "https://www.imdb.com/title/tt12235718/?ref_=nv_sr_srsg_2_tt_8_nm_0_in_0_q_hellbound",
            linkAsianWiki: "https://asianwiki.com/Hellbound_(Netflix)",
            cover: "/KDRAMACOVER/Hellbound.webp",
            sinopsis: "People hear predictions on when they will die. When that time comes, a death angel appears in front of them and kills. Jung Jin-Su is the head of new religion Saejinrihwe. He speaks about the phenomenon when death angels from Hell come and states it's a revelation from God. Jung Jin-Su has intense charisma and a mysterious aspect. Bae Young-Jae is a PD for a broadcasting station. He tries to dig out the truth about religious group Saejinrihwe. Min Hey-Jin is a lawyer. She stands up against the group “Hwasalchok”, which consists of people who blindly follow Saejinrihwe. Song So-Hyun is Bae Young-Jae's wife. She collapses in emotional pain, which she can not deal with. Jin Kyung-Hoon is a detective and investigates cases involving the appearance of angels of deaths.",
            episodes: [
                { label: "Trailer", video: "/KDRAMATRAILER/Hellbound.mp4", thumbnail: "/KDRAMATHUMBNAIL/Hellbound.webp" },
                { label: "Episode 1", video: "/KDRAMATRAILER/Hellbound2.mp4", thumbnail: "/KDRAMATHUMBNAIL/Hellbound2.webp" },
                { label: "Episode 2", video: "/KDRAMATRAILER/AShopForKillers.mp4", thumbnail: "/KDRAMATHUMBNAIL/AShopForKillers.webp" },
                { label: "Episode 3", video: "/KDRAMATRAILER/AllOfUsAreDead.mp4", thumbnail: "/KDRAMATHUMBNAIL/AllOfUsAreDead.webp" },
            ],
            pemeran: [
                { slug: "won-jin-ah", nama: "Won Jin Ah", karakter: "Song So Hyun", foto: "/ACTORANDACTRESS/WonJinAh.webp", profil: "/detailPemeran/won-jin-ah" },
                { slug: "kim-hyun-joo", nama: "Kim Hyun Joo", karakter: "Min Hey Jin", foto: "/ACTORANDACTRESS/KimHyunJoo.webp", profil: "/detailPemeran/kim-hyun-joo" },
                { slug: "park-jeong-min", nama: "Park Jeong Min", karakter: "Bae Young Jae", foto: "/ACTORANDACTRESS/ParkJeongMin.webp", profil: "/detailPemeran/park-jeong-min" },
            ]
        },
        {
            slug: "hellbound-2",
            judul: "Hellbound Season 2",
            hangul: "지옥 시즌2",
            genre: ["Fantasy", "Horror"],
            jumlahEpisode: 6,
            tahunRilis: 2024,
            ratingIMDb: 6.4,
            linkIMDb: "https://www.imdb.com/title/tt12235718/?ref_=nv_sr_srsg_2_tt_8_nm_0_in_0_q_hellbound",
            linkAsianWiki: "https://asianwiki.com/Hellbound_2",
            cover: "/KDRAMACOVER/Hellbound2.webp",
            sinopsis: "Hellhound 2 begins with the resurrection of Jung Jin-Su and Park Jung-Ja. Min Hey-Jin continues her fight against Saejinrihwe and The Arrowheads. The secret group Sodo appears that opposes Saejinrihwe. They are led by a mysterious man.",
            episodes: [
                { label: "Trailer", video: "/KDRAMATRAILER/Hellbound2.mp4", thumbnail: "/KDRAMATHUMBNAIL/Hellbound2.webp" },
                { label: "Episode 1", video: "/KDRAMATRAILER/Hellbound.mp4", thumbnail: "/KDRAMATHUMBNAIL/Hellbound.webp" },
                { label: "Episode 2", video: "/KDRAMATRAILER/AShopForKillers.mp4", thumbnail: "/KDRAMATHUMBNAIL/AShopForKillers.webp" },
                { label: "Episode 3", video: "/KDRAMATRAILER/AllOfUsAreDead.mp4", thumbnail: "/KDRAMATHUMBNAIL/AllOfUsAreDead.webp" },
            ],
            pemeran: [
                { slug: "im-sung-jae", nama: "Im Sung Jae", karakter: "Cheon Se Hyeong", foto: "/ACTORANDACTRESS/ImSungJae.webp", profil: "/detailPemeran/im-sung-jae" },
                { slug: "kim-hyun-joo", nama: "Kim Hyun Joo", karakter: "Min Hey Jin", foto: "/ACTORANDACTRESS/KimHyunJoo.webp", profil: "/detailPemeran/kim-hyun-joo" },
                { slug: "hong-eui-joon", nama: "Hong Eui Joon", karakter: "Kim Sung Jib", foto: "/ACTORANDACTRESS/HongEuiJoon.webp", profil: "/detailPemeran/hong-eui-joon" },
            ]
        },
        {
            slug: "hospital-playlist",
            judul: "Hospital Playlist",
            hangul: "슬기로운 의사생활",
            genre: ["Slice of Life", "Comedy"],
            jumlahEpisode: 12,
            tahunRilis: 2020,
            ratingIMDb: 8.3,
            linkIMDb: "https://www.imdb.com/title/tt11769304/?ref_=nv_sr_srsg_0_tt_8_nm_0_in_0_q_hospital%2520playlist",
            linkAsianWiki: "https://asianwiki.com/Hospital_Playlist",
            cover: "/KDRAMACOVER/HospitalPlaylist.webp",
            sinopsis: "Hospital Playlist depicts the stories of doctors, nurses and patients at a hospital. 5 doctors all entered the same medical university in 1999. They are now friends and work together in the same hospital.",
            episodes: [
                { label: "Trailer", video: "/KDRAMATRAILER/HospitalPlaylist.mp4", thumbnail: "/KDRAMATHUMBNAIL/HospitalPlaylist.webp" },
                { label: "Episode 1", video: "/KDRAMATRAILER/HospitalPlaylist2.mp4", thumbnail: "/KDRAMATHUMBNAIL/HospitalPlaylist2.webp" },
                { label: "Episode 2", video: "/KDRAMATRAILER/ItaewonClass.mp4", thumbnail: "/KDRAMATHUMBNAIL/ItaewonClass.webp" },
                { label: "Episode 3", video: "/KDRAMATRAILER/BusinessProposal.mp4", thumbnail: "/KDRAMATHUMBNAIL/BusinessProposal.webp" },
            ],
            pemeran: [
                { slug: "jo-jung-suk", nama: "Jo Jung Suk", karakter: "Lee Ik Joon", foto: "/ACTORANDACTRESS/JoJungSuk.webp", profil: "/detailPemeran/jo-jung-suk" },
                { slug: "jung-kyung-ho", nama: "Jung Kyung Ho", karakter: "Kim Jun Hwan", foto: "/ACTORANDACTRESS/JungKyungHo.webp", profil: "/detailPemeran/jung-kyung-ho" },
                { slug: "jeon-mi-do", nama: "Jeon Mi Do", karakter: "Chae Song Hwa", foto: "/ACTORANDACTRESS/JeonMiDo.webp", profil: "/detailPemeran/jeon-mi-do" },
            ]
        },
        {
            slug: "hospital-playlist-2",
            judul: "Hospital Playlist Season 2",
            hangul: "슬기로운 의사생활 2",
            genre: ["Slice of Life", "Comedy"],
            jumlahEpisode: 12,
            tahunRilis: 2021,
            ratingIMDb: 8.6,
            linkIMDb: "https://www.imdb.com/title/tt11769304/?ref_=nv_sr_srsg_0_tt_8_nm_0_in_0_q_hospital%2520playlist",
            linkAsianWiki: "https://asianwiki.com/Hospital_Playlist_2",
            cover: "/KDRAMACOVER/HospitalPlaylist2.webp",
            sinopsis: "Life goes on for the five friends and the people around them at Yulje Medical Center. Ahn Jeong-Won and Jang Gyeo-Wool are ready to take the next step in their relationship. Jang Gyeo-Wool becomes rattled over frequent visits from a patient's mother. Yang Seok-Hyeong receives a visit from his ex-wife. Chae Song-Hwa travels back and forth from Seoul and takes on a VIP client. Lee Ik-Joon takes on an urgent liver transplant case between a father and son. Kim Jun-Wan is busy as ever, but worries about his friend Lee Ik-Joon. A ping pong tournament takes place at the hospital and the five friends also take a much needed vacation together, but not everyone is able to make it.",
            episodes: [
                { label: "Trailer", video: "/KDRAMATRAILER/HospitalPlaylist2.mp4", thumbnail: "/KDRAMATHUMBNAIL/HospitalPlaylist2.webp" },
                { label: "Episode 1", video: "/KDRAMATRAILER/HospitalPlaylist.mp4", thumbnail: "/KDRAMATHUMBNAIL/HospitalPlaylist.webp" },
                { label: "Episode 2", video: "/KDRAMATRAILER/ItaewonClass.mp4", thumbnail: "/KDRAMATHUMBNAIL/ItaewonClass.webp" },
                { label: "Episode 3", video: "/KDRAMATRAILER/BusinessProposal.mp4", thumbnail: "/KDRAMATHUMBNAIL/BusinessProposal.webp" },
            ],
            pemeran: [
                { slug: "jo-jung-suk", nama: "Jo Jung Suk", karakter: "Lee Ik Joon", foto: "/ACTORANDACTRESS/JoJungSuk.webp", profil: "/detailPemeran/jo-jung-suk" },
                { slug: "jung-kyung-ho", nama: "Jung Kyung Ho", karakter: "Kim Jun Hwan", foto: "/ACTORANDACTRESS/JungKyungHo.webp", profil: "/detailPemeran/jung-kyung-ho" },
                { slug: "jeon-mi-do", nama: "Jeon Mi Do", karakter: "Chae Song Hwa", foto: "/ACTORANDACTRESS/JeonMiDo.webp", profil: "/detailPemeran/jeon-mi-do" },
            ]
        },
        {
            slug: "in-your-radiant-season",
            judul: "In Your Radiant Season",
            hangul: "찬란한 너의 계절에",
            genre: ["Romance", "Drama"],
            jumlahEpisode: 12,
            tahunRilis: 2026,
            ratingIMDb: 7.9,
            linkIMDb: "https://www.imdb.com/title/tt39369595/?ref_=nv_sr_srsg_0_tt_8_nm_0_in_0_q_in%20your%20rad",
            linkAsianWiki: "https://asianwiki.com/In_Your_Radiant_Season",
            cover: "/KDRAMACOVER/InYourRadiantSeason.webp",
            sinopsis: "Song Ha-Ran is the chief designer of Korea's premier high-end fashion house Nana Atelier. Unlike her flawless, seemingly perfect image, she has locked herself in a winter state due to the loss of loved ones. Song Ha-Ran accidentally meets Sunwoo Chan. This causes cracks in her daily life and the balance of her life begins to shake. Sunwoo Chan works as a character designer at a world famous animation studio. He has a bright and cheerful personality, but, behind that, he harbors deep wounds from a mysterious incident from his past. His accidental encounter with Song Ha-Ran leads him to face an unimaginable secret.",
            episodes: [
                { label: "Trailer", video: "/KDRAMATRAILER/InYourRadiantSeason.mp4", thumbnail: "/KDRAMATHUMBNAIL/InYourRadiantSeason.webp" },
                { label: "Episode 1", video: "/KDRAMATRAILER/HospitalPlaylist.mp4", thumbnail: "/KDRAMATHUMBNAIL/HospitalPlaylist.webp" },
                { label: "Episode 2", video: "/KDRAMATRAILER/CanThisLoveBeTranslated.mp4", thumbnail: "/KDRAMATHUMBNAIL/CanThisLoveBeTranslated.webp" },
                { label: "Episode 3", video: "/KDRAMATRAILER/BusinessProposal.mp4", thumbnail: "/KDRAMATHUMBNAIL/BusinessProposal.webp" },
            ],
            pemeran: [
                { slug: "lee-sung-kyung", nama: "Lee Sung Kyung", karakter: "Song Ha Ran", foto: "/ACTORANDACTRESS/LeeSungKyung.webp", profil: "/detailPemeran/lee-sung-kyung" },
                { slug: "chae-jong-hyeop", nama: "Chae Jong Hyeop", karakter: "Sunwoo Chan", foto: "/ACTORANDACTRESS/ChaeJongHyeop.webp", profil: "/detailPemeran/chae-jong-hyeop" },
                { slug: "lee-mi-sook", nama: "Lee Mi Sook", karakter: "Kim Na Na", foto: "/ACTORANDACTRESS/LeeMisook.webp", profil: "/detailPemeran/lee-mi-sook" },
                { slug: "han-ji-hyun", nama: "Han Ji Hyun", karakter: "Song Ha Young", foto: "/ACTORANDACTRESS/HanJiHyun.webp", profil: "/detailPemeran/han-ji-hyun" },
            ]
        },
        {
            slug: "itaewon-class",
            judul: "Itaewon Class",
            hangul: "이태원 클라쓰",
            genre: ["Slice of Life", "Drama"],
            jumlahEpisode: 16,
            tahunRilis: 2020,
            ratingIMDb: 8.1,
            linkIMDb: "https://www.imdb.com/title/tt11239552/?ref_=nv_sr_srsg_0_tt_7_nm_1_in_0_q_itaewon",
            linkAsianWiki: "https://asianwiki.com/Itaewon_Class",
            cover: "/KDRAMACOVER/ItaewonClass.webp",
            sinopsis: "On the first day of attending his new high school, Park Sae-Ro-Yi punches his classmate Jang Geun-Won, who was bullying another classmate. The bully is the son of CEO Jang Dae-Hee. The bully's father runs restaurant business Jagga where Park Sae-Ro-Yi,s own father works. CEO Jang Dae-Hee demands to Park Sae-Ro-Yi that he apologizes to his son, but Park Sae-Ro-Yi refuses. Because of his refusal, Park Sae-Ro-Yi gets expelled from school and his father gets fired from his job. Soon, an accident takes place. Park Sae-Ro-Yi's father dies in a motorcycle accident caused by his ex-classmate Jang Geun-Won. Burning with anger, Park Sae-Ro-Yi viciously beats Jang Geun-Won. He is soon arrested and receives prison time for the violent assault. Park Sae-Ro-Yi decides to destroy the Jagga company and take revenge upon CEO Jang Dae-Hee and his son Jang Geun-Won. Once Park Sae-Ro-Yi is released from prison, he opens a restaurant in Itaewon, Seoul. Jo Yi-Seo, who is popular on social media, joins Park Sae-Ro-Yi's restaurant and works there as a manger. She has feelings for Park Sae-Ro-Yi.",
            episodes: [
                { label: "Trailer", video: "/KDRAMATRAILER/ItaewonClass.mp4", thumbnail: "/KDRAMATHUMBNAIL/ItaewonClass.webp" },
                { label: "Episode 1", video: "/KDRAMATRAILER/HospitalPlaylist.mp4", thumbnail: "/KDRAMATHUMBNAIL/HospitalPlaylist.webp" },
                { label: "Episode 2", video: "/KDRAMATRAILER/CanThisLoveBeTranslated.mp4", thumbnail: "/KDRAMATHUMBNAIL/CanThisLoveBeTranslated.webp" },
                { label: "Episode 3", video: "/KDRAMATRAILER/BusinessProposal.mp4", thumbnail: "/KDRAMATHUMBNAIL/BusinessProposal.webp" },
            ],
            pemeran: [
                { slug: "ahn-bo-hyun", nama: "Ahn Bo Hyun", karakter: "Jang Geun Won", foto: "/ACTORANDACTRESS/AhnBoHyun.webp", profil: "/detailPemeran/ahn-bo-hyun" },
                { slug: "kim-dong-hee", nama: "Kim Dong Hee", karakter: "Jang Geun Soo", foto: "/ACTORANDACTRESS/KimDongHee.webp", profil: "/detailPemeran/kim-dong-hee" },
                { slug: "kim-da-mi", nama: "Kim Da Mi", karakter: "Jo Yi Seo", foto: "/ACTORANDACTRESS/KimDaMi.webp", profil: "/detailPemeran/kim-da-mi" },
            ]
        },
    ];

    /* Mencari object yang namanya sama dengan judul */
    const objectFilm = dramas.find((movie) => movie.slug === judul);

    /* State */
    const [episodeSekarang , setEpisodeSekarang] = useState(objectFilm.episodes[0].video);
    const [judulEpisode , setJudulEpisode] = useState("Trailer");
    const [saveBookmark , setSaveBookmark] = useState(false);

    /* REF */
    const watchRef = useRef(null);

    /* RENDER */
    const renderGenre = objectFilm.genre.map((genre,index) => {
        return(
            <Link to={`/dramaPage/Genre/${genre}`} key={index}>
                <button
                    className="
                        border-gray-300 border rounded-2xl p-1 px-2
                        text-sm font-medium
                        hover:scale-105 active:scale-95 active:opacity-80
                    "
                >
                    {genre}
                </button>
            </Link>
        );
    });

    const renderEpisode = objectFilm.episodes.map((episode,index) => {
        return(
            <li
                key={index}
                onClick={() => {setEpisodeSekarang(episode.video);setJudulEpisode(episode.label)}}
                className={`cursor-pointer rounded-2xl border p-2 transition ${
                    episode.label === judulEpisode
                    ? "border-[#DCEAFF] bg-blue-heading text-white"
                    : "border-slate-300 bg-white text-blue-heading hover:bg-slate-50"
                }`}
            >
                <figure className="flex items-center gap-3">
                    <div className="relative shrink-0 overflow-hidden rounded-xl">
                        <img
                            src={episode.thumbnail}
                            alt={episode.label}
                            className="h-16 w-28 object-cover"
                        />
                        <FaPlay className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white drop-shadow" />
                    </div>

                    <figcaption className="flex flex-col">
                        <span>
                            {episode.label}
                        </span>
                        {episode.label === judulEpisode && (
                            <span className="text-xs text-[#DCEAFF]">
                                Sedang diputar
                            </span>
                        )}
                    </figcaption>
                </figure>
            </li>
        );
    });

    const renderAktor = objectFilm.pemeran.map((aktor) => {
        return(
            <li key={aktor.slug} className="w-full max-w-35 sm:max-w-50 justify-self-center xl:justify-self-auto xl:w-45 xl:max-w-none">
                <Link to={aktor.profil} className="text-center">
                    <img 
                        src={aktor.foto} 
                        alt={aktor.nama} 
                        className="
                            w-full rounded-full mb-2 
                            hover:scale-105 active:scale-95 active:opacity-80
                        "/>
                    <h3>{aktor.nama}</h3>
                    <p className="text-sm text-slate-500">{aktor.karakter}</p>
                </Link>
            </li>
        );
    });

    /* click scroll to watch ref */
    const startWatch = () =>{
        watchRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    }

    return(
        <div className="flex flex-col justify-center items-center">
            <main className="
                relative max-w-300 self-stretch xl:self-auto min-w-0
                min-h-dvh p-4 xsm:m-5 xl:mx-20 
                text-blue-text font-bold
            ">
                <button 
                    onClick={() => navigate(-1)} 
                    className="
                        mb-6 inline-block hover:bg-gray-200 rounded-2xl p-1
                        absolute top-0
                ">
                    <FaChevronLeft className="inline"/> Kembali
                </button>

                <section className="flex flex-col gap-8 xl:gap-0 xl:flex-row justify-between xl:max-h-100 mt-10">

                    <section className="flex flex-col sm:flex-row items-center sm:items-start xl:items-stretch gap-5 sm:gap-8 xl:max-w-[50%]">

                        <img
                        src={objectFilm.cover}
                        alt={objectFilm.judul}
                        className="w-[70%] sm:w-[40%] xl:w-[70%] max-w-75 sm:min-w-50 xl:min-w-62.5 mb-2 rounded-xl text-center"/>

                        <div className="flex flex-col gap-5 xl:gap-10 h-full w-full min-w-0 sm:flex-1 xl:flex-initial xl:w-auto">

                            <h2 className="text-2xl sm:text-3xl xl:text-4xl flex flex-col gap-3">
                                <p>{objectFilm.judul}</p>
                                <p className="text-sm opacity-70">{objectFilm.hangul}</p>
                            </h2>

                            <div className="flex flex-wrap gap-2">

                                <Link to={objectFilm.linkIMDb}>
                                    <button className="
                                        flex items-center gap-1
                                        rounded-full bg-amber-100
                                        px-3 py-1
                                        text-sm font-semibold text-amber-800
                                        hover:scale-105 active:scale-95 active:opacity-80
                                    ">
                                        <FaStar />
                                        {objectFilm.ratingIMDb} / IMDb
                                    </button>
                                </Link>

                                <p className="
                                    rounded-full bg-gray-100
                                    px-3 py-1 text-sm font-medium
                                ">
                                    {objectFilm.tahunRilis}
                                </p>

                                <p className="
                                    rounded-full bg-gray-100
                                    px-3 py-1 text-sm font-medium
                                    whitespace-nowrap
                                ">
                                    {objectFilm.jumlahEpisode} Episodes
                                </p>

                                {renderGenre}

                            </div>

                            <div className="flex gap-2 flex-wrap">
                                <button 
                                    className="
                                        flex-1 bg-[#3978C8] text-white p-2 
                                        rounded-4xl whitespace-nowrap
                                        hover:scale-105 active:scale-95 active:opacity-80
                                    "
                                    onClick={startWatch}
                                >
                                    <FaPlay className="inline"/> Start Watch
                                </button>

                                <button 
                                    className="
                                        flex-1 border bg-blue-heading text-white 
                                        rounded-4xl p-2 whitespace-nowrap
                                        hover:scale-105 active:scale-95 active:opacity-80
                                    "
                                    onClick={() => setSaveBookmark(!saveBookmark)}
                                >
                                    {saveBookmark ? 
                                        <>
                                            <FaBookmark className="inline"/> Saved
                                        </>
                                        : 
                                        <>
                                            <FaRegBookmark className="inline"/> Save
                                        </>
                                    }
                                </button>

                                <Link to={objectFilm.linkAsianWiki}>
                                    <button 
                                        className="
                                            rounded-4xl border border-blue-heading 
                                            p-2 flex-1 whitespace-nowrap
                                            hover:scale-105 active:scale-95 active:opacity-80
                                        "
                                    >
                                        <LuBookOpen className="inline"/> More About <LuExternalLink className="inline"/>
                                    </button>
                                </Link>

                            </div>

                        </div>

                    </section>

                    <section className="flex flex-col gap-4 xl:max-w-100 xl:overflow-auto">
                        <h2 className="text-2xl">Sipnosis</h2>
                        <p className="font-semibold text-md">
                            {objectFilm.sinopsis}
                        </p>
                    </section>

                </section>

                <hr className="my-13 text-gray-300"/>
                
                <section ref={watchRef}>
                    <h2 className="mb-4 flex justify-between items-center gap-3">
                        <p className="text-2xl sm:text-3xl">Tonton Drama</p>
                        <p className="text-sm sm:text-xl bg-blue-heading text-white rounded-2xl p-1 px-2">{judulEpisode}</p>
                    </h2>

                    <div className="flex flex-col xl:flex-row gap-5 xl:gap-10">
                        <video
                            key={episodeSekarang}
                            className="rounded-xl bg-black shadow w-full aspect-video xl:aspect-auto xl:w-[60%]"
                            controls
                        >
                            <source
                                src={episodeSekarang}
                                type="video/mp4"
                            />
                        </video>
                        
                        <section className="flex-1 rounded-2xl bg-slate-200 p-2 max-h-105s">

                            <h3 className="mb-3 text-xl border-b"> <MdPlaylistPlay className="inline"/> Daftar Episode</h3>  

                            <ol className="flex flex-col gap-2 max-h-87.5 overflow-y-auto">
                                {renderEpisode}
                            </ol>   

                        </section>

                    </div>
                    
                </section>

                <hr className="my-13 text-gray-300"/>

                <section className="mt-10">
                    <h2 className="text-2xl font-extrabold">Aktor & Aktris</h2>
                    <p className="mt-1 mb-4 text-sm text-slate-500">
                        Klik foto atau nama untuk melihat profil pemeran.
                    </p>

                    <ul className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-x-5 gap-y-7">
                        {renderAktor}
                    </ul>
                </section>
            </main>
        </div>
    );
}

export default DetailFilm;