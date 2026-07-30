const AppScreen = require('./app.screen');

/**
 * Tela de Login / Cadastro do native-demo-app.
 *
 * Accessibility IDs confirmados na documentação oficial do boilerplate do WebdriverIO:
 *   ~Login-screen, ~button-LOGIN, ~input-repeat-password, ~input-email, ~input-password
 *
 * A troca entre "Login" e "Sign up" é feita por abas de TEXTO no topo da tela
 * (não por um botão com accessibility id próprio), por isso usamos seletor por texto.
 *
 * Validações de campo são exibidas INLINE (texto vermelho abaixo do campo),
 * não como modal — confirmado nas execuções reais:
 *   - "Please enter at least 8 characters" (senha curta)
 *   - "Please enter a valid email address" (e-mail em formato inválido)
 */
class LoginScreen extends AppScreen {
  constructor() {
    super('~Login-screen');
  }

  get inputEmail() {
    return $('~input-email');
  }

  get inputPassword() {
    return $('~input-password');
  }

  get inputRepeatPassword() {
    return $('~input-repeat-password');
  }

  get loginButton() {
    return $('~button-LOGIN');
  }

  get signUpButton() {
    return $('android=new UiSelector().text("SIGN UP")');
  }

  get loginTab() {
    return $('android=new UiSelector().text("Login")');
  }

  get emailErrorText() {
    return $('android=new UiSelector().textContains("valid email")');
  }

  get passwordErrorText() {
    return $('android=new UiSelector().textContains("at least 8 characters")');
  }

  /** Garante que a aba "Login" (não "Sign up") está ativa — usado no reset entre testes */
  async ensureLoginTabActive() {
    await this.loginTab.click();
  }

  /** Alterna para a aba "Sign up" (texto no topo da tela) */
  async toggleToSignUpForm() {
    await $('android=new UiSelector().text("Sign up")').click();
  }

  async submitLoginForm({ username, password }) {
    await this.inputEmail.setValue(username);
    await this.inputPassword.setValue(password);
    await this.loginButton.click();
  }

  async submitSignUpForm({ username, password, repeatPassword }) {
    await this.toggleToSignUpForm();
    await this.inputEmail.setValue(username);
    await this.inputPassword.setValue(password);
    await this.inputRepeatPassword.setValue(repeatPassword ?? password);
    await this.signUpButton.click();
  }

  async getEmailErrorText() {
    const elements = await $$('android=new UiSelector().textContains("valid email")');
    return elements.length ? elements[0].getText() : null;
  }

  async getPasswordErrorText() {
    const elements = await $$('android=new UiSelector().textContains("at least 8 characters")');
    return elements.length ? elements[0].getText() : null;
  }
}

module.exports = new LoginScreen();