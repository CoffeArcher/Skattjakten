let chapters = [
    "Kapitel 1: Du vaknar i en mörk grotta. En gammal karta ligger bredvid dig.",
    "Kapitel 2: Du går längre in i grottan och hittar en rostig nyckel.",
    "Kapitel 3: En tjuv försöker stjäla din karta, men du lyckas fly.",
    "Kapitel 4: Du når skattkammaren, men en väktare blockerar vägen.",
    "Kapitel 5: Du besegrar väktaren och hittar skatten!"
];

let inventory = [];

let currentChapter = 0;

function nextChapter() {
    if (currentChapter < chapters.length) {
        document.getElementById("chapter").innerText = chapters[currentChapter];
        if (currentChapter === 0) {
            inventory.push("Karta");
        } else if (currentChapter === 1) {
            inventory.push("Nyckel");
        } else if (currentChapter === 3) {
            inventory.push("Svärd");
        }
        updateInventory();
        currentChapter++;
    } else {
        document.getElementById("chapter").innerText = "Spelet är slut. Du har hittat skatten!";
    }
}

function updateInventory() {
    const list = document.getElementById("inventory-list");
    list.innerHTML = "";
    inventory.forEach(item => {
        const li = document.createElement("li");
        li.innerText = item;
        list.appendChild(li);
    });
}

// Start the game with the first chapter
nextChapter();
