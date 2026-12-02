// 1. Dissolvenza immagine Hero allo scorrimento
const heroBg = document.getElementById("heroBg");
const heroContent = document.getElementById("heroContent");

window.addEventListener("scroll", () => {
  const scrollPosition = window.scrollY;
  const windowHeight = window.innerHeight;
  const opacity = Math.max(0, 1 - scrollPosition / (windowHeight * 0.75));
  
  if (heroBg) {
    heroBg.style.opacity = opacity;
  }
  if (heroContent) {
    heroContent.style.opacity = opacity;
    heroContent.style.transform = `translateY(${scrollPosition * 0.2}px)`;
  }
});

// 2. Dati dei progetti per i 5 anni di scuola superiore (Timeline)
const schoolProjects = {
  1: {
    yearText: "1° Anno di Superiori",
    title: "Primi Passi col Web",
    tech: "HTML5 & CSS3",
    desc: "Il primo sito web sviluppato per apprendere la formattazione, la struttura di un ipertesto e l'organizzazione dei layout.",
    link: "https://github.com/"
  },
  2: {
    yearText: "2° Anno di Superiori",
    title: "Algoritmi & Basi di Programmazione",
    tech: "C++ / Flowchart",
    desc: "Studio e implementazione dei primi costrutti logici: condizioni, cicli iterativi, array e funzioni modulari.",
    link: "https://github.com/"
  },
  3: {
    yearText: "3° Anno di Superiori",
    title: "Programmazione ad Oggetti",
    tech: "Java / OOP",
    desc: "Sviluppo di applicazioni desktop strutturate ad oggetti con interfacce grafiche ed esportazione dati su file locali.",
    link: "https://github.com/"
  },
  4: {
    yearText: "4° Anno di Superiori",
    title: "Applicazioni Web & Database",
    tech: "JavaScript, PHP & MySQL",
    desc: "Piattaforma dinamica con gestione account, interrogazione di query relazionali e manipolazione del DOM in tempo reale.",
    link: "https://github.com/"
  },
  5: {
    yearText: "5° Anno di Superiori",
    title: "Progetto di Esame di Stato",
    tech: "Full-Stack Web App & REST API",
    desc: "Applicazione web completa creata per la maturità, dotata di architettura responsive e interfacciamento con API esterne.",
    link: "https://github.com/"
  }
};

// 3. Dati dei Temi d'Italiano (Bella e Brutta Copia)
const essays = {
  orwell: {
    bella: `
      <header class="essay-header">
        <div class="essay-meta-top">
          <span class="author">Alex Gaita</span>
          <span class="date">Prova d'Italiano — 28/03/2026</span>
          <span class="final-grade">Voto: 7</span>
        </div>
        
        <div class="teacher-main-note notes-element">
          ✍️ <strong>Giudizio della Prof:</strong> "C'è un po' di confusione ideologica."
        </div>

        <h2 class="traccia-title">Traccia: <em>Che caratteristiche si possono trovare in comune tra un maiale ed un essere umano?</em></h2>
      </header>

      <div class="essay-body">
        <div class="page-divider">Pagina 1</div>
        <p>
          Eric Arthur Blair, noto come George Orwell, fu un celebre giornalista e romanziere nella Gran Bretagna degli anni '30. Nacque a Motihari in Bengala, India 
          <span class="note-inline notes-element">[Nota Prof: giovinezza?]</span>. 
          Sin dalla sua permanenza in India possedeva un disprezzo per il Socialismo che ebbe origine e diffusione, nel post abbattimento dell'Impero Russo e agli albori dell'Unione Sovietica 
          <span class="note-inline notes-element">[Nota Prof: No. In realtà era socialista, solo dopo rimane deluso]</span>. 
          Questo suo disprezzo tuttavia, non nacque per la visione di pensiero per la quale l'URSS si millantava di essere, ma per il come quest'ultimi l'applicavano.
        </p>

        <p>
          La sua visione di pensiero si basava sulle fondamenta dell'uguaglianza Socialista e la libertà espressiva della Democrazia, dando origine a questa visione denominata Socialismo Democratico. Una delle "regole fondamentali" di questo suo idealismo era la "Comune Decenza" (Common Decency), che si basava sull'onestà ordinaria, il buon senso, la solidarietà spontanea e l'altruismo. Riteneva che il movimento di sinistra "ideologico" comportasse...
        </p>

        <div class="teacher-footer-note notes-element">
          📌 <strong>Nota a piè pagina (Prof):</strong> "Era nemico dello Stalinismo, non del socialismo."
        </div>

        <div class="page-divider">Pagina 2</div>
        <p>
          ...una minaccia. Utilizzando le sue doti da giornalista condivise tramite saggi, come per esempio: "La Politica e la Lingua Inglese" (<em>Politics and the English Language</em>), il suo odio il totalitarismo e le sue attuali visioni politiche. Nel 1936-1939 si batté contro il Fascismo di Francisco Franco in Spagna 
          <span class="note-inline notes-element">[Nota Prof: partecipando alle Guerre di Spagna]</span>.
        </p>

        <p>
          Ho scelto questo libro perché noto un interesse per questo autore e le sue opere come: "1984" e "la fattoria degli animali", il suo stile di scrittura e la sua, come per esempio, critica di una visione di pensiero e cattiva gestione di esso tramite la scrittura, come per esempio nel "Comune Decenza" oppure nel romanzo "Fattoria degli animali", quest'ultima una delle sue opere più famose.
        </p>

        <p>
          "La Fattoria degli animali" parla di come gli animali all'interno della fattoria siano stanchi dei continui maltrattamenti da parte della razza umana, come dice a pagina dodici, riga quinta-ottava:
        </p>

        <blockquote class="quote-box">
          "Nasciamo, ci danno da mangiare quel tanto che basta a mantenere il respiro nel nostro corpo, e chi tra noi è in grado di farlo è costretto a lavorare fino all'ultimo atomo delle sue forze"
        </blockquote>

        <div class="page-divider">Pagina 3</div>
        <p>
          ...decidendo così di ribellarsi. Con l'andare avanti del racconto gli anni sopraggiungono ed è possibile notare come, i maiali, coloro che "guidarono" questa riforma, utilizzano il mezzo della loro conoscenza come strumento per instaurare un governo, proprio come gli umani, che suddivideva i vari animali in "gruppi sociali", fino a raggiungere una forma di totalitarismo nella quale i maiali erano "più uguali" degli altri animali, infrangendo completamente l'origine della rivolta.
        </p>

        <p>Una frase celebre che Orwell scrisse per "riassumere" questo concetto è:</p>

        <blockquote class="quote-box">
          "Le creature fuori guardavano dal maiale all'uomo, dall'uomo al maiale e di nuovo dal maiale all'uomo, ma era ormai impossibile distinguere l'uno dall'altro."<br>
          <small class="quote-source">(pagina centododici; riga seconda - quarta)</small>
        </blockquote>

        <p>
          I tratti fondamentali di questo racconto sono come utilizza, inizialmente, il senso di giustizia che viene instaurato all'inizio di ogni governo, facendo già prevedere che piega avrebbe preso questo racconto. Noi lettori, notando la "natura" malinconica di questo racconto, non possiamo anche non notare la satira che voleva instaurare nei riguardi dell'Unione Sovietica.
        </p>

        <div class="page-divider">Pagina 4</div>
        <p>
          George Orwell ci vuole far notare la progressiva violenza e perdita di controllo delle persone al comando della fattoria.
        </p>

        <p>
          In conclusione questo brano è la rappresentazione romanzata della caduta dell'URSS. In questo racconto qual è la caratteristica che accomuna il maiale all'uomo? Il bisogno inestimabile di volere sempre più potere e controllo.
        </p>

        <div class="teacher-footer-note notes-element">
          📌 <strong>Nota finale (Prof):</strong> "L'URSS cadde nel 1991, il 25 dicembre. Quello che critica Orwell è il tradimento degli ideali iniziali del comunismo."
        </div>
      </div>
    `
  },

  carducci: {
    bella: `
      <header class="essay-header">
        <div class="essay-meta-top">
          <span class="author">Alex Gaita</span>
          <span class="date">Tema d'Italiano (Bella Copia) — 04/11/2026</span>
          <span class="final-grade">Voto: 7</span>
        </div>

        <div class="rubric-bar notes-element">
          ✍️ <strong>Valutazione Prof:</strong> Correttezza: 2 &bull; Conoscenze culturali: 1,5 &bull; Analisi: 2
        </div>

        <h2 class="traccia-title">Analisi della lirica <em>"Pianto Antico"</em> di Giosuè Carducci</h2>
      </header>

      <div class="essay-body">
        <div class="page-divider">Bella Copia — Pagina 1</div>
        <p>
          Nella lirica "Pianto Antico" Carducci descrive il suo stato mentale e fisico nella quale si trova.
        </p>

        <p>
          Il "Pianto Antico", preso dalla sua raccolta poetica "Rime nuove", vuole descrivere il sentimento di 
          <span class="strike-wrong">lutto</span> <span class="note-inline notes-element">[Prof: ?]</span> 
          della quale ogni genitore prova nella perdita di un figlio.
        </p>

        <p>
          Nel componimento si parla di come suo figlio, Dante, che viene descritto come un verde melograno che sta germogliando, all'interno di un giardino 
          <span class="strike-wrong">il</span> <span class="note-inline notes-element">[Prof: nel]</span> 
          quale il sole sta colpendo con i suoi raggi 
          <span class="strike-wrong">colorosi</span> <span class="note-inline notes-element">[Prof: caldi]</span> 
          e pieni di vita. Carducci continua descrivendolo come "la sua" pianta, la quale viene percossa e sta soffrendo ed è il suo unico amore rimasto, si trova sotto la terra fredda e buia, senza emozioni, né vita.
        </p>

        <p>
          La struttura che Carducci utilizza sono divise in sette sillabe, chiamate settenari, ci permette di avere una "profondità" del poema più "personale" e notare come il poeta abbia suddiviso in: le prime due strofe, con una descrizione amorosa nei confronti di suo...
        </p>

        <div class="page-divider">Bella Copia — Pagina 2</div>
        <p>
          ...figlio, invece nelle due rimanenti descrive il suo dolore nella perdita di questo suo "germoglio".
        </p>

        <p>
          Un altro dettaglio che ci aiuta a "sentire" questo poema personalmente è il suo utilizzo delle allitterazioni presenti, come il suo utilizzo delle parole finenti con {r} e la presenza prevalente di parole con {m; t} e vocali chiuse, che infieriscono nell'atmosfera del poema.
        </p>
      </div>
    `,

    brutta: `
      <header class="essay-header">
        <div class="essay-meta-top">
          <span class="author">Alex Gaita</span>
          <span class="date">Brutta Copia &amp; Scaletta — 04/11/2026</span>
          <span class="final-grade">Appunti Preparatori</span>
        </div>

        <h2 class="traccia-title">Scaletta e Domande Guida: <em>"Pianto Antico"</em></h2>
      </header>

      <div class="essay-body">
        <div class="page-divider">Domande della Traccia</div>
        <ol class="scaletta-list">
          <li>Spiega il titolo.</li>
          <li>Riassumi il contenuto della lirica in tre righe.</li>
          <li>Scrivi la parafrasi del componimento.</li>
          <li>Di quante sillabe ti sembra composto ogni verso; qual è il suo nome?</li>
          <li>Segnala e analizza l'opposizione tra vita e morte presente nel componimento.</li>
          <li>Segnala le allitterazioni presenti e spiegare il significato (perché sono usate e qual è il senso dell'autore): (r) (m) (t).</li>
          <li>Individua e spiega le metafore.</li>
          <li>In quali versi (da autore) si individua il dolore del poeta? Spiega il senso.</li>
          <li>Significato simbolico del melograno.</li>
          <li>Perché non cita mai il nome del figlio.</li>
        </ol>

        <div class="page-divider">Appunti &amp; Risposte in Brutta</div>
        <p><strong>Titolo:</strong> Pianto antico &rarr; lutto universale.</p>
        <ol class="scaletta-list">
          <li>Parla del dolore che tutti i genitori provano alla perdita di un figlio.</li>
          <li>Carducci parla di suo figlio durante la maggioranza dell'opera e crea paragoni tra la natura "viva" (il verde melograno) e descrive l'ambiente circostante sgargiante (nei limiti del suo stile classico). Invece negli ultimi quattro versi si nota il cambiamento di tono della lirica, prendendo una svolta cupa e drammatica.</li>
          <li><span class="empty-note">(vuoto — parafrasi non svolta in brutta)</span></li>
          <li>7 - settenari: ogni verso è suddiviso in settenari.</li>
          <li>L'opposizione che si può notare nel componimento: per la vita: <em>"il verde melograno da' bei vermigli fiori"</em> - <em>"rinverdì tutto or ora, e giugno lo ristora"</em> (nel 1° descrive suo figlio come una pianta giovane che germoglia; nel 2° viene descritto l'ambiente nella quale stava germogliando, un ambiente solare). Invece per la morte si nota negli ultimi 2 versi: <em>"né il sol più ti rallegra, né ti risveglia amor"</em>, si transita dal descrivere...</li>
          <li>(r) (m) (t) &rarr; vengono usate per rendere l'atmosfera più cupa {"vermigli fiori"} - {*}.</li>
          <li><em>"il verde melograno, da' bei vermigli fiori"</em>.</li>
          <li>Nelle ultime 3-4 strofe viene rappresentato il suo dolore.</li>
          <li>La vita e la nascita (senza nominare suo figlio).</li>
          <li>Perché non scrive solo del suo dolore ma parla "per tutti" (proclamato poeta-vate da Vittorio Emanuele II).</li>
        </ol>
      </div>
    `
  }
};

// Funzione riutilizzabile per chiudere un <dialog> cliccando fuori dal riquadro
function enableBackdropClose(dialogElement) {
  if (!dialogElement) return;

  dialogElement.addEventListener("click", (event) => {
    const rect = dialogElement.getBoundingClientRect();
    const clickedOutside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;

    if (clickedOutside) {
      dialogElement.close();
    }
  });
}

// 4. Gestione Modale Progetti (Timeline)
const projectModal = document.getElementById("project-modal");
const modalTag = document.getElementById("modal-tag");
const modalTitle = document.getElementById("modal-title");
const modalTech = document.getElementById("modal-tech");
const modalDesc = document.getElementById("modal-desc");
const modalLink = document.getElementById("modal-link");
const closeProjectBtn = document.getElementById("close-modal");

document.querySelectorAll(".node-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const year = button.dataset.year;
    const data = schoolProjects[year];

    if (data && projectModal) {
      modalTag.textContent = data.yearText;
      modalTitle.textContent = data.title;
      modalTech.textContent = `Tecnologie: ${data.tech}`;
      modalDesc.textContent = data.desc;
      modalLink.href = data.link;
      projectModal.showModal();
    }
  });
});

if (closeProjectBtn) {
  closeProjectBtn.addEventListener("click", () => projectModal.close());
}
enableBackdropClose(projectModal);

// 5. Gestione Modale Temi d'Italiano (con switcher Bella / Brutta)
const essayModal = document.getElementById("essay-modal");
const essayContainer = document.getElementById("essay-container");
const versionTabs = document.getElementById("version-tabs");
const versionButtons = document.querySelectorAll(".version-btn");
const closeEssayBtn = document.getElementById("close-essay");

let currentEssayId = null;

function renderEssayVersion(essayId, version) {
  const essayData = essays[essayId];
  if (!essayData || !essayContainer) return;

  // Mostra i tab Bella/Brutta solo se il tema ha una brutta copia
  if (essayData.brutta) {
    versionTabs.hidden = false;
  } else {
    versionTabs.hidden = true;
  }

  // Aggiorna lo stato attivo dei bottoni tab
  versionButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.version === version);
  });

  // Inserisce il testo corrispondente e riporta lo scroll in alto
  essayContainer.innerHTML = essayData[version] || essayData.bella;
  essayModal.scrollTop = 0;
}

document.querySelectorAll(".essay-card").forEach((card) => {
  card.addEventListener("click", () => {
    currentEssayId = card.dataset.essay;
    renderEssayVersion(currentEssayId, "bella");
    if (essayModal) {
      essayModal.showModal();
    }
  });
});

versionButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (currentEssayId) {
      renderEssayVersion(currentEssayId, btn.dataset.version);
    }
  });
});

if (closeEssayBtn) {
  closeEssayBtn.addEventListener("click", () => essayModal.close());
}
enableBackdropClose(essayModal);

// 6. Toggle Note del Docente
const toggleNotesCheckbox = document.getElementById("toggleNotes");
const modalEssayContent = document.querySelector(".modal-essay-content");

if (toggleNotesCheckbox && modalEssayContent) {
  toggleNotesCheckbox.addEventListener("change", () => {
    modalEssayContent.classList.toggle("hide-notes", !toggleNotesCheckbox.checked);
  });
}