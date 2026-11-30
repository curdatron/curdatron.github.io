// Progressive enhancement: navigation and expandable details also work without JavaScript.
const printButton = document.querySelector('#print');
printButton.hidden = false;
printButton.addEventListener('click', () => window.print());
let previouslyOpen = [];
window.addEventListener('beforeprint', () => {
  previouslyOpen = [...document.querySelectorAll('details')].map(detail => detail.open);
  document.querySelectorAll('details').forEach(detail => { detail.open = true; });
});
window.addEventListener('afterprint', () => {
  document.querySelectorAll('details').forEach((detail, index) => { detail.open = previouslyOpen[index]; });
});
// Open a section if a visitor follows a direct link such as #zoom.
function revealLinkedSection() {
  const target = document.getElementById(location.hash.slice(1));
  if (target?.tagName === 'DETAILS') target.open = true;
}
window.addEventListener('hashchange', revealLinkedSection);
revealLinkedSection();
