const AppScreen = require('./app.screen');

/**
 * Tela de Forms do native-demo-app.
 *
 * Accessibility IDs confirmados na documentação oficial do boilerplate:
 *   ~Forms-screen, ~text-input, ~input-text-result, ~switch, ~switch-text,
 *   ~select-Dropdown, ~button-Active, ~button-Inactive
 */
class FormsScreen extends AppScreen {
  constructor() {
    super('~Forms-screen');
  }

  get input() {
    return $('~text-input');
  }

  get inputTextResult() {
    return $('~input-text-result');
  }

  get switchToggle() {
    return $('~switch');
  }

  get switchText() {
    return $('~switch-text');
  }

  get dropdown() {
    return $('~select-Dropdown');
  }

  async setInputText(text) {
    await this.input.setValue(text);

    // O teclado pode permanecer aberto entre execuções; garante que não atrapalhe o próximo passo.
    if (await driver.isKeyboardShown()) {
      await driver.hideKeyboard();
    }
  }

  async getInputTextResult() {
    return this.inputTextResult.getText();
  }

  async toggleSwitch() {
    await this.switchToggle.click();
  }

  async getSwitchText() {
    return this.switchText.getText();
  }
}

module.exports = new FormsScreen();
