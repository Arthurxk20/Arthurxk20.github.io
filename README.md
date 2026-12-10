# Portfolio d’Arthur Bizot

## Présentation

Ce dépôt contient le code de mon portfolio personnel. Je l’ai créé pour me présenter dans le domaine de l’informatique et donner une vue d’ensemble de mon profil : ma formation, mes compétences, mes expériences et les projets sur lesquels je travaille.

Je suis en terminale Bac Pro CIEL (Cybersécurité, Informatique et réseaux, Électronique). Le portfolio me permet aussi de mettre en pratique ce que j’apprends : construire un site web, organiser son contenu, améliorer son apparence et publier les changements progressivement.

## Objectifs du projet

Le site doit permettre à une personne qui ne me connaît pas de :

- comprendre rapidement qui je suis et les domaines qui m’intéressent ;
- découvrir des exemples concrets de mes réalisations ;
- consulter mon parcours, mes compétences et mes expériences ;
- accéder à mon CV et à mes coordonnées ;
- parcourir le site facilement depuis un ordinateur ou un téléphone.

J’ai également voulu garder une identité graphique commune sur les différentes pages et faire évoluer le site par étapes. Le projet est donc à la fois un support de présentation et un exercice pratique de développement web et de gestion de versions.

## Contenu du site

Le portfolio est organisé en quatre pages :

| Page | Contenu |
| --- | --- |
| **Accueil** | Présentation de mon profil, de mes centres d’intérêt et aperçu de quelques projets. Le lien « Télécharger mon CV » conduit à la page Parcours, où le document est accessible. |
| **Projets** | Présentation de mon prototype de jeu de course sous Unity, du portfolio lui-même et du projet scolaire Lumivolt Connect. |
| **Parcours** | Compétences, périodes de formation en milieu professionnel (PFMP), activités réalisées, objectifs d’études, habilitations et CV. |
| **Contact** | Formulaire permettant d’envoyer un message et lien vers mon compte GitHub. |

Les illustrations de l’accueil servent à représenter les domaines abordés ; elles ne sont pas présentées comme des photos de réalisations réelles. Les projets sont décrits selon leur état : un prototype en cours reste indiqué comme étant en développement.

## Technologies et outils

- **HTML** structure le contenu des pages.
- **CSS** définit la mise en page, les couleurs, la typographie et l’adaptation aux différentes tailles d’écran.
- **JavaScript** ajoute des interactions, notamment l’animation et les commandes du carrousel de la page d’accueil.
- **Git et GitHub** servent à conserver l’historique des changements et à gérer les branches.
- **GitHub Pages** publie le site statique à partir de la branche principale.
- Le formulaire de contact s’appuie sur **Formspree** pour transmettre les messages.

Le site n’utilise pas de framework : ses pages sont écrites en HTML, avec des feuilles de style CSS et des scripts JavaScript.

## Organisation des branches

- **`main`** contient la version stable destinée à la publication.
- **`dev`** sert à préparer et à modifier le site avant de reporter les changements validés dans `main`.

Cette organisation permet de travailler sur des évolutions sans remplacer immédiatement la version publiée.

## Évolution du portfolio

Les étapes ci-dessous résument les principales évolutions du site. Les titres sont reformulés pour être lisibles et corriger les erreurs présentes dans certains anciens messages de commit. Ils décrivent des étapes du projet, et non des versions numérotées officiellement publiées.

1. **Premiers essais — présentation personnelle**  
   Le dépôt commence par des pages HTML d’apprentissage : présentation, liens, liste de parcours et seconde page. Ces essais servent à découvrir la structure d’un site et les premières règles CSS.

2. **Première version du portfolio — identité visuelle et navigation**  
   Le site prend une forme plus personnelle avec le nom « Arthur Bizot », une présentation d’étudiant en Bac Pro CIEL, un menu et une première direction graphique. Les branches `main` et `dev` sont utilisées pour distinguer la version stable du travail en cours.

3. **Création des pages Projets et Contact**  
   Le contenu est réparti en plusieurs pages afin de séparer la présentation, les réalisations et les moyens de contact. Le formulaire et les premiers éléments communs de navigation et de pied de page sont ajoutés.

4. **Ajout du Parcours et du CV**  
   Une page dédiée rassemble les compétences, les expériences, les objectifs d’études et le CV. Les liens entre les pages sont revus pour aider le visiteur à poursuivre sa lecture.

5. **Présentation détaillée des projets**  
   La page Projets est développée autour de trois réalisations : un prototype de jeu de course créé avec Unity et C#, le portfolio et le projet scolaire Lumivolt Connect. Les textes précisent le contexte, les outils et les contributions réalisées. Une ancienne présentation de travaux pratiques sur des capteurs I²C a existé dans une version de travail, puis a été retirée de la sélection actuelle.

6. **Révision avant publication**  
   La navigation, les textes, les liens vers le CV et la cohérence entre les pages sont repris. Les illustrations et les interactions sont décrites plus clairement, et la version destinée à la publication est consolidée dans `main`.

## Lancer le site en local

Comme il s’agit d’un site statique, il suffit d’ouvrir `index.html` dans un navigateur. Pour un aperçu plus proche de la publication et un rechargement pratique pendant les modifications, on peut lancer le projet avec l’extension **Live Server** de Visual Studio Code.

## Publication

Le site est publié avec GitHub Pages depuis la branche `main`. Les fichiers HTML, CSS, JavaScript et les ressources visuelles sont servis directement comme un site statique.
