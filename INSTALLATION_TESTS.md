# 🚀 Installation Rapide - Outils de Test

Guide d'installation rapide pour tous les outils de test.

## 📦 Étape 1 : Installation des dépendances npm

```bash
npm install
```

Cela installera automatiquement :
- Jest et les outils de test
- Selenium WebDriver
- SonarQube Scanner
- Toutes les dépendances de test

## 🧪 Étape 2 : Tests unitaires avec couverture (Jest - équivalent JaCoCo)

### Vérification de l'installation
```bash
npm test
```

### Tests avec couverture de code
```bash
npm run test:coverage
```

### Visualiser le rapport HTML
```bash
# Windows
start coverage/lcov-report/index.html

# Mac
open coverage/lcov-report/index.html

# Linux
xdg-open coverage/lcov-report/index.html
```

## ⚡ Étape 3 : Installation de JMeter

### Option A : Via Homebrew (Mac/Linux)
```bash
brew install jmeter
```

### Option B : Téléchargement manuel
1. Téléchargez depuis : https://jmeter.apache.org/download_jmeter.cgi
2. Extrayez l'archive
3. Ajoutez au PATH ou utilisez le chemin complet

### Option C : Via Docker
```bash
docker run -it --rm -v $(pwd):/workspace -w /workspace justb4/jmeter:latest
```

### Vérification
```bash
jmeter --version
```

### Créer le dossier pour les tests JMeter
```bash
mkdir -p tests/jmeter
```

## 🌐 Étape 4 : Installation des WebDrivers pour Selenium

### ChromeDriver
```bash
npm install --save-dev chromedriver
```

### GeckoDriver (Firefox)
```bash
npm install --save-dev geckodriver
```

### Vérification
```bash
npm run test:selenium
```

## 🔍 Étape 5 : Installation de SonarQube

### Option A : Via Docker (Recommandé)
```bash
docker run -d --name sonarqube -e SONAR_ES_BOOTSTRAP_CHECKS_DISABLE=true -p 9000:9000 sonarqube:latest
```

Attendez 2-3 minutes que SonarQube démarre, puis :
- Accédez à : http://localhost:9000
- Login : `admin` / `admin`
- Changez le mot de passe

### Option B : Téléchargement manuel
1. Téléchargez depuis : https://www.sonarqube.org/downloads/
2. Extrayez et lancez :
   - Windows : `bin/windows-x86-64/StartSonar.bat`
   - Linux/Mac : `bin/linux-x86-64/sonar.sh start`

### Générer un token SonarQube
1. Connectez-vous à http://localhost:9000
2. **My Account** → **Security** → **Generate Token**
3. Copiez le token

### Configurer le token (Windows PowerShell)
```powershell
$env:SONAR_TOKEN="votre_token_ici"
$env:SONAR_HOST_URL="http://localhost:9000"
```

### Configurer le token (Linux/Mac)
```bash
export SONAR_TOKEN="votre_token_ici"
export SONAR_HOST_URL="http://localhost:9000"
```

## ✅ Étape 6 : Vérification complète

### 1. Tests unitaires
```bash
npm test
```

### 2. Couverture de code
```bash
npm run test:coverage
```

### 3. Tests Selenium (nécessite que l'app soit démarrée)
```bash
# Terminal 1 : Démarrer l'application
npm run dev

# Terminal 2 : Lancer les tests Selenium
npm run test:selenium
```

### 4. Tests JMeter (nécessite que l'app soit démarrée)
```bash
# Terminal 1 : Démarrer l'application
npm run dev

# Terminal 2 : Lancer JMeter
jmeter -n -t tests/jmeter/FinCoach_Voice_Performance.jmx -l tests/jmeter/results.jtl -e -o tests/jmeter/report
```

### 5. Analyse SonarQube
```bash
# 1. Générer la couverture
npm run test:coverage

# 2. Lancer l'analyse
npm run sonar:local
```

## 📋 Checklist d'installation

- [ ] `npm install` exécuté avec succès
- [ ] `npm test` fonctionne
- [ ] `npm run test:coverage` génère un rapport
- [ ] JMeter installé et accessible (`jmeter --version`)
- [ ] ChromeDriver installé
- [ ] SonarQube démarré et accessible sur http://localhost:9000
- [ ] Token SonarQube généré et configuré
- [ ] `npm run sonar:local` fonctionne

## 🐛 Résolution de problèmes

### Erreur : "Jest not found"
```bash
npm install --save-dev jest jest-environment-jsdom
```

### Erreur : "ChromeDriver not found"
```bash
npm install --save-dev chromedriver
# Ou téléchargez manuellement depuis https://chromedriver.chromium.org/
```

### Erreur : "SonarQube connection refused"
- Vérifiez que SonarQube est démarré : `docker ps` (si Docker)
- Vérifiez l'URL : http://localhost:9000
- Attendez 2-3 minutes après le démarrage

### Erreur : "JMeter not found"
- Vérifiez l'installation : `jmeter --version`
- Ajoutez JMeter au PATH système
- Ou utilisez le chemin complet : `C:\apache-jmeter\bin\jmeter.bat`

## 📚 Documentation complète

Consultez `GUIDE_TESTS.md` pour les détails complets de chaque outil.

## 🎯 Commandes rapides

```bash
# Tests unitaires
npm test

# Tests avec couverture
npm run test:coverage

# Tests Selenium
npm run test:selenium

# Analyse SonarQube
npm run sonar:local

# Tous les tests (nécessite que l'app soit démarrée)
npm run dev  # Terminal 1
npm test && npm run test:selenium  # Terminal 2
```

