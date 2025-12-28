export default function getMobileMenu(): void {
  const btn = document.querySelectorAll<HTMLElement>(".js-btn");
  const block = document.querySelectorAll<HTMLElement>(".js-block");

  btn.forEach((btnItem) => {
    btnItem.addEventListener("click", function () {
      const thisBtn = this;
      btn.forEach(function (item) {
        if (thisBtn.dataset.block === item.dataset.block) {
          item.classList.toggle("js-btn-active");
        } else {
          item.classList.remove("js-btn-active");
        }
      });
      block.forEach(function (blockItem) {
        if (thisBtn.dataset.block === blockItem.dataset.block) {
          blockItem.classList.toggle("js-block-inactive");
        } else {
          blockItem.classList.add("js-block-inactive");
        }
      });
    });
  });
}
