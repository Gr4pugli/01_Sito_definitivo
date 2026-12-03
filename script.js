/* ==========================================================
   TOBI-ARCHIVE - piccoli script del sito
   Il sito funziona anche senza: questi aggiungono solo comodita'.
   ========================================================== */


/* 1. Linea lime sotto l'header: si allunga mentre si legge la pagina */
var barra = document.querySelector('.progresso');

if (barra) {
  function aggiornaLettura() {
    var totale = document.documentElement.scrollHeight - window.innerHeight;
    var letto = totale > 0 ? Math.round(window.scrollY / totale * 100) : 100;
    letto = Math.min(100, Math.max(0, letto));
    barra.style.setProperty('--letto', letto + '%');
  }

  window.addEventListener('scroll', aggiornaLettura, { passive: true });
  window.addEventListener('resize', aggiornaLettura);
  aggiornaLettura();
}


/* 2. Anatomia dei capi: passando su una voce si accende il numero
      sulla foto, e viceversa. Su telefono funziona con il tocco. */
var voci = document.querySelectorAll('.anat li');
var numeri = document.querySelectorAll('.pin');

function accendi(n) {
  voci.forEach(function (v, i) { v.classList.toggle('on', i === n); });
  numeri.forEach(function (p, i) { p.classList.toggle('on', i === n); });
}

voci.forEach(function (v, i) {
  v.addEventListener('mouseenter', function () { accendi(i); });
  v.addEventListener('focus', function () { accendi(i); });
  v.addEventListener('click', function () { accendi(i); });
});
numeri.forEach(function (p, i) {
  p.addEventListener('mouseenter', function () { accendi(i); });
  p.addEventListener('click', function () { accendi(i); });
});


/* 3. Glossario: filtra i termini mentre si scrive */
var campo = document.getElementById('q');

if (campo) {
  var nessuno = document.querySelector('.cerca .nessuno');

  campo.addEventListener('input', function () {
    var cercato = campo.value.toLowerCase().trim();
    var totale = 0;

    document.querySelectorAll('.gruppo').forEach(function (gruppo) {
      var trovati = 0;
      gruppo.querySelectorAll('.termine').forEach(function (t) {
        var ok = t.textContent.toLowerCase().indexOf(cercato) > -1;
        t.hidden = !ok;
        if (ok) trovati++;
      });
      gruppo.hidden = trovati === 0;
      totale += trovati;
    });

    nessuno.hidden = totale > 0;
  });
}


/* 4. Menu su telefono: Esc lo chiude */
var menu = document.querySelector('.menu-mobile');

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && menu && menu.open) menu.open = false;
});


/* 5. Archivio: con la foto aperta, Esc chiude e le frecce scorrono */
document.addEventListener('keydown', function (e) {
  if (!/^#f-\d+$/.test(location.hash)) return;
  var aperta = document.querySelector(location.hash);
  if (!aperta) return;

  var tasti = { Escape: '.lb-chiudi', ArrowLeft: '.lb-prev', ArrowRight: '.lb-next' };
  if (tasti[e.key]) {
    location.hash = aperta.querySelector(tasti[e.key]).getAttribute('href');
  }
});
