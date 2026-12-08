# 🕊️ Portail AJASS – Sensibilisation aux violences faites aux femmes et aux filles au Maroc

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![TanStack Start](https://img.shields.io/badge/TanStack_Start-000000)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Déployé_sur-Vercel-000000?logo=vercel&logoColor=white)

Site web bilingue (arabe / français) qui aide à comprendre les violences faites aux femmes et aux filles au Maroc, à connaître ses droits et à repérer des ressources d'aide.

🔗 **Accéder au site : [ajass-portail-maroc.vercel.app](https://ajass-portail-maroc.vercel.app)**

<!-- Ajoute une capture d'écran dans le dépôt, puis décommente la ligne suivante.
![Aperçu du portail AJASS sur mobile](docs/apercu.png)
-->

---

## 📌 Sommaire

- [Contexte et objectifs](#-contexte-et-objectifs)
- [Public visé](#-public-visé)
- [Fonctionnalités](#-fonctionnalités)
- [L'assistant أمان – Aman](#-lassistant-أمان--aman)
- [Mon travail de développement](#-mon-travail-de-développement)
- [Stack technique](#-stack-technique)
- [Lancer le projet en local](#-lancer-le-projet-en-local)
- [Limites actuelles et pistes d'amélioration](#-limites-actuelles-et-pistes-damélioration)
- [Crédits](#-crédits)
- [Licence](#-licence)

---

## 🎯 Contexte et objectifs

Ce site a été développé pour **l'AJASS** (*Association des jeunes pour les actions sociales et sanitaires* – جمعية الشباب للأعمال الاجتماعية والصحية), dans le cadre d'une initiative menée à **l'INAS de Tanger**.

Le projet vise à :

- 📣 **sensibiliser** aux violences faites aux femmes et aux filles au Maroc ;
- ⚖️ **informer** sur les droits, dans un langage accessible ;
- 🧭 **orienter** vers des ressources d'aide ;
- 📱 **rendre ces contenus consultables facilement**, notamment sur téléphone.

Ce sont des objectifs. Ce dépôt ne revendique aucun résultat chiffré.

## 👥 Public visé

- Les femmes et les filles concernées par des violences, ou qui se posent des questions sur leur situation.
- Leurs proches, qui cherchent comment réagir ou orienter.
- Les jeunes et toute personne qui découvre le sujet.
- Les personnes qui souhaitent connaître l'association et l'initiative.

## ✨ Fonctionnalités

- 🌍 **Contenu bilingue arabe / français**, avec une mise en page adaptée **RTL (droite à gauche) / LTR (gauche à droite)**.
- 📖 **Informations sur les violences et sur les droits**, organisées en pages claires.
- 🆘 **Ressources d'aide** pour trouver une orientation.
- 🏛️ **Présentation de l'association** AJASS.
- 💻 **Page du projet hackathon**.
- 💬 **Assistant flottant « أمان – Aman »** (voir ci-dessous).
- 📱 **Affichage adapté au mobile**.

## 💬 L'assistant أمان – Aman

Aman est un assistant flottant, accessible depuis le site, qui aide à s'orienter parmi les contenus.

> ⚠️ **Statut actuel : en développement.**
> Aman fonctionne aujourd'hui avec des **règles locales**. Les réponses aux **104 questions** prévues sont **encore en cours de rédaction et de validation**. Il ne remplace pas un avis professionnel, juridique ou médical.

## 👩‍💻 Mon travail de développement

J'ai conçu et développé ce portail de bout en bout, côté interface et intégration :

- 🎨 **Conception de l'interface** : une interface sobre et lisible, adaptée à un sujet sensible.
- 🌐 **Intégration bilingue** : arabe et français, avec adaptation de la mise en page RTL/LTR pour que chaque langue soit lue naturellement.
- 📱 **Adaptation mobile** : le site est pensé pour être consulté sur téléphone.
- 🗂️ **Organisation des contenus** : les contenus de sensibilisation sont structurés en parcours et pages faciles à parcourir.
- 💬 **Assistant Aman** : intégration du widget flottant et de son fonctionnement à base de règles locales.
- 🚀 **Déploiement** sur Vercel.

> Les contenus de sensibilisation relèvent du travail de l'équipe de l'AJASS. Mon rôle a été de les transformer en une expérience web accessible.

## 🧰 Stack technique

| Technologie | Rôle dans le projet |
| --- | --- |
| ⚛️ **React 19** | Construction de l'interface en composants |
| 🔷 **TypeScript** | Typage du code, fiabilité et maintenance |
| 🏝️ **TanStack Start** | Framework applicatif et routage |
| ⚡ **Vite** | Serveur de développement et build |
| 🎨 **Tailwind CSS 4** | Mise en page, styles responsive et gestion RTL/LTR |
| ▲ **Vercel** | Hébergement et déploiement |

## 🚀 Lancer le projet en local

Prérequis : [Node.js](https://nodejs.org/) et npm.

```bash
# 1. Cloner le dépôt
git clone https://github.com/chaimaebouassab4-boop/women-and-girls-support-portal-morocco.git
cd women-and-girls-support-portal-morocco

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement
npm run dev
```

## 🚧 Limites actuelles et pistes d'amélioration

**Limites actuelles**

- Les réponses d'Aman (104 questions) sont en cours de rédaction et de validation.
- Les ressources d'aide doivent être vérifiées et validées avant toute diffusion comme référence.
- Le site est une première version d'une initiative en cours.

**Pistes d'amélioration**

- ✅ Finaliser et faire valider les réponses d'Aman.
- ✅ Valider et tenir à jour les ressources d'aide.
- 🔎 Améliorer la recherche et l'orientation dans les contenus.
- ♿ Poursuivre l'amélioration de l'accessibilité.
- 🧪 Ajouter des tests sur les parcours principaux.

## 🤝 Crédits

- 👩‍💻 **Conception et développement** : Chaimaae
- 🏛️ **Association bénéficiaire** : AJASS – Association des jeunes pour les actions sociales et sanitaires
- 🎓 **Cadre** : initiative menée à l'INAS de Tanger
- ✍️ **Contenus de sensibilisation** : équipe de l'AJASS

## 📄 Licence

Le **code source** de ce projet a été développé par Chaimaae. **Tous droits réservés.** Toute reproduction, modification ou réutilisation du code nécessite son autorisation écrite préalable.

Les **contenus de sensibilisation** (textes, ressources) appartiennent à l'AJASS et à leurs autrices et auteurs. Ils ne sont pas couverts par cette licence.

Pour toute demande d'autorisation, contactez la développeuse via son profil GitHub : [@chaimaebouassab4-boop](https://github.com/chaimaebouassab4-boop).