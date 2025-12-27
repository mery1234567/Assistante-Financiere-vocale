# Guide Complet : Tests avec JaCoCo, JMeter, Selenium et SonarQube

Ce guide détaille les étapes pour intégrer les outils de test dans le projet FinCoach Voice.

---

## 📋 Table des matières

1. [JaCoCo (Couverture de code)](#1-jacoco-couverture-de-code)
2. [JMeter (Tests de performance)](#2-jmeter-tests-de-performance)
3. [Selenium (Tests d'automatisation web)](#3-selenium-tests-dautomatisation-web)
4. [SonarQube (Analyse de qualité)](#4-sonarqube-analyse-de-qualité)
5. [Intégration CI/CD](#5-intégration-cicd)

---

## 1. JaCoCo (Couverture de code)

**Note** : JaCoCo est spécifique à Java. Pour TypeScript/JavaScript, nous utiliserons **Jest avec Istanbul/NYC** qui offre des fonctionnalités similaires.

### 1.1 Installation des dépendances

```bash
npm install --save-dev jest @testing-library/react @testing-library/jest-dom @testing-library/user-event jest-environment-jsdom
npm install --save-dev @types/jest ts-jest
npm install --save-dev nyc  # Pour la couverture de code (équivalent JaCoCo)
```

### 1.2 Configuration Jest

Créez le fichier `jest.config.js` :

```javascript
const nextJest = require('next/jest')

const createJestConfig = nextJest({
  // Provide the path to your Next.js app to load next.config.js and .env files in your test environment
  dir: './',
})

// Add any custom config to be passed to Jest
const customJestConfig = {
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testEnvironment: 'jest-environment-jsdom',
  collectCoverageFrom: [
    'app/**/*.{js,jsx,ts,tsx}',
    'components/**/*.{js,jsx,ts,tsx}',
    'contexts/**/*.{js,jsx,ts,tsx}',
    'hooks/**/*.{js,jsx,ts,tsx}',
    '!**/*.d.ts',
    '!**/node_modules/**',
    '!**/.next/**',
  ],
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 70,
      lines: 70,
      statements: 70,
    },
  },
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
  },
}

// createJestConfig is exported this way to ensure that next/jest can load the Next.js config which is async
module.exports = createJestConfig(customJestConfig)
```

### 1.3 Fichier de configuration Jest setup

Créez `jest.setup.js` :

```javascript
import '@testing-library/jest-dom'
```

### 1.4 Mise à jour de package.json

Ajoutez ces scripts dans `package.json` :

```json
{
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage",
    "test:ci": "jest --ci --coverage --maxWorkers=2"
  }
}
```

### 1.5 Exemple de test unitaire

Créez `__tests__/components/Dashboard.test.tsx` :

```typescript
import { render, screen } from '@testing-library/react'
import Dashboard from '@/components/Dashboard'
import { AppProvider } from '@/contexts/AppContext'

describe('Dashboard Component', () => {
  it('renders financial metrics', () => {
    render(
      <AppProvider>
        <Dashboard />
      </AppProvider>
    )
    
    expect(screen.getByText(/Financial Overview/i)).toBeInTheDocument()
  })

  it('displays salary information', () => {
    render(
      <AppProvider>
        <Dashboard />
      </AppProvider>
    )
    
    expect(screen.getByText(/Salary/i)).toBeInTheDocument()
  })
})
```

### 1.6 Exécution des tests avec couverture

```bash
# Tests simples
npm test

# Tests avec couverture (équivalent JaCoCo)
npm run test:coverage

# Visualiser le rapport HTML
open coverage/lcov-report/index.html
```

### 1.7 Rapport de couverture

Le rapport est généré dans le dossier `coverage/` :
- `coverage/lcov.info` : Format LCOV (compatible avec SonarQube)
- `coverage/lcov-report/index.html` : Rapport HTML interactif

---

## 2. JMeter (Tests de performance)

### 2.1 Installation de JMeter

#### Option A : Téléchargement manuel
1. Téléchargez JMeter depuis : https://jmeter.apache.org/download_jmeter.cgi
2. Extrayez l'archive
3. Lancez : `bin/jmeter.sh` (Linux/Mac) ou `bin/jmeter.bat` (Windows)

#### Option B : Via Homebrew (Mac)
```bash
brew install jmeter
```

### 2.2 Création d'un plan de test JMeter

#### Étape 1 : Créer un nouveau Test Plan
1. Ouvrez JMeter
2. Clic droit sur "Test Plan" → Renommez en "FinCoach Voice Performance Test"

#### Étape 2 : Ajouter un Thread Group
1. Clic droit sur "Test Plan" → Add → Threads (Users) → Thread Group
2. Configurez :
   - **Number of Threads (users)** : 10
   - **Ramp-up period (seconds)** : 10
   - **Loop Count** : 5

#### Étape 3 : Ajouter HTTP Request Sampler
1. Clic droit sur "Thread Group" → Add → Sampler → HTTP Request
2. Configurez :
   - **Name** : API LLM Request
   - **Server Name** : localhost
   - **Port Number** : 3000
   - **Method** : POST
   - **Path** : /api/llm
   - **Body Data** :
   ```json
   {
     "message": "How is my budget?",
     "financialData": {
       "salary": 5000,
       "budget": 3000,
       "spending": 1500
     }
   }
   ```

#### Étape 4 : Ajouter HTTP Header Manager
1. Clic droit sur "HTTP Request" → Add → Config Element → HTTP Header Manager
2. Ajoutez :
   - **Name** : Content-Type
   - **Value** : application/json

#### Étape 5 : Ajouter des Listeners
1. **View Results Tree** : Pour voir les réponses détaillées
2. **Summary Report** : Pour les statistiques
3. **Graph Results** : Pour les graphiques de performance

### 2.3 Script JMeter (JMX)

Créez `tests/jmeter/FinCoach_Voice_Performance.jmx` :

```xml
<?xml version="1.0" encoding="UTF-8"?>
<jmeterTestPlan version="1.2">
  <hashTree>
    <TestPlan guiclass="TestPlanGui" testclass="TestPlan" testname="FinCoach Voice Performance Test" enabled="true">
      <stringProp name="TestPlan.comments">Performance tests for FinCoach Voice API</stringProp>
      <boolProp name="TestPlan.functional_mode">false</boolProp>
      <boolProp name="TestPlan.serialize_threadgroups">false</boolProp>
    </TestPlan>
    <hashTree>
      <ThreadGroup guiclass="ThreadGroupGui" testclass="ThreadGroup" testname="API Load Test" enabled="true">
        <stringProp name="ThreadGroup.on_sample_error">continue</stringProp>
        <elementProp name="ThreadGroup.main_controller" elementType="LoopController" guiclass="LoopControllerGui" testclass="LoopController" testname="Loop Controller" enabled="true">
          <boolProp name="LoopController.continue_forever">false</boolProp>
          <stringProp name="LoopController.loops">5</stringProp>
        </elementProp>
        <stringProp name="ThreadGroup.num_threads">10</stringProp>
        <stringProp name="ThreadGroup.ramp_time">10</stringProp>
      </ThreadGroup>
      <hashTree>
        <HTTPSamplerProxy guiclass="HttpTestSampleGui" testclass="HTTPSamplerProxy" testname="API LLM Request" enabled="true">
          <elementProp name="HTTPsampler.Arguments" elementType="Arguments" guiclass="HTTPArgumentsPanel" testclass="Arguments" testname="User Defined Variables" enabled="true">
            <collectionProp name="Arguments.arguments">
              <elementProp name="" elementType="HTTPArgument">
                <boolProp name="HTTPArgument.always_encode">false</boolProp>
                <stringProp name="Argument.value">{"message":"How is my budget?","financialData":{"salary":5000,"budget":3000,"spending":1500}}</stringProp>
                <stringProp name="Argument.metadata">=</stringProp>
              </elementProp>
            </collectionProp>
          </elementProp>
          <stringProp name="HTTPSampler.domain">localhost</stringProp>
          <stringProp name="HTTPSampler.port">3000</stringProp>
          <stringProp name="HTTPSampler.path">/api/llm</stringProp>
          <stringProp name="HTTPSampler.method">POST</stringProp>
          <boolProp name="HTTPSampler.follow_redirects">true</boolProp>
          <boolProp name="HTTPSampler.auto_redirects">false</boolProp>
          <boolProp name="HTTPSampler.use_keepalive">true</boolProp>
          <boolProp name="HTTPSampler.DO_MULTIPART_POST">false</boolProp>
        </HTTPSamplerProxy>
        <hashTree>
          <HeaderManager guiclass="HeaderPanel" testclass="HeaderManager" testname="HTTP Header Manager" enabled="true">
            <collectionProp name="HeaderManager.headers">
              <elementProp name="" elementType="Header">
                <stringProp name="Header.name">Content-Type</stringProp>
                <stringProp name="Header.value">application/json</stringProp>
              </elementProp>
            </collectionProp>
          </HeaderManager>
          <hashTree/>
        </hashTree>
        <ResultCollector guiclass="ViewResultsFullVisualizer" testclass="ResultCollector" testname="View Results Tree" enabled="true">
          <boolProp name="ResultCollector.error_logging">false</boolProp>
          <objProp>
            <name>saveConfig</name>
            <value class="SampleSaveConfiguration">
              <time>true</time>
              <latency>true</latency>
              <timestamp>true</timestamp>
              <success>true</success>
              <label>true</label>
              <code>true</code>
              <message>true</message>
              <threadName>true</threadName>
              <dataType>true</dataType>
              <encoding>false</encoding>
              <assertions>true</assertions>
              <subresults>true</subresults>
              <responseData>false</responseData>
              <samplerData>false</samplerData>
              <xml>false</xml>
              <fieldNames>true</fieldNames>
              <responseHeaders>false</responseHeaders>
              <requestHeaders>false</requestHeaders>
              <responseDataOnError>false</responseDataOnError>
              <saveAssertionResultsFailureMessage>true</saveAssertionResultsFailureMessage>
              <assertionsResultsToSave>0</assertionsResultsToSave>
              <bytes>true</bytes>
              <sentBytes>true</sentBytes>
              <url>true</url>
              <threadCounts>true</threadCounts>
              <idleTime>true</idleTime>
              <connectTime>true</connectTime>
            </value>
          </objProp>
          <stringProp name="filename"></stringProp>
        </ResultCollector>
        <hashTree/>
        <ResultCollector guiclass="SummaryReport" testclass="ResultCollector" testname="Summary Report" enabled="true">
          <boolProp name="ResultCollector.error_logging">false</boolProp>
          <objProp>
            <name>saveConfig</name>
            <value class="SampleSaveConfiguration">
              <time>true</time>
              <latency>true</latency>
              <timestamp>true</timestamp>
              <success>true</success>
              <label>true</label>
              <code>true</code>
              <message>true</message>
              <threadName>true</threadName>
              <dataType>true</dataType>
              <encoding>false</encoding>
              <assertions>true</assertions>
              <subresults>true</subresults>
              <responseData>false</responseData>
              <samplerData>false</samplerData>
              <xml>false</xml>
              <fieldNames>true</fieldNames>
              <responseHeaders>false</responseHeaders>
              <requestHeaders>false</requestHeaders>
              <responseDataOnError>false</responseDataOnError>
              <saveAssertionResultsFailureMessage>true</saveAssertionResultsFailureMessage>
              <assertionsResultsToSave>0</assertionsResultsToSave>
              <bytes>true</bytes>
              <sentBytes>true</sentBytes>
              <url>true</url>
              <threadCounts>true</threadCounts>
              <idleTime>true</idleTime>
              <connectTime>true</connectTime>
            </value>
          </objProp>
          <stringProp name="filename"></stringProp>
        </ResultCollector>
        <hashTree/>
      </hashTree>
    </hashTree>
  </hashTree>
</jmeterTestPlan>
```

### 2.4 Exécution des tests JMeter

#### Mode GUI
```bash
jmeter -n -t tests/jmeter/FinCoach_Voice_Performance.jmx -l tests/jmeter/results.jtl -e -o tests/jmeter/report
```

#### Mode non-GUI (headless)
```bash
# Windows
jmeter.bat -n -t tests/jmeter/FinCoach_Voice_Performance.jmx -l tests/jmeter/results.jtl -e -o tests/jmeter/report

# Linux/Mac
jmeter -n -t tests/jmeter/FinCoach_Voice_Performance.jmx -l tests/jmeter/results.jtl -e -o tests/jmeter/report
```

### 2.5 Analyse des résultats

Les résultats sont générés dans :
- `tests/jmeter/results.jtl` : Fichier de résultats
- `tests/jmeter/report/` : Rapport HTML interactif

---

## 3. Selenium (Tests d'automatisation web)

### 3.1 Installation de Selenium

```bash
npm install --save-dev selenium-webdriver
npm install --save-dev @types/selenium-webdriver
npm install --save-dev chromedriver geckodriver  # Drivers pour Chrome et Firefox
```

### 3.2 Installation des WebDrivers

#### ChromeDriver
```bash
# Via npm (recommandé)
npm install --save-dev chromedriver

# Ou téléchargement manuel
# https://chromedriver.chromium.org/downloads
```

#### GeckoDriver (Firefox)
```bash
npm install --save-dev geckodriver
```

### 3.3 Configuration Selenium

Créez `tests/selenium/config.ts` :

```typescript
import { Builder, WebDriver } from 'selenium-webdriver';
import * as chrome from 'selenium-webdriver/chrome';
import * as firefox from 'selenium-webdriver/firefox';

export async function createDriver(browser: 'chrome' | 'firefox' = 'chrome'): Promise<WebDriver> {
  let driver: WebDriver;

  if (browser === 'chrome') {
    const options = new chrome.Options();
    options.addArguments('--headless'); // Mode headless
    options.addArguments('--no-sandbox');
    options.addArguments('--disable-dev-shm-usage');
    
    driver = await new Builder()
      .forBrowser('chrome')
      .setChromeOptions(options)
      .build();
  } else {
    const options = new firefox.Options();
    options.addArguments('--headless');
    
    driver = await new Builder()
      .forBrowser('firefox')
      .setFirefoxOptions(options)
      .build();
  }

  return driver;
}
```

### 3.4 Exemple de test Selenium

Créez `tests/selenium/dashboard.test.ts` :

```typescript
import { WebDriver, By, until } from 'selenium-webdriver';
import { createDriver } from './config';

describe('FinCoach Voice - Dashboard Tests', () => {
  let driver: WebDriver;
  const baseUrl = 'http://localhost:3000';

  beforeAll(async () => {
    driver = await createDriver('chrome');
    await driver.manage().window().setRect({ width: 1920, height: 1080 });
  });

  afterAll(async () => {
    await driver.quit();
  });

  test('should load login page', async () => {
    await driver.get(baseUrl);
    
    // Attendre que la page se charge
    await driver.wait(until.titleContains('FinCoach'), 5000);
    
    // Vérifier la présence du titre
    const title = await driver.findElement(By.tagName('h1'));
    expect(await title.getText()).toContain('FinCoach');
  });

  test('should login successfully', async () => {
    await driver.get(`${baseUrl}/login`);
    
    // Remplir le formulaire de connexion
    const emailInput = await driver.findElement(By.id('email'));
    await emailInput.sendKeys('test@example.com');
    
    const passwordInput = await driver.findElement(By.id('password'));
    await passwordInput.sendKeys('password123');
    
    // Cliquer sur le bouton de connexion
    const loginButton = await driver.findElement(By.type('submit'));
    await loginButton.click();
    
    // Attendre la redirection
    await driver.wait(until.urlIs(`${baseUrl}/`), 5000);
  });

  test('should display dashboard after login', async () => {
    await driver.get(baseUrl);
    
    // Attendre que le dashboard se charge
    const dashboardTitle = await driver.wait(
      until.elementLocated(By.xpath("//h2[contains(text(), 'Financial Overview')]")),
      5000
    );
    
    expect(await dashboardTitle.getText()).toContain('Financial Overview');
  });

  test('should update financial data', async () => {
    await driver.get(baseUrl);
    
    // Trouver et remplir le champ salary
    const salaryInput = await driver.findElement(By.name('salary'));
    await salaryInput.clear();
    await salaryInput.sendKeys('6000');
    
    // Trouver et remplir le champ budget
    const budgetInput = await driver.findElement(By.name('budget'));
    await budgetInput.clear();
    await budgetInput.sendKeys('4000');
    
    // Cliquer sur le bouton Save
    const saveButton = await driver.findElement(By.xpath("//button[contains(text(), 'Save')]"));
    await saveButton.click();
    
    // Vérifier le message de confirmation
    await driver.wait(
      until.elementLocated(By.xpath("//button[contains(text(), 'Saved')]")),
      3000
    );
  });
});
```

### 3.5 Test de la conversation avec Selenium

Créez `tests/selenium/conversation.test.ts` :

```typescript
import { WebDriver, By, until } from 'selenium-webdriver';
import { createDriver } from './config';

describe('FinCoach Voice - Conversation Tests', () => {
  let driver: WebDriver;
  const baseUrl = 'http://localhost:3000';

  beforeAll(async () => {
    driver = await createDriver('chrome');
    await driver.manage().window().setRect({ width: 1920, height: 1080 });
  });

  afterAll(async () => {
    await driver.quit();
  });

  test('should send a text message', async () => {
    await driver.get(`${baseUrl}?tab=conversation`);
    
    // Trouver le textarea de message
    const messageInput = await driver.wait(
      until.elementLocated(By.css('textarea[placeholder*="Type your message"]')),
      5000
    );
    
    // Envoyer un message
    await messageInput.sendKeys('How is my budget?');
    
    // Cliquer sur le bouton Send
    const sendButton = await driver.findElement(By.xpath("//button[contains(text(), 'Send')]"));
    await sendButton.click();
    
    // Attendre la réponse
    await driver.wait(
      until.elementLocated(By.xpath("//div[contains(@class, 'message')]")),
      10000
    );
  });

  test('should display conversation history', async () => {
    await driver.get(`${baseUrl}?tab=conversation`);
    
    // Vérifier que les messages s'affichent
    const messages = await driver.findElements(By.css('[class*="message"]'));
    expect(messages.length).toBeGreaterThan(0);
  });
});
```

### 3.6 Exécution des tests Selenium

Ajoutez dans `package.json` :

```json
{
  "scripts": {
    "test:selenium": "jest tests/selenium --testTimeout=30000"
  }
}
```

Exécutez :
```bash
npm run test:selenium
```

---

## 4. SonarQube (Analyse de qualité)

### 4.1 Installation de SonarQube

#### Option A : Docker (Recommandé)
```bash
docker run -d --name sonarqube -e SONAR_ES_BOOTSTRAP_CHECKS_DISABLE=true -p 9000:9000 sonarqube:latest
```

#### Option B : Téléchargement manuel
1. Téléchargez depuis : https://www.sonarqube.org/downloads/
2. Extrayez et lancez : `bin/windows-x86-64/StartSonar.bat` (Windows)

### 4.2 Configuration SonarQube

1. Accédez à : http://localhost:9000
2. Identifiant par défaut : `admin` / `admin`
3. Changez le mot de passe

### 4.3 Installation de SonarScanner

```bash
# Via npm (recommandé pour Node.js)
npm install --save-dev sonarqube-scanner

# Ou téléchargement manuel
# https://docs.sonarqube.org/latest/analysis/scan/sonarscanner/
```

### 4.4 Configuration SonarQube pour le projet

Créez `sonar-project.properties` :

```properties
# Informations du projet
sonar.projectKey=fincoach-voice
sonar.projectName=FinCoach Voice
sonar.projectVersion=1.0.0

# Chemins du code source
sonar.sources=app,components,contexts,hooks
sonar.tests=__tests__,tests
sonar.sourceEncoding=UTF-8

# Exclusions
sonar.exclusions=**/node_modules/**,**/.next/**,**/coverage/**,**/*.d.ts

# Langages
sonar.javascript.lcov.reportPaths=coverage/lcov.info
sonar.typescript.lcov.reportPaths=coverage/lcov.info

# Tests
sonar.test.inclusions=**/*.test.ts,**/*.test.tsx,**/*.spec.ts,**/*.spec.tsx
sonar.javascript.coveragePlugin=lcov
sonar.typescript.coveragePlugin=lcov

# Paramètres de qualité
sonar.qualitygate.wait=true
```

### 4.5 Token d'authentification SonarQube

1. Dans SonarQube : **My Account** → **Security** → **Generate Token**
2. Copiez le token généré

### 4.6 Configuration dans package.json

Ajoutez dans `package.json` :

```json
{
  "scripts": {
    "sonar": "sonar-scanner",
    "sonar:local": "sonar-scanner -Dsonar.host.url=http://localhost:9000"
  }
}
```

### 4.7 Fichier de configuration SonarScanner

Créez `.sonarscannerrc` (ou configurez via variables d'environnement) :

```bash
# Windows (PowerShell)
$env:SONAR_TOKEN="your_token_here"
$env:SONAR_HOST_URL="http://localhost:9000"

# Linux/Mac
export SONAR_TOKEN="your_token_here"
export SONAR_HOST_URL="http://localhost:9000"
```

### 4.8 Exécution de l'analyse SonarQube

```bash
# 1. Générer le rapport de couverture
npm run test:coverage

# 2. Lancer l'analyse SonarQube
npm run sonar:local
```

### 4.9 Visualisation des résultats

Accédez à : http://localhost:9000/dashboard?id=fincoach-voice

Vous verrez :
- **Bugs** : Erreurs détectées
- **Vulnerabilities** : Failles de sécurité
- **Code Smells** : Problèmes de qualité
- **Coverage** : Couverture de code
- **Duplications** : Code dupliqué

---

## 5. Intégration CI/CD

### 5.1 GitHub Actions

Créez `.github/workflows/tests.yml` :

```yaml
name: Tests and Quality

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Run linter
      run: npm run lint
    
    - name: Run tests with coverage
      run: npm run test:coverage
    
    - name: Upload coverage to SonarQube
      uses: sonarsource/sonarqube-quality-gate-action@master
      env:
        SONAR_TOKEN: ${{ secrets.SONAR_TOKEN }}
        SONAR_HOST_URL: ${{ secrets.SONAR_HOST_URL }}
    
    - name: Upload coverage reports
      uses: codecov/codecov-action@v3
      with:
        files: ./coverage/lcov.info
```

### 5.2 Script complet d'exécution

Créez `scripts/run-all-tests.sh` :

```bash
#!/bin/bash

echo "🚀 Démarrage de tous les tests..."

# 1. Tests unitaires avec couverture
echo "📊 Exécution des tests unitaires..."
npm run test:coverage

# 2. Tests Selenium
echo "🌐 Exécution des tests Selenium..."
npm run test:selenium

# 3. Tests JMeter (nécessite que l'app soit démarrée)
echo "⚡ Exécution des tests de performance JMeter..."
if [ -f "tests/jmeter/FinCoach_Voice_Performance.jmx" ]; then
    jmeter -n -t tests/jmeter/FinCoach_Voice_Performance.jmx -l tests/jmeter/results.jtl -e -o tests/jmeter/report
fi

# 4. Analyse SonarQube
echo "🔍 Exécution de l'analyse SonarQube..."
npm run sonar:local

echo "✅ Tous les tests sont terminés!"
```

---

## 📝 Checklist d'implémentation

- [ ] Installer Jest et les dépendances de test
- [ ] Configurer Jest avec couverture de code
- [ ] Écrire des tests unitaires pour les composants
- [ ] Installer et configurer JMeter
- [ ] Créer un plan de test JMeter pour l'API
- [ ] Installer Selenium WebDriver
- [ ] Écrire des tests Selenium pour l'interface
- [ ] Installer SonarQube (Docker ou local)
- [ ] Configurer SonarScanner
- [ ] Intégrer dans CI/CD (GitHub Actions)

---

## 🔗 Ressources utiles

- **Jest Documentation** : https://jestjs.io/docs/getting-started
- **JMeter Documentation** : https://jmeter.apache.org/usermanual/
- **Selenium Documentation** : https://www.selenium.dev/documentation/
- **SonarQube Documentation** : https://docs.sonarqube.org/

---

**Note** : Assurez-vous que l'application est démarrée (`npm run dev`) avant d'exécuter les tests JMeter et Selenium.

