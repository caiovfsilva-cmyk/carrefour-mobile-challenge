# Desafio de Automação de Testes Mobile — Banco Carrefour

Suíte de testes automatizados para o [native-demo-app](https://github.com/webdriverio/native-demo-app) (app de demonstração oficial do WebdriverIO), cobrindo login/cadastro, navegação entre telas, preenchimento de formulários e mensagens de erro.

## Por que BrowserStack como ambiente principal

Este projeto foi montado sem emulador Android/iOS configurado localmente. Por isso, o **BrowserStack App Automate** é usado como ambiente principal de execução (não apenas como item opcional) — ele elimina a necessidade de Android Studio/Xcode instalados na máquina. Uma configuração local (`wdio.android.conf.js`) também está incluída, para quando/se um emulador for configurado.

## Stack utilizada

- **Linguagem:** JavaScript (Node.js)
- **Framework:** WebdriverIO
- **Biblioteca:** Appium
- **Test runner:** Mocha
- **Relatório:** Allure Report (com screenshots automáticos em falhas)
- **Cloud de dispositivos:** BrowserStack App Automate
- **CI/CD:** GitLab CI/CD
- **Dados parametrizados:** JSON e CSV (`test/data/`)

## ⚠️ Observação importante sobre os seletores

Os accessibility IDs usados nos Page Objects foram confirmados na documentação oficial do boilerplate mantido pelo próprio time do WebdriverIO para este app (`~Home`, `~Login`, `~Forms`, `~Swipe`, `~Login-screen`, `~Forms-screen`, `~button-LOGIN`, `~text-input`, `~input-text-result`, `~switch`, `~switch-text`, `~select-Dropdown`, entre outros). Alguns seletores da tela de Login (`~input-email`, `~input-password`, `~button-SIGN-UP`, `~button-toggle-form`) seguem o mesmo padrão de nomenclatura, mas **devem ser confirmados com o Appium Inspector** antes da primeira execução real, pois a versão exata do app pode ter pequenas variações. Isso está comentado diretamente no código (`test/pageobjects/login.screen.js`).

## Estrutura do projeto

```
carrefour-mobile-challenge/
├── .gitlab-ci.yml
├── wdio.shared.conf.js         # config base (specs, mocha, allure, screenshots)
├── wdio.browserstack.conf.js   # execução via BrowserStack (principal)
├── wdio.android.conf.js        # execução local em emulador (opcional)
├── apps/                       # coloque aqui o .apk baixado (não versionado)
├── test/
│   ├── pageobjects/
│   │   ├── app.screen.js
│   │   ├── login.screen.js
│   │   ├── forms.screen.js
│   │   └── components/
│   │       ├── tab.bar.js
│   │       └── native.alert.js
│   ├── specs/
│   │   ├── login.spec.js       # 5 cenários (login, cadastro, data-driven)
│   │   ├── navigation.spec.js  # 3 cenários
│   │   └── forms.spec.js       # 2 cenários
│   └── data/
│       ├── login-data.json
│       └── login-data.csv
└── package.json
```

## Cenários cobertos (10 no total)

| Arquivo | Cenários |
|---|---|
| `login.spec.js` | Login com sucesso; login com senha incorreta (erro); cadastro com sucesso; cadastro com senhas divergentes (erro); 3 casos parametrizados via JSON/CSV (credenciais válidas, senha incorreta, e-mail inválido) |
| `navigation.spec.js` | Home → Login; Home → Forms; navegação entre múltiplas abas preservando o estado de cada tela |
| `forms.spec.js` | Preenchimento de campo de texto com validação do resultado exibido; alternância do switch com validação de estado |

## Configuração do ambiente

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar credenciais do BrowserStack

O arquivo `.env` já está preenchido com as credenciais fornecidas. **Nunca commite esse arquivo** (já está no `.gitignore`). Para outro ambiente, copie `.env.example` e preencha:

```
BROWSERSTACK_USERNAME=
BROWSERSTACK_ACCESS_KEY=
```

### 3. Upload do app no BrowserStack

1. Baixe o `.apk` mais recente em https://github.com/webdriverio/native-demo-app/releases (arquivo `android.wdio.native.app.v{versão}.apk`)
2. Faça upload via API do BrowserStack:

```bash
curl -u "SEU_USERNAME:SUA_ACCESS_KEY" \
  -X POST "https://api-cloud.browserstack.com/app-automate/upload" \
  -F "file=@./apps/android.wdio.native.app.apk"
```

3. A resposta traz um `app_url` no formato `bs://<hash>`. Adicione-o ao `.env`:

```
BROWSERSTACK_APP_ID=bs://<hash>
```

## Executando os testes

```bash
# via BrowserStack (não precisa de emulador)
npm run test:browserstack

# gerar e abrir o relatório Allure
npm run report:generate
npm run report:open
```

Screenshots de falhas são salvos automaticamente em `./reports/screenshots/` e incorporados ao relatório Allure.

## Execução local (opcional, quando tiver emulador configurado)

1. Instale o Android Studio e crie um AVD (ex: `Pixel_6_API_33`)
2. Baixe o `.apk` e salve em `./apps/android.wdio.native.app.apk`
3. Rode:

```bash
npm run test:android
```

## Pipeline de CI/CD (GitLab)

O `.gitlab-ci.yml` roda a suíte via BrowserStack a cada push/merge request e publica o relatório (`reports/`) como artefato. **Configure as variáveis `BROWSERSTACK_USERNAME`, `BROWSERSTACK_ACCESS_KEY` e `BROWSERSTACK_APP_ID` em Settings > CI/CD > Variables** do repositório GitLab (marcadas como *masked*) — nunca no código.
