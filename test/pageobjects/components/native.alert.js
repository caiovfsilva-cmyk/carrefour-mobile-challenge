/**
 * O app native-demo-app exibe o resultado do login/cadastro através de um
 * MODAL CUSTOMIZADO renderizado dentro da própria árvore de elementos do app
 * (não é um alert nativo do sistema operacional). Os títulos de sucesso
 * confirmados variam por fluxo:
 *   - Login: "Success"
 *   - Cadastro (Sign up): "Signed Up!"
 * Por isso o botão OK é usado como indicador de presença do modal, e a
 * verificação de sucesso aceita qualquer um dos títulos conhecidos.
 */
class LoginResultModal {
  get okButton() {
    return $('android=new UiSelector().text("OK")');
  }

  async waitForIsShown(isShown = true) {
    await this.okButton.waitForDisplayed({ reverse: !isShown, timeout: 10000 });
  }

  /** true se o modal exibido for de sucesso (título "Success" ou "Signed Up!") */
  async isSuccess() {
    const successTitles = ['Success', 'Signed Up!'];

    for (const title of successTitles) {
      const elements = await $$(`android=new UiSelector().text("${title}")`);
      if (elements.length) {
        return true;
      }
    }

    return false;
  }

  async accept() {
    await this.okButton.click();
  }
}

module.exports = new LoginResultModal();