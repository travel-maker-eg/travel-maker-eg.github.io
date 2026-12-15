/* Travel Maker — footer wording fix.
 *
 * The app bundle (app.js) still tells visitors their details go to the team
 * "on WhatsApp only". They are actually saved in the Travel Maker bookings
 * system, and the team follows up on WhatsApp. This swaps that one sentence
 * for the corrected one, in every language the form offers, as soon as the
 * footer renders. When the bundle is rebuilt with the new wording, this file
 * finds nothing to change and does nothing.
 */
(function () {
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

  start();
})();
