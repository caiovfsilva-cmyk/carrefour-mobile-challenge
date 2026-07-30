const TabBar = require('../pageobjects/components/tab.bar');
const LoginScreen = require('../pageobjects/login.screen');
const FormsScreen = require('../pageobjects/forms.screen');

describe('Navegação entre telas - native-demo-app', () => {
  beforeEach(async () => {
    await TabBar.waitForTabBarShown();
  });

  it('deve navegar da Home para a tela de Login', async () => {
    await TabBar.openLogin();
    await LoginScreen.waitForIsShown(true);
  });

  it('deve navegar da Home para a tela de Forms', async () => {
    await TabBar.openForms();
    await FormsScreen.waitForIsShown(true);
  });

  it('deve navegar entre múltiplas abas mantendo o estado de cada tela', async () => {
    await TabBar.openLogin();
    await LoginScreen.waitForIsShown(true);

    await TabBar.openForms();
    await FormsScreen.waitForIsShown(true);
    await LoginScreen.waitForIsShown(false);

    await TabBar.openHome();
    await FormsScreen.waitForIsShown(false);
  });
});
