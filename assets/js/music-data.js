/*
 * Sélection musicale.
 * Pour ajouter un morceau : copier un objet dans compositions ou arrangements.
 * video : identifiant YouTube (après v= dans l'adresse).
 * year : année de publication (YouTube/SoundCloud ou sortie de l'album).
 */
const MUSIC_DATA = {
    compositions: [
        {title: "Pause Menu", source: "The VIRUZATOR (piste inédite)", year: 2026, video: "OrzN8U0fG4A", duration: "3:30"},
        {title: "Water Town", source: "MC's TEA Time", year: 2023, video: "dWt7V3RrsaE", duration: "4:55"},
        {title: "Into the Halls of Yilufah", source: "RPG MH CDC10", year: 2023, video: "850Ji20dW7o", duration: "6:23"},
        {title: "Tales of a Deserted Island", source: "RPG MH CDC10", year: 2023, video: "NmSt-pN3_Xo", duration: "6:25"},
        {title: "Octo Ambiance", source: "Hooman & Octo: Energy Failure in Poitiers", year: 2022, video: "fErTDV7JiAs", duration: "5:33"},
        {title: "Octo Credits", source: "Hooman & Octo: Energy Failure in Poitiers", year: 2022, video: "uCvrZ8RQmBE", duration: "1:35"},
        {title: "Cool Area", source: "Composition indépendante", year: 2022, video: "Qyl-nC_8yiY", duration: "3:54"},
        {title: "Fun Memories", source: "Stream Collection", year: 2022, video: "Rq-L8htX33s", duration: "2:44"}
    ],

    arrangements: [
        {title: "Outer Wilds", source: "Outer Wilds", year: 2024, video: "gh5e6MZvyvI", duration: "7:22"},
        {title: "Lost in a Bergen Trail", source: "CrossCode", year: 2022, video: "mZEhHRiOG80", duration: "3:38"},
        {title: "Pokke Village Theme", source: "Monster Hunter", year: 2023, video: "YesKuDHVyag", duration: "5:33"},
        {title: "Proof of a Hero", source: "Monster Hunter", year: 2022, video: "5qG-cIXt61Q", duration: "3:19"},
        {title: "Bubble Man", source: "Mega Man II", year: 2021, video: "jBi1dJK_d8c", duration: "3:48"},
        {title: "Calm Before the Demonic Storm", source: "The Binding of Isaac (Genesis 22:10)", year: 2021, video: "jej_mjuCgrA", duration: "4:37"},
        {title: "Crystal Colosseum", source: "Pokémon Battle Revolution", year: 2021, video: "RmrPI4dyHVc", duration: "2:40"},
        {title: "Quest Clear!", source: "Monster Hunter Generations Ultimate", year: 2021, video: "1TFW9LJr9Lg", duration: "3:03"}
    ],

    muvideo: {
        year: 2023,
        playlist: "PLhh8TAuHFf6cmZJTU7dtRjCBlzK9gXeHT",
        soundcloud: "https://soundcloud.com/turnute/sets/muvideo",
        tracks: [
            {title: "Temple Theme", source: "Zelda II: The Adventure of Link", video: "y2oyP12bwVk", duration: "5:40", soundcloud: "https://soundcloud.com/turnute/temple-theme-zelda-ii-the"},
            {title: "Battle Against a True Hero", source: "Undertale", video: "ulFnK6JEoD8", duration: "4:34", soundcloud: "https://soundcloud.com/turnute/battle-against-a-true-hero"},
            {title: "Waterfall", source: "Undertale", video: "kvPRysJDgnY", duration: "7:05", soundcloud: "https://soundcloud.com/turnute/waterfall-undertale"},
            {title: "VS. Ridley", source: "Super Metroid", video: "PyiXJFzJJ_4", duration: "7:39", soundcloud: "https://soundcloud.com/turnute/vs-ridley-super-metroid"},
            {title: "Megalovania", source: "Undertale", video: "O2mPCTTpVzk", duration: "7:21", soundcloud: "https://soundcloud.com/turnute/megalovania-undertale"}
        ]
    }
};
