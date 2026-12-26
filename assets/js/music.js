/* Le contenu de la page se modifie dans music-data.js. */
(() => {
    "use strict";

    const el = (tag, className = "", text = "") => {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text) node.textContent = text;
        return node;
    };

    const youtube = id => "https://www.youtube.com/watch?v=" + encodeURIComponent(id);
    const thumbnail = id => "https://i.ytimg.com/vi/" + encodeURIComponent(id) + "/hqdefault.jpg";
    const byId = id => document.getElementById(id);

    function videoLink(track, className) {
        const link = el("a", className);
        link.href = youtube(track.video);
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.setAttribute("aria-label", "Regarder " + track.title + " sur YouTube");
        return link;
    }

    function poster(track, eager = false) {
        const cover = el("div", "music-poster");
        const img = el("img");
        img.alt = "";
        img.width = 480;
        img.height = 360;
        img.loading = eager ? "eager" : "lazy";
        img.decoding = "async";
        img.src = thumbnail(track.video);
        img.addEventListener("error", () => img.remove(), {once: true});

        const play = el("span", "music-poster__play", "▶");
        play.setAttribute("aria-hidden", "true");
        cover.append(img, play);

        if (track.duration) {
            cover.append(el("span", "music-poster__duration", track.duration));
        }
        return cover;
    }

    function renderSelection(targetId, tracks) {
        const target = byId(targetId);
        for (const track of tracks) {
            const card = el("article", "music-feature");
            const link = videoLink(track, "music-feature__link");

            const info = el("div", "music-feature__info");
            info.append(el("h3", "", track.title));
            if (track.source && track.source !== track.title) {
                info.append(el("p", "music-feature__source", track.source));
            }
            if (track.year) {
                const year = el("time", "music-feature__year", String(track.year));
                year.dateTime = String(track.year);
                info.append(year);
            }
            link.append(poster(track), info);
            card.append(link);
            target.append(card);
        }
    }

    function renderCarousel(project) {
        const carousel = byId("music-muvideo-carousel");
        const stage = byId("music-muvideo-stage");
        const dots = byId("music-muvideo-dots");
        const prev = byId("music-muvideo-prev");
        const next = byId("music-muvideo-next");
        const title = byId("music-muvideo-track-title");
        const source = byId("music-muvideo-track-source");
        const soundcloud = byId("music-muvideo-track-soundcloud");
        const year = byId("music-muvideo-year");
        if (project.year) {
            year.textContent = String(project.year);
            year.dateTime = String(project.year);
        }

        const tracks = project.tracks;
        if (!tracks.length) {
            carousel.hidden = true;
            return;
        }
        let current = 0;
        const buttons = [];
        const slides = [];

        tracks.forEach((track, i) => {
            const slide = videoLink(track, "music-carousel__slide");
            slide.append(poster(track, i === 0));
            slide.hidden = i !== 0;
            stage.append(slide);
            slides.push(slide);
            const dot = el("button", "music-carousel__dot", String(i + 1));
            dot.type = "button";
            dot.setAttribute("aria-label", "Clip " + (i + 1) + " : " + track.title);
            dot.addEventListener("click", () => show(i));
            dots.append(dot);
            buttons.push(dot);
        });

        function show(index) {
            current = (index + tracks.length) % tracks.length;
            const track = tracks[current];
            slides.forEach((slide, i) => { slide.hidden = i !== current; });
            buttons.forEach((button, i) => {
                button.classList.toggle("is-active", i === current);
                if (i === current) button.setAttribute("aria-current", "true");
                else button.removeAttribute("aria-current");
            });
            title.textContent = track.title;
            source.textContent = track.source;
            soundcloud.href = track.soundcloud || project.soundcloud;
            soundcloud.setAttribute("aria-label", track.title + " sur SoundCloud");
        }

        prev.addEventListener("click", () => show(current - 1));
        next.addEventListener("click", () => show(current + 1));

        carousel.addEventListener("keydown", event => {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                event.preventDefault();
                show(current + (event.key === "ArrowLeft" ? -1 : 1));
            }
        });
        if (tracks.length < 2) {
            prev.hidden = true;
            next.hidden = true;
            dots.hidden = true;
        }
        show(0);
    }

    renderSelection("music-compositions", MUSIC_DATA.compositions);
    renderSelection("music-arrangements", MUSIC_DATA.arrangements);
    renderCarousel(MUSIC_DATA.muvideo);
})();
