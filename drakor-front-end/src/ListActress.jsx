import RenderList from "./RenderList";

function ListActress(){

    const allActresses = [
        {
            id: 1,
            title: "Lee Dong Wook",
            profession: "Actor",
            image: "/ACTORANDACTRESS/LeeDongWook.webp",
            link: "/detailLeeDongWook"
        },
        {
            id: 2,
            title: "Park Jeong Min",
            profession: "Actor",
            image: "/ACTORANDACTRESS/ParkJeongMin.webp",
            link: "/detailParkJeongMin"
        },
        {
            id: 3,
            title: "Lee Jae Wook",
            profession: "Actor",
            image: "/ACTORANDACTRESS/LeeJaeWook.webp",
            link: "/detailLeeJaeWook"
        },
        {
            id: 4,
            title: "Kim Seon Ho",
            profession: "Actor",
            image: "/ACTORANDACTRESS/KimSeonHo.webp",
            link: "/detailKimSeonHo"
        },
        {
            id: 5,
            title: "Kim Min Kyu",
            profession: "Actor",
            image: "/ACTORANDACTRESS/KimMinKyu.webp",
            link: "/detailKimMinKyu"
        },
        {
            id: 6,
            title: "Kim Dong Hee",
            profession: "Actor",
            image: "/ACTORANDACTRESS/KimDongHee.webp",
            link: "/detailKimDongHee"
        },
        {
            id: 7,
            title: "Kang Sang Joon",
            profession: "Actor",
            image: "/ACTORANDACTRESS/KangSangJoon.webp",
            link: "/detailKangSangJoon"
        },
        {
            id: 8,
            title: "Jung Kyung Ho",
            profession: "Actor",
            image: "/ACTORANDACTRESS/JungKyungHo.webp",
            link: "/detailJungKyungHo"
        },
        {
            id: 9,
            title: "Jo Jung Suk",
            profession: "Actor",
            image: "/ACTORANDACTRESS/JoJungSuk.webp",
            link: "/detailJoJungSuk"
        },
        {
            id: 10,
            title: "Jo Han Sun",
            profession: "Actor",
            image: "/ACTORANDACTRESS/JoHanSun.webp",
            link: "/detailJoHanSun"
        },
        {
            id: 11,
            title: "Im Sung Jae",
            profession: "Actor",
            image: "/ACTORANDACTRESS/ImSungJae.webp",
            link: "/detailImSungJae"
        },
        {
            id: 12,
            title: "Hwang Min Hyun",
            profession: "Actor",
            image: "/ACTORANDACTRESS/HwangMinHyun.webp",
            link: "/detailHwangMinHyun"
        },
        {
            id: 13,
            title: "Hong Eui Joon",
            profession: "Actor",
            image: "/ACTORANDACTRESS/HongEuiJoon.webp",
            link: "/detailHongEuiJoon"
        },
        {
            id: 14,
            title: "Choi Woo Sung",
            profession: "Actor",
            image: "/ACTORANDACTRESS/ChoiWooSung.webp",
            link: "/detailChoiWooSung"
        },
        {
            id: 15,
            title: "Chae Jong Hyeop",
            profession: "Actor",
            image: "/ACTORANDACTRESS/ChaeJongHyeop.webp",
            link: "/detailChaeJongHyeop"
        },
        {
            id: 16,
            title: "Ahn Hyo Seop",
            profession: "Actor",
            image: "/ACTORANDACTRESS/AhnHyoSeop.webp",
            link: "/detailAhnHyoSeop"
        },
        {
            id: 17,
            title: "Ahn Bo Hyun",
            profession: "Actor",
            image: "/ACTORANDACTRESS/AhnBoHyun.webp",
            link: "/detailAhnBoHyun"
        },
        {
            id: 18,
            title: "Kim Shin Bi",
            profession: "Actor",
            image: "/ACTORANDACTRESS/KimShinBi.webp",
            link: "/detailKimShinBi"
        },
        {
            id: 19,
            title: "Kim Hye Jun",
            profession: "Actress",
            image: "/ACTORANDACTRESS/KimHyeJun.webp",
            link: "/detailKimHyeJun"
        },
        {
            id: 20,
            title: "Won Jin Ah",
            profession: "Actress",
            image: "/ACTORANDACTRESS/WonJinAh.webp",
            link: "/detailWonJinAh"
        },
        {
            id: 21,
            title: "Park Ji Hu",
            profession: "Actress",
            image: "/ACTORANDACTRESS/ParkJiHu.webp",
            link: "/detailParkJiHu"
        },
        {
            id: 22,
            title: "Lee Yoo Mi",
            profession: "Actress",
            image: "/ACTORANDACTRESS/LeeYooMi.webp",
            link: "/detailLeeYooMi"
        },
        {
            id: 23,
            title: "Lee Sung Kyung",
            profession: "Actress",
            image: "/ACTORANDACTRESS/LeeSungKyung.webp",
            link: "/detailLeeSungKyung"
        },
        {
            id: 24,
            title: "Lee Mi Sook",
            profession: "Actress",
            image: "/ACTORANDACTRESS/LeeMisook.webp",
            link: "/detailLeeMiSook"
        },
        {
            id: 25,
            title: "Kim Se Jeong",
            profession: "Actress",
            image: "/ACTORANDACTRESS/KimSeJeong.webp",
            link: "/detailKimSeJeong"
        },
        {
            id: 26,
            title: "Kim Hyun Joo",
            profession: "Actress",
            image: "/ACTORANDACTRESS/KimHyunJoo.webp",
            link: "/detailKimHyunJoo"
        },
        {
            id: 27,
            title: "Kim Da Mi",
            profession: "Actress",
            image: "/ACTORANDACTRESS/KimDaMi.webp",
            link: "/detailKimDaMi"
        },
        {
            id: 28,
            title: "Jung Yun Ha",
            profession: "Actress",
            image: "/ACTORANDACTRESS/JungYunHa.webp",
            link: "/detailJungYunHa"
        },
        {
            id: 29,
            title: "Jung So Min",
            profession: "Actress",
            image: "/ACTORANDACTRESS/JungSoMin.webp",
            link: "/detailJungSoMin"
        },
        {
            id: 30,
            title: "Jeon Mi Do",
            profession: "Actress",
            image: "/ACTORANDACTRESS/JeonMiDo.webp",
            link: "/detailJeonMiDo"
        },
        {
            id: 31,
            title: "Hyunri",
            profession: "Actress",
            image: "/ACTORANDACTRESS/Hyunri.webp",
            link: "/detailHyunri"
        },
        {
            id: 32,
            title: "Han Ji Hyun",
            profession: "Actress",
            image: "/ACTORANDACTRESS/HanJiHyun.webp",
            link: "/detailHanJiHyun"
        },
        {
            id: 33,
            title: "Go Youn Jung",
            profession: "Actress",
            image: "/ACTORANDACTRESS/GoYounJung.webp",
            link: "/detailGoYounJung"
        },
        {
            id: 34,
            title: "Cho Yi Hyun",
            profession: "Actress",
            image: "/ACTORANDACTRESS/ChoYiHyun.webp",
            link: "/detailChoYiHyun"
        }
    ];

    const actors = allActresses.filter((actor) => actor.profession === "Actor");
    
    const actresses = allActresses.filter((actress) => actress.profession === "Actress");

    return(
        <main>
            <RenderList listData={actors} title="Actors" imgStyle="w-full aspect-square object-cover rounded-lg"/>
            <RenderList listData={actresses} title="Actresses" imgStyle="w-full aspect-square object-cover rounded-lg"/>
        </main>
    );
}

export default ListActress;