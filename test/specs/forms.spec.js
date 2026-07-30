const TabBar = require('../pageobjects/components/tab.bar');
const FormsScreen = require('../pageobjects/forms.screen');

describe('Preenchimento de formulário - tela Forms', () => {
  beforeEach(async () => {
    await TabBar.waitForTabBarShown();
    await TabBar.openForms();
    await FormsScreen.waitForIsShown(true);
  });

  it('deve preencher o campo de texto e validar o resultado exibido', async () => {
    const texto = 'Desafio Carrefour - QA Mobile';

    await FormsScreen.setInputText(texto);

    const resultado = await FormsScreen.getInputTextResult();
    expect(resultado).toContain(texto);
  });

  it('deve alternar o switch e validar a mudança de estado', async () => {
    const textoAntes = await FormsScreen.getSwitchText();

    await FormsScreen.toggleSwitch();

    const textoDepois = await FormsScreen.getSwitchText();
    expect(textoDepois).not.toBe(textoAntes);
  });
});
