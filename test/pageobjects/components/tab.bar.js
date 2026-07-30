/**
 * Componente da tab bar inferior do app.
 * Accessibility IDs confirmados na documentação oficial do boilerplate:
 * ~Home, ~Login, ~Forms, ~Swipe. ~Web e ~Drag seguem o mesmo padrão de nomenclatura.
 */
class TabBar {
  get home() {
    return $('~Home');
  }

  get web() {
    return $('~Web');
  }

  get login() {
    return $('~Login');
  }

  get forms() {
    return $('~Forms');
  }

  get swipe() {
    return $('~Swipe');
  }

  async waitForTabBarShown() {
    await this.home.waitForDisplayed();
  }

  async openHome() {
    await this.home.click();
  }

  async openWeb() {
    await this.web.click();
  }

  async openLogin() {
    await this.login.click();
  }

  async openForms() {
    await this.forms.click();
  }

  async openSwipe() {
    await this.swipe.click();
  }
}

module.exports = new TabBar();
