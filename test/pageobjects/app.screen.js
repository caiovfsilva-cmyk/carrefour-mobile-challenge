/**
 * Classe base para os Page Objects (telas) do app.
 * Segue o padrão do próprio boilerplate oficial do WebdriverIO para o native-demo-app.
 */
class AppScreen {
  constructor(selector) {
    this.selector = selector;
  }

  /**
   * Aguarda a tela ficar visível (ou não visível, se isShown = false)
   * @param {boolean} isShown
   */
  async waitForIsShown(isShown = true) {
    return $(this.selector).waitForDisplayed({ reverse: !isShown });
  }
}

module.exports = AppScreen;
