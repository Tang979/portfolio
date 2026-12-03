document.addEventListener("DOMContentLoaded", function () {
  const toc = document.querySelector(".analysis-toc nav#TableOfContents");
  const tocContainer = toc && toc.closest(".analysis-toc");
  const rootList = toc && Array.from(toc.children).find(function (child) {
    return child.tagName === "UL";
  });

  if (!tocContainer || !rootList) return;

  const expandLabel = tocContainer.dataset.expandLabel || "Expand subsections";
  const collapseLabel = tocContainer.dataset.collapseLabel || "Collapse subsections";

  Array.from(rootList.children).forEach(function (item, index) {
    const headingLink = Array.from(item.children).find(function (child) {
      return child.tagName === "A";
    });
    const childList = Array.from(item.children).find(function (child) {
      return child.tagName === "UL";
    });

    if (!headingLink || !childList) return;

    const sectionId = "analysis-toc-subsections-" + (index + 1);
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "analysis-toc-toggle";
    toggle.setAttribute("aria-controls", sectionId);
    toggle.setAttribute("aria-expanded", "false");
    childList.id = sectionId;
    childList.hidden = true;

    function updateLabel() {
      const label = toggle.getAttribute("aria-expanded") === "true"
        ? collapseLabel
        : expandLabel;
      toggle.setAttribute("aria-label", label + ": " + headingLink.textContent.trim());
    }

    toggle.addEventListener("click", function () {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      childList.hidden = expanded;
      updateLabel();
    });

    updateLabel();
    item.insertBefore(toggle, childList);
  });
});
