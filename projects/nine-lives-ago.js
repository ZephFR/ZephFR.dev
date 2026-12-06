const translations = {
    "fr": {
        "back": "← Retour aux projets",
        "backHome": "Retour à l’accueil ↑",
        "award": "1ʳᵉ place — ICAN × MSI Game Jam",
        "lead": "Un jeu dans lequel le joueur coopère avec ses vies précédentes pour surmonter des obstacles.",
        "roleLabel": "RÔLE",
        "engineLabel": "MOTEUR",
        "contextLabel": "CONTEXTE",
        "focusLabel": "COMPÉTENCES",
        "technicalLink": "Découvrir mon travail ↓",
        "mediaLink": "Voir les interviews ↓",
        "overview": "Nine Lives Ago repose sur des cycles de 30 secondes : les actions du joueur sont enregistrées, puis rejouées par des clones lors des vies suivantes. Le joueur peut ainsi coopérer avec jusqu’à huit versions précédentes de lui-même.",
        "responsibilityTitle": "Ma contribution",
        "responsibility": "J’ai travaillé sur les systèmes d’enregistrement et de replay, la capture et la restitution de la voix, les interactions avec l’environnement ainsi que le contrôleur du joueur. Les sections suivantes présentent mes contributions personnelles au projet collectif.",
        "overviewTitle": "Le projet",
        "replayIntro": "J’ai développé le système qui permet d’enregistrer une vie du joueur et de la rejouer à travers un clone. Les données de replay sont organisées dans une Queue<ReplayData>, afin de conserver les actions enregistrées dans leur ordre chronologique.",
        "record": "Enregistrer",
        "store": "Conserver les données",
        "playback": "Rejouer avec un clone",
        "replayCycle": "À chaque nouveau cycle, les vies précédentes deviennent des acteurs du niveau tandis que le joueur enregistre une nouvelle séquence. Le système est intégré à la réapparition et au redémarrage du joueur.",
        "demoTitle": "Visualisation des cycles",
        "demoSimplified": "Schéma simplifié",
        "lifeLabel": "Vie actuelle",
        "activePlayer": "Joueur actif",
        "pastClone": "Clone précédent",
        "demoNote": "Ce schéma illustre l’accumulation des clones, et non le fonctionnement interne exact du code Unity.",
        "voiceIntro": "En complément des actions, j’ai développé un système d’enregistrement du microphone et de restitution de la voix par les clones. Chaque clone peut ainsi reproduire la voix enregistrée lors de sa vie correspondante.",
        "mic": "Microphone",
        "audio": "Enregistrement audio",
        "cloneAudio": "Restitution par le clone",
        "headScale": "J’ai également relié l’intensité sonore à l’échelle de l’os de la tête du personnage, afin de donner un retour visuel aux voix enregistrées.",
        "interIntro": "J’ai développé un système d’interaction basé sur un raycast et une interface IInteractible. Cette approche sépare la détection d’un objet de son comportement spécifique.",
        "input": "Interaction du joueur",
        "ray": "Raycast",
        "iface": "IInteractible",
        "interObjects": "J’ai aussi travaillé sur les boutons et les plaques de pression, qui permettent aux personnages d’interagir avec les mécanismes du niveau.",
        "controllerText": "J’ai travaillé sur les déplacements du joueur à l’aide du Character Controller de Unity, ainsi que sur la réapparition et le redémarrage, en lien avec la boucle de replay.",
        "replayNav": "Enregistrement & Replay ↗",
        "voiceNav": "Voix ↗",
        "interNav": "Interactions ↗",
        "controllerNav": "Contrôleur ↗",
        "replayTitle": "Enregistrement & Replay",
        "voiceTitle": "Enregistrement & restitution de la voix",
        "interTitle": "Système d’interaction",
        "controllerTitle": "Contrôleur du joueur",
        "contribTitle": "Mes contributions techniques",
        "awardTitle": "Première place",
        "awardText": "Nine Lives Ago a remporté la première place du Game Jam.",
        "interviewText": "Retrouvez l’interview de notre équipe sur Instagram et TikTok.",
        "igdesc": "Interview de l’équipe",
        "iglink": "Voir l’interview ↗",
        "ttdesc": "Interview de l’équipe",
        "ttlink": "Voir l’interview ↗",
        "mediaTitle": "Prix et interviews",
        "teamIntro": "Nine Lives Ago est un projet réalisé en équipe dans le cadre du Game Jam.",
        "teamTitle": "Équipe et crédits"
    },
    "en": {
        "back": "← Back to projects",
        "backHome": "Back to homepage ↑",
        "award": "1st Place — ICAN × MSI Game Jam",
        "lead": "A game where players cooperate with their past selves to overcome challenges.",
        "roleLabel": "ROLE",
        "engineLabel": "ENGINE",
        "contextLabel": "CONTEXT",
        "focusLabel": "FOCUS",
        "technicalLink": "Explore my work ↓",
        "mediaLink": "Watch the interviews ↓",
        "overview": "Nine Lives Ago is built around 30-second cycles: player actions are recorded and then replayed by clones during subsequent lives. The player can cooperate with up to eight previous versions of themselves.",
        "responsibilityTitle": "My contribution",
        "responsibility": "I worked on the recording and replay systems, voice capture and playback, environmental interactions and the player controller. The following sections describe my personal contributions to the team project.",
        "overviewTitle": "Project overview",
        "replayIntro": "I developed the system that records a player’s life and replays it through a clone. Replay data is organised in a Queue<ReplayData> to retain the chronological order of recorded actions.",
        "record": "Record",
        "store": "Store replay data",
        "playback": "Replay through a clone",
        "replayCycle": "With each new cycle, previous lives become actors in the level while the player records a new sequence. The system is integrated with player respawning and restarting.",
        "demoTitle": "Life cycle visualisation",
        "demoSimplified": "Simplified illustration",
        "lifeLabel": "Current life",
        "activePlayer": "Active player",
        "pastClone": "Previous clone",
        "demoNote": "This diagram illustrates the accumulation of clones rather than the exact internal Unity implementation.",
        "voiceIntro": "Alongside player actions, I developed microphone recording and voice playback for clones. Each clone can reproduce the voice recorded during its corresponding life.",
        "mic": "Microphone",
        "audio": "Audio recording",
        "cloneAudio": "Clone playback",
        "headScale": "I also linked audio intensity to the scale of the character’s head bone, providing visual feedback for recorded speech.",
        "interIntro": "I developed an interaction system based on a raycast and an IInteractible interface. This separates object detection from the object’s specific behaviour.",
        "input": "Player interaction",
        "ray": "Raycast",
        "iface": "IInteractible",
        "interObjects": "I also worked on buttons and pressure plates, allowing characters to interact with level mechanisms.",
        "controllerText": "I worked on player movement using Unity’s Character Controller, as well as respawning and restarting in connection with the replay loop.",
        "replayNav": "Recording & Replay ↗",
        "voiceNav": "Voice ↗",
        "interNav": "Interactions ↗",
        "controllerNav": "Controller ↗",
        "replayTitle": "Recording & Replay",
        "voiceTitle": "Voice Recording & Playback",
        "interTitle": "Interaction System",
        "controllerTitle": "Player Controller",
        "contribTitle": "My technical contributions",
        "awardTitle": "First Place",
        "awardText": "Nine Lives Ago won first place at the Game Jam.",
        "interviewText": "Watch our team interview on Instagram and TikTok.",
        "igdesc": "Team interview",
        "iglink": "Watch the interview ↗",
        "ttdesc": "Team interview",
        "ttlink": "Watch the interview ↗",
        "mediaTitle": "Awards & interviews",
        "teamIntro": "Nine Lives Ago is a team project developed during the Game Jam.",
        "teamTitle": "Team & credits"
    }
};
let language = "fr";

// Restore the language selected on the homepage
try {
    language = localStorage.getItem("zeph-language") || "fr";
} catch (error) {
    console.warn("Language preference unavailable", error);
}

if (!translations[language]) {
    language = "fr";
}


function setLanguage(lang) {

    if (!translations[lang]) return;

    language = lang;

    document.documentElement.lang = lang;

    // Translate text
    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;
        const translation = translations[lang][key];

        if (translation !== undefined) {
            element.textContent = translation;
        }

    });

    // Update language buttons
    document.querySelectorAll(".lang-button").forEach(button => {

        button.setAttribute(
            "aria-pressed",
            String(button.dataset.lang === lang)
        );

    });

    if (typeof updateLives === "function") updateLives();

    // Remember selection
    try {
        localStorage.setItem("zeph-language", lang);
    } catch (error) {
        console.warn("Could not save language", error);
    }
}


// Language buttons
document.querySelectorAll(".lang-button").forEach(button => {

    button.addEventListener("click", () => {
        setLanguage(button.dataset.lang);
    });

});

// Initial translation




const lifeRange = document.querySelector("#life-range");
const lifeOutput = document.querySelector("#life-output");
const lifeTracks = document.querySelector("#life-tracks");
function updateLives() {
    const life = Number(lifeRange.value);
    lifeOutput.textContent = `${life} / 9`;
    lifeTracks.replaceChildren();
    for (let i = 1; i <= life; i++) {
        const row = document.createElement("div");
        row.className = "life-track";
        const label = document.createElement("span");
        label.textContent = `${language === "fr" ? "Vie" : "Life"} ${i}`;
        const bar = document.createElement("div");
        bar.className = `life-bar${i === life ? " current" : ""}`;
        bar.setAttribute("aria-hidden", "true");
        row.append(label, bar);
        lifeTracks.append(row);
    }
}
lifeRange.addEventListener("input", updateLives);
setLanguage(language);
document.getElementById("year").textContent = new Date().getFullYear();
const gameplayVideoUrl = "";
if (gameplayVideoUrl) {
    const media = document.getElementById("gameplay-media");
    const iframe = document.createElement("iframe");
    iframe.className = "gameplay-video";
    iframe.src = gameplayVideoUrl;
    iframe.title = "Nine Lives Ago — Gameplay";
    iframe.loading = "lazy";
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share";
    media.append(iframe);
    media.hidden = false;
}
