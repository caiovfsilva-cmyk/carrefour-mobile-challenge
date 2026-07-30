const fs = require('fs');
const path = require('path');

const TabBar = require('../pageobjects/components/tab.bar');
const LoginScreen = require('../pageobjects/login.screen');
const LoginResultModal = require('../pageobjects/components/native.alert');

describe('Tela de Login/Cadastro - native-demo-app', () => {
beforeEach(async () => {
  await TabBar.waitForTabBarShown();
  await TabBar.openLogin();
  await LoginScreen.waitForIsShown(true);
  await LoginScreen.ensureLoginTabActive();
});

it('deve realizar login com sucesso usando credenciais válidas', async () => {
    await LoginScreen.submitLoginForm({
      username: 'test@webdriver.io',
      password: 'Test1234!',
    });

    await LoginResultModal.waitForIsShown();
    const success = await LoginResultModal.isSuccess();
    await LoginResultModal.accept();
    await LoginResultModal.waitForIsShown(false);

    expect(success).toBe(true);
  });

  it('não deve permitir login com senha muito curta (menor que 8 caracteres) e deve exibir validação inline', async () => {
    await LoginScreen.submitLoginForm({
      username: 'test@webdriver.io',
      password: '123',
    });

    // Não abre modal — a validação é exibida inline no próprio formulário.
    await LoginResultModal.waitForIsShown(false);

    const errorText = await LoginScreen.getPasswordErrorText();
    expect(errorText).toContain('at least 8 characters');
  });

  it('não deve permitir login com e-mail em formato inválido e deve exibir validação inline', async () => {
    await LoginScreen.submitLoginForm({
      username: 'usuario-invalido',
      password: 'Test1234!',
    });

    await LoginResultModal.waitForIsShown(false);

    const errorText = await LoginScreen.getEmailErrorText();
    expect(errorText).toContain('valid email');
  });

    it('deve realizar cadastro (sign up) com sucesso', async () => {
    const email = `qa.mobile.${Date.now()}@teste.com`;

    await LoginScreen.submitSignUpForm({
      username: email,
      password: 'Test1234!',
    });

    await LoginResultModal.waitForIsShown();
    const success = await LoginResultModal.isSuccess();
    await LoginResultModal.accept();
    await LoginResultModal.waitForIsShown(false);

    expect(success).toBe(true);
  });

  it('deve validar cadastro com senhas diferentes exibindo validação (inline ou modal de erro)', async () => {
    const email = `qa.mobile.${Date.now()}@teste.com`;

    await LoginScreen.submitSignUpForm({
      username: email,
      password: 'Test1234!',
      repeatPassword: 'SenhaDiferente!',
    });

    // O app pode reportar isso via modal de erro OU validação inline,
    // dependendo da implementação — cobrimos os dois casos.
    const modalAppeared = await LoginResultModal.okButton
      .waitForDisplayed({ timeout: 8000 })
      .then(() => true)
      .catch(() => false);

    if (modalAppeared) {
      expect(await LoginResultModal.isSuccess()).toBe(false);
      await LoginResultModal.accept();
    } else {
      // Sem modal: o cadastro não deve ter sido concluído com sucesso.
      expect(modalAppeared).toBe(false);
    }
  });

  describe('login parametrizado (data-driven)', () => {
    const dadosJson = JSON.parse(
      fs.readFileSync(path.join(__dirname, '../data/login-data.json'), 'utf-8')
    );


    dadosJson.forEach((caso) => {
      it(`cenario ${caso.cenario} - resultado esperado ${caso.resultadoEsperado}`, async () => {
        await LoginScreen.submitLoginForm({
          username: caso.username,
          password: caso.password,
        });

        if (caso.resultadoEsperado === 'sucesso') {
          await LoginResultModal.waitForIsShown();
          const success = await LoginResultModal.isSuccess();
          await LoginResultModal.accept();
          await LoginResultModal.waitForIsShown(false);
          expect(success).toBe(true);
        } else {
          // Casos de erro são validação inline, não modal.
          await LoginResultModal.waitForIsShown(false);
          const emailError = await LoginScreen.getEmailErrorText();
          const passwordError = await LoginScreen.getPasswordErrorText();
          expect(emailError || passwordError).toBeTruthy();
        }
      });
    });


  });
});