/* Travel Maker - small runtime patch for the old single-page app.
 *
 * Two jobs, both of them workarounds for the bundle (app.js is 1.4 MB and the
 * GitHub web upload cannot commit it):
 *
 * 1. Footer wording. The bundle still tells visitors their details go to the
 *    team "on WhatsApp only". They are saved in the Travel Maker bookings
 *    system, and the team follows up on WhatsApp. This swaps that one sentence
 *    in every language the form offers as soon as it renders.
 *
 * 2. Home page cards. The old app catches clicks on the Accommodation,
 *    Transportation and Events cards and opens its retired chat flow inside the
 *    single-page app. The real form pages now live at /apartment, /transport and
 *    /venue, each opening on its own tab, so those clicks are sent there as a
 *    normal page load. Nothing about the cards themselves changes.
 *
 * When the bundle is rebuilt without the old chat flow, this file does nothing.
 */
(function () {
  /* ---- 1. footer wording ---- */
  var PAIRS = [
    [
      'Price and availability are confirmed before any payment. Your details go to the Travel Maker team on WhatsApp only.',
      'Price and availability are confirmed before any payment. Your details are saved with the Travel Maker team in their bookings system, and they follow up on WhatsApp.'
    ],
    [
      'السعر والتوفر يتأكدان قبل أي دفعة. تفاصيل الطلب تُرسل إلى فريق Travel Maker على واتساب فقط.',
      'السعر والتوفر يتأكدان قبل أى دفعة. تُحفظ تفاصيل الطلب لدى فريق Travel Maker فى نظام الحجوزات، ويتابع الفريق معك على واتساب.'
    ],
    [
      'Prezzo e disponibilità sono confermati prima di qualsiasi pagamento. I dettagli della richiesta vanno solo al team Travel Maker su WhatsApp.',
      'Prezzo e disponibilità sono confermati prima di qualsiasi pagamento. I dettagli della richiesta vengono salvati dal team Travel Maker nel suo sistema di prenotazioni, e il team ti ricontatta su WhatsApp.'
    ],
    [
      'El precio y la disponibilidad se confirman antes de cualquier pago. Los detalles de la solicitud van solo al equipo de Travel Maker por WhatsApp.',
      'El precio y la disponibilidad se confirman antes de cualquier pago. Los detalles de la solicitud se guardan con el equipo de Travel Maker en su sistema de reservas, y el equipo te contacta por WhatsApp.'
    ],
    [
      'Preis und Verfügbarkeit werden vor jeder Zahlung bestätigt. Deine Daten gehen nur an das Travel Maker Team auf WhatsApp.',
      'Preis und Verfügbarkeit werden vor jeder Zahlung bestätigt. Deine Daten werden beim Travel Maker Team im Buchungssystem gespeichert, und das Team meldet sich über WhatsApp.'
    ]
  ];

  function fixNode(node) {
    var text = node.nodeValue;
    var changed = false;
    for (var i = 0; i < PAIRS.length; i++) {
      if (text.indexOf(PAIRS[i][0]) >= 0) {
        text = text.split(PAIRS[i][0]).join(PAIRS[i][1]);
        changed = true;
      }
    }
    if (changed) node.nodeValue = text;
  }

  function sweep() {
    if (!document.body) return;
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())) fixNode(node);
  }

  function start() {
    if (!document.body) {
      document.addEventListener('DOMContentLoaded', start);
      return;
    }
    sweep();
    new MutationObserver(sweep).observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true
    });
  }

  /* ---- 2. home page cards -> the form pages ---- */
  var FORM_PATHS = { '/apartment': '/apartment/', '/transport': '/transport/', '/venue': '/venue/' };

  function formDestination(href) {
    if (!href) return null;
    var path;
    try {
      path = new URL(href, location.href).pathname;
    } catch (e) {
      return null;
    }
    path = path.replace(/\/+$/, '').toLowerCase();
    return FORM_PATHS[path] || null;
  }

  function routeCards(event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    var node = event.target;
    while (node && node.nodeType === 3) node = node.parentNode;
    var link = node && node.closest ? node.closest('a[href]') : null;
    if (!link) return;
    var destination = formDestination(link.getAttribute('href'));
    if (!destination) return;
    event.preventDefault();
    event.stopPropagation();
    location.assign(destination);
  }

  document.addEventListener('click', routeCards, true);

  start();
})();
