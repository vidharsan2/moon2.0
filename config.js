/* ------------------------------------------------------------------
   EDIT THIS FILE. Both pages read everything from here.
   ------------------------------------------------------------------ */
window.CAPSULE = {
  // Her name as it appears on the main page
  friendName: "Kannuhh",

  // Your name, shown at the end of the letter.
  fromName: "Vishooow",

  // The PIN she needs to open the site. Digits only, any length.
  // Only YOU should know this — tell her separately (in person, a text, etc).
  pin: "0906",

  // Text on the lock page. Change these if you want, or leave as is.
  pinTitle: "This one needs a PIN",
  pinHint: "Only one person knows it. Ask them.",

  // One line under her name on the main page
  lede: "Look up for a second. Tonight's sky is yours.",

  // The letter. One string per paragraph. Edit freely.
  // Wrap any phrase in **double stars** and it gets highlighted on the page.
  letter: [
    `Happiest birthday dii my most valuable நண்பியே kanmani 🧿❤️`,
    `Ennada di podu koopdura nu pakreya? Innime athula apditha  Ithukku aproo unna di nu koopduthukuren `,
    `Enna da iva ipdila panni irukkunu yosippa, adhu enna solrathu eppadinu la therila bt onnaku enta irundhu vara wish aanathu special-ah kudukkanum 🥹❤️ Suppose naane illanalum idhu appadiye irukkum 🫂 Atha ipdi kudukkanumnu thonuchu, athunaalatha idhu ❤️‍🩹`,
    `Masha Allah nee eppovume happy-ah iru dii 🤲 Nee yarukkagavum ethukkagavum aalatha 🥺 Ithukku apro vara ovvoru naalum nee happyah iru Apdi irukka mudiyathutha but try pannu 🫂 Nee ethukkagavum sogama irundhuraatha ❤️ Onnaku ithukku apro nee aasapadura ellathaiyum andha Allah mattum illa ella kadavulume kuduppaanga 🤲✨`,
    `Nee unna nalla paathukko 🫶 Nalla saapdu  nalla thoongu  Nee unna first self care pannikko ❤️ Nee ennoda birthday ku sonnala, nee aasapadura ella kadavul tharanunu 🥹 Enna suthi irukkuravanga happyah irundha pothum, athula onnayum na happya paakkanum 🫂 Pls do it for me 🥺 Nee eppavum happya iru di, adhuve pothum ❤️‍🩹`,
    `Eppaiyo onna padichu ore class la irundhu ippo Stanger to ennoda one and only ponnu friend na nee dha 🥹 Enta call la msg la pesura oru ponnu friendum nee dha 🫂 Naa nenachii irukken ennaku oru girlfriend(lover) irundhu ava ta call la msg la pesanum nu  oru imagination  But adhu nadakkattiyum paravala nee enta call la msg la pesu okayy ❤️ But oru condition, enna apro nu mattum solla vaikatha ethana vaati apro solrathu  Pls nee ethathu pesu, thittu, kovama pesu but pesu  Okay va? `,
    `Onnoda life la yaaru venaa permanent illama poirukkalam, but atha na change panren 🫂 Unakaaga na eppovume iruppen promise... ♾️❤️‍🩹`,
    `Ennaku therila na onnaku apdi enna pannenu 🥺 Nee onnoda life la vandha friendshipu, love, kudumbam ellathaiyum vida enna ye enna mela vachirukka nu therila 🫀 Athukku deserve aana person naana nu therila but irundhaalum na atha kaapathuren athu deserve aana person aaga try panre okayy  Ennaku idhu mattum apro sollu, apdi na onnaku enna pannittenu... 🥹❤️`,
    `But idhu mattum nyabagam vachiko, namba ellarum humans Ennatha ipdi promise pannalum sila kaaranangalaala onna na hurt panratho illa nee enna hurt panratho venumnu irukkathu 🥺 Adhu onnakkum theriyum, ennakkum theriyum ❤️ And sila situation-la namba pesikama pogakooda vaaippu irukku 🥲 But naano illa neeyo vachirukka love, care, friendship ethume koraiyumnu artham illa  Incase of the situation la apdi irundhiruppo 🫂 And idhu vandhu human mind neraiya irukku, misunderstanding, ego etc..  But but idhu ellame irundhaalum na onnakkaga iruppen ❤️‍🩹`,
    `Ithu ella nadakkum nu sollala. Suppose nadandha, onnu purinjikko un mela irukaa love, care, friendship ethume koraiyaathu...... 🫂♾️`,
    `Namaku therinja maadhiri oru vaati Happy Birthday di Reena ❤️ from Rocky Bhai ⚡`,
    `யாரோ நீ யாரோ நான்!`,
    `ஏனோ சந்தித்தோம் ஏனோ சம்மதித்தோம்!`,
    `நட்போ காதலோ நம்மை சேர்த்தது!`,
    `தப்போ சரியோ நம்மை ஈர்த்தது!`,
    `என்ன உறவோ இருந்து விட்டு போகட்டும்!`,
    `கடைசி வரைக்கும் இருப்போம்!`,
    `உனக்காக நானும்!`,
    `எனக்காக நீயும்!`,
    `Happy b'day di 🫂♾️`,
    `Ithula ethum thappa solli irundha sorry 🥺❤️‍🩹`,
    `Ithu konjam cringe dha but irukkattum nee ennaku oru daughter maadhiri ❤️`,
    `One last time happy birthday to my daughter ❤️ Love u miss u 🫂`,
    `Kela oru box irukku, athula onnaku venumnu nenachirukkuradha type panni Make a Wish button click pannu ⭐ Oru shooting star  varu  Doraemon la vara maadhiri shooting star ta wish panna nadakkura maadhiri..... 🥹✨`,
    `Marakkama type panni ru...... 🧿`,
  ],

  // Written just above your name at the end of the letter
  signOff: "With all my love,",

  // Text above the wish button
  wishLine: "Every good night sky has a shooting star.",

  // Greyed-out hint inside the wish box
  wishPlaceholder: "Nee enna nenaikiriyo atha type pannu…",

  // Where wishes are sent: your Google Apps Script Web App URL.
  // Paste it between the quotes. It looks like:
  //   "https://script.google.com/macros/s/AKfycb...long-id.../exec"
  // It must end in /exec (not /dev).
  // This is only a web address. The secret bot token is NEVER put in this file.
  // Leave "" and the wish box will tell visitors wishes can't be sent yet.
  wishEndpoint: "https://script.google.com/macros/s/AKfycbwWNfnFSqplOoV50ydY24nJ1dUHAVUzmezrwMURCelvHCTYKpzliG-skK924VGbMK_L7Q/exec",

  // Photos shown in a gallery under the letter.
  // Put the photo files in the SAME FOLDER as index.html / main.html / config.js,
  // then list their exact file names here (case matters). Add or remove lines freely.
  // caption is optional - leave it as "" if you don't want text under a photo.
  photos: [
    { src: "photo1.jpg", caption: "🦋🌼" },
    { src: "photo2.jpg", caption: "❤️" },
    { src: "photo3.jpg", caption: "😽" },
  ],

  // Song that plays once she enters the PIN and this page opens.
  // Put the audio file in the same folder and set its exact file name here.
  // Leave it as "" (empty) if you don't want a song.
  song: "song.mp3",
};
