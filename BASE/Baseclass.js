export default class Baseclass {
  constructor(page) {
    this.page = page;
  }
  async clickmethod(locator) {
    await locator.click();
  }
  async fillmethod(locator, text) {
    await locator.fill(text);
  }
  async wait() {
    await this.page.waitfortimeout(3000);
  }
  async doubleclick(locator) {
    await locator.dblclick();
  }
}
