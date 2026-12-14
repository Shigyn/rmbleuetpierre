(() => {
  const tete = document.querySelector('.tete');
  const ouverture = document.querySelector('.ouverture');
  const bandeau = document.querySelector('.bandeau-eau img');
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const auDefilement = () => {
    tete.classList.toggle('colle', scrollY > ouverture.offsetHeight - 80);
    if (bandeau && !calme) {
      const r = bandeau.parentElement.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) {
        const p = (r.top + r.height) / (innerHeight + r.height);
        bandeau.style.transform = `translateY(${(p - 1) * 16}%)`;
      }
    }
  };
  addEventListener('scroll', auDefilement, { passive: true });
  auDefilement();

  const obs = new IntersectionObserver((entrees) => {
    entrees.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('vu'); obs.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.apparait').forEach((el) => obs.observe(el));

  const form = document.getElementById('formulaire');
  const retour = form.querySelector('.retour');
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    if (!form.nom.value.trim() || !form.tel.value.trim()) {
      retour.textContent = 'Indiquez au moins votre nom et votre téléphone.';
      return;
    }
    retour.textContent = "C'est un aperçu : sur le vrai site, votre demande arrivera directement chez RM Bleu et Pierre.";
    form.reset();
  });
})();
