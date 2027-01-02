// The privacy policy, in the app's three languages. One list of sections per
// language, in the same order: what changes in one changes in all three
// (tests/privacy-policy.test.mjs checks they still line up). A paragraph is a
// string; a list is an array of strings. MAIL becomes the contact link.
//
// What it says must stay true of the code: what is stored (backend/models),
// what goes to the AI (backend/controllers, `groq`), what is logged
// (backend/logger.js), how long (Event's TTL, loki.yml, backup-mongodb.sh).

export const POLICY = {
  en: {
    name: "English",
    title: "Privacy Policy",
    meta: "Effective 2 January 2027 · Controller: Aleksandra Temereva, operating Selfinder as an individual · Contact: MAIL",
    sections: [
      ["In short", [[
        "You can use Selfinder without an account. Then what you do stays on your phone, apart from what has to be sent to get a reply (see “What is sent to the AI”).",
        "With an account, your readings and your words are kept on our server only if you turn on “Save my readings to my account”. You can turn it off, export everything, or delete everything, at any time.",
        "No ads, no advertising trackers, no third-party analytics. We never sell your data.",
      ]]],
      ["Who is responsible for your data", [
        "Selfinder is run by Aleksandra Temereva (“we”), as an individual, not through a registered company. If that changes, this section will say so. For any question, request or complaint, write to MAIL.",
      ]],
      ["Your account", [
        "An account is optional. It holds your username and a protected (bcrypt-hashed) copy of your password, never the password itself. You can add an email address; it is used only to send you a code if you forget your password. We also keep the date you accepted this policy, whether saving is on, and which Journeys you have opened.",
      ]],
      ["What we keep if you turn saving on", [
        "What you say in Selfinder can be sensitive: it may be about your feelings or your health. So we keep it only if you are signed in and have given your explicit consent, with the setting “Save my readings to my account”. It is off until you turn it on. With it on, your account keeps:",
        [
          "your readings: the answers you tapped or wrote, the resulting state, and the philosopher’s reflection;",
          "conversations with your philosopher, and which reading they followed;",
          "Journeys: where you felt it, the cards and whether they rang true, what the philosopher said, what you wrote back, and the word you kept. Written Journeys from earlier versions of the app keep your answers;",
          "wishes sent to the factory, and whether you marked them as come true. Earlier versions could also keep a plan for a wish, and a philosopher’s question about it with your answer;",
          "what each day held: which message you opened, and that you finished a practice or did what your state asks for. What you drew or chose there is not sent to us;",
          "free writing (Spill), only the entries you choose to keep, one by one. Anything else you write there is never sent to us;",
          "short lines written for Your Arc from what is already kept.",
        ],
        "If you turn the setting off, all of this is deleted from our database.",
      ]],
      ["What stays on your phone", [
        "Your latest readings, your philosopher, your settings, today’s message and what your days held are stored on your phone so the app can work. So is everything you write in “Deciding something?” and the words you write during a practice. Signing out or deleting your account clears your readings and your words from the phone. Uninstalling the app removes the rest, or, on an iPhone, the next install clears it when it first opens.",
      ]],
      ["What is sent to the AI", [
        "Selfinder’s philosophers are written by an AI model hosted by another company, Groq, in the United States. The app asks for your permission before anything is sent for the first time. After that, each time you use one of these, whether or not you have an account and whether or not saving is on, our server sends Groq:",
        [
          "what you write to your philosopher, with the recent part of that conversation;",
          "your answers in Measure, tapped or written;",
          "in a Journey, the question, the cards you draw, and what you write or answer about them;",
          "a wish you keep on your account;",
          "with saving on, parts of what is kept, when a line or a question is written from them.",
        ],
        "Words you write are also checked by the same AI for signs that someone’s life may be in danger, so that the app can show where to find help. The result of that check is not stored. Free writing and the words of a practice are checked on your phone only.",
        "We don’t send Groq your username, your email or your account’s identifier, but your words may say who you are, so leave out what you don’t want to share. Groq handles them under its own terms and may keep them for a limited time. If we change provider, this section will name the new one.",
      ]],
      ["A line about a decision", [
        "At the end of “Deciding something?” you can choose to send us one line, of up to 500 characters. It is saved without your name, your account or any identifier, even if you’re signed in, and the person who runs Selfinder reads it. Because it isn’t linked to you, we can’t find, export or delete it on request. Please leave out names and private details.",
      ]],
      ["Use of the app and the website", [
        "We count which features are used (for example, that a reading was finished, which philosopher was chosen, or the time set for a reminder) on our own server. In the app, each install has a random identifier, so that we can tell a returning install from a new one. It isn’t linked to your account.",
        "The website, selfinder.online, has no account and nothing to write in. We count visits, opened messages, opened feelings (never which one) and taps on the store links, with an identifier that lasts for that one visit. Your browser remembers which message is today’s. We don’t use cookies.",
      ]],
      ["Technical logs", [
        "Like any server, ours records the requests it receives. The web server notes the IP address, the time, the address requested and the type of device or browser. The app’s own log notes the time, the address requested, whether it worked and how long it took. Neither holds your password or what you write. We use them only to keep Selfinder working and safe.",
      ]],
      ["Who else handles the data", [
        "These companies work for us, and only to run Selfinder:",
        [
          "Hetzner (Germany): the server;",
          "MongoDB Atlas: the database, kept in Paris, France;",
          "Groq (United States): the AI, as described above;",
          "Resend (United States): the email with a password reset code;",
          "GitHub (United States): backups of the database, encrypted before they leave our server.",
        ],
        "So some data is handled outside your country, including outside the European Union. We give your data to no one else, unless the law requires it.",
      ]],
      ["Why we are allowed to", [[
        "Your account: it is needed to give you the service you asked for.",
        "Keeping your readings and words, and sending them to the AI: your explicit consent, which you can withdraw at any time. What was done before stays lawful.",
        "Counting use, technical logs and backups: our legitimate interest in keeping Selfinder working, safe and useful. You can object by writing to us.",
      ]]],
      ["How long we keep it", [[
        "Your account: until you delete it.",
        "Your readings and words: until you turn saving off or delete your account.",
        "Use counts: up to 12 months, then deleted automatically.",
        "Technical logs: up to 30 days.",
        "Backups: one is made each day and the last 14 are kept, so something you delete can remain in an encrypted backup for about two weeks.",
        "Lines sent from “Deciding something?”: with no set limit, since they belong to no one we can identify.",
      ]]],
      ["Your rights", [
        "In the app, open Explore, then your account. There you can export everything tied to your account as a file, turn saving off, change your email or password, and delete your account with everything kept in it.",
        "You also have the right to ask what we hold, to have it corrected, to limit or object to its use, and to withdraw a consent. To stop sending anything to the AI, stop using the features listed above, or write to us. We apply the same rights to everyone, wherever they live. Write to MAIL and we’ll answer within a month.",
      ]],
      ["Security", [
        "Connections are encrypted. Passwords are hashed. The database accepts connections only from our server. No system is perfect: if a leak ever put you at risk, we would tell you and the authority, as the law requires.",
      ]],
      ["Children", [
        "Selfinder is not meant for children, and we don’t knowingly collect data from anyone under 16.",
      ]],
      ["Complaints", [
        "If you think we’ve mishandled your data, please write to us first at MAIL so we can put it right. You can also complain to your country’s data protection authority (in France, the CNIL).",
      ]],
      ["Changes", [
        "If this policy changes, the date at the top changes too. If a change affects what you agreed to, we’ll ask you again.",
      ]],
    ],
  },

  fr: {
    name: "Français",
    title: "Politique de confidentialité",
    meta: "En vigueur le 2 janvier 2027 · Responsable du traitement : Aleksandra Temereva, qui exploite Selfinder à titre individuel · Contact : MAIL",
    sections: [
      ["En bref", [[
        "Vous pouvez utiliser Selfinder sans compte. Ce que vous y faites reste alors sur votre téléphone, sauf ce qui doit être envoyé pour obtenir une réponse (voir « Ce qui est envoyé à l’IA »).",
        "Avec un compte, vos lectures et vos mots ne sont gardés sur notre serveur que si vous activez « Enregistrer mes lectures sur mon compte ». Vous pouvez à tout moment désactiver ce réglage, tout exporter ou tout supprimer.",
        "Pas de publicité, pas de traceurs publicitaires, pas d’outil d’analyse tiers. Nous ne vendons jamais vos données.",
      ]]],
      ["Qui est responsable de vos données", [
        "Selfinder est géré par Aleksandra Temereva (« nous »), à titre individuel et non par une société enregistrée. Si cela change, cette section l’indiquera. Pour toute question, demande ou réclamation, écrivez à MAIL.",
      ]],
      ["Votre compte", [
        "Le compte est facultatif. Il contient votre nom d’utilisateur et une copie protégée (hachée avec bcrypt) de votre mot de passe, jamais le mot de passe lui-même. Vous pouvez ajouter une adresse e-mail ; elle sert uniquement à vous envoyer un code si vous oubliez votre mot de passe. Nous gardons aussi la date à laquelle vous avez accepté cette politique, l’état du réglage d’enregistrement et la liste des Parcours que vous avez ouverts.",
      ]],
      ["Ce que nous gardons si vous activez l’enregistrement", [
        "Ce que vous dites dans Selfinder peut être sensible : il peut s’agir de ce que vous ressentez ou de votre santé. Nous ne le gardons donc que si vous êtes connecté·e et avez donné votre consentement explicite, avec le réglage « Enregistrer mes lectures sur mon compte ». Il est désactivé tant que vous ne l’activez pas. Une fois activé, votre compte garde :",
        [
          "vos lectures : les réponses choisies ou écrites, l’état obtenu et la réflexion du philosophe ;",
          "les conversations avec votre philosophe, et la lecture qu’elles ont suivie ;",
          "les Parcours : où vous l’avez ressenti, les cartes et si elles sonnaient juste, ce que le philosophe a dit, ce que vous avez répondu et le mot que vous avez gardé. Les Parcours écrits des versions précédentes gardent vos réponses ;",
          "les souhaits envoyés à la fabrique, et si vous avez indiqué qu’ils se sont réalisés. Les versions précédentes pouvaient aussi garder un plan pour un souhait, et la question d’un philosophe à son sujet avec votre réponse ;",
          "ce que chaque jour a contenu : le message ouvert, et le fait d’avoir terminé une pratique ou fait ce que votre état demande. Ce que vous y avez dessiné ou choisi ne nous est pas envoyé ;",
          "l’écriture libre (« Déverser »), uniquement les textes que vous choisissez de garder, un par un. Le reste de ce que vous y écrivez ne nous est jamais envoyé ;",
          "de courtes lignes écrites pour « Votre chemin » à partir de ce qui est déjà gardé.",
        ],
        "Si vous désactivez le réglage, tout cela est supprimé de notre base de données.",
      ]],
      ["Ce qui reste sur votre téléphone", [
        "Vos dernières lectures, votre philosophe, vos réglages, le message du jour et ce que vos journées ont contenu sont stockés sur votre téléphone pour que l’application fonctionne. C’est aussi le cas de tout ce que vous écrivez dans « Une décision à prendre ? » et des mots écrits pendant une pratique. Se déconnecter ou supprimer son compte efface du téléphone vos lectures et vos mots. Désinstaller l’application retire le reste ; sur iPhone, c’est l’installation suivante qui l’efface à sa première ouverture.",
      ]],
      ["Ce qui est envoyé à l’IA", [
        "Les réponses des philosophes de Selfinder sont écrites par un modèle d’IA hébergé par une autre entreprise, Groq, aux États-Unis. L’application vous demande votre accord avant le tout premier envoi. Ensuite, à chaque utilisation de ces fonctions, que vous ayez un compte ou non et que l’enregistrement soit activé ou non, notre serveur envoie à Groq :",
        [
          "ce que vous écrivez à votre philosophe, avec la partie récente de la conversation ;",
          "vos réponses dans « Où j’en suis », choisies ou écrites ;",
          "dans un Parcours, la question, les cartes tirées et ce que vous écrivez ou répondez à leur sujet ;",
          "un souhait que vous gardez sur votre compte ;",
          "si l’enregistrement est activé, des extraits de ce qui est gardé, lorsqu’une ligne ou une question est écrite à partir de ceux-ci.",
        ],
        "La même IA vérifie aussi si ce que vous écrivez laisse penser que la vie de quelqu’un est en danger, afin que l’application puisse indiquer où trouver de l’aide. Le résultat de cette vérification n’est pas conservé. L’écriture libre et les mots d’une pratique ne sont vérifiés que sur votre téléphone.",
        "Nous n’envoyons à Groq ni votre nom d’utilisateur, ni votre e-mail, ni l’identifiant de votre compte, mais vos mots peuvent révéler qui vous êtes : n’y mettez pas ce que vous ne souhaitez pas partager. Groq les traite selon ses propres conditions et peut les conserver pendant une durée limitée. Si nous changeons de fournisseur, cette section nommera le nouveau.",
      ]],
      ["Une ligne sur une décision", [
        "À la fin de « Une décision à prendre ? », vous pouvez choisir de nous envoyer une ligne, de 500 caractères au maximum. Elle est enregistrée sans votre nom, votre compte ni aucun identifiant, même si vous êtes connecté·e, et la personne qui gère Selfinder la lit. Comme elle n’est pas liée à vous, nous ne pouvons ni la retrouver, ni l’exporter, ni la supprimer sur demande. N’y mettez ni noms ni détails privés.",
      ]],
      ["L’utilisation de l’application et du site", [
        "Nous comptons, sur notre propre serveur, les fonctions utilisées (par exemple, qu’une lecture a été terminée, quel philosophe a été choisi ou l’heure d’un rappel). Dans l’application, chaque installation a un identifiant aléatoire, qui permet de distinguer une installation déjà connue d’une nouvelle. Il n’est pas lié à votre compte.",
        "Le site selfinder.online n’a pas de compte et rien à y écrire. Nous comptons les visites, les messages ouverts, les ressentis ouverts (jamais lequel) et les clics vers les boutiques d’applications, avec un identifiant qui ne dure que le temps de la visite. Votre navigateur retient quel est le message du jour. Nous n’utilisons pas de cookies.",
      ]],
      ["Les journaux techniques", [
        "Comme tout serveur, le nôtre enregistre les requêtes qu’il reçoit. Le serveur web note l’adresse IP, l’heure, l’adresse demandée et le type d’appareil ou de navigateur. Le journal de l’application note l’heure, l’adresse demandée, si la requête a abouti et sa durée. Aucun des deux ne contient votre mot de passe ni ce que vous écrivez. Ils servent uniquement à assurer le fonctionnement et la sécurité de Selfinder.",
      ]],
      ["Qui d’autre traite les données", [
        "Ces entreprises travaillent pour nous, uniquement pour faire fonctionner Selfinder :",
        [
          "Hetzner (Allemagne) : le serveur ;",
          "MongoDB Atlas : la base de données, conservée à Paris, en France ;",
          "Groq (États-Unis) : l’IA, comme décrit plus haut ;",
          "Resend (États-Unis) : l’e-mail contenant le code de réinitialisation du mot de passe ;",
          "GitHub (États-Unis) : les sauvegardes de la base de données, chiffrées avant de quitter notre serveur.",
        ],
        "Certaines données sont donc traitées hors de votre pays, y compris hors de l’Union européenne. Nous ne transmettons vos données à personne d’autre, sauf si la loi l’exige.",
      ]],
      ["Ce qui nous y autorise", [[
        "Votre compte : il est nécessaire pour vous fournir le service demandé.",
        "Garder vos lectures et vos mots, et les envoyer à l’IA : votre consentement explicite, que vous pouvez retirer à tout moment. Ce qui a été fait avant reste licite.",
        "Le comptage de l’utilisation, les journaux techniques et les sauvegardes : notre intérêt légitime à ce que Selfinder fonctionne, soit sûr et utile. Vous pouvez vous y opposer en nous écrivant.",
      ]]],
      ["Combien de temps nous les gardons", [[
        "Votre compte : jusqu’à ce que vous le supprimiez.",
        "Vos lectures et vos mots : jusqu’à ce que vous désactiviez l’enregistrement ou supprimiez votre compte.",
        "Le comptage de l’utilisation : 12 mois au maximum, puis suppression automatique.",
        "Les journaux techniques : 30 jours au maximum.",
        "Les sauvegardes : une par jour, les 14 dernières sont gardées. Ce que vous supprimez peut donc rester environ deux semaines dans une sauvegarde chiffrée.",
        "Les lignes envoyées depuis « Une décision à prendre ? » : sans limite fixée, car elles n’appartiennent à personne que nous puissions identifier.",
      ]]],
      ["Vos droits", [
        "Dans l’application, ouvrez Explorer, puis votre compte. Vous pouvez y exporter dans un fichier tout ce qui est lié à votre compte, désactiver l’enregistrement, changer votre e-mail ou votre mot de passe, et supprimer votre compte avec tout ce qu’il contient.",
        "Vous avez aussi le droit de demander ce que nous détenons, de le faire corriger, d’en limiter l’usage ou de vous y opposer, et de retirer un consentement. Pour ne plus rien envoyer à l’IA, cessez d’utiliser les fonctions citées plus haut ou écrivez-nous. Nous appliquons les mêmes droits à tout le monde, quel que soit le pays. Écrivez à MAIL et nous répondrons dans un délai d’un mois.",
      ]],
      ["La sécurité", [
        "Les connexions sont chiffrées. Les mots de passe sont hachés. La base de données n’accepte que les connexions de notre serveur. Aucun système n’est parfait : si une fuite vous faisait courir un risque, nous vous préviendrions, ainsi que l’autorité compétente, comme la loi l’exige.",
      ]],
      ["Les enfants", [
        "Selfinder ne s’adresse pas aux enfants, et nous ne collectons pas sciemment de données sur des personnes de moins de 16 ans.",
      ]],
      ["Les réclamations", [
        "Si vous pensez que vos données ont été mal traitées, écrivez-nous d’abord à MAIL pour que nous puissions y remédier. Vous pouvez aussi vous adresser à l’autorité de protection des données de votre pays (en France, la CNIL).",
      ]],
      ["Les modifications", [
        "Si cette politique change, la date en haut de la page change aussi. Si une modification touche à ce que vous avez accepté, nous vous redemanderons votre accord.",
      ]],
    ],
  },

  ru: {
    name: "Русский",
    title: "Политика конфиденциальности",
    meta: "Действует со 2 января 2027 года · Ответственное лицо: Aleksandra Temereva, управляет Selfinder как частное лицо · Связь: MAIL",
    sections: [
      ["Коротко", [[
        "Selfinder можно пользоваться без аккаунта. Тогда всё, что вы делаете, остаётся на вашем телефоне, кроме того, что нужно отправить, чтобы получить ответ (см. «Что отправляется ИИ»).",
        "Если аккаунт есть, ваши состояния и слова хранятся на нашем сервере, только если вы включили «Сохранять мои состояния в аккаунте». Эту настройку можно выключить, а данные — выгрузить или удалить в любой момент.",
        "Без рекламы, рекламных трекеров и сторонней аналитики. Мы никогда не продаём ваши данные.",
      ]]],
      ["Кто отвечает за ваши данные", [
        "Selfinder управляет Aleksandra Temereva («мы») как частное лицо, а не через зарегистрированную компанию. Если это изменится, мы напишем об этом здесь. С любым вопросом, просьбой или жалобой пишите на MAIL.",
      ]],
      ["Ваш аккаунт", [
        "Аккаунт необязателен. В нём хранятся имя пользователя и защищённая копия пароля (хеш bcrypt), но не сам пароль. Можно добавить email: он нужен только для того, чтобы отправить вам код, если вы забудете пароль. Ещё мы храним дату, когда вы приняли эту политику, состояние настройки сохранения и список открытых вами Путешествий.",
      ]],
      ["Что мы храним, если вы включили сохранение", [
        "То, что вы говорите в Selfinder, может быть очень личным: о ваших чувствах или здоровье. Поэтому мы храним это, только если вы вошли в аккаунт и дали явное согласие, включив «Сохранять мои состояния в аккаунте». Пока вы её не включите, настройка выключена. Когда она включена, в аккаунте хранятся:",
        [
          "ваши состояния: выбранные или написанные ответы, получившееся состояние и отклик философа;",
          "разговоры с вашим философом и то, за каким состоянием они последовали;",
          "Путешествия: где вы это почувствовали, карты и отозвались ли они, слова философа, ваши ответы и слово, которое вы сохранили. В письменных Путешествиях из прежних версий хранятся ваши ответы;",
          "желания, отправленные на фабрику, и ваша отметка о том, что они сбылись. В прежних версиях могли сохраняться также план для желания и вопрос философа о нём с вашим ответом;",
          "что было в каждом дне: какое сообщение вы открыли и что вы закончили практику или сделали то, о чём просит состояние. То, что вы там рисовали или выбирали, нам не отправляется;",
          "свободное письмо («Поток»): только те записи, которые вы решили сохранить, каждая отдельно. Всё остальное, что вы там пишете, нам никогда не отправляется;",
          "короткие строки, написанные для раздела «Ваш путь» по тому, что уже сохранено.",
        ],
        "Если выключить настройку, всё это удаляется из нашей базы данных.",
      ]],
      ["Что остаётся на вашем телефоне", [
        "Последние состояния, ваш философ, настройки, сообщение дня и то, что было в ваших днях, хранятся на телефоне, чтобы приложение могло работать. Там же остаётся всё, что вы пишете в «Принимаете решение?», и слова, написанные во время практики. Если выйти из аккаунта или удалить его, ваши состояния и слова стираются с телефона. Остальное исчезает при удалении приложения, а на iPhone — при первом открытии после новой установки.",
      ]],
      ["Что отправляется ИИ", [
        "Ответы философов в Selfinder пишет модель ИИ, которая работает у другой компании, Groq, в США. Перед самой первой отправкой приложение спрашивает вашего разрешения. После этого каждый раз, когда вы пользуетесь этими функциями, есть у вас аккаунт или нет и включено сохранение или нет, наш сервер отправляет Groq:",
        [
          "то, что вы пишете философу, вместе с недавней частью разговора;",
          "ваши ответы в «Где я», выбранные или написанные;",
          "в Путешествии — вопрос, вытянутые карты и то, что вы о них пишете или отвечаете;",
          "желание, которое вы сохраняете в аккаунте;",
          "при включённом сохранении — части сохранённого, когда по ним пишется строка или вопрос.",
        ],
        "Тот же ИИ проверяет, нет ли в написанном признаков того, что чья-то жизнь в опасности, чтобы приложение могло показать, где найти помощь. Результат этой проверки не сохраняется. Свободное письмо и слова во время практики проверяются только на вашем телефоне.",
        "Мы не отправляем Groq ваше имя пользователя, email или идентификатор аккаунта, но по вашим словам может быть понятно, кто вы, поэтому не пишите того, чем не хотите делиться. Groq обрабатывает их по своим правилам и может хранить ограниченное время. Если мы сменим провайдера, здесь появится его название.",
      ]],
      ["Строка о решении", [
        "В конце «Принимаете решение?» можно отправить нам одну строку, не длиннее 500 символов. Она сохраняется без вашего имени, аккаунта и любого идентификатора, даже если вы вошли в аккаунт, и её читает человек, который управляет Selfinder. Она никак с вами не связана, поэтому мы не можем найти, выгрузить или удалить её по запросу. Пожалуйста, не указывайте имён и личных подробностей.",
      ]],
      ["Использование приложения и сайта", [
        "На собственном сервере мы считаем, какими функциями пользуются (например, что измерение завершено, какой философ выбран или на какое время поставлено напоминание). У каждой установки приложения есть случайный идентификатор, чтобы отличать уже знакомую установку от новой. Он не связан с вашим аккаунтом.",
        "На сайте selfinder.online нет аккаунтов и негде писать. Мы считаем посещения, открытые сообщения, открытые чувства (но не какие именно) и нажатия на ссылки магазинов приложений; идентификатор действует только во время одного посещения. Браузер запоминает, какое сообщение сегодняшнее. Мы не используем cookie.",
      ]],
      ["Технические журналы", [
        "Как и любой сервер, наш записывает запросы, которые получает. Веб-сервер отмечает IP-адрес, время, запрошенный адрес и тип устройства или браузера. Журнал приложения отмечает время, запрошенный адрес, успешно ли всё прошло и сколько заняло. Ни там, ни там нет вашего пароля или того, что вы пишете. Журналы нужны только для того, чтобы Selfinder работал и был в безопасности.",
      ]],
      ["Кто ещё обрабатывает данные", [
        "Эти компании работают на нас и только ради работы Selfinder:",
        [
          "Hetzner (Германия): сервер;",
          "MongoDB Atlas: база данных, которая хранится в Париже, во Франции;",
          "Groq (США): ИИ, как описано выше;",
          "Resend (США): письмо с кодом для сброса пароля;",
          "GitHub (США): резервные копии базы данных, зашифрованные ещё на нашем сервере.",
        ],
        "Поэтому часть данных обрабатывается за пределами вашей страны, в том числе за пределами Европейского союза. Больше мы никому не передаём ваши данные, если только этого не требует закон.",
      ]],
      ["На каком основании", [[
        "Аккаунт: он нужен, чтобы предоставить вам услугу, о которой вы попросили.",
        "Хранение ваших состояний и слов и их отправка ИИ: ваше явное согласие, которое можно отозвать в любой момент. То, что было сделано до этого, остаётся законным.",
        "Подсчёт использования, технические журналы и резервные копии: наш законный интерес в том, чтобы Selfinder работал, был безопасным и полезным. Вы можете возразить, написав нам.",
      ]]],
      ["Сколько мы храним данные", [[
        "Аккаунт: пока вы его не удалите.",
        "Ваши состояния и слова: пока вы не выключите сохранение или не удалите аккаунт.",
        "Подсчёт использования: до 12 месяцев, затем удаляется автоматически.",
        "Технические журналы: до 30 дней.",
        "Резервные копии: создаются раз в день, хранятся последние 14. Поэтому удалённое может ещё около двух недель оставаться в зашифрованной копии.",
        "Строки из «Принимаете решение?»: без установленного срока, потому что мы не можем определить, чьи они.",
      ]]],
      ["Ваши права", [
        "В приложении откройте «Обзор», затем свой аккаунт. Там можно выгрузить в файл всё, что связано с аккаунтом, выключить сохранение, изменить email или пароль и удалить аккаунт со всем, что в нём хранится.",
        "Вы также вправе узнать, что мы храним, исправить это, ограничить использование или возразить против него и отозвать согласие. Чтобы больше ничего не отправлялось ИИ, перестаньте пользоваться перечисленными выше функциями или напишите нам. Эти права одинаковы для всех, в какой бы стране вы ни жили. Напишите на MAIL, и мы ответим в течение месяца.",
      ]],
      ["Безопасность", [
        "Соединения зашифрованы. Пароли хранятся в виде хеша. База данных принимает подключения только с нашего сервера. Идеальных систем не бывает: если утечка когда-нибудь поставит вас под угрозу, мы сообщим вам и надзорному органу, как требует закон.",
      ]],
      ["Дети", [
        "Selfinder не предназначен для детей, и мы сознательно не собираем данные людей младше 16 лет.",
      ]],
      ["Жалобы", [
        "Если вы считаете, что мы неправильно обошлись с вашими данными, сначала напишите нам на MAIL, чтобы мы могли это исправить. Вы также можете обратиться в орган по защите данных вашей страны (во Франции это CNIL).",
      ]],
      ["Изменения", [
        "Если эта политика изменится, изменится и дата вверху страницы. Если изменение затронет то, на что вы дали согласие, мы спросим вас снова.",
      ]],
    ],
  },
};

// ?lang=fr (how the app opens it) first, then the browser's own language.
export function policyLanguage(search, browserLanguage) {
  const asked = (new URLSearchParams(search).get("lang") || browserLanguage || "en").slice(0, 2).toLowerCase();
  return Object.hasOwn(POLICY, asked) ? asked : "en";
}
