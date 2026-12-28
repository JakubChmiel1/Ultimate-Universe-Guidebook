// One scrolling surface keeps touch, the side rail and section navigation in sync.
export class ChapterBrowser {
  constructor(reducedMotion) {
    this.reducedMotion = reducedMotion;
    this.view = document.querySelector('#explore');
    this.scroller = document.querySelector('#chapter-scroll');
    this.rail = document.querySelector('#chapter-scrollbar');
    this.track = this.rail.querySelector('.scroll-track');
    this.thumb = this.rail.querySelector('.scroll-thumb');
    this.cards = [...this.scroller.querySelectorAll('.chapter-card')];
    this.links = [...document.querySelectorAll('[data-section]')];
    this.frame = 0;
    this.scroller.addEventListener('scroll', () => this.refresh(), { passive: true });
    this.resize = new ResizeObserver(() => this.refresh());
    this.resize.observe(this.scroller);
    this.resize.observe(this.scroller.firstElementChild);
    document.fonts.ready.then(() => this.refresh());
    this.rail.addEventListener('keydown', event => {
      const moves = { ArrowDown: 64, ArrowUp: -64, PageDown: this.scroller.clientHeight * .8, PageUp: -this.scroller.clientHeight * .8, Home: -this.scroller.scrollHeight, End: this.scroller.scrollHeight };
      if (!(event.key in moves)) return;
      event.preventDefault(); this.move(moves[event.key]);
    });
    this.rail.addEventListener('pointerdown', event => {
      if (event.button !== 0 || !this.maximum) return;
      event.preventDefault(); this.rail.focus({ preventScroll: true });
      const thumb = this.thumb.getBoundingClientRect();
      this.dragOffset = event.target === this.thumb ? event.clientY - thumb.top : thumb.height / 2;
      this.rail.setPointerCapture(event.pointerId);
      this.drag(event.clientY);
    });
    this.rail.addEventListener('pointermove', event => {
      if (this.rail.hasPointerCapture(event.pointerId)) this.drag(event.clientY);
    });
    for (const type of ['pointerup', 'pointercancel']) this.rail.addEventListener(type, event => {
      if (this.rail.hasPointerCapture(event.pointerId)) this.rail.releasePointerCapture(event.pointerId);
    });
  }
  refresh() {
    if (this.frame) return;
    this.frame = requestAnimationFrame(() => { this.frame = 0; this.update(); });
  }
  update() {
    if (this.view.hidden) return;
    this.maximum = Math.max(0, this.scroller.scrollHeight - this.scroller.clientHeight);
    const progress = this.maximum ? Math.max(0, Math.min(1, this.scroller.scrollTop / this.maximum)) : 0;
    const more = this.maximum - this.scroller.scrollTop > 8;
    this.view.classList.toggle('has-more', more);
    this.rail.hidden = this.maximum <= 1;
    this.rail.setAttribute('aria-valuenow', String(Math.round(progress * 100)));
    this.rail.setAttribute('aria-valuetext', `${Math.round(progress * 100)}% listy działów`);
    const height = this.track.clientHeight;
    const thumbHeight = Math.min(height, Math.max(40, height * this.scroller.clientHeight / this.scroller.scrollHeight));
    this.thumb.style.height = `${thumbHeight}px`;
    this.thumb.style.transform = `translateY(${progress * (height - thumbHeight)}px)`;
    const anchor = this.scroller.getBoundingClientRect().top + Math.min(200, this.scroller.clientHeight * .4);
    let active = this.cards[0];
    for (const card of this.cards) if (card.getBoundingClientRect().top <= anchor) active = card;
    if (!more) active = this.cards.at(-1);
    for (const link of this.links) {
      if (link.dataset.section === active.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  drag(y) {
    const travel = this.track.clientHeight - this.thumb.offsetHeight;
    if (travel <= 0) return;
    const position = (y - this.track.getBoundingClientRect().top - this.dragOffset) / travel;
    this.scroller.scrollTop = Math.max(0, Math.min(1, position)) * this.maximum;
  }
  move(distance) {
    this.scroller.scrollBy({ top: distance, behavior: this.reducedMotion() ? 'instant' : 'smooth' });
  }
  goTo(id) {
    const target = this.cards.find(card => card.id === id);
    if (!target) return;
    const top = target.getBoundingClientRect().top - this.scroller.getBoundingClientRect().top + this.scroller.scrollTop - 100;
    this.scroller.scrollTo({ top, behavior: this.reducedMotion() ? 'instant' : 'smooth' });
    target.focus({ preventScroll: true });
  }
  reset() { this.scroller.scrollTop = 0; this.refresh(); }
}
