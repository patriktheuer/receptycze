// Rozšířená databáze receptů
const recepty = [
    {
        nazev: "Svíčková na smetaně",
        ingredience: ["Hovězí zadní", "Kořenová zelenina", "Smetana ke šlehání", "Brusinky", "Knedlík"],
        postup: "Kořenovou zeleninu orestujeme na másle, přidáme maso a koření, podlijeme a pečeme do měkka. Maso vyjmeme, zeleninu rozmixujeme, zjemníme smetanou a dochutíme citronem a cukrem."
    },
    {
        nazev: "Babiččina bábovka",
        ingredience: ["Polohrubá mouka", "Cukr krupice", "Vejce", "Mléko", "Olej", "Kakao"],
        postup: "Žloutky utřeme s cukrem a olejem. Přidáme mléko, mouku s práškem do pečiva a nakonec opatrně vmícháme sníh z bílků. Část těsta obarvíme kakaem a pečeme ve formě na 180 °C cca 45 minut."
    },
    {
        nazev: "Rychlá česnečka",
        ingredience: ["Česnek (6 stroužků)", "Brambory", "Silný vývar", "Majoránka", "Krutony", "Sýr"],
        postup: "Brambory nakrájíme na kostičky a uvaříme ve vývaru do měkka. Těsně před koncem přidáme prolisovaný česnek, majoránku, sůl a pepř. Na talíři zdobíme krutony a strouhaným sýrem."
    },
    {
        nazev: "Domácí pizza",
        ingredience: ["Hladká mouka", "Droždí", "Voda", "Olivový olej", "Rajčatové sugo", "Mozzarella"],
        postup: "Z mouky, vody, droždí, soli a oleje vypracujeme těsto a necháme hodinu kynout. Vyválíme tenkou placku, potřeme sugem, poklademe sýrem a pečeme na maximální teplotu cca 8-10 minut."
    },
    {
        nazev: "Těstoviny s pestem",
        ingredience: ["Těstoviny", "Bazalkové pesto", "Parmazán", "Piniové oříšky", "Cherry rajčata"],
        postup: "Těstoviny uvaříme v osolené vodě al dente (na skus). Scedíme, promícháme s kvalitním bazalkovým pestem, ozdobíme oříšky a rajčaty a navrch nastrouháme parmazán."
    },
    {
        nazev: "Čokoládové brownie",
        ingredience: ["Hořká čokoláda", "Máslo", "Cukr", "Vejce", "Kakao", "Hladká mouka"],
        postup: "Čokoládu rozpustíme s máslem. Přimícháme cukr, vejce a nakonec mouku s kakaem. Těsto nalijeme do formy a pečeme na 180 °C zhruba 20 minut, střed musí zůstat lehce vláčný."
    },
    {
        nazev: "Kuřecí kari",
        ingredience: ["Kuřecí prsa", "Kari koření", "Kokosové mléko", "Cibule", "Zázvor", "Rýže"],
        postup: "Na oleji orestujeme cibuli a zázvor, přidáme kostky kuřecího masa a kari koření. Když se maso zatáhne, zalijeme ho kokosovým mlékem a dusíme 15 minut. Podáváme s jasmínovou rýží."
    },
    {
        nazev: "Avokádový toust",
        ingredience: ["Zralé avokádo", "Chléb", "Citronová šťáva", "Sůl, pepř", "Chilli", "Vejce"],
        postup: "Avokádo rozmačkáme vidličkou, zakápneme citronem, osolíme a opepříme. Chléb opečeme dokřupava, namažeme avokádem a navrch položíme ztracené nebo volské oko. Posypeme chilli."
    }
];

const tlacitko = document.getElementById('btnRecepty');
const kontejner = document.getElementById('receptyContainer');

// Nejprve do HTML vygenerujeme všechny recepty (aby byly připravené)
recepty.forEach(recept => {
    const ingredienceList = recept.ingredience.map(ing => `<li>${ing}</li>`).join('');

    const karta = document.createElement('div');
    karta.className = 'recept-karta';
    karta.innerHTML = `
        <h3>${recept.nazev}</h3>
        <strong>Ingredience:</strong>
        <ul>${ingredienceList}</ul>
        <div class="postup-sekce">
            <strong>Přímý postup:</strong>
            <p>${recept.postup}</p>
        </div>
    `;

    // Přidáme funkci: Kliknutím na kartu se rozbalí/zabalí postup
    karta.addEventListener('click', () => {
        karta.classList.toggle('active');
    });

    kontejner.appendChild(karta);
});

// Hlavní tlačítko: Funkce Zapnout / Vypnout (Toggle)
tlacitko.addEventListener('click', () => {
    // Pokud jsou recepty skryté
    if (kontejner.style.display === "none" || kontejner.style.display === "") {
        kontejner.style.display = "grid";      // Zobrazíme mřížku s recepty
        tlacitko.textContent = "Skrýt recepty"; // Změníme text tlačítka
    } else {
        // Pokud už jsou zobrazené
        kontejner.style.display = "none";        // Schováme je
        tlacitko.textContent = "Zobrazit recepty"; // Vrátíme původní text
        
        // Bonus: Při zavření hlavního menu zavřeme i všechny rozbalené postupy
        document.querySelectorAll('.recept-karta').forEach(k => k.classList.remove('active'));
    }
});