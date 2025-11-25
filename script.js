let pdfCount = 0; // Zähler für PDFs

// Passwortschutz
function checkPW() {
    const pw = document.getElementById("pw").value;
    if (pw === "Dolpheen2025") {
        document.getElementById("password-screen").style.display = "none";
    } else {
        document.getElementById("pw-msg").textContent = "Falsches Passwort!";
    }
}

// Neues Projekt hinzufügen
function addJob() {
    const container = document.getElementById("jobs-container");
    const newJob = document.createElement("div");
    newJob.className = "job-entry";
    newJob.innerHTML = `
        <label>Zeitraum</label>
        <input class="zeitraum" placeholder="MM/YYYY - aktuell">
        <label>Rolle</label>
        <input class="rolle" placeholder="Softwaretester">
        <label>Projekt / Branche</label>
        <input class="projekt" placeholder="Bankwesen / Privat">
        <label>Tätigkeiten</label>
        <textarea class="taetigkeiten" placeholder="Beschreibung der Aufgaben"></textarea>
        <label>Werkzeuge / Technologien</label>
        <textarea class="tools" placeholder="Selenium, TestNG ..."></textarea>
    `;
    container.appendChild(newJob);
}

// PDF erstellen
function generatePDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ format: 'a4' });

    // Formulardaten sammeln
    const name = document.getElementById("name").value || "Mitarbeiter";
    const geburtsjahr = document.getElementById("geburtsjahr").value || "";
    const staat = document.getElementById("staat").value || "";
    const kurzbeschreibung = document.getElementById("kurzbeschreibung").value || "";
    const muttersprache = document.getElementById("muttersprache").value || "";
    const sprachen = document.getElementById("sprachen").value || "";
    const zertifikate = document.getElementById("zertifikate").value || "";
    const technologien = document.getElementById("technologien").value || "";

    // Blauer Kasten links
    doc.setFillColor(214, 233, 255); // hellblau
    doc.rect(10, 10, 60, 280, 'F');

    // Inhalt im blauen Kasten
    doc.setFontSize(12);
    let y = 20;
    doc.text("Kurzbeschreibung:", 15, y);
    y += 7;
    doc.text(kurzbeschreibung, 15, y, { maxWidth: 50 });
    y += 20;

    doc.text("Sprachen:", 15, y);
    y += 7;
    doc.text(`Muttersprache: ${muttersprache}`, 15, y, { maxWidth: 50 });
    y += 7;
    doc.text(sprachen, 15, y, { maxWidth: 50 });
    y += 20;

    doc.text("Zertifikate:", 15, y);
    y += 7;
    doc.text(zertifikate, 15, y, { maxWidth: 50 });
    y += 20;

    doc.text("Technologien:", 15, y);
    y += 7;
    doc.text(technologien, 15, y, { maxWidth: 50 });

    // Rechte Seite: Name & persönliche Daten
    doc.setFontSize(18);
    doc.setTextColor(0,0,0);
    doc.text(name, 75, 30);
    doc.setFontSize(12);
    doc.text(`Geburtsjahr: ${geburtsjahr} | Staatsbürgerschaft: ${staat}`, 75, 38);

    // Berufserfahrung / Projekte
    doc.setFontSize(14);
    doc.text("Berufserfahrung:", 75, 50);
    doc.setFontSize(12);

    let yPos = 57;
    const jobs = document.querySelectorAll(".job-entry");
    jobs.forEach(job => {
        const zeitraum = job.querySelector(".zeitraum").value;
        const rolle = job.querySelector(".rolle").value;
        const projekt = job.querySelector(".projekt").value;
        const taetigkeiten = job.querySelector(".taetigkeiten").value;
        const tools = job.querySelector(".tools").value;

        doc.text(`${zeitraum} | ${rolle} | ${projekt}`, 75, yPos);
        yPos += 7;
        doc.text(`Tätigkeiten: ${taetigkeiten}`, 80, yPos, { maxWidth: 120 });
        yPos += 7;
        doc.text(`Werkzeuge: ${tools}`, 80, yPos, { maxWidth: 120 });
        yPos += 10;
    });

    // Dateiname eindeutiger machen
    pdfCount++;
    const filename = `${name}_Lebenslauf_${pdfCount}.pdf`;

    // PDF speichern
    doc.save(filename);

    // Download-Link auf der Seite erstellen
    createDownloadLink(doc, filename);
}

// Download-Link erstellen
function createDownloadLink(doc, filename) {
    let container = document.getElementById("pdf-links");
    if (!container) {
        container = document.createElement("div");
        container.id = "pdf-links";
        container.style.marginTop = "20px";
        document.body.appendChild(container);
    }

    const link = document.createElement("a");
    link.textContent = `Download: ${filename}`;
    link.href = doc.output('bloburl');
    link.download = filename;
    link.style.display = "block";
    link.style.marginBottom = "5px";
    container.appendChild(link);
}
