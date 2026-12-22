"""SlateOS's own legal pages: privacy policy, terms of service, cookies and
legal notice, French and English side by side, in the shape of
tools/legal_text.py (S, P, L, T, H). They replace the "still being written"
pages that stood in for Raye Linux's texts, which named Raye's publisher,
servers and law.

Plain words, written by the SlateOS team, not reviewed by a lawyer. The same
text is in legal/slateos-privacy-and-terms.html (the printable copy); change
both together. Braces are link words filled by legal_text.render: {contact},
{cookies}, {privacy}, {terms}."""

from legal_text import L, P, S, T

UPDATED = {"fr": "20 décembre 2026", "en": "December 20, 2026"}
VERSION = "1.0"
# pages changed on their own since: page -> (date, version)
REVISED = {"privacy": ({"fr": "21 décembre 2026", "en": "December 21, 2026"}, "1.1")}
NOTE = {
    "fr": "Ces pages sont rédigées en mots simples par l'équipe SlateOS ; elles n'ont pas été "
          "relues par un avocat. La version anglaise fait foi en cas de différence.",
    "en": "These pages are written in plain words by the SlateOS team; they were not reviewed "
          "by a lawyer. If the French and English versions differ, the English one applies.",
}

# ------------------------------------------------------------------ privacy

PRIVACY_SUMMARY = [
    ("SlateOS recueille le moins possible. Le système n'envoie aucune télémétrie.",
     "SlateOS collects as little as possible. The operating system sends no telemetry."),
    ("Le site n'utilise ni témoins (cookies), ni mesure d'audience, ni pistage.",
     "The website uses no cookies, no analytics and no trackers."),
    ("Le compte Slate est facultatif. Si vous en créez un, nous gardons ce qu'il faut pour qu'il "
     "fonctionne, et vous pouvez tout télécharger ou tout supprimer vous-même.",
     "A Slate account is optional. If you make one, we keep what it needs to work, and you can "
     "download or delete it yourself at any time."),
    ("Nous ne vendons jamais vos données et ne les utilisons jamais pour la publicité.",
     "We never sell your data and never use it for advertising."),
]

PRIVACY = [
    S("who", "Qui sommes-nous", "Who we are",
      P("SlateOS est un système d'exploitation libre et gratuit, fait par l'équipe SlateOS "
        "(« nous »). Cette politique couvre le système SlateOS, le site slateinside.com, les "
        "téléchargements sur dl.slateinside.com, les comptes Slate sur account.slateinside.com "
        "et les courriels qu'on nous envoie. Questions ou demandes sur vos données : {contact}.",
        "SlateOS is a free, open-source operating system made by the SlateOS team (\u201cwe\u201d, "
        "\u201cus\u201d). This policy covers the SlateOS operating system, the website at "
        "slateinside.com, downloads from dl.slateinside.com, Slate accounts at "
        "account.slateinside.com, and email sent to us. Questions or requests about your data: "
        "{contact}.")),
    S("system", "Le système SlateOS", "The SlateOS operating system",
      P("SlateOS ne recueille ni statistiques d'utilisation, ni rapports de plantage, ni aucune "
        "autre télémétrie. Il ne se connecte à Internet que pour des choses que vous le voyez "
        "faire :",
        "SlateOS does not collect usage statistics, crash data or any other telemetry. It only "
        "contacts the internet for things you can see it do:"),
      L(("<strong>Mises à jour et applications.</strong> Pour chercher et télécharger les mises à "
         "jour, SlateOS se connecte à nos serveurs de téléchargement (dl.slateinside.com et un "
         "miroir sur GitHub) et aux serveurs de paquets des projets sur lesquels il repose "
         "(SlateOS est basé sur Ubuntu 26.04 LTS). Comme tout serveur web, ils voient votre adresse IP et les fichiers demandés.",
         "<strong>Updates and apps.</strong> To check for and download updates, SlateOS connects "
         "to our download servers (dl.slateinside.com and a mirror on GitHub) and to the package "
         "servers of the projects it is built on (SlateOS is based on Ubuntu 26.04 LTS). Like any web server, these see your IP "
         "address and which files are requested."),
        ("<strong>Votre compte Slate</strong>, seulement si vous vous y connectez (voir plus bas).",
         "<strong>Your Slate account</strong>, only if you sign in to one (see below)."),
        ("<strong>Les rapports de bogue</strong>, seulement si vous choisissez d'en envoyer un. "
         "Il contient ce que vous écrivez et les détails que vous choisissez de joindre.",
         "<strong>Bug reports</strong>, only if you choose to send one. A report contains what "
         "you write and any details you choose to attach."))),
    S("website", "Le site (slateinside.com)", "The website (slateinside.com)",
      L(("Le site ne dépose <strong>aucun témoin (cookie)</strong> et n'utilise <strong>aucune "
         "mesure d'audience ni aucun pistage</strong>.",
         "The website sets <strong>no cookies</strong> and uses <strong>no analytics or "
         "tracking</strong> of any kind."),
        ("Il retient votre choix de langue dans le stockage local de votre navigateur. Ce choix ne "
         "quitte jamais votre appareil ; voyez la page Témoins.",
         "It remembers your language choice in your own browser's local storage. This never "
         "leaves your device; see the Cookies page."),
        ("Le site est hébergé par GitHub Pages et son domaine passe par Cloudflare. Ces "
         "entreprises traitent des informations techniques courantes, comme votre adresse IP, "
         "pour afficher les pages et les protéger des abus, selon leurs propres politiques.",
         "The site is hosted on GitHub Pages and its domain is run through Cloudflare. Those "
         "companies process standard technical information, such as your IP address, to deliver "
         "the pages and protect them from abuse, under their own privacy policies."))),
    S("accounts", "Les comptes Slate (account.slateinside.com)",
      "Slate accounts (account.slateinside.com)",
      P("Le compte est facultatif : SlateOS fonctionne entièrement sans. Si vous en créez un, "
        "nous gardons :",
        "An account is optional; SlateOS works fully without one. If you create one, we store:"),
      T((("Quoi", "What"), ("Pourquoi", "Why")),
        (("Adresse courriel", "Email address"),
         ("Pour vous connecter, confirmer votre adresse et réinitialiser votre mot de passe.",
          "To sign you in, confirm your address and reset your password.")),
        (("Mot de passe", "Password"),
         ("Gardé seulement sous forme d'empreinte Argon2 à sens unique. Nous ne pouvons ni voir ni "
          "retrouver votre mot de passe.",
          "Stored only as a one-way Argon2 hash. We cannot see or recover your password.")),
        (("Nom affiché, photo de profil, nom public facultatif",
          "Display name, profile picture, optional public name"),
         ("Montrés là où vous le choisissez ; un profil reste privé tant que vous ne le rendez "
          "pas public.",
          "Shown where you choose; a profile is private unless you make it public.")),
        (("Validation en deux étapes et clés d'accès", "Two-step verification and passkey data"),
         ("Pour protéger votre connexion. Les secrets de validation sont chiffrés.",
          "To protect your sign-in. Two-step secrets are stored encrypted.")),
        (("Appareils connectés (nom, modèle, version de SlateOS, dernière activité)",
          "Devices you sign in on (name, model, SlateOS version, last seen)"),
         ("Pour que vous puissiez voir et retirer vos appareils.",
          "So you can see and remove signed-in devices.")),
        (("Réglages synchronisés et bibliothèque du Store", "Synced settings and your Store library"),
         ("Pour que vos préférences et vos applications vous suivent sur une nouvelle "
          "installation.",
          "So your preferences and apps follow you to a new SlateOS install.")),
        (("Sessions et traces de sécurité", "Sign-in sessions and security records"),
         ("Pour garder votre session ouverte et bloquer les essais répétés de mot de passe ou de "
          "code.",
          "To keep you signed in and to stop repeated wrong passwords or codes.")),
        (("Rôle, badges et suspensions", "Role, badges, and suspension records"),
         ("Pour faire fonctionner le service et appliquer les {terms}.",
          "To run the service and enforce the {terms}."))),
      P("Le site des comptes utilise un petit témoin qui garde votre session ouverte. Il est "
        "nécessaire au fonctionnement du site et ne sert pas au pistage. Les courriels du compte "
        "(codes de confirmation, réinitialisations) partent de no-reply@slateinside.com par le "
        "service d'envoi Brevo.",
        "Signing in on the account website uses a small cookie that keeps you signed in. It is "
        "needed for the site to work and is not used for tracking. Account emails (confirmation "
        "codes, password resets) are sent from no-reply@slateinside.com through the Brevo "
        "email service."),
      P("Si vous connectez Discord à votre compte ou si vous vous inscrivez avec Discord, nous "
        "gardons votre identifiant et votre nom d'utilisateur Discord, ainsi que la date à "
        "laquelle vous l'avez connecté. Si vous créez votre compte avec Discord, nous y prenons "
        "aussi votre adresse courriel et votre prénom. Nous ne gardons pas les jetons d'accès de "
        "Discord.",
        "If you connect Discord or sign up with it, we store your Discord ID and username and "
        "the date you connected it. If you create your account with Discord, we also take your "
        "email address and first name from there. We don't store Discord's access tokens."),
      P("Le service des comptes tourne sur un ordinateur géré par l'équipe SlateOS et on y accède "
        "par Cloudflare, qui transporte la connexion chiffrée.",
        "The account service runs on a computer operated by the SlateOS team and is reached "
        "through Cloudflare, which carries the encrypted connection.")),
    S("email", "Courriel", "Email",
      P("Les courriels envoyés à bonjour@slateinside.com sont transférés par Cloudflare vers notre "
        "boîte, hébergée par Google (Gmail). Nous les gardons le temps de vous répondre et les "
        "supprimons sur demande.",
        "Email sent to bonjour@slateinside.com is forwarded by Cloudflare to our inbox, hosted by "
        "Google (Gmail). We keep it as long as needed to answer you, and delete it on request.")),
    S("sharing", "Avec qui nous partageons des données", "Who we share data with",
      P("Nous ne vendons, ne louons et n'échangeons aucune donnée personnelle, et ne l'utilisons "
        "pas pour la publicité. Nous faisons seulement appel à ces prestataires, qui traitent des "
        "données pour notre compte afin de faire fonctionner SlateOS :",
        "We do not sell, rent or trade personal data, and we do not use it for advertising. We "
        "only use these service providers, which handle data on our behalf to run SlateOS:"),
      L(("<strong>Cloudflare</strong> : nom de domaine, protection du site, transfert des "
         "courriels, stockage des téléchargements et connexion au service des comptes.",
         "<strong>Cloudflare</strong>: domain name, website protection, email forwarding, "
         "download storage, and the connection to the account service."),
        ("<strong>GitHub</strong> : hébergement du site, code source et miroir de "
         "téléchargement.",
         "<strong>GitHub</strong>: website hosting, source code, and a download "
         "mirror."),
        ("<strong>Google</strong> : notre boîte de courriel.",
         "<strong>Google</strong>: our email inbox."),
        ("<strong>Brevo</strong> : l'envoi des courriels du compte.",
         "<strong>Brevo</strong>: sending account emails.")),
      P("Nous pouvons communiquer des informations si la loi l'exige, ou pour protéger quelqu'un "
        "d'un danger grave.",
        "We may disclose information if the law requires it, or to protect people from serious "
        "harm.")),
    S("retention", "Combien de temps nous gardons les données", "How long we keep data",
      L(("<strong>Données du compte :</strong> jusqu'à ce que vous supprimiez le compte. La "
         "suppression les retire tout de suite de nos systèmes ; les copies de sauvegarde sont "
         "écrasées dans les 30 jours.",
         "<strong>Account data:</strong> until you delete your account. Deletion removes your "
         "account data from our live systems right away; copies in backups are overwritten "
         "within 30 days."),
        ("<strong>Courriels :</strong> le temps de traiter votre message.",
         "<strong>Email:</strong> as long as needed to handle your message."),
        ("<strong>Journaux des serveurs</strong> de nos prestataires : pendant les courtes durées "
         "qu'ils fixent.",
         "<strong>Server logs</strong> kept by our providers: for the short periods set by "
         "those providers."))),
    S("rights", "Vos droits et vos choix", "Your rights and choices",
      L(("<strong>Télécharger vos données :</strong> depuis votre compte (Confidentialité, "
         "Exporter).",
         "<strong>Download your data:</strong> from your account page (Privacy, Export)."),
        ("<strong>Supprimer votre compte :</strong> depuis votre compte (Confidentialité, "
         "Supprimer), ou en nous écrivant.",
         "<strong>Delete your account:</strong> from your account page (Privacy, Delete), or by "
         "emailing us."),
        ("<strong>Corriger vos données :</strong> sur votre compte, ou en nous écrivant.",
         "<strong>Correct your data:</strong> edit it on your account page, or email us."),
        ("Selon l'endroit où vous vivez, vous pouvez avoir d'autres droits, comme celui de vous "
         "opposer à un traitement ou de vous plaindre à l'autorité de protection des données. "
         "Écrivez-nous : {contact}.",
         "Depending on where you live, you may have further rights, such as to object to "
         "processing or to complain to your local data-protection authority. Email us: "
         "{contact}."))),
    S("security", "Sécurité", "Security",
      P("Toutes les connexions à nos services sont chiffrées (HTTPS). Les mots de passe sont "
        "transformés en empreintes, les secrets de validation sont chiffrés et seule l'équipe "
        "SlateOS a accès au serveur des comptes. Aucun système n'est parfaitement sûr ; si une "
        "fuite touche vos données, nous vous le dirons sans tarder.",
        "All connections to our services are encrypted (HTTPS). Passwords are hashed, two-step "
        "secrets are encrypted, and access to the account server is limited to the SlateOS "
        "team. No system is perfectly secure; if a breach affects your data, we will tell you "
        "without undue delay.")),
    S("children", "Enfants", "Children",
      P("Les comptes Slate ne sont pas destinés aux enfants de moins de 13 ans. Si vous n'avez "
        "pas l'âge d'accepter cette politique là où vous vivez, il vous faut la permission d'un "
        "parent ou tuteur. Si nous apprenons qu'un enfant de moins de 13 ans a créé un compte "
        "sans permission, nous le supprimons.",
        "Slate accounts are not intended for children under 13. If you are under the age at "
        "which you can agree to this policy where you live, you need a parent or guardian's "
        "permission. If we learn that a child under 13 created an account without permission, "
        "we will delete it.")),
    S("changes", "Changements", "Changes to this policy",
      P("Si nous changeons cette politique, nous mettons à jour la version et la date en haut de "
        "la page. Pour un changement important, nous prévenons aussi les titulaires de compte par "
        "courriel avant qu'il s'applique.",
        "If we change this policy, we will update the version and date at the top of this page. "
        "For important changes, we will also tell account holders by email before they take "
        "effect.")),
]

# -------------------------------------------------------------------- terms

TERMS_SUMMARY = [
    ("SlateOS est un logiciel libre : vous pouvez l'utiliser, le partager et le modifier selon "
     "ses licences.",
     "SlateOS is free software. You may use, share and change it under its open-source "
     "licenses."),
    ("Les comptes Slate et nos services en ligne sont gratuits, offerts tels quels, et peuvent "
     "changer.",
     "Slate accounts and our online services are free, offered as-is, and may change."),
    ("Soyez respectueux, n'abusez pas des services et ne vous en servez pas pour enfreindre la "
     "loi.",
     "Be respectful, don't abuse the services, and don't break the law with them."),
    ("SlateOS est en développement : sauvegardez vos fichiers.",
     "SlateOS is in development: back up your files."),
]

TERMS = [
    S("agreement", "1. Accord", "1. Agreement",
      P("Ces conditions s'appliquent au site SlateOS, aux téléchargements, aux comptes Slate et "
        "aux autres services en ligne de l'équipe SlateOS (les « Services »). En utilisant les "
        "Services, vous acceptez ces conditions. Si vous ne les acceptez pas, n'utilisez pas les "
        "Services.",
        "These terms apply to the SlateOS website, downloads, Slate accounts and other online "
        "services run by the SlateOS team (the \u201cServices\u201d). By using the Services you "
        "agree to these terms. If you do not agree, do not use the Services.")),
    S("software", "2. Le logiciel et ses licences", "2. The software and its licenses",
      P("SlateOS est un logiciel libre. Vos droits de l'utiliser, le copier, le modifier et le "
        "partager viennent des licences de chacune de ses parties (par exemple la licence "
        "publique générale GNU pour les outils de SlateOS et le noyau Linux), pas de ces "
        "conditions. Rien ici ne limite les droits que ces licences vous donnent. SlateOS est "
        "basé sur Ubuntu 26.04 LTS et contient des logiciels d'autres projets, sous leurs "
        "propres licences.",
        "SlateOS itself is free and open-source software. Your rights to use, copy, modify and "
        "share it come from the licenses of each part (for example, the GNU General Public "
        "License for SlateOS's own tools and the Linux kernel), not from these terms. Nothing in "
        "these terms limits the rights those licenses give you. SlateOS is based on Ubuntu 26.04 "
        "LTS and includes software from other projects, under their own licenses.")),
    S("names", "3. Noms et logos", "3. Names and logos",
      P("« SlateOS », « Slate Inside » et le logo de SlateOS désignent notre projet. Vous pouvez "
        "les utiliser pour parler de SlateOS avec exactitude, mais pas d'une façon qui laisse "
        "croire que nous avons fait, approuvé ou soutenons quelque chose que nous n'avons pas "
        "fait, y compris une version modifiée de SlateOS que vous distribuez. SlateOS est un "
        "fork de Raye Linux, basé sur Ubuntu 26.04 LTS ; il n'est ni affilié ni approuvé par le "
        "projet Raye Linux ou Canonical Ltd. Windows est une marque de Microsoft Corporation.",
        "\u201cSlateOS\u201d, \u201cSlate Inside\u201d and the SlateOS logo identify our project. "
        "You may use them to refer to SlateOS accurately. Do not use them in a way that suggests "
        "we made, endorse or support something we did not, including modified versions of "
        "SlateOS that you distribute. SlateOS is a fork of Raye Linux, based on Ubuntu 26.04 LTS; "
        "it is not affiliated with or endorsed by the Raye Linux project or Canonical Ltd. "
        "Windows is a trademark of Microsoft Corporation.")),
    S("accounts", "4. Comptes Slate", "4. Slate accounts",
      L(("Vous devez donner une adresse courriel valide et garder votre mot de passe et vos codes "
         "de récupération en lieu sûr. Vous êtes responsable de ce qui se fait avec votre compte.",
         "You must give a valid email address and keep your password and recovery codes safe. "
         "You are responsible for what happens under your account."),
        ("Vous devez avoir au moins 13 ans, et la permission d'un parent ou tuteur si vous n'avez "
         "pas l'âge du consentement là où vous vivez.",
         "You must be at least 13 years old, and have a parent or guardian's permission if you "
         "are under the age of consent where you live."),
        ("Une personne par compte ; ne partagez pas de compte et n'en créez pas pour contourner "
         "une suspension.",
         "One person per account; do not share accounts or create accounts to get around a "
         "suspension."),
        ("Vous pouvez supprimer votre compte à tout moment depuis votre compte.",
         "You can delete your account at any time from your account page."))),
    S("use", "5. Utilisation acceptable", "5. Acceptable use",
      P("En utilisant les Services, vous vous engagez à ne pas :",
        "When using the Services, you agree not to:"),
      L(("enfreindre une loi, ni aider quelqu'un à le faire ;",
         "break any law, or help anyone else do so;"),
        ("harceler, menacer, usurper l'identité de quelqu'un ou maltraiter les autres ;",
         "harass, threaten, impersonate or abuse other people;"),
        ("publier un contenu illégal, haineux, sexuel impliquant des mineurs, ou qui viole les "
         "droits de quelqu'un ;",
         "post content that is illegal, hateful, sexually explicit involving minors, or that "
         "infringes someone else's rights;"),
        ("attaquer, surcharger ou sonder les Services ou les comptes des autres, ou tenter d'y "
         "accéder sans autorisation (si vous trouvez une faille, signalez-la plutôt à {contact}) ;",
         "attack, overload, scan for weaknesses in, or try to get unauthorized access to the "
         "Services or other people's accounts (if you find a security problem, please report it "
         "to {contact} instead);"),
        ("utiliser des outils automatiques pour créer des comptes, envoyer du pourriel ou aspirer "
         "les Services d'une façon qui leur nuit.",
         "use automated tools to create accounts, send spam, or scrape the Services in a way that "
         "harms them."))),
    S("content", "6. Votre contenu", "6. Your content",
      P("Vous restez propriétaire de ce que vous envoyez, comme votre profil, vos rapports de "
        "bogue ou vos commentaires. Vous nous permettez de le garder et de l'afficher autant que "
        "nécessaire pour faire fonctionner les Services. Si vous nous envoyez des idées, nous "
        "pouvons nous en servir librement pour améliorer SlateOS.",
        "You keep ownership of anything you submit, such as your profile, bug reports or "
        "feedback. You give us permission to store and display it as needed to run the Services. "
        "If you send us ideas or feedback, we may use them freely to improve SlateOS.")),
    S("termination", "7. Suspension et fermeture", "7. Suspension and termination",
      P("Nous pouvons suspendre ou fermer un compte qui enfreint ces conditions, ou qui met les "
        "Services ou d'autres personnes en danger. Quand c'est raisonnable, nous vous disons "
        "pourquoi. Vous pouvez cesser d'utiliser les Services à tout moment. Les sections 8 à 11 "
        "continuent de s'appliquer après la fin de votre compte.",
        "We may suspend or close an account that breaks these terms, or that puts the Services "
        "or other people at risk. Where reasonable, we will tell you why. You may stop using the "
        "Services at any time. Sections 8 to 11 continue to apply after your account ends.")),
    S("development", "8. Logiciel en développement et sauvegardes",
      "8. Development software and backups",
      P("SlateOS et ses Services sont en développement actif. Des fonctions peuvent changer, se "
        "briser ou disparaître, et les services en ligne peuvent être indisponibles, y compris "
        "pour de l'entretien. Sauvegardez vos fichiers importants avant d'installer ou de mettre "
        "à jour un système d'exploitation.",
        "SlateOS and its Services are under active development. Features may change, break or "
        "be removed, and online services may be unavailable at times, including for "
        "maintenance. Keep backups of your important files before installing or updating any "
        "operating system.")),
    S("warranty", "9. Aucune garantie", "9. No warranty",
      P("SlateOS et les Services sont fournis « tels quels » et « selon leur disponibilité », "
        "sans garantie d'aucune sorte, expresse ou implicite, notamment de qualité marchande, "
        "d'adéquation à un usage particulier ou d'absence de contrefaçon, dans toute la mesure "
        "permise par la loi.",
        "SlateOS and the Services are provided \u201cas is\u201d and \u201cas available\u201d, "
        "without warranties of any kind, express or implied, including any warranty of "
        "merchantability, fitness for a particular purpose, or non-infringement, to the fullest "
        "extent the law allows.")),
    S("liability", "10. Limitation de responsabilité", "10. Limitation of liability",
      P("Dans toute la mesure permise par la loi, l'équipe SlateOS et ses contributeurs ne sont "
        "pas responsables des dommages indirects, accessoires, spéciaux ou consécutifs, ni des "
        "pertes de données, de profits ou d'usage, liés à votre utilisation de SlateOS ou des "
        "Services. Comme SlateOS et les Services sont gratuits, notre responsabilité totale pour "
        "toute réclamation est limitée à zéro dollar, sauf là où la loi interdit une telle "
        "limite.",
        "To the fullest extent the law allows, the SlateOS team and its contributors are not "
        "liable for any indirect, incidental, special or consequential damages, or for any loss "
        "of data, profits or use, arising from your use of SlateOS or the Services. Because "
        "SlateOS and the Services are free, our total liability for any claim is limited to zero "
        "dollars, except where the law does not allow such a limit."),
      P("Certains endroits n'autorisent pas certaines de ces limites ; elles s'y appliquent alors "
        "seulement dans la mesure permise, et rien ici ne touche les droits de consommateur "
        "auxquels on ne peut pas renoncer.",
        "Some places do not allow some of these limits; in those places they apply only as far "
        "as the law permits, and nothing here affects rights you have as a consumer that cannot "
        "be waived.")),
    S("law", "11. Droit applicable et différends", "11. Governing law and disputes",
      P("Ces conditions sont régies par les lois de l'endroit où l'équipe SlateOS est établie, "
        "sans égard aux règles de conflit de lois. Avant toute démarche officielle, écrivez-nous "
        "à {contact} pour qu'on essaie de régler la question à l'amiable.",
        "These terms are governed by the laws of the place where the SlateOS team is based, "
        "without regard to conflict-of-law rules. Before taking any formal action, please "
        "contact us at {contact} so we can try to resolve the issue informally.")),
    S("changes", "12. Changements", "12. Changes to these terms",
      P("Nous pouvons mettre ces conditions à jour. Nous changeons alors la version et la date en "
        "haut de la page. Pour un changement important, nous prévenons les titulaires de compte "
        "par courriel avant qu'il s'applique. Continuer d'utiliser les Services après un "
        "changement, c'est accepter les nouvelles conditions.",
        "We may update these terms. We will change the version and date at the top of this "
        "page. For important changes, we will tell account holders by email before they take "
        "effect. Continuing to use the Services after a change means you accept the new "
        "terms.")),
    S("contact", "13. Nous joindre", "13. Contact",
      P("L'équipe SlateOS · {contact} · slateinside.com",
        "The SlateOS team · {contact} · slateinside.com")),
]

# ------------------------------------------------------------------ cookies

COOKIES_SUMMARY = [
    ("Le site slateinside.com ne dépose aucun témoin (cookie).",
     "The slateinside.com website sets no cookies."),
    ("Il garde seulement votre choix de langue, dans votre navigateur.",
     "It only keeps your language choice, in your own browser."),
    ("Le site des comptes utilise un seul témoin, nécessaire pour rester connecté.",
     "The account site uses one cookie, needed to stay signed in."),
]

COOKIES = [
    S("site", "Le site slateinside.com", "The slateinside.com website",
      P("Le site ne dépose aucun témoin et n'utilise aucun outil de mesure d'audience, de "
        "publicité ou de pistage.",
        "The website sets no cookies and uses no analytics, advertising or tracking tools."),
      P("Quand vous choisissez une langue, le site la retient dans le stockage local de votre "
        "navigateur (clé « slate-lang ») pour vous l'afficher la prochaine fois. Elle ne quitte "
        "jamais votre appareil ; vous pouvez l'effacer dans les réglages de votre navigateur.",
        "When you choose a language, the site remembers it in your browser's local storage (key "
        "\u201cslate-lang\u201d) to show it next time. It never leaves your device; you can clear "
        "it from your browser settings.")),
    S("account", "Le site des comptes (account.slateinside.com)",
      "The account site (account.slateinside.com)",
      P("Quand vous vous connectez, le site des comptes dépose un témoin de session qui vous garde "
        "connecté et protège les formulaires. Il peut aussi déposer un témoin de courte durée "
        "pour renvoyer un code de confirmation. Ces témoins sont nécessaires au fonctionnement du "
        "site et ne servent jamais au pistage.",
        "When you sign in, the account site sets a session cookie that keeps you signed in and "
        "protects its forms. It may also set a short-lived cookie used to resend a confirmation "
        "code. These cookies are needed for the site to work and are never used for tracking.")),
    S("more", "Pour en savoir plus", "More",
      P("Notre {privacy} explique quelles données nous gardons et pourquoi. Questions : {contact}.",
        "Our {privacy} explains what data we keep and why. Questions: {contact}.")),
]

# ------------------------------------------------------------------- notice

NOTICE_SUMMARY = [
    ("SlateOS est publié par l'équipe SlateOS.", "SlateOS is published by the SlateOS team."),
    ("Nous joindre : bonjour@slateinside.com.", "Contact: bonjour@slateinside.com."),
]

NOTICE = [
    S("publisher", "Éditeur", "Publisher",
      P("Le site slateinside.com et le système SlateOS sont publiés par l'équipe SlateOS, un "
        "projet libre et bénévole. Nous joindre : {contact}.",
        "The slateinside.com website and the SlateOS operating system are published by the "
        "SlateOS team, a free, volunteer project. Contact: {contact}.")),
    S("hosting", "Hébergement", "Hosting",
      L(("Site : GitHub Pages (GitHub, Inc., San Francisco, États-Unis).",
         "Website: GitHub Pages (GitHub, Inc., San Francisco, USA)."),
        ("Domaine, protection, courriel et téléchargements : Cloudflare, Inc. (San Francisco, "
         "États-Unis).",
         "Domain, protection, email and downloads: Cloudflare, Inc. (San Francisco, USA)."),
        ("Comptes Slate : un ordinateur géré par l'équipe SlateOS, joint par Cloudflare.",
         "Slate accounts: a computer operated by the SlateOS team, reached through Cloudflare."))),
    S("origin", "Origine", "Origin",
      P("SlateOS est un fork de Raye Linux 2.0, basé sur Ubuntu 26.04 LTS. Il n'est ni affilié "
        "ni approuvé par le projet Raye Linux ou Canonical Ltd. Voir aussi les {terms} "
        "et la {privacy}.",
        "SlateOS is a fork of Raye Linux 2.0, based on Ubuntu 26.04 LTS. It is not affiliated "
        "with or endorsed by the Raye Linux project or Canonical Ltd. See also the "
        "{terms} and the {privacy}.")),
]
