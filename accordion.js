class Accordion {
  constructor(element) {
    this.element = element;
    this.items = element.querySelectorAll('.accordion-item');
    this.init();
  }
  init() {
    this.items.forEach(item => {
      const header = item.querySelector('.accordion-header');
      header.addEventListener('click', () => {
        item.classList.toggle('active');
      });
    });
  }
  open(index) { this.items[index].classList.add('active'); }
  close(index) { this.items[index].classList.remove('active'); }
}
export default Accordion;
