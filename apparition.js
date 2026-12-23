// ===== Faire apparaître les sections au défilement (en cascade) =====

var aAnimer = document.querySelectorAll(".apparait");

function quandVisible(entrees, observateur) {
    for (var i = 0; i < entrees.length; i = i + 1) {
        var entree = entrees[i];
        if (entree.isIntersecting) {
            var section = entree.target;

            // délai croissant sur chaque enfant -> effet de cascade
            var enfants = section.children;
            for (var k = 0; k < enfants.length; k = k + 1) {
                var delai = k * 0.1;
                enfants[k].style.transitionDelay = delai + "s";
            }

            section.classList.add("visible");
            observateur.unobserve(section);
        }
    }
}

var observateur = new IntersectionObserver(quandVisible, {
    threshold: 0.15
});

for (var j = 0; j < aAnimer.length; j = j + 1) {
    observateur.observe(aAnimer[j]);
}
