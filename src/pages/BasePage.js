class BasePage {
  constructor(page) {
    this.page = page;
  }

  randomString(prefix) {
    return `${prefix}${Math.floor(Math.random() * 100000)}`;
  }

  randomZip() {
    return `${Math.floor(10000 + Math.random() * 89999)}`;
  }
}

module.exports = BasePage;
