// Each link still opens its photographed model when JavaScript is unavailable.
const list = document.querySelector(".model-list");
const tabs = [...list.querySelectorAll(".model-tab")];
const panels = tabs.map(tab => document.getElementById(tab.hash.slice(1)));

function selectModel(index) {
  tabs.forEach((tab, position) => {
    const selected = position === index;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    panels[position].hidden = !selected;
  });
}

list.setAttribute("role", "tablist");
const narrow = window.matchMedia("(max-width: 750px)");
function syncOrientation() {
  list.setAttribute("aria-orientation", narrow.matches ? "horizontal" : "vertical");
}
syncOrientation();
narrow.addEventListener("change", syncOrientation);
tabs.forEach((tab, index) => {
  tab.parentElement.setAttribute("role", "presentation");
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", panels[index].id);
  panels[index].setAttribute("role", "tabpanel");
  panels[index].setAttribute("aria-labelledby", tab.id);
  panels[index].tabIndex = 0;
  tab.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    selectModel(index);
  });
  tab.addEventListener("keydown", event => {
    const keys = {
      [narrow.matches ? "ArrowLeft" : "ArrowUp"]: (index + tabs.length - 1) % tabs.length,
      [narrow.matches ? "ArrowRight" : "ArrowDown"]: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
      " ": index
    };
    if (!Object.hasOwn(keys, event.key)) return;
    event.preventDefault();
    selectModel(keys[event.key]);
    tabs[keys[event.key]].focus();
  });
});
document.querySelector(".collection").classList.add("enhanced");
function selectLinkedModel() {
  const linked = tabs.findIndex(tab => tab.hash === location.hash);
  if (linked >= 0) selectModel(linked);
}
selectModel(0);
selectLinkedModel();
window.addEventListener("hashchange", selectLinkedModel);
