// Simple click-to-move system

const bolts = document.querySelectorAll('.bolt');

let selectedNut = null;

let fromBolt = null;

bolts.forEach(bolt => {

  bolt.addEventListener('click', () => {

    const nuts = bolt.querySelectorAll('.nut');

    // Pick a nut

    if (!selectedNut && nuts.length > 0) {

      selectedNut = nuts[nuts.length - 1];

      fromBolt = bolt;

      selectedNut.style.outline = "2px solid yellow";

    }

    // Drop a nut

    else if (selectedNut && (bolt.classList.contains("empty") || bolt.children.length < 4)) {

      selectedNut.style.outline = "none";

      bolt.appendChild(selectedNut);

      selectedNut = null;

      fromBolt = null;

    }

    // Cancel

    else {

      if (selectedNut) selectedNut.style.outline = "none";

      selectedNut = null;

      fromBolt = null;

    }

  });

});