'use client';

import React, { useState, useEffect } from 'react';
import { track } from '@vercel/analytics';
// Character data
const characters = [
  {
    id: 'laurel',
    name: 'Laurel',
    emoji: '🥞',
    bio: [
      'Owner of the Letter Griddle Cafe',
      'Keeps the pancakes stacked high, the cinnamon rolls warm, the coffee fresh, and the chaos under control',
    ],
    funFacts: [
      'Combines cafe, cooking, and fun',
      'Plans the cafe activities and the crew provides the entertainment',
    ],
  },
  {
    id: 'sarah',
    name: 'Sarah',
    emoji: '🌟',
    bio: [
      'Intelligent and thoughtful member of the trivia crew',
      'First to notice what others need',
    ],
    funFacts: [
      'Shares insights at critical cafe and trivia moments',
      'Thinks ahead for the trivia crew',
    ],
  },
  {
    id: 'mrs-lindsay',
    name: 'Mrs. Lindsay',
    emoji: '☕',
    bio: [
      'One half of the beloved Lindsay duo',
      'Appreciates a good cup of coffee',
    ],
    funFacts: [
      'Does her own research on trivia matters',
      'Retired teacher, owns Lending a Paw with Mr. Lindsay',
    ],
  },
  {
    id: 'mr-lindsay',
    name: 'Mr. Lindsay',
    emoji: '⚡️',
    bio: [
      'The boisterous half of the Lindsay duo',
      'Never met a stranger',
    ],
    funFacts: [
      'Aficionado of all dog breeds',
      'Retired teacher, owns Lending a Paw with Mrs. Linsday',
    ],
  },
  {
    id: 'jennie',
    name: 'Jennie',
    emoji: '🍩',
    bio: [
      'Devoted to Isaac',
      'Knits',
    ],
    funFacts: [
      'Can be counted on to bring treats',
      'Chihuahua aficionado',
    ],
  },
  {
    id: 'isaac',
    name: 'Isaac',
    emoji: '🐾',
    bio: [
      "Jennie's chihuahua",
      'Popular four-legged member of the trivia crew',
    ],
    funFacts: [
      'Has a sweet tooth',
      'Expressively yaps when the moment calls for it',
    ],
  },
  {
    id: 'taylor',
    name: 'Taylor B.',
    emoji: '🟠',
    bio: [
      "The crew's resident tech wizard",
      'Designed the orange Letter Griddle app icon',
    ],
    funFacts: [
      'Single-handedly saved Jukebox',
      'Ask him if he still wears cool sunglasses',
    ],
  },
  {
    id: 'josephine',
    name: 'Josephine',
    emoji: '🤲',
    bio: [
      "Josie's mother",
      'Pitches in wherever she is needed',
    ],
    funFacts: [
      'Once owned a pair of saddle shoes',
      'Makes delicious cinnamon pancakes',
    ],
  },
  {
    id: 'josie',
    name: 'Josie',
    emoji: '☀️',
    bio: [
      "Josephine's daughter",
      'The youngest member of the trivia crew',
    ],
    funFacts: [
      'Adores Isaac, but prefers cats',
      'Always up for the next adventure',
    ],
  },
  {
    id: 'jukebox',
    name: 'Jukebox',
    emoji: '🎵',
    bio: [
      "The cafe's beloved ambient music player",
      'The soul of Sunday trivia night',
    ],
    funFacts: [
      "Known for Sunday jazz",
      'In several games found at lettergriddle.com',
    ],
  },
  {
    id: 'griddles',
    name: 'Griddles',
    emoji: '🐈',
    bio: [
      'Purr-fect cafe companion',
      'Emerges at interesting times',
    ],
    funFacts: [
      'The Letter Griddle Cafe cat',
      'Gigi to cafe regulars',
    ],
  },
];
// Story/Vignette data - easily expandable for future stories
const stories = [
  {
    id: 'trivia-night',
    title: 'Trivia Night',
    subtitle: 'The King of Terriers',
    date: 'December 2025',
    content: [
      'Jukebox, as it\'s affectionately referred to by the Sunday night trivia crew, plays the final notes of its ambient instrumental. Silence signals the end of the night when the cafe needs Laurel\'s attention.',
      '"Sizzle-drip-sizzle…" the coffee pot reminds Laurel to turn it off and of Sarah deferring her second cup of coffee to Mrs. Lindsay, who needed a bit of a jolt to answer that last trivia question.',
      '"This final question is for all the dog lovers out there," Laurel teased her crowd of trivia enthusiasts knowing the group shares a love of animals.',
      '"What dog breed is the king of the terriers?" Laurel asked.',
      '"They are all kings!" Mr. and Mrs. Lindsay chimed in unison.',
      '"It\'s not...Chihuahua?!" Jennie responded, as she gently covered Isaac\'s ears.',
      '"Dogs, kings? Let\'s talk about cats!" Josie whispered to her mother.',
      'Holding back laughter as the group revealed their opinions rather than answer the question, Laurel read, "The king of terriers is the Airedale."',
      '"Ugh!" Josephine reacted, patting Josie\'s hand.',
      '"Oh, I might have heard that on an episode of Animal Planet," Taylor B. admitted.',
      '"Who\'s to say who\'s a king?" Jennie demanded, then whispered something inaudible into Isaac\'s ears as she offered him a tasty morsel from her plate.',
      '"So many dogs, so much cuteness and love!" Mr. Lindsay gushed, attempting to soothe himself, Jennie, and her furry companion.',
      'Mrs. Lindsay concurred with her husband\'s adoration and Laurel\'s answer but promised to do her own research.',
      'The other players were having their sidebar conversations that lasted anywhere from "a sip of coffee to I need another cinnamon bun."'
    ],
    closing: 'Friends, please join us again for another serving.'
  },
  {
    id: 'coffee-coffee-coffee',
    title: 'Coffee, Coffee, Coffee',
    subtitle: 'Nourishing Friends',
    date: 'December 2025',
    content: [
      '"Mrs. Lindsay, I know you like your coffee with one-third cream and two sugar packets, like I do. Have this one," Sarah offered, "I haven\'t sipped from it yet."',
      '"Sarah, you know me so well!" Mrs. Lindsay gladly accepted amid the buzz in the room about pups, cinnamon buns, and the current temperature of their coffee.',
      '"Coffee, coffee, coffee," Laurel muses as she prepares the machine for the next day.',
      'As she replenishes the sugar, stirrers, and paper coffee cup cozies, Laurel reads the plaque hanging on the wall. The embroidered stitching in various shades of pancake- and coffee-colored threads reveals the Letter Griddle mission statement.',
      'Nourishing friends of Griddle Falls, one meal at a time.',
      'Turning out the lights, leaving the cafe to head for home, Laurel pauses, "Thanks for another fun trivia night. See you sooner than later, LG."'
    ],
    closing: 'Friends, we will meet you back here sooner than later.'
  },
  {
  id: 'add-one-jukebox',
  title: 'Add One Jukebox',
  subtitle: '🎵 Opening Sunday at 7 PM',
  date: 'December 2025',
  locked: false,
  content: [
    'Walking to her SUV, Laurel notices Mr. and Mrs. Lindsay, Jennie, and Isaac in a post-trivia huddle.',
    '"I gave Isaac a small bite of my frosted cinnamon roll," Laurel overhears Jennie, as she tenderly gazes at Isaac.',
    '"Isaac\'s just like this one," Mrs. Lindsay reveals as she gestures toward Mr. Lindsay.',
    '"Who\'s a good boy? Who\'s got a sweet tooth?" Mr. Lindsay lovingly asks as he scratches Isaac\'s ear.',
    '"Are those suggestions for trivia questions for next week?" Laurel muses as she joins the group.',
    '"That second question will have more than one right answer," Mrs. Lindsay speaks from experience.',
    '"Oh, Laurel, you know those cinnamon rolls are what we look forward to the most!" Jennie proclaims.',
    'Mr. Lindsay offers, "Well, of course, after the lovely crew of characters…" as he continues his love fest with the chihuahua, "cute, little fluffy doggies are characters."',
    '"Coffee and more coffee!" Mrs. Lindsay adds to the growing list of Letter Griddle Cafe charms.',
    '"Crew, you remember two Sunday evenings ago when we didn\'t have Ju—," Laurel begins.',
    '"Jukebox!" The group responds in trivia style.',
    '"Taylor B. figured out how to replace the tracks to bring our dear Jukebox into the modern age," Jennie remembers.',
    '"We didn\'t dance," Mr. Lindsay says as he comforts Isaac. "I mean, Mrs. Lindsay and I didn\'t dance for two weeks."',
    '"Laurel?" Jennie asks, as she notices Laurel reaching into her tote bag.',
    '"I\'m listening," Laurel removes her pad and pen.',
    'Using her cafe shorthand, she jots:',
    'Ingredients—> Cafe —> Friends —> Coffee —> Delicious Treats—> Trivia—> Jukebox —>',
    'Laurel reveals her notes to the group.',
    'Mr. Lindsay offers, "All of these are the …"',
    '"Ingredients for the recipe for the Letter Griddle Cafe," Mrs. Lindsay adds.',
    '"Where one treat leads to another," Jennie confirms as she reads Laurel\'s shorthand.',
    '"Where one song on the jukebox leads to another," Mr. and Mrs. Lindsay concur as they read Laurel\'s notes.',
    '"Crew," Laurel shares, "we\'ve got another game for the Letter Griddle Cafe…just add one Jukebox!"'
  ],
  closing: 'Return next Sunday at 7pm for another peek into the Letter Griddle Cafe and Griddle Falls.',
  closingLink: '/jukebox',
  closingLinkText: 'Play Letter Griddle Jukebox now →'
},
{
    id: 'cafe-kerflufflegrid',
    title: 'Cafe Kerflufflegrid',
    subtitle: '🌀 Now Available',
    date: 'December 2025',
    locked: false,
    content: [
      '"Hey, Trivia Crew! Roads to the cafe are impassable. See you on Zoom at 7. ⏳ Password is Kerflufflegrid." Laurel reads the group text, then presses send.',
      'Responses soon follow:',
      '"Charged. ✨" - Taylor B.',
      '"See everyone in the Zoom grid! 😃" - Sarah',
      '"Testing \'kerflufflegrid.\' 🤓 Capital K, everyone!" - Mr. or Mrs. Lindsay',
      '"Thanks for the text! 🥰 Josie\'ll be there too! See you soon!" - Josephine',
      '"We have treats! Too bad we won\'t be able to share. 🍩" - Jennie',
      'Laurel, encouraged by the quick responses, tells herself, "Sent the text, crew texted back, password\'s ready. I\'ve got this!"',
      '"It\'s now or never…" Elvis wafts through the Bluetooth as Laurel turns off the coffee pot and puts away the cinnamon rolls.',
      '"Kerflufflegrid."',
      '"How perfect," she thought.',
      '"A game based on something being so close yet so far. Accessible but out of reach."',
      '"Kerflufflegrid."',
      'Laurel sings along, creating her own lyrics,',
      'Given the circumstances of the night',
      'Now or never',
      'and a game of Kerflufflegrid',
      'seem right.'
    ],
    closing: 'kerflufflegrid.com is always accessible, 24/7, now or whenever.',
    closingLink: 'https://kerflufflegrid.com',
    closingLinkText: 'Play Kerflufflegrid ⏳'
  },
  {
  id: 'new-year-retro-style',
  title: 'New Year, Retro Style',
  subtitle: '👟 Now Available',
  date: 'January 2026',
  locked: false,
  content: [
    'Sarah unmutes her microphone, "Laurel, you were going to ask us something special for our final question."',
    '"Laurel, you said we should jot down activities and styles enjoyed over the years that have been trendy," Jennie reminds, then muting, confirms with Isaac that he\'s always in style.',
    '"Crew, grab your notes!" Mr. and Mrs Lindsay unmute and chime in unison.',
    '"I\'ve been working on this one all day," Taylor B. enthusiastically shares.',
    '"Please mute your microphones so Laurel can ask us the question," Josephine gently persuades.',
    'Laurel grabs her notepad and reads, "Letter Griddle gamers, what\'s an item that you\'d like to see in style in 2026? Type your answers along with an emoji in the chat!"',
    'Noticing the crew members each holding up what looks to be their own extensively written lists, she adds, "Enter in the chat as many as you can in the next minute. Go!"',
    'The Zoom chat starts moving at a fast pace.',
    'Penny loafers!👞 Z-cars!🏎️ Flip phones!📱 Feathered hair💇‍♀️ Malt shops!🍨 Fidget spinners!😵‍💫 Roller skating!🛼 Saddle shoes👟 Taco Bell Chihuahua!🐾 Music stores!💿 Bell bottoms!🔔 Penny candy! 🍬🍭🍫',
    'Laurel pauses the feverishly scrolling chat, "Gamers, 10 seconds on the clock."',
    'The chat reopens and the fast-paced scroll continues.',
    'Actual cameras! 📸 Disco dancing!🕺 Fancy clothes!👗 Cool sunglasses!🕶️ Going camping! ⛺️ Hourglasses!⏳ Swimming lessons! 🤿 Naps! 💤 Real phones!📞',
    '"Three, two, one, ring-a-ding!"',
    '"Crew, you\'ve given this so much thought!" Laurel unmutes, as the crew members read the chat responses.',
    'Unmuting, Sarah asks, "Laurel, are the responses in the chat g-…"',
    '"Giving me an idea for another Letter Griddle game?" Laurel finishes.',
    '"Well, I always had a pair of saddle shoes," Josephine unmutes and shares.',
    '"You all know I still wear cool sunglasses," Taylor B. joins in the conversation.',
    '"We enjoy malts, all the years," Mr. Lindsay offers.',
    '"Remember, what is trendy today, can be vintage tomorrow," Mrs. Lindsay explains.',
    '"The Taco Bell chihuahua was a trend?" Jennie ponders as Isaac offers two yaps.',
    '"Crew, that concludes our Zoom trivia night. Let\'s put on our saddle shoes and meet at the malt shop!"'
  ],
  closing: 'Join us at Saddle Shoes for more malt shop memories.',
  closingLink: 'https://lettergriddle.com/saddleshoes',
  closingLinkText: 'Play Saddle Shoes 👟'
},
{
    id: 'the-usual',
    title: 'The Usual',
    subtitle: '☕ Cozy Anticipation',
    date: 'January 2026',
    locked: false,
    content: [
      'Awaiting the arrival of the trivia crew, Laurel plates the piping hot cinnamon rolls.',
'"Hello Laurel! We are a little earlier than expected, but we thought you might need a hand," the Lindsays say almost in unison, as they energetically enter the cafe. "What can we do to help?"',
      '"The usual. Until the trivia crew arrives. Thanks, guys!"',
      'Sipping from his favorite Letter Griddle mug, "Just the right temperature," Mr. Lindsay says on cue, as if he\'s talking to the coffee itself.',
      'Punching up her favorite numbers on Jukebox, "Sunday Jazz…" Mrs. Lindsay says as naturally as breathing, as she sways to the music.',
      '"The rest of the crew texted and they are all on their way for trivia night at the cafe."',
      'Savoring the ambiance of the cozy cafe and the anticipation of gathering with good friends, Laurel\'s words swirl into the sensory offerings of the Letter Griddle Cafe, as another pleasant layer of the moment.'
    ],
    closing: 'Friends, we hope you too will savor moments of anticipation.'
  },
  {
    id: 'cinnamon-hour',
    title: 'Cinnamon Hour',
    subtitle: '🥞 Spice Things Up',
    date: 'January 2026',
    locked: false,
    content: [
      '"Hey, everyone! 😀 Setting up the trivia station," Taylor texts the group wondering if anyone would even have time to read the message.',
      '"Hi, Taylor! ☕️ Cinnamon Hour is under control. We need an eight letter word for \'a popular winter spice from the inner bark of tropical trees,\' the revealed letter is an n," Mr. or Mrs. Lindsay responds.',
      '"We are here, too! 🎵  By Jukebox! 👋 Wave so we can find you!" Jennie texts, as Isaac quietly concurs.',
      '"See you soon,  🤔 still working on a five letter word with the hint \'aromatic substance used to flavor sweet or savory food! \'" Sarah shares.',
      '"Mom and Laurel are working on the cinnamon pancakes. 🥞 I\'m helping out with the coffee counter! 🤩 Come see me when you get to the cafe!"  Josie lets the group know.',
      'Taking off her Letter Griddle apron, Laurel pauses to gather her thoughts.',
      '✔️ Cinnamon pancakes. Thanks to Josephine\'s help.',
      '✔️ Coffee counter. Josie knows what to do.',
      '✔️ Music. Jennie knows music keeps Isaac from barking.',
      '✔️ Trivia station. Taylor ensures the technology is user-friendly.',
      '✔️ Working the room. The Lindsays know everyone at the Letter Griddle Cafe, and in Griddle Falls, for that matter.',
      'Putting on her trivia night emcee headset and mic, Laurel announces, "Cinnamon hour guests, enjoy your pancakes and coffee, and take a look at the trivia screen…let\'s see if we can solve this puzzle."'
    ],
    closing: 'Friends, it\'s Cinnamon Hour somewhere, so enjoy solving this puzzle.'
  },
  {
    id: 'tech-night',
    title: 'Tech Night',
    subtitle: '📱 One Tap Away',
    date: 'January 2026',
    locked: false,
    content: [
      '"Taylor, since you are THE techie we are leaning on you to make our lives easier," Sarah asserts.',
      '"We enjoy all of the daily digital Letter Griddle games, but keeping track of them…." Jennie\'s voice trails off.',
      '"Woof!" Isaac concurs as he sniffs out his next treat.',
      'Confidently Taylor offers, "Crew, since we all agree that Laurel\'s \'Orange You Surprised It\'s For Brunch?\' is our favorite vitamin-C packed treat from the cafe\'s kitchen, I designed the new Letter Griddle app-like icon to resemble an….."',
      '"Orange!" 🟠 the crew erupts in trivia style.',
      '"Crew, you are as tech-savvy as you are treat-savvy!" Taylor says, knowing his audience.',
      '"Taylor, enough with telling! Show us!" Mrs. Lindsay eagerly insists.',
      'Taylor is enjoying the group\'s enthusiasm!',
      '"Now if I may direct your attention to lettergriddle.com/play, also known as \'your favorite pancake-inspired daily word game.\'"',
      'The crew members, devices in hand, go to Safari and type in their browser lettergriddle.com/play just as Taylor mentions.',
      '"Now, friends, devices down, eyes up here at the trivia screen, in 3, 2, 1," Taylor directs.',
      'The eager group of trivia buffs, word game enthusiasts, and treat connoisseurs follows directions as Taylor projects the Letter Griddle game from his own device, and calls attention to the help circle.',
      '"Click the help circle for instructions about adding the Letter Griddle icon to your Home Screen. Once it\'s there, you can access your game from the icon rather than your browser or bookmark."',
      'Taylor continues, "Once the Letter Griddle icon is added to your home screen, your favorite daily pancake-inspired word game will be one tap away!"',
      '"One tap away?! I\'m all for that, Taylor! Continue!" Mrs. Lindsay\'s enthusiasm for this encourages Taylor to continue.',
      'Taylor goes on with tech night, "Let\'s read over this info together so that questions can be answered."',
      'Add to Your Home Screen! Play Letter Griddle like an app! Add it to your phone\'s Home Screen for easy one-tap access every day. iPhone/iPad: In Safari, tap the Share button (square with arrow) → "Add to Home Screen" Android: In Chrome, tap the three dots menu → "Add to Home Screen" You\'ll see our orange Letter Griddle icon on your Home Screen! 🟠',
      '"I can easily share with the cafe regulars how to add the Letter Griddle icon to their home screens too," Laurel offers.',
      'Sarah wisely reminds the group, "As always Taylor\'s Pro-tip: Reread the directions as many times as you\'d like!"',
      'Taylor reminds the group, "Yes, Sarah! Thanks! This is important to note: Adding Letter Griddle to your Home Screen starts fresh stats. Your stats will save within the app going forward! As always, if you have questions about this process of adding the Letter Griddle app-like icon to your home screen, reach out at lettergriddle@gmail.com or on Instagram @letter_griddle."',
      '"Thanks, Taylor! Right on time, it\'s 7:00 pm EST! Tech night is concluded," Laurel says as she takes over as emcee.',
      'The crew, devices in hand, seem happy and content with the tech night\'s events and the group shifts into Letter Griddle game mode.',
      '"…\'Pie\'…an eight-letter word for \'a fluffy topping made from whipped egg whites and sugar,\'" Mr. Lindsay says to himself.',
      '"Woof!" Isaac responds.'
    ],
    closing: 'Friends, please note: adding Letter Griddle to your Home Screen starts fresh stats. Your stats will save within the app going forward!'
  },
  {
    id: 'winter-olympics',
    title: 'Winter Olympics Trivia',
    subtitle: '🏅 Going for Gold',
    date: 'February 2026',
    locked: false,
    content: [
      '"Thanks again everyone for helping at the Winter Festival today. Tonight\'s trivia theme naturally is the Winter Olympics! Who knows the dates of the 2026 winter games and locations? First to respond gets an extra pancake added to their stack!" Laurel reads over her text before sending it to the trivia crew.',
      '"This teaser should get the group thinking about the 2026 Winter Olympics," Laurel says to Taylor B. as he gets the tech set up for the night.',
      'The bell on the cafe door grabs their attention before the energetic voice, "February 6th through February 22nd are the dates of the winter games. We were just dropping off Isaac at Jennie\'s when we thought we\'d all head over to the cafe to see what we could do to help prepare," Mr. Lindsay explains on behalf of Mrs. Lindsay, Jennie, and Isaac.',
      '"Isaac is a handsome fellow and wanted to show you his grooming session was a success!" Jennie explains.',
      'Mrs. Lindsay offers, "It\'s our pleasure to keep your furry friend in tip-top shape. Our \'Lending a Paw\' mobile dog care business is our pride and joy since Mr. Lindsay and I have retired from teaching. And did I mention that this year\'s games are in Milan and Cortina, Italy? It is the first Winter Games to be officially hosted by two cities."',
      '"Thanks, Mr. Lindsay, Mrs. Lindsay. Correct as usual. And glad you\'re here a bit early.  We could use some help with reading over tonight\'s Winter Olympics questions," Taylor says.',
      'Laurel adds, "If you all could make sure the questions and the tech are in sync for tonight and no, Mr. Lindsay we\'re not giving you the correct answers so that you can debate with your extensive knowledge of geography and history. We know you are smart."',
      '"I just want to be sure…" Mr. Lindsay starts.',
      '"That you\'re the smartest in the room?" Laurel jokes. "Anyway go ahead and start reading over the questions while Taylor makes sure the tech is cooperating and I\'ll go get those pancakes."',
      '"Let me know if there\'s anything that needs correcting before game time tonight," Taylor says.',
      '"Okay I\'ll read the first question," Jennie offers. "All the events at the Winter Olympics take place in blank and blank."',
      '"I can\'t wait to answer that question tonight!" Mrs. Lindsay says. "The next question asks, \'What year—?\'"',
      '"Letter Griddle pancakes are only hot once!" Laurel announces.',
      '"We\'ll be back, Taylor!" Mr. Lindsay promises, as the group scurries to their corner booth in the cafe.',
      'Taylor pauses the sound board, and asks the now empty trivia room, "What cafe holds the record for the gold medal every Sunday in the pancake competition?"',
      'Before removing his headset, Taylor\'s amplified voice fills the cafe, "Hey, wait for me!"'
    ],
    closing: 'Friends, go for the gold and enjoy this puzzle!'
  },
  {
  id: 'hoopla-pancakes-winter-olympics',
  title: 'Hoopla, Pancakes, and the Winter Olympics',
  subtitle: '🥇 Now Available',
  date: 'February 2026',
  locked: false,
  content: [
    'As 7:00 nears, Laurel makes sure the cafe is prepared for the Hoopla Pep Rally Trivia night.',
    'The cafe\'s beautiful granite countertop shines like a beacon to coffee lovers. Each booth has its own small vanilla scented votive candle lit. The hardwood floors creak in familiar footworn patterns as Laurel gives the cafe a twice-over.',
    'Jukebox plays the familiar instrumental jazz that no one seems to notice until the music stops.',
    'Laurel knows how each guest will greet the group as they arrive, where each player will sit, the topics that will make experts out of mere mortals, and how they take their coffee and top their pancakes.',
    'Mr. Lindsay energetically enters the cafe. "I don\'t know what my nose likes best, fresh-brewed coffee or cinnamon rolls."',
    '"Sorry, we\'re late. We got caught up working on our taxes," Mrs. Lindsay offers.',
    '"You\'re fashionably early," Laurel says with a laugh.',
    '"Perfectly early! Come take a look at the Hoopla screen!" Taylor B. persuades as he emerges from the tech area.',
    '"Tomorrow, let\'s work on taxes, tonight let\'s party with pancakes, pastries, and the Winter Olympics!" Sarah interjects as she brings a plate of fresh cinnamon rolls out.',
    '"Tonight, Hoopla. Tomorrow, taxes!" Jennie offers entering from the cafe\'s side door with Isaac.',
    '"My vote is we do both here at the Letter Griddle Cafe!" Josephine offers peeking around the high-backed corner booth.',
    '"Trivia tonight. I will pencil in taxes tomorrow! Got it!" Laurel schedules the group\'s meeting.',
    '"It will be a taxes pep rally!" Mr. Lindsay gets excited about group activities.',
    'Laurel proudly knows that Sunday trivia nights are part of the heritage of Griddle Falls established traditions. Adding "taxes" to the cafe\'s activities is a natural evolution.'
  ],
  closing: 'Friends, pencil in some fun and go for the gold!',
  closingLink: 'https://lettergriddle.com/hoopla',
  closingLinkText: 'Play Hoopla 🥇'
},
{
  id: 'orange-you-surprised',
  title: 'Surprised',
  subtitle: '🍊 Now Available',
  date: 'February 2026',
  locked: false,
  content: [
    '"Intermittent rain throughout Sunday evening…" the weather forecaster reads.',
    '"We\'ll bring our umbrella," the group text from the Lindsay duo grabs Laurel\'s attention from the television to her phone.',
    '"Hm, the group is going to need a boost of sunshine amid the gloomy weather to answer tonight\'s trivia questions," Laurel ponders.',
    'Thinking on her feet, "Hey, crew, I\'ve got a special favor to ask. Need these ingredients. Please bring whatever you have with you to the cafe for trivia," Laurel sends the text, knowing that the crew will come through.',
    '"1 box 3 oz of orange gelatin, 1 box 3.4 oz instant vanilla pudding, 1 tub 8 oz whipped topping, 2-15 oz cans mandarin oranges drained, 1 tbsp orange zest"',
    '"Laurel, I have a box of orange gelatin that I will bring, but this sounds a little mysterious… the weather, the request for ingredients, the unknown…," Josephine responds.',
    '"Sounds delicious whatever this surprise is! I\'ve got the box of vanilla pudding packed in my tote bag already!" Sarah replies.',
    '"Whipped topping, check!" Jennie informs the group.',
    '"I\'ve got a navel orange to bring to add to the zest! See what I did there?" Taylor B. jokes.',
    '"Two umbrellas and two cans of mandarin oranges are ready for trivia night!" Mr. Lindsay or Mrs. Lindsay message.',
    '"Orange 🍊 you all the best trivia crew in Griddle Falls!?" Laurel texts the group in anticipation of another Sunday gathering at the Letter Griddle Cafe.'
  ],
  closing: 'Friends, the recipe for deliciousness Laurel\'s whipping up is found at lettergriddlecookbook.com',
  closingLink: 'https://lettergriddlecookbook.com',
  closingLinkText: 'Visit the Cookbook 🍊'
},
{
  id: 'new-new-new',
  title: 'New, New, New',
  subtitle: '☕ Now Available',
  date: 'February 2026',
  locked: false,
  content: [
    '"Is anyone surprised that this is delicious?" Sarah asked as the crew was enjoying the orange dessert each of them contributed an ingredient to creating.',
    '"Laurel, is there enough for a to-go order to have for a mid-morning treat at home tomorrow?" Josie eagerly asked.',
    '"Let\'s meet back here tomorrow morning around 11:00 and we can all try the dessert as a brunch treat!" Mr. Lindsay generously offered. "We certainly have enough granola for the crew!"',
    '"We can all try it together! Even better!" said Mrs. Lindsay.',
    '"I\'ve got some vanilla Greek yogurt that would be delicious added to the orange dessert topped with granola! The yogurt is buy-one-get-one at the store this week, so I doubled up. I have enough for the entire trivia crew!" Jennie added.',
    '"What will our brunch activities be?" Josephine wondered. "We could try the Espresso Lane games or we can…"',
    '"Espresso Lane gets my vote!" Taylor hopped in, then added, "I\'ve got to do a tech check on those six new games. Tomorrow will be the perfect opportunity with the crew to play Espresso Lane games."',
    '"New games, new brunch treat, new meeting day and time!" Laurel recapped the conversation, reviewing the exciting offerings found at Letter Griddle Cafe.'
  ],
  closing: 'Friends, whether you\'re enjoying brunch, a coffee break, or chilling with the original Letter Griddle, savor the moment with the any of our pancake-inspired games at lettergriddle.com.',
  closingLink: 'https://lettergriddle.com',
  closingLinkText: 'Play Espresso Lane ☕'
},
{
  id: 'top-that',
  title: 'Top That',
  subtitle: '🍳 Now Available',
  date: 'March 2026',
  locked: false,
  content: [
    '"Laurel is good but she can\'t top…" Taylor teases.',
    '"Orange dessert with a brunch twist of yogurt and granola? For sure, it\'s on the list of new favorites," Josie declares. "Mom, let\'s make it at home!"',
    '"Where has that orange delight been all my life?" Josephine ponders.',
    '"We\'ll have it again but not before we try the new and improved breakfast casserole!" Laurel promises. "Cheddar cheese, not from a bag, but freshly grated by your great cafe owner."',
    '"Laurel, you shouldn\'t tease us like that," Mr. Lindsay playfully chides.',
    '"The casserole has been sitting for nearly half an hour, so it\'s still pretty hot, but I\'m excited for us all to try it," Laurel explains.',
    '"You had us at cheese," Sarah speaks for the group.',
    '"I\'ve also used kosher salt that I\'ve been using in the cafe kitchen for the last week or so…that\'s going to be interesting flavor-wise," Laurel shares.',
    '"If by interesting you mean delicious, we are here for it. Aren\'t we Josie?" Josephine offers.',
    '"Last time we had a cold treat, today we will feast on a hotdish!" Josie eagerly responds to her mother.',
    'As she comes into the dining area from the kitchen, Mrs. Lindsay announces, "The orange juice is freshly poured and ready!"'
  ],
  closing: 'Friends, remember: a glass of orange juice is the perfect complement to the breakfast casserole. Breakfast casserole tips: use half a tsp of kosher salt; a cup of freshly grated cheese is good but 12 oz might be better; use a very crusty dried out baguette. Visit lettergriddlecookbook.com for more delicious recipes, tips, and fun Letter Griddle puzzles!',
  closingLink: 'https://lettergriddlecookbook.com',
  closingLinkText: 'Visit the Cookbook 🍳'
},
{
  id: 'food-for-thought',
  title: 'Food For Thought',
  subtitle: '📒 Now Available',
  date: 'March 2026',
  locked: false,
  content: [
    '"The crew will be here any minute," Laurel ponders as she pulls out the ledger of Letter Griddle\'s annual top ten night.',
    'The well-used leather bound ledger used to record the annual top ten suggestions was showing its age. Coffee rings, cinnamon bun crumbs, and syrup splatters, mementos of previous years\' Top Ten nights didn\'t seem to interfere with Laurel\'s perusal of the previous years\' contenders.',
    '"No pressure, no rush." Mr. Lindsay interjects as he enters the cafe. "Letter Griddle\'s good vibes are a winner!"',
    '"Yes! Good vibes all around!" Mrs. Lindsay concurs then adds, "No ad to watch or subscription, just play…for free!"',
    '"For me it\'s the hum of the tech station.  No doubt." Taylor\'s voice is heard throughout the cafe\'s PA system.',
    '"Yap, yap, yap, yap!" Isaac bolts through the cafe door as Jennie runs through the cafe after him.',
    '"For us, we like that the whole family can play!" Jennie shares as she whizzes through the room chasing her pooch.',
    'Laurel cradles the open ledger and announces, "The coffee is hot, the cinnamon buns are warm, and the ledger is open. And so begins our annual Letter Griddle Top Ten."'
  ],
  closing: 'Friends, Letter Griddle is just the beginning. A whole family of games is waiting for you at lettergriddle.com.',
  closingLink: 'https://lettergriddle.com',
  closingLinkText: 'Play Letter Griddle'
},
{
  id: 'stay-for-the-vibe',
  title: 'Stay for the Vibe',
  subtitle: '✨ Now Available',
  date: 'March 2026',
  locked: false,
  content: [
    '"People don\'t just play!"  Josie adds, skipping behind Jennie who\'s still chasing Issac through the cafe. "They visit."',
    '"I have to agree with Josie," offers Josephine, trailing into the cafe after her daughter.  "We play the game, then visit the cookbook to see what\'s cooking. Sorry Josie and I are late.  What did we miss?  What is cooking?"',
    '"Our annual Top Ten night is heating up," Laurel announces, attempting to focus the group.',
    '"You know they say, \'Come for the pancakes and coffee. Stay for the tea\'? Let\'s add \'vibe\' to that hook,"  Taylor again drops his input over the cafe PA.',
    'Looking up at the speaker, "Taylor, you\'re way too cozy in that cafe tech station, but if by \'vibe\' you mean vignettes with us as the characters, trivia nights, and.." Mrs. Lindsay starts.',
    '"Sparking connections with a fresh puzzle at 7 PM,"  Mr. Lindsay completes Mrs. Lindsay\'s thought.',
    '"Yes, it really fits into our routine, without taking over," Josephine shares.  "We Letter Griddle after dinner."',
    '"Letter Griddle is a verb now!"  Sarah interjects.',
    '"Okay, so one puzzle a day is…" Laurel rephrases the thought to focus the crew.',
    '"Totally doable!"  Sarah gladly offers.  "Laurel, add that to the ledger!"',
    '"Woo-hoo!  Yes! Bravo, bravo! Huzzah!" the crew responds favorably.',
    '"Backed by the cheers of the crew \'One puzzle a day is doable\' earns its place in the ledger," Laurel announces as she writes the entry.'
  ],
  closing: 'Friends, the vibe is yours to choose: one puzzle a day at lettergriddle.com/play or choose from a palette of puzzles at lettergriddle.com.',
  closingLink: 'https://lettergriddle.com/play',
  closingLinkText: 'Play Letter Griddle ✨'
},
{
  id: 'st-patricks-day-scavenger-hunt',
  title: 'The Scavenger Hunt',
  subtitle: '☘️ 2026 Edition',
  date: 'March 2026',
  locked: false,
  content: [
    '"The Letter Griddle Annual St. Patrick\'s Day Scavenger Hunt 2026 edition is set to begin any moment…" Laurel announces.',
    '"Everyone have their sneakers on? You remember how much ground we covered last year!" Sarah asks the group.',
    '"My dogs were barking, and I\'m not referring to our Lending a Paw clients," Mr. Lindsay shares.',
    '"Yap, yap!" Isaac is heard before he\'s seen.',
    '"Happy St. Patrick\'s Day, everyone! Are we late?" Jennie asks, with Isaac at her heels, who soon finds his way into Mrs. Lindsay\'s arms.',
    '"Happy St. Patrick\'s Day to you," Mrs. Lindsay replies affectionately, with Isaac being the you.',
    '"Oh my goodness, you both look fab! Did you knit matching sweaters?" Sarah asks, admiring the green cardigan vests Jennie and Isaac are wearing.',
    '…Ping! Whoosh! Clink!…',
    '"Taylor has texted the official list!" Laurel announces.',
    'Taylor\'s text reads: "As loyal members of the trivia crew, your participation in the annual scavenger hunt is of the utmost importance. You and another crew member have exactly 17 minutes to find and collect the following items."',
    'Sarah reads, "The first item is ⭐️ 1 star."',
    'Jennie takes a turn: "The next item is 🫖 1 teapot."',
    'Mrs. Lindsay, still cradling Isaac, reads, "☘️ 1 clover."',
    'Mr. Lindsay eagerly reads, "Okay, this one will be easy. You know I never met a stranger. 🗒️ 1 lucky message, which can be a text, a note, or a greeting from anyone. Present company excluded."',
    'Laurel reads the last item: "🟢 A green treat, and there\'s a bonus this year."',
    '"Bonus points are earned if there\'s enough of the green treat to share!" Taylor\'s voice booms through the cafe PA system.',
    '"I didn\'t know the PA system worked out here on the sidewalk too," Sarah says in amazement.',
    '"Crew, 17 minutes are on the clock. May the luck of the Irish be with you! That\'s the green light to go. See what I did there?" With that, Taylor officially starts the hunt.',
  ],
  closing: 'Friends, sneakers or no sneakers, many of the items on this list can be found at lettergriddle.com/maze. And if you find a green treat, it\'s always nice to share. 🍀 Happy St. Patrick\'s Day! 🍀',
  closingLink: 'https://lettergriddle.com/maze',
  closingLinkText: 'Play Maze at lettergriddle.com →'
},
{
  id: 'a-scrapbook',
  title: 'A Scrapbook',
  subtitle: '📔 Now Available',
  date: 'March 2026',
  locked: false,
  content: [
    '"We\'ve entered \'A puzzle a day is totally doable\' as a top ten favorite, now let\'s add to the scrapbook pages of that old tome," Mr. Lindsay suggests.',
    'Laurel fumbles with the leather-bound ledger as she locates its scrapbook pages.',
    '"I\'ve got it! Let\'s add the items to the album from the scavenger hunt to commemorate 2026\'s adventures," Mrs. Lindsay offers.',
    'Its pages sticking from previous years\' syrup splatters, Laurel awkwardly juggles both the book and the Lindsays\' eager suggestions.',
    'The luxury of a momentary pause to reflect on mementos from years past is soon interrupted.',
    'Click, click, tap, ping! 📱',
    '"Check your phones, everyone," Jennie tells the crew.',
    '"Precious," chime the Lindsays, upon immediately grabbing their phone.',
    '"I vote for this selfie photo of Isaac and Jennie sporting their green hand-knitted sweaters finding its rightful place as a Letter Griddle memory," Sarah suggests.',
    '"Of course, we will not pass green until we do! See what I did there?" Taylor remarks, impressing himself.',
    'Locating the coffee-splattered journal page from last year, Laurel projects the image using the trivia tech setup.',
    '"Look at how much Isaac has grown since last year," Jennie lovingly notes, glancing back and forth at last year\'s snap and her fur BFF on her lap.',
    '"Look at how much Letter Griddle has grown in a year!" Sarah marvels.',
    '"Games," Mr. Lindsay instinctively shouts.',
    '"Puzzles," Mrs. Lindsay adds.',
    '"Fun facts," Sarah offers.',
    '"Tech capabilities," Taylor proudly shares.',
    '"Crew, we\'ve all grown in our fun, friendship, good times, and knowledge in the past year," Laurel shares, offering her perspective. "This scrapbook proves it!"',
  ],
  closing: 'Friends, enjoy collecting in your own scrapbook at lettergriddle.com/play as a way for you to capture the fun and good times you\'ve had in a year with your favorite pancake-inspired word game. 📔 Find your Letter Griddle Scrapbook 📔 next to our new night mode toggle 🌙 at lettergriddle.com/play.',
  closingLink: 'https://lettergriddle.com/play',
  closingLinkText: 'Find your Scrapbook at lettergriddle.com/play 📔'
},
{
  id: 'top-ten-toast',
  title: 'Top Ten Toast',
  subtitle: '☕ Now Available',
  date: 'March 2026',
  locked: false,
  content: [
    '"Everyone, have your mug?" Laurel asks, lifting her Letter Griddle coffee cup.',
    'The crew follows Laurel\'s lead, raising their mugs as if choreographed.',
    'Clink, clink, clink.',
    'Taylor emerges from the tech station, mug in hand, to join in the toast.',
    '"To the \'doable\' daily puzzle," Mr. Lindsay toasts, eyes a-twinkle.',
    '"To the syrup splatters and the sticky pages in that historic book," Mrs. Lindsay adds, fidgeting with something gooey.',
    '"To being more than just players, to being a crew, to lending a paw," Jennie says, looking around at each of the crew, then at Isaac.',
    '"And to more fun \'Letter Griddling\' together!" Sarah cheers.',
    'The Letter Griddle friends sip their coffee to the memories already saved, the puzzles yet to be solved, recipes yet to be prepared, and adventures to be experienced.',
  ],
  closing: 'Friends, to you and your doable daily puzzle. lettergriddle.com/play',
  closingLink: 'https://lettergriddle.com/play',
  closingLinkText: 'Play your doable daily puzzle ☕'
},
{
  id: 'the-cafe-has-an-almanac',
  title: 'The Cafe Has an Almanac',
  subtitle: '📔 Now Available',
  date: 'April 2026',
  locked: false,
  content: [
    '"What\'s this?" Josie asks as she struggles to pull an identical leather-bound tome off the cafe shelf.',
    '"The cafe almanac!" Mrs. Lindsay says.',
    '"We need to update that too!" Mr. Lindsay chimes in.',
    '"Looks like the last time we opened this old tome was in 2023 to update the cafe\'s moments in time," Taylor notices.',
    '"2024, okay who remembers…" Laurel starts.',
    '"What was all the rage at the cafe in 2024?" Jennie asks.',
    '"Remember, mushroom coffee was in everyone\'s to-go cup until the next year when …," Laurel shares, "the next year had me learning recipes for pistachio lattes."',
    '"We just celebrated the wins at the 2026 Winter Olympics in Milan and Cortina d\'Ampezzo, but remember the Paris Olympics captivated the cafe and the world in summer 2024!" Mr. Lindsay offers.',
    'Isaac provides an energetic "yap, yap" along with two tail wiggles, as if to prepare the room for Jennie to add, "The Paris Olympics were the stage where Simone Biles returned triumphantly!"',
    '"We were at the cafe for every event during the Paris Summer Olympics," Mr. Lindsay reflects.',
    '"Every day, here, sipping coffee and even trying the mushroom coffee Laurel was serving the to-go group," Mrs. Lindsay recollects.',
    '"Good times and good thing I hung on to my cool retro sunglasses because last year\'s nostalgia for the early 2000s hit like a beam of sunshine," Taylor says as he adjusts his sunglasses. "But 2024 to me was all about tech, the other Taylor\'s Eras tour, and Oppenheimer. Even though Oppenheimer was released in 2023, the obsession was fully rooted in 2024."',
    '"Cool shades, Taylor, and music and movie choices," Sarah says, "but 2024 for me was a big year for books and reading. I know it\'s not everyone\'s cup of mushroom coffee, but that was the year I developed an appreciation for romantasy as a go-to genre."',
    '"Sarah, you loaned me some of your books. I haven\'t stopped reading since," Josephine shares. "If anyone wants to borrow any books, I have since acquired my own copies, paperbacks and ebooks."',
    'Josie shares, "Mom said the themes were too mature for me to read, so I drew a lot of cute dragon pictures that summer instead."',
    '"I also remember…." Josephine starts.',
    '"…asking about Kendrick Lamar and Drake\'s argument around that time," Josie interjects.',
    '"Not the direction I was going," Josephine clarifies. "I was going to say…"',
    '"Mom, you said it wasn\'t any of my business," Josie softly adds.',
    '"I encouraged you to color those cute dragon drawings, write your own stories, and to read about fashion trends to get you ready for school," Josephine adds.',
    '"Ballet flats for the win!" Josie stands and points at her feet.',
    '"I think Josie still has a pair for each day of the school week," Josephine tells the group.',
    '"Listen to us share. Each of us having our own unique memories," Laurel remarks. "So much important history happened in 2024."',
    '"Let\'s add all of this wonderful recollection to the pages of the cafe almanac," Mrs. Lindsay says.',
    '"Now, who remembers 2025?" asks Taylor, dramatically removing his sunglasses.',
    '"Taking orders for pistachio lattes!" Laurel offers.',
  ],
  closing: 'Friends, join us here to read about another entry in the cafe almanac.',
  closingLink: 'https://lettergriddlecafe.com',
  closingLinkText: 'Return to the Cafe 📔'
},
{
  id: 'egg-spresso-lane',
  title: 'Egg-spresso Lane',
  subtitle: '🥚 Now Available',
  date: 'April 2026',
  locked: false,
  content: [
    'A stunned Taylor enters Letter Griddle Cafe, and starts, "I\'ve never seen so…"',
    '"Many chocolate eggs?" Josie interrupts.',
    '"Well, now that you mention it, yes, but I was going to say so many espresso machines," Taylor explains.',
    '"The espresso is brewing!" Laurel says.',
    '"The chocolate eggs have been cracked open," Josie informs the group.',
    '"Well, the tops have been opened," Josephine explains.',
    '"Let\'s get these chocolate egg cups lined up and ready for the machines!" Laurel directs.',
    '"Here are the cups, oops I mean eggs! Can I try some?" Josie asks.',
    '"Just a sip, Josie. Coffee isn\'t my first choice for you, so espresso is only allowed today as a special treat," Josephine says.',
    '"You sound like Grandmother Gigi, Josephine," Laurel explains. "When I was Josie\'s age, I helped her prepare Egg-spressos for the Easter gatherings she had every year."',
    '"Did your Gigi let you have more than…?" Josie starts to ask.',
    '"A sip?" Laurel says. "Not until I was in college."',
    '"She was very protective," Josephine says.',
    '"…more likely she knew my tastes hadn\'t evolved yet," Laurel explains.',
    '"Hot cross buns. Check," Jennie declares as she emerges from the cafe kitchen with the Lindsays close behind.',
    '"I can play Hot Cross Buns on the cafe synthesizer at the celebration," Josie shares.',
    '"Yap, yap," Sir Isaac makes his presence known.',
    '"Isaac\'s Easter basket is in our Lending a Paw van," Mrs. Lindsay shares.',
    '"…and he knows it," Mr. Lindsay says.',
    '"Yap, yap," Isaac repeats himself as he pads to the cafe entrance.',
    'The group\'s attention is directed to the door where Sarah is making her entrance.',
    '"Sarah, is that you? I mean you look great, but the…" Taylor starts.',
    '"…bonnet is beautiful!" Laurel says, pulling out a colorful bonnet she\'d stashed under the cafe counter and putting it on.',
    '"Shall we?" Josephine asks.',
    '"We shall," Mrs. Lindsay responds, placing an Easter bonnet on her coiffed hair, before nodding to the other ladies.',
    'Following suit, Jennie, Josephine and Josie place spring hats on their heads.',
    '"Would you?" Sarah asks, handing her phone to Taylor.',
    'The ladies all gather with Sarah in the center to pose for the photo.',
    '"Thanks, Taylor. @Sarah_bookworm2000 is going to get all the likes for this one!" Sarah lets the group know.',
    '"But it\'s not really Easter until we\'ve clinked glasses, or I mean eggs, for another wonderful season," Taylor says.',
    'Each helps themselves and raises their egg-espresso.',
    '"Who\'s going to give this year\'s Easter toast?" Mrs. Lindsay asks.',
    '"Easter toast? Easter toast! I will!" Laurel offers. "Wishing everyone good times and good health ... and thanks for the menu idea!"',
    '"Laurel, what are you talking about?" Mr. Lindsay asks.',
    '"Laurel?" Mrs. Lindsay asks, equally confused.',
    '"Menu idea?" Taylor questions.',
    '"Easter toast!"',
  ],
  closing: 'Friends, wishing you a wonderful Easter filled with good times, good health, and maybe an Egg-spresso or two. 🥚☕',
  closingLink: 'https://lettergriddle.com/play',
  closingLinkText: 'Play Letter Griddle ☕'
},
{
  id: '2015-falls-out',
  title: '2015 Falls Out',
  subtitle: '📔 Now Available',
  date: 'April 2026',
  locked: false,
  content: [
    '"What just fell out of the almanac, Josie?" Josephine asks.',
    '"Oh, wow, 2015 just fell out of the book," Taylor says, picking up the syrupy, sticky pages.',
    '"2015! Pivotal year for coffee!" Laurel says.',
    '"That was the year of the great explosion of cold brew. No longer for the niche cafe orders, but the regulars jumped on the cold brew wagon, too," Laurel reflects. "Even in the cold of winter, cold brew was the order du jour, until they started wanting it warm."',
    '"We know, Taylor, you were already enjoying cold brewed coffee way before 2015," Sarah says before Taylor shares his knowledge.',
    '"Just saying that I always have had cold brew in my travel tumbler when working on the tech station," Taylor explains his ahead-of-the-trend habit.',
    '"I would finish mom\'s coffee, always cold. So natch my coffee order is always going to be cold," Josie says.',
    '"I learned to warm my cold brew that year," Josephine shares.',
    '"I learned how to beat Taylor in the line for the Apple Watch that year…" Jennie shares, grabbing everyone\'s attention.',
    '"Jennie, we\'re friends," Taylor reminds Jennie.',
    '"One word, pre-order," Jennie muses.',
    '"Only because Apple discouraged lines for the watch release," Taylor acknowledges.',
    '"Friends, even though things just got a little heated," Mr. Lindsay jokes. "I remember the landmark Paris Agreement on climate change that year."',
    '"One hundred ninety-six nations agreed to cut emissions and limit global warming," Mrs. Lindsay adds.',
    '"I remember drawing and coloring France\'s flag to decorate the cafe," Josie shares.',
    '"2015 was a big year for coloring," Sarah interjects.',
    '"You borrowed my colors every day, Sarah," Josie remembers.',
    '"Until you used your allowance and bought a set of 48 crayons and gave them to Sarah," Josephine adds.',
    '"So sweet of you, Josie," Sarah remarks, pulling out a set from her tote. "I always have a pack in my book bag now, thanks to you."',
    '"Speaking of colors, who thinks these pages need some bright colorful doodles before going back in the almanac?" Laurel asks, as everyone in the room raises their hand before she completes the question.',
  ],
  closing: 'Friends, feel free to color outside the lines and enjoy today\'s puzzle! 🖍️',
  closingLink: 'https://lettergriddle.com/play',
  closingLinkText: 'Play Letter Griddle 🖍️'
},
{
  id: 'unicorns-and-pokemon',
  title: 'Unicorns and Pokémon',
  subtitle: '🦄 Now Available',
  date: 'April 2026',
  locked: false,
  content: [
    '"That should keep 2015 from ever falling out again," Laurel tells the group as she returns 2015 to its rightful spot in the cafe almanac.',
    '"On the back of the page…look!" Josie grabs the group\'s attention.',
    '"Oh, the unicorn trend of 2016!" Laurel remembers, turning the book to show the group a colorful unicorn illustration.',
    '"Unicorns inspired everything from lattes to bagels to…" Josephine shares.',
    '"Hair bows and shoe laces," Josie adds.',
    '"My adult coloring books were on the trend too," Sarah shares as she opens her Instagram account on her phone and flashes it for the group to see her intricately colored, rainbow-hued unicorn posts.',
    '"Unicorn obsessions were one thing…that summer Stranger Things had my attention," Taylor reminds the group.',
    '"For the record, that summer was the hottest on record," Mr. Lindsay states.',
    '"True. Also that summer we had fun watching the kids who were outside playing Pokémon," Mrs. Lindsay adds. "Of course, we kept a watchful eye out, but it was fun to see so many outdoors, moving."',
    '"Josie, you were part of a Pokémon Go group, what happened?" Josephine asks.',
    '"I told the Pokémon Go group that I have enough adventure, friendship, and community here at Letter Griddle."',
    'A momentary lull falls over the group of friends.',
    '"I second that, Josie," Laurel says.',
    '"I third that, Josie," Sarah joins.',
    '"We fourth and fifth that, Josie," Mrs. Lindsay speaks for the duo.',
    '"It is not like me to be late to a trend. I sixth that, Josie," Taylor offers.',
    'The comfortable lull returns to the cafe as the friends bask in the memories of 2016.',
  ],
  closing: 'Friends, whether you\'re team unicorn or team Pokémon, there\'s always a puzzle waiting for you at Letter Griddle. 🦄',
  closingLink: 'https://lettergriddle.com/play',
  closingLinkText: 'Play Letter Griddle 🦄'
},
{
  id: '2017s-so-bright',
  title: '2017\'s So Bright',
  subtitle: '☀️ Now Available',
  date: 'May 2026',
  locked: false,
  content: [
    '"While we are at it, let\'s take a look in the almanac and read about all the fun in 2017," Taylor remarks, bringing the group out of their lull.',
    '"Without even looking in the book…" Laurel continues, "Avocado toast."',
    '"I was going to say the year that these sunglasses were a must," Taylor says, adjusting his Ray-Bans in his shirt pocket.',
    '"The total solar eclipse crossed the entire United States," Mrs. Lindsay remembers.',
    '"…the first in 99 years to go coast to coast." Mr. Lindsay chimes.',
    '"In school they told us not to look up during the eclipse," Josie remembers.',
    '"They also told students to put away their fidget spinners during school hours," Josephine reminds the group.',
    '"Speaking of school, Educated by Tara Westover is still at the top of my recommended reading," Sarah says. "The public wasn\'t graced with the book until 2018, but an advance copy of the book found its way to me in the autumn of 2017. Remember, Josephine, how we talked about it for weeks before it was even in bookstores?"',
    '"We had some in-depth conversations about self-transformation and how people remember events differently," Josephine adds.',
    '"Our book club of two discussed the meaning of truth, memory, and how to preserve both."',
    '"Maybe that\'s why so many cafe visitors started Instagramming their orders that year, to remember the food exactly as it was presented," Laurel thinks aloud.',
    '"My iPhone X took lots of pictures that year," Taylor observes.',
    '"Let\'s also remember reading about Voyager 1 in interstellar space," Mr. Lindsay interjects.',
    'Mrs. Lindsay adds, "The reporting stated it was the first human-made object to leave our solar system."',
    '"The images and data…," Mr. Lindsay begins.',
    '"…were incredible!" Mrs. Lindsay completes her husband\'s sentence.',
    '"With all of these memorable events, 2017 will be remembered…" Sarah starts.',
    '"…exactly as it is written in our cafe almanac," Josephine continues.',
    '"…as the year that avocado toast crumbs were officially added to coffee rings and syrup splatters," Laurel concludes as she closes the almanac.',
  ],
  closing: 'Friends, some years are so bright you need shades. Enjoy today\'s puzzle! ☀️',
  closingLink: 'https://lettergriddle.com/play',
  closingLinkText: 'Play Letter Griddle ☀️'
},
{
  id: 'alexa-says',
  title: 'Alexa Says…',
  subtitle: '🔊 Now Available',
  date: 'May 2026',
  locked: false,
  content: [
    '"TikTok, Fortnite, or The Highlights Book of Things to Do?" Josie ponders.',
    '"I\'m voting for…," Josephine responds.',
    '"2018 for the win!" Taylor interjects.',
    '"I was going to suggest the screen-free option, but I am sure your answer is correct, Taylor," Josephine says.',
    '"In the year 2018, avocado continued to dominate but bagels…," Laurel starts.',
    '"Taylor, you\'re good at this but so are the rest of us," Jennie quickly responds.',
    'Isaac jumps off of Jennie\'s lap and offers the group "yap" to break the tension.',
    '"Sorry, Laurel, you were saying," Jennie says.',
    '"Bagels were on the rise that year…pardon the pun," Laurel finishes her thought and then adds, "actually, oat milk was a mainstream choice from that year on."',
    '"I\'m sorry, would you like to repeat that?" Alexa broke into the conversation.',
    '"Thanks, Alexa, 2018 was a big year for the Amazon Echo becoming a household name," Taylor interjects.',
    '"Would you like me to help you with that?" Alexa asks.',
    '"I\'ve got it, Alexa. 2018 was the year Educated was officially published. I may or may not have been a little smug about having read an advance copy the previous fall," Sarah says. "But it is just that good."',
    '"It is and we still share our perspectives about it," Josephine offers.',
    '"Speaking of perspective, anyone remember James Webb Telescope being in the news that year?" Mr. Lindsay asks.',
    '"Or the beach vacation we planned but we canceled with the Kilauea volcano in Hawaii and its eruption," Mrs. Lindsay reminds the group.',
    '"Instead, we had a small fundraiser for the people and animals affected and sent the funds collected to a relief fund," Mr. Lindsay says.',
    '"I remember the Lending a Paw van in the cafe parking lot, and you both gave dogs baths, nail trimmings, the works. You accepted whatever people felt called to give," Jennie reflects.',
    '"We were glad to do it," Mrs. Lindsay reflects.',
    'Isaac pads over to Mrs. Lindsay, as if to say thank you or look for a chin scratch.',
    '"Still not sure …TikTok, Fortnite, or The Highlights Book of Things to Do," Josie says.',
    '"Dog whistle!" Taylor says. "Added to the dictionary in 2017 and in 2018 it got a lot of use."',
    '"In 2018 \'unplug,\' meaning to take a break from technology, was featured in new word updates," Alexa offers.',
    '"Josie, did you hear that?" Josephine asks.',
    '"That\'s my answer! Thanks, Alexa!" Josie says.',
  ],
  closing: 'Friends, whether you choose TikTok, Fortnite, or The Highlights Book of Things to Do, enjoy today\'s puzzle! 🔊',
  closingLink: 'https://lettergriddle.com/play',
  closingLinkText: 'Play Letter Griddle 🔊'
},
{
  id: '2019-emoji-style',
  title: '2019 Emoji Style',
  subtitle: '🧇 Now Available',
  date: 'May 2026',
  locked: false,
  content: [
    '"Crew, let\'s check it out!" Laurel grabs the group\'s attention.',
    '"The emojis have dropped!" Sarah adds.',
    '"Seems like World Emoji Day was yesterday," Mr. Lindsay says, "but it was back in July and here we are in September!"',
    '"Does everyone have their device?" Mrs. Lindsay asks.',
    '"iOS13 update in 3…2…1," Taylor signals the group for the big moment.',
    'An excited silence fills Letter Griddle…',
    '…until the room is engulfed by fingers flying, screens flashing, thumbs scrolling.',
    'The group text is activated and alerts the crew with 🧇 from Laurel.',
    '"Pancakes have met their match," Laurel says with satisfaction.',
    '🧇 🥯 Jennie texts the group.',
    '"Laurel, I always enjoy your waffles. And you know, I also enjoy a good bagel with cream cheese," Jennie says encouragingly.',
    '"Oh, em, gee. Mom did you see it?" Josie asks.',
    '"🦥," Josephine replies in the group text.',
    '"The animals this year are…" Mr. Lindsay starts.',
    '"🦮 🐕‍🦺," Mrs. Lindsay embellishes the thought in the group chat.',
    '"♥️ 🦮 🐕‍🦺," Jennie responds. "Service dog and guide dog. I can\'t."',
    '"There\'s a story with this, but it\'s too soon," Taylor says then sends 🦨 to the group text, and voice softening, reiterates, "too soon."',
    '"I have a drawing of a flamingo in my sketchbook!" Josie shares with the group. "I can\'t wait to draw a guide dog, a service dog, a skunk and a sloth!"',
    '"As long as we are on the subject," Josephine says before texting 🦩 to the group. "I remember decorating my first apartment using just that shade of pink. We called it \'Early Flamingo.\'"',
    '🇫🇷 appears in the chat.',
    '"Like my flag drawing that decorated the cafe in 2015!" Josie proudly reminds the group.',
    '"Laurel, did you see the…," Sarah starts.',
    '🧈 appears in the group text.',
    'Laurel texts 🧇 🧈 then tells the group, "For the record. It\'s true. It\'s never too late for breakfast."',
  ],
  closing: 'Friends, it\'s never too late for breakfast or a puzzle. 🧇 Enjoy today\'s Letter Griddle!',
  closingLink: 'https://lettergriddle.com/play',
  closingLinkText: 'Play Letter Griddle 🧇'
},
{
  id: 'letter-griddle-zooms',
  title: 'Letter Griddle Zooms',
  subtitle: '💻 Now Available',
  date: 'May 2026',
  locked: false,
  content: [
    '"Are we muted?" Mrs. Lindsay asks.',
    '"Can you hear us?" Mr. Lindsay adds.',
    '"We hear you!" Laurel confirms.',
    '"Laurel, this is giving me flashbacks to 2020," Jennie says as she cuddles Isaac.',
    '"The crew that locks down together, still has trivia nights together," Sarah says.',
    '"Good news. Technically we aren\'t locking down, just doing a bit of a tech check," Laurel tells the crew.',
    '"With all the recent system updates, we\'ve got to report any problems stat," Taylor informs the group.',
    '"I really don\'t mind staying current with the technology," Mrs. Lindsay says.',
    '"Staying brushed up on our skills keeps us sharp," Mr. Lindsay adds.',
    '"None of us ever even heard of Zoom before 2020," Josephine admits.',
    '"I never knew I could serve the community without even opening the cafe doors," Laurel shares.',
    '"Isaac sure loved the extra time together although he missed his crew as much as I missed bringing him to the cafe," Jennie says as she cuddles Isaac even more closely.',
    '"People really tuned into their pets during that time," Mrs. Lindsay reflects.',
    '"Dog adoptions were at an all-time high. The shelter pets found forever homes," Mr. Lindsay remembers.',
    '"Fur-ever home," Jennie corrects, followed by two yaps from Sir Isaac.',
    '"The Lending a Paw van was as busy as it ever was," Laurel adds.',
    '"We missed seeing Isaac," Mr. Lindsay starts.',
    '"And of course all of our humans," Mrs. Lindsay adds.',
    '"But we did enjoy closely following the story of the SpaceX Crew Dragon," Mr. Lindsay remembers.',
    '"We watched every second on television," Mrs. Lindsay chimes.',
    '"Three missions launched to Mars in the summer of 2020, from the US, China, and the UAE," Mr. Lindsay adds.',
    '"That accounts for all of the instant coffee trends that year," Laurel suggests.',
    '"To keep busy at home we tried making Dalgona coffee, banana bread, pancake cereal, you name it, any comfort food," Josephine shares.',
    '"Modern Comfort Food by Ina Garten was my go-to cookbook. Dare I say my go-to book during that time?" Sarah ponders. "Of course, I usually had leftovers."',
    '"You even brought us some mac and cheese when I was at Letter Griddle working on the tech station and Laurel was filling to-go orders," Taylor remembers.',
    '"I know it was a strange, difficult time. It was great seeing the crew on Zoom," Laurel says.',
    'Taylor adds, "I was glad to be supporting with the technology in any way I could. Also that year Animal Crossing: New Horizons launched. It reminded me that a peaceful place can exist. Not unlike….waiting for it."',
    '"Letter Griddle!" the crew responds.',
    '"Great job, crew!" Taylor encourages.',
    '"That concludes our tech check and our bit of nostalgia!" Laurel announces.',
    '"We will see everyone for trivia," Mr. Lindsay reminds the group.',
    '"Sunday, as usual," Mrs. Lindsay completes the thought.',
    '"I\'ll bring my homemade macaroni and cheese," Sarah offers.',
    '"I\'ll bring Isaac!" Jennie says.',
    '"Yap! Yap!" Isaac concurs.',
    'Your meeting has ended.',
  ],
  closing: 'Friends, whether you\'re on Zoom or in person, find a way to enjoy a puzzle. ☕',
  closingLink: 'https://lettergriddle.com/play',
  closingLinkText: 'Play Letter Griddle ☕'
},
{
  id: '2021-we-were-back',
  title: '2021 We Were Back',
  subtitle: '☕ Now Available',
  date: 'June 2026',
  locked: false,
  content: [
    '"That\'s it. Letter Griddle\'s QR code menu is just as solid as it was in 2021," Taylor tells Laurel.',
    '"The year of QR codes, patio dining, and reuniting," Laurel remembers.',
    '"That first Sunday back for the crew, it was like no other time," Taylor admits. "I love the technology but there\'s a limit that it reached and then, I missed the crew and the cafe."',
    '"I was thinking the same thing. And you know the Lindsays, Josephine, Josie, Sarah, Jennie, even Isaac, not being here on Sundays, it was hard," Laurel says, voice softening.',
    '"The Ted Lasso viewing party was just the motivation needed….along with pancakes of course…to bring the crew and all of the regulars back together."',
    '"Did someone say \'back together?\'" Mr. Lindsay booms entering the cafe.',
    '"Laurel, the menu QR code is back!" Mrs. Lindsay informs. "Even better than it was in 2021 because this time we are here, in the cafe!"',
    '"You are on it, Mrs. Lindsay!" Laurel says.',
    '"Speaking of 2021, the James Webb Space Telescope launched on Christmas Day in 2021," Mr. Lindsay reflects. "After years of delays, it finally went up."',
    '"Mr. Lindsay was beside himself up until that very moment on Christmas Day that year," Mrs. Lindsay shares.',
    '"We remember," Laurel and Taylor chime in unison.',
    '"And the word \'vax\' was Oxford\'s word of the year for 2021," Sarah interjects as she enters the cafe dining room.',
    'Sarah continues, "And the Facebook outage in October 2021 took down…"',
    '"Facebook," Laurel interjects.',
    '"Instagram," Mrs. Lindsay adds.',
    '"And WhatsApp for six hours," Taylor remembers. "I know exactly where I was during that outage."',
    '"Speaking of knowing where I am, has anyone seen Isaac?" Jennie can be heard over the cafe\'s trivia PA system.',
    '"Yap, yap!"',
    'The crew looks at Isaac in the cafe dining room enjoying….',
  ],
  closing: 'Friends, savor today\'s puzzle as you ponder what you imagine that chihuahua Isaac is enjoying. 🐾',
  closingLink: 'https://lettergriddle.com/play',
  closingLinkText: 'Play Letter Griddle ☕'
},
{
  id: 'picnic-with-the-boss',
  title: 'Picnic with the Boss',
  subtitle: '🧺 Now Available',
  date: 'June 2026',
  locked: false,
  content: [
    '"It\'s summer!" Mr. Lindsay booms as he enters the cafe carrying a red, white, and blue basket by its handles.',
    '"…and we love picnics!" Mrs. Lindsay says.',
    '"Did I ever tell you about our cafe regular Leigha and her picnic with the boss?" Laurel asks the crew.',
    'Sarah says, "If we are planning a picnic, I will bring my macaroni salad."',
    'Taylor asks, "How\'s Leigha\'s car stereo? Remember I install audio for ultimate listening experiences."',
    '"Thanks Taylor," Laurel says. "…where was I?"',
    '"Picnic…with the Boss…," Sarah reminds Laurel.',
    '"Yes, picture this. Leigha has just completed her third closet redesign of the morning. Knowing that the picnic with the Boss was that day, she scheduled all of her projects for the morning in order to be ready for the picnic."',
    'Laurel continues as the crew is uncharacteristically quiet.',
    '"Not sure of the length of time of the picnic, Leigha was very careful to avoid scheduling any customers for the afternoon or evening that warm summer day."',
    '"I think we will bring treats for Isaac to the picnic," Mrs. Lindsay offers, involving herself with future picnic plans.',
    '"Thanks, Mrs. Lindsay. Isaac will enjoy," Jennie responds.',
    'The group returns their attention to Laurel.',
    '"Organizing hangers had just about done her in at the last house prior to the picnic. Three closets with three various needs and designs. The hangers had to coordinate according to the closet. It almost took an act of Congress to ensure that each type of hanger was properly assigned." Laurel pauses, surveying her audience and allowing them to absorb the details.',
    '"Kind of like you, Laurel, with the cafe plates, mugs, silverware, coffee station, …," Taylor interjects.',
    '"Yap! Yap!" Isaac concurs as if signaling to Laurel to proceed.',
    '"Once the hangers were placed in their rightful closet, the project could proceed: clothing, linens, and guest closet."',
    'Laurel pauses, sips her coffee, then continues.',
    '"The job is challenging and Leigha is proud that she\'s able to please the customer."',
    '"A few quick snaps for Instagram along with her customer\'s recommendation ensures future projects and more business for Closet Creations."',
    '"Especially sought after in the closet business are celebrity endorsements."',
    '"Just like the wall of local celebrities\' pictures hanging in the cafe," Josie remarks.',
    '"Having completed the closets for celebrities in the competitive closet business ensures phone calls, texts, and Facebook messages needing her attention."',
    '"The mayor likes the picture of…" Josie starts.',
    '"Sort of, but these likes, comments, shares are the bread and butter of the professional closet design world," Laurel explains as she opens Instagram on her phone to show her listeners the comments on Leigha\'s account.',
    '"We feel like you\'ve given us our lives back! Thank you Leigha and Closet Creations!" read the Instagram post, followed by multiple hashtags: #closets #hangout #hangoutwithourhangers #celebrate #lifeback',
    'Putting her phone down, Laurel continues, "But that day was different, with the picnic starting soon."',
    '"Without another thought about likes, posts, or hashtags, Leigha hugs and thanks her clients, having the picnic with the Boss on her mind."',
    '"Hopping in her SUV having Closet Creations magnets on the doors, she carefully pulls out of the driveway, ensuring her cooler full of picnic goodies remains intact."',
    '"Goodies?" Mr. Lindsay\'s ears perk up. "Continue Laurel."',
    '"She knows the Boss is fond of a relish tray so she was able to create a feast of olives and pickles if that\'s all the Boss ate at the picnic."',
    '"Traffic was light, so no stress on the roadways to the picnic location."',
    '"As she nears the picnic pavilion, she makes sure to scan the area to see if she spots the Boss\'s vehicle. She notices a shiny chrome-laden motorcycle and has a strong hunch that the Boss had arrived."',
    '"I install audio on motorcycles, too. Just saying." Taylor says. "As you were saying, Laurel."',
    '"She parks her SUV closer to the picnic area than the Boss\'s motorcycle, knowing that she\'d be playing music from her car stereo with the Boss in mind."',
    '"Grills are being fired up and the badminton net is ready when Leigha arrives."',
    '"From her SUV, Leigha sees the Boss sitting at the picnic table. Carefully parking, she cues up her car stereo to play music for the Boss."',
    '"Being sure to keep the relish tray in its original condition, she carries the tray to the picnic table where the Boss is sitting."',
    '"At this point, Leigha is thinking, \'With this music and relish tray, the Boss is going to feel right at home.\'"',
    '"As she approaches the picnic table, the picnic crowd is jolted by the music blasting from Leigha\'s car."',
    '"Born in the USA. I was born in the USA…."',
    '"Great tune," Taylor says.',
    '"Sitting at the picnic table, the Boss turns to Leigha."',
    '"As she approaches the table she says, \'Hi! Bruce!\'"',
    '"Tying his bandana, Bruce Springsteen starts to get up from the picnic table and says, \'Darlin\', I\'m not sure who invited me or why I\'m here. But I know a party when I see one.\'"',
  ],
  closing: 'Friends, whether you were born in the USA or born to run, enjoy a relish tray and today\'s puzzle. 🧺',
  closingLink: 'https://lettergriddle.com/play',
  closingLinkText: 'Play Letter Griddle 🧺'
},
{
  id: 'froth-on-the-fourth',
  title: 'Froth on the Fourth',
  subtitle: '🍒 Now Available',
  date: 'June 2026',
  locked: false,
  content: [
    'The handwritten recipe is almost readable after all the years following its introduction to Letter Griddle Cafe circa 1976.',
    '"Looks more like 1776," Laurel muses as she redirects her attention to peruse the kitchen ensuring the ingredients are close at hand.',
    'Cafe lore says that a cafe regular who managed the Griddle Falls Cherry Orchard sold fresh pickings every season to Gigi. Gigi along with the regulars of the era collaborated to use the crop of cherries to create a special summer refresher for the bicentennial celebration.',
    'Gigi wrote the recipe in her cafe \'shorthand.\' Or so Laurel gathers from its neatly formed letters.',
    'The faded ink used to write the recipe leaves Laurel to fill in the blanks with her own thoughts of the tasty beverage known as Independence Froth.',
    'Froth. Forth. Fourth. 4th. As in the Fourth of July.',
    'Due to the nature of the degradation of the ink used, \'Fourth\' now looks like a capital letter \'F\' followed by something lost to the ages and a discernible \'th\'. With no other choice, it\'s known to Laurel, the crew, regulars, and Griddle Falls as Independence Froth.',
    'The Official Independence Froth Recipe Ingredients',
    'Orange Juice: 1 cup',
    'Frozen Cherries: 1/2 cup',
    'Frozen Red Grapes: 1/2 cup',
    'Milk: 1/2 cup',
    'Honey: 1 to 2 tablespoons',
    'Fresh Lemon Juice: 1 teaspoon',
    'Vanilla Extract: 1 teaspoon',
    'Ice Cubes: 1 cup',
  ],
  closing: 'Friends, before we blend and froth these delicious ingredients, let\'s take a break for a bicentennial moment. 🍒',
  closingLink: 'https://lettergriddle.com/play',
  closingLinkText: 'Play Letter Griddle 🍒'
},
{
  id: 'blending-the-froth',
  title: 'Blending the Froth',
  subtitle: '🍒 Now Available',
  date: 'June 2026',
  locked: false,
  content: [
    '"Fresh lemon, check. The kitchen has the ingredients for the froth in stock!" Laurel says.',
    '"Here\'s the Waring, shined and ready for blending," Mr. Lindsay proudly booms entering the cafe.',
    '"We are glad to help out in any way we can for the fourth, froth, and …," Mrs. Lindsay says.',
    '"Fur!" Jennie exclaims as Isaac pads his way to the Lindsays.',
    '"All the ingredients are ready. Now, for the blending," Laurel announces.',
    '"Yap! Yap!" Isaac concurs.',
    'Blending Instructions',
    'Step 1 — Dissolve Honey: Blend the milk, vanilla, and honey on low for 10 seconds.',
    'Step 2 — Add Fruits: Drop in the frozen cherries, frozen red grapes, orange juice, and fresh lemon juice.',
    'Step 3 — Emulsify Skins: Blend on high speed for 45 seconds to fully break down the grape skins.',
    'Step 4 — Froth with Ice: Add the ice cubes and blend on high until thick, smooth, and a patriotic shade of pink!',
  ],
  closing: 'Friends, we think this is perfect for any Independence Day, Froth on the Fourth, or anywhere you celebrate independence. 🍒🇺🇸',
  closingLink: 'https://lettergriddle.com/play',
  closingLinkText: 'Play Letter Griddle 🍒'
},
{
  id: 'so-good',
  title: 'So Good!',
  subtitle: '🍨 Now Available',
  date: 'July 2026',
  locked: false,
  content: [
    '"I thought that you would ask us that, Laurel!" Jennie says.',
    'Isaac concurs with "Yap! Yap!"',
    '"You know me so well," Laurel says.',
    '"My answer remains," Mr. Lindsay says. "The year was 1900 in New York."',
    '"You are correct! That is the first record of an ice cream sandwich in the United States," Laurel confirms.',
    '"I wonder what it was called back in 1900," Josie ponders.',
    '"I read that ice cream sandwiches were called \'hokey pokeys,\'" Taylor shares.',
    '"What is the name of tonight\'s dessert?" Sarah asks. "I mean, I know it uses an ice cream sandwich, but it\'s so much more!"',
    '"That is a very good question," Josephine says.',
    '"We never agreed on an official name," Laurel offers.',
    '"They are so delicious that we end up repeating each other saying…" Mrs. Lindsay starts.',
    '"This is so good!" Mr. Lindsay chimes in.',
    '"Sandwich on Sunday because we would have them every Sunday in the summer when I would help out at the Letter Griddle Cafe," Josephine remembers.',
    '"Sandwich in a Dish is a name I remember using," Jennie says.',
    '"Unbelievables because we can\'t believe how good they taste," Taylor says.',
    '"I remember one time we called them \'Top Thats\' because of the toppings and they are so delicious that we could never think of anything that could \'top that,\'" Josie shares.',
    'The group pauses to sit in a moment of silence.',
    '"Where are we?" Taylor asks.',
    '"Letter Griddle Cafe, of course," Mrs. Lindsay says.',
    '"It\'s Trivia Sunday," Mr. Lindsay adds.',
    'An unusual lull falls over the group as the crew members exchange glances and smiles before erupting.',
    '"Letter Griddle!" Laurel proclaims.',
    '"Unbelievably So Good!" the Lindsays sing in unison.',
    '"Sandwich in a Dish," Jennie adds.',
    '"Trivia Treats," Taylor offers.',
    '"What about \'So-Goods\'?!" Josie exclaims.',
    'A brief moment of quiet consideration fills the trivia room.',
    '"There you go!" Taylor voices.',
    '"Huzzah!" Mr. Lindsay shouts.',
    '"Woo hoo!" Mrs. Lindsay chimes.',
    '"Yummy!" Sarah offers.',
    '"Yap! Yap!" Isaac joins in the cheering.',
    '"We like it!" Jennie shares, patting Isaac.',
    '"Josie, you did it!" Josephine tells her daughter.',
    'Laurel proclaims, "From this day forward, the delicious summer favorites are formally known as \'Letter Griddle Unbelievably So Good Sandwich in a Dish Trivia Treats.\'"',
    '"Are \'So-Good\'!" Josie says, placing the final stamp of approval.',
  ],
  closing: 'Friends, please visit the Letter Griddle Cookbook for the recipe that is So Good along with another fun Letter Griddle puzzle! 🍨',
  closingLink: 'https://lettergriddlecookbook.com',
  closingLinkText: 'Visit the Letter Griddle Cookbook 🍨'
},
{
  id: 'name-that-90s-july-song',
  title: 'Name That 90s July Song!',
  subtitle: '🎵 Now Available',
  date: 'July 2026',
  locked: false,
  content: [
    '"Are we late?" Jennie asks in a hushed tone, joining Mr. and Mrs. Lindsay.',
    '"You\'re in time for the first song," Mr. Lindsay responds in his Isaac voice.',
    '"Taylor just got us quieted down after Laurel closed the coffee bar for a refresh," Mrs. Lindsay adds.',
    '"I can name that song in 20 seconds!" Sarah shouts to Taylor.',
    '"Sarah?!" Taylor asks, surprised by his reticent friend\'s abandon.',
    '"Sarah, name that song," Jennie pipes, followed by Isaac\'s "yap, yap."',
    'Taylor cues Josephine, deejaying music trivia night at Letter Griddle.',
    'A familiar tune fills the cafe. The melody along with the lyrics waft in swirls of memories, taking the trivia crew to that sweet summer in 1990.',
    'The crowd appears to slip under a hypnotic spell with this old chestnut\'s powerful harmonies, touching chords, and heart-grabbing percussion.',
    '"Someday, somebody\'s gonna…."',
    'The crowd immediately joins in with singing…over the track!',
    'Fists pumping. Phones swaying.',
    '"Sarah, you can do this for one more day! But for the purposes of this game we need you to…" Taylor defers to the trivia crowd.',
    '"Name! That! Song!" chimes the crowd.',
  ],
  closing: 'Dear Reader, we know you can hold on for as long as needed and enjoy a puzzle or two at lettergriddle.com. Visit YouTube to name that song and maybe even sing along with this anthem of empowerment! 🎵',
  closingLink: 'https://youtube.com/watch?v=uIbXvaE39wM&t=5s',
  closingLinkText: 'Name That Song on YouTube 🎵'
},
{
  id: 'party-like-its-1999',
  title: 'Party Like It\'s 1999',
  subtitle: '🎵 Now Available',
  date: 'July 2026',
  locked: false,
  content: [
    '"Hold on…we\'ve got another nineties hits challenge for you music trivia enthusiasts," Taylor promises the Letter Griddle crowd.',
    '"Let\'s party like it\'s 1999," Mr. Lindsay playfully interjects.',
    '"Let\'s not and say we did," Mrs. Lindsay responds in equal parts playfulness and truth.',
    '"Tell us about the next song challenge!" Sarah uncharacteristically shouts.',
    'Laurel tells the crowd, "This one hit wonder didn\'t wonder about the music industry when they walked away from fame after this smash hit topped the charts in July 1999."',
    '"Okay, 1999, let\'s go!" Mr. Lindsay takes notice.',
    'Laurel continues, "This song covers themes such as always remember your dreams and never give up because \'you\'ve got the music in you.\'"',
    '"I can name that song in…" Mrs. Lindsay starts to offer.',
    '"We can name that song in…" Mr. Lindsay takes over.',
    '"20 syllables!" Sarah surprisingly challenges.',
    '"Sarah, are you sure about this?" Taylor provides an out for his confident friend.',
    '"Play it, Josephine!" Sarah instructs.',
    'Josephine, showing her expertise as a deejay, is ready with Sarah\'s 20 syllables request.',
    'No sooner does the crowd fall silent as the notes fill the room that the Lindsays start the movement through the cafe.',
    'Laurel joins in, jumping to the front of the line, leading the crew dancing their way around the tables, past the cake safe, into the dining area, to the coffee bar, no intentions of stopping at 20 syllables.',
  ],
  closing: 'Dear Reader, the trivia crew shows they\'ve got the music in them with this anthem of pop sweetness and rebellion. Visit YouTube to name this song! 🎵',
  closingLink: 'https://youtube.com/watch?v=DL7-CKirWZE',
  closingLinkText: 'Name That Song on YouTube 🎵'
},
{
  id: 'unwritten-to-writing',
  title: 'Unwritten to Writing',
  subtitle: '🎵 Now Available',
  date: 'July 2026',
  locked: false,
  content: [
    '"Now. music trivia enthusiasts, on to another new radical…" Taylor starts.',
    '"Taking requests!" Josephine confidently shouts.',
    '"Okay, sure, let\'s continue with…" Taylor says, knowing the control of the crowd and the music is slipping through his fingers.',
    '"July 2006!" Sarah shouts.',
    'Laurel chimes, "A good month. A good year."',
    '"I\'ve got just the track," Josephine announces. "Queued up!"',
    '"Who can name this song?" Taylor asks.',
    '"I tell Josie that she\'s the one with the \'pen in her hand\' to write her life story," Josephine tells the crowd as a clue to the song.',
    '"Four syllables!" Sarah shouts, rising to her feet.',
    'The crowd at Letter Griddle trivia night has never fallen so silent.',
    '"You\'ve got this friend!" Josephine speaks over the thick lull blanketing the trivia room, before blaring through the cafe speakers those four syllables that remind us that our lives are our own stories.',
  ],
  closing: 'Dear Reader, this empowering anthem from 2006 reminds us that our lives are our own to create as we choose. Visit YouTube to name this song! 🎵',
  closingLink: 'https://youtube.com/watch?v=b7k0a5hYnSI',
  closingLinkText: 'Name That Song on YouTube 🎵'
},
{
  id: 'enjoy-the-day-before-sunday',
  title: 'Enjoy the Day Before Sunday',
  subtitle: '☕ Now Available',
  date: 'August 2026',
  locked: false,
  content: [
    '"That\'s it!"',
    '"What is it?" Taylor questions Laurel.',
    '"Relaxation!" Laurel responds.',
    '"Sounds like…" Jennie begins.',
    '"A theme day for the cafe?" Sarah continues.',
    '"Relaxation Saturday at Letter Griddle!" Laurel announces.',
    '"Perfect!" Mrs. Lindsay offers.',
    '"How does it work?" Josie asks Laurel.',
    '"Well, we\'ve got Trivia Sundays firmly rooted in our schedule…" Laurel begins.',
    '"Yes, and…?" Taylor eagerly asks.',
    '"Saturday is before Sunday…" Laurel continues.',
    '"As always, yes, and…" Taylor prompts.',
    '"Let\'s get the trivia crew together on Saturdays!" Mr. Lindsay interjects.',
    '"Okay, so, I think I\'m following…sort of…." Taylor says.',
    '"Relaxation Saturdays at Letter Griddle!" Josie repeats Laurel\'s earlier statement.',
    '"We offer two for one teas!" Laurel continues.',
    '"Hot or iced?" Mrs. Lindsay asks.',
    '"Yes! Hot tea and iced tea!" Laurel shares.',
    '"You had me at two for one…" Mr. Lindsay says.',
    '"What else?" Jennie asks as she looks at Isaac.',
    '"A special item from Letter Griddle Cookbook!" Laurel is on a roll.',
    '"Wonderful!" Josephine interjects, knowing that she will play a special part in this.',
    '"On Trivia Sunday, the crew will decide on the following Relaxation Saturday\'s special treat!" Laurel adds.',
    '"Yes, perfect! That\'s how we will choose the special treat!" Josephine continues.',
    '"The crew will be thinking about the treat they chose all week and when Saturday rolls around…" Laurel shares.',
    '"The crew will roll in to Letter Griddle Cafe…" Taylor says.',
    '"…for the special baked item…" Josephine interjects.',
    '"…and tea!" Mr. Lindsay adds.',
    '"Very relaxing!" Mrs. Lindsay says.',
    '"Indeed!" Laurel offers.',
    '"Wonderful plan!" Sarah compliments Laurel\'s idea.',
    '"The customers have already chosen and only have to decide Hot or Iced tea," Josephine says confidently.',
    '"Relaxation Saturday at Letter Griddle Cafe has been invented," Taylor announces.',
  ],
  closing: 'Readers, please don\'t wait until Saturday when you can relax with lettergriddle.com/play any day of the week. ☕',
  closingLink: 'https://lettergriddle.com/play',
  closingLinkText: 'Play Letter Griddle ☕'
},
{
  id: 'smile-youre-on',
  title: 'Smile! You\'re on…',
  subtitle: '📸 Now Available',
  date: 'August 2026',
  locked: false,
  content: [
    '"Sarah, you are our resident expert \'gramm-er…" Laurel starts.',
    '"Laurel, thank you for…" Sarah begins.',
    '"Following?" Josie asks.',
    '"Liking?" Jennie questions.',
    '"Engaging?" Josephine wonders.',
    '"All of those things," Sarah completes her thought.',
    '"Have you noticed that Letter Griddle has an account?" Laurel asks the group.',
    '"I\'ve noticed my feed has some…" Sarah starts.',
    '"Colorful posts…" Laurel eagerly awaits Sarah\'s response.',
    'Laurel takes her phone out of the side leg pocket of her yoga pants.',
    '"…that announce puzzle topics!" Laurel shares.',
    'Opening up her app, Laurel shows Sarah her phone screen with the Letter Griddle account page displayed.',
{ type: 'image', src: '/images/instagram-preview.png', alt: 'Letter Griddle Instagram account — @letter_griddle' },
  ],
  closing: 'Readers, follow the Letter Griddle fun on Instagram. 📸 @letter_griddle — Each Letter Griddle post announces the day\'s topic with a fun caption and a musical selection for a multi-sensory Letter Griddle experience.',
  closingLink: 'https://instagram.com/letter_griddle',
  closingLinkText: 'Follow @letter_griddle on Instagram 📸'
},

{
  id: 'cicadas-black-bears-and-a-motorhome',
  title: 'Cicadas, Black Bears, and a Motorhome',
  subtitle: '🐻 Now Available',
  date: 'August 2026',
  locked: false,
  content: [
    '"We\'re baaaack!" Mr. Lindsay\'s familiar baritone boomed from the cafe entrance.',
    '"Literally, we just rolled into town," Mrs. Lindsay explains gesturing toward the motorhome in the parking lot.',
    '"We saw your Instagram photos," Josie shares.',
    '"You\'re going to have to speak up," Mr. Lindsay advises.',
    '"After listening to the nightly chorus of cicadas echoing through the forest, our ears are ringing," Mrs. Lindsay clarifies.',
    '"Along with the intense roar of the mountain creeks after that thunderstorm and the bear jams, we will be glad to return to the peace and quiet of Letter Griddle," Mr. Lindsay jokes.',
    '"Did you say, \'bear jams?\'" Josephine shouts.',
    '"The black bears were so close to the roads, all of us stopped to marvel at them!" Mrs. Lindsay tells the group.',
    '"I marveled at your photos you posted online," Laurel says.',
    '"Weren\'t you scared?" Jennie asks.',
    '"Yap! Yap!" Isaac wants answers.',
    '"It says here in Smithsonian magazine that Federal and park regulations require visitors to stay at least 150 feet away from wildlife, including American black bears," Taylor says, as he shows the article to the group.',
    '"The motorhome was the perfect spot to view the bears enjoying the blackberry patch!" Mrs. Lindsay shares.',
    '"When traffic stopped for a couple hours, we were able to enjoy the scenery and lunch!" Mr. Lindsay boasts.',
    '"Speaking of lunch….." Sarah segues, "I have brought my homemade Mac and cheese for today\'s end of summer cookout."',
    '"Let\'s get the tables moved!" Mr. Lindsay pushes up his sleeves.',
    '"Let\'s fire up the grill!" Laurel positions herself as the grill master.',
    '"Let\'s grab the plate of hamburger buns!" Josephine says to Josie.',
    '"Let\'s put the travel mugs back in the motorhome!" Mrs. Lindsay says and adds, "We are drinking from Letter Griddle mugs for the rest of the summer."',
  ],
  closing: 'Friends, cicadas, rushing water, thunderstorms, and black bears are fun but nothing compares to the comfort of friends, a cozy cafe, and a Letter Griddle puzzle. 🐻',
  closingLink: 'https://lettergriddle.com/play',
  closingLinkText: 'Play Letter Griddle ☕'
},
{
  id: 'hamburgers-watermelon-and-zion-national-park',
  title: 'Hamburgers, Watermelon, and Zion National Park',
  subtitle: '🏜️ Now Available',
  date: 'August 2026',
  locked: false,
  content: [
    '"Laurel, you are a grill master," Sarah says.',
    '"Grill master extraordinaire," Jennie embellishes.',
    '"Yap! Yap!" Isaac confirms.',
    '"And the watermelon is…," Josie starts then decides to take another bite.',
    '"So sweet and summer-y!" Josephine completes her daughter\'s thought.',
    '"It\'s the perfect refresher for today!" Sarah agrees, wiping her brow and sipping iced tea.',
    '"Summer…," Mrs. Lindsay begins before looking at Mr. Lindsay.',
    '"Fall is…," Mr. Lindsay starts as he exchanges glances with Mrs. Lindsay.',
    '"Right around the corner," Sarah offers fanning herself with a Letter Griddle menu.',
    '"Crew, we want to tell you about…," Mr. Lindsay begins.',
    '"Zion National Park," Mrs. Lindsay completes her husband\'s sentence.',
    '"It\'s beautiful heading into…," Taylor slows down as he adds, "fall."',
    '"We have always heard that too, Taylor. Which is why…," Mrs. Lindsay starts.',
    '"Well, crew, it\'s why we\'re going. We are getting back in the motorhome and heading west," Mr. Lindsay reveals the couple\'s plans.',
    '"You just got back from the Great Smoky Mountains." Laurel points out.',
    '"And we couldn\'t wait to get to Letter Griddle and all of you, but you know once we get a taste of life on the road," Mrs. Lindsay shares.',
    '"And the weather is still cooperating," Mr. Lindsay elaborates, "I really want firsthand knowledge of whether or not the motorhome will be able to go in the Zion-Mount Carmel Tunnel."',
    '"Josie and I will miss you," Josephine laments.',
    '"Here\'s what I will look for on your \'gram," Josie excitedly says. "Golden Hour Sunset Monolith photo and 🧗‍♂️✨🏜️ #ZionNationalPark #TheWatchman #GoldenHour #RVLife #DesertSunset."',
    '"Oh, fun idea Josie!" Sarah says, "I will look for a post of \'Wading into The Narrows\' action shot and 🌊🥾⛰️ #TheNarrows #VirginRiver #SlotCanyon #ActiveRetirement #KeepMoving."',
    '"Not to be left out of a trend," Taylor says, side-eyeing Josie and Sarah. "I will look on your Instagram page for a \'Canyon Shuttle Wildlife\' video/reel and 🦌🌳🚍 #ZionShuttle #MuleDeer #WildlifePhotography #NationalParks #SeptemberInZion."',
    '"Honk. Honk."',
    'The crew sees the motorhome rolling up to the cookout area at Letter Griddle.',
    '"Laurel?" Mrs. Lindsay wonders.',
    '"I didn\'t know she had a driver\'s license," Mr. Lindsay says.',
    '"Your chariot awaits," Laurel says over the motorhome PA system before hopping out of the driver\'s seat.',
    '"Well, thanks, Laurel, for the valet service of the motorhome and the cookout was wonderful," Mr. Lindsay shares.',
    '"Everyone, we will…" Mrs. Lindsay starts, not good with good-byes, voice aquiver.',
    '"….take a motorhome selfie for Instagram!" Josie says.',
    'The crew gathers in front of the camper with Josie in front. Next to her, Josephine kneels down with her phone\'s camera reversed and ready.',
    '"On the count of three, everyone say, Zion!" Laurel shouts.',
    '"One," Taylor starts.',
    '"Two," Sarah continues.',
    '"Three!" Jennie finishes.',
    '"ZION!" The crew says in unison.',
    'Click, click, click, tap, tap, tap.',
    'The crew turns to see Isaac padding toward the RV, around the front and inside he goes. Once in the motorhome, he positions himself in the driver\'s seat, paws at 10 and 2 on the steering wheel.',
    'The crew is taken aback by the adorable creature as an audible gasp is released.',
    'Each crew member takes out their phone and snaps a pic of Isaac driving the RV.',
    '"Wow, this is going to be great for the \'gram!" Taylor says. "Remember, I install car stereos, motorcycle radios, and motorhome sound systems."',
    '"Isaac\'s picture will be great next to my \'ways to beat the summer heat\' post on my grid," Sarah says.',
    '"Isaac, our CEO of valet parking at Letter Griddle!" Laurel captions her post.',
    '"Isaac is going viral and we\'re going to Zion!" Mr. and Mrs. Lindsay chime.',
  ],
  closing: 'Friends, Readers, and Travelers, we hope you are beating the heat, finding ways to enjoy the summer, and while you\'re here, whether going viral or not, having fun with today\'s Letter Griddle puzzle. 🏜️',
  closingLink: 'https://lettergriddle.com/play',
  closingLinkText: 'Play Letter Griddle 🏜️'
},
{
  id: 'a-blue-by-any-other-name',
  title: 'A Blue By Any Other Name',
  subtitle: '💙 Now Available',
  date: 'September 2026',
  locked: false,
  content: [
    '"Time to get out the cozy fall recipes," Laurel says.',
    '"On behalf of the foodies, I would like to place an order for Chicken Cordon Bleu," says Taylor.',
    '"Why blue?" asks Josephine.',
    '"Yes, why not teal?" wonders Sarah.',
    '"Why not baby blue?" questions Josie.',
    '"Or periwinkle?" asks Mrs. Lindsay.',
    '"Good points," Laurel says to her inquisitive crew. "But blue ribbon chicken is the translation."',
    '"Periwinkle Prize Chicken doesn\'t pop, but I would still eat it," Mr. Lindsay chortles.',
    '"Tip-tap, tip-tap, tip-tap, tip-tap."',
    'Isaac makes his way out of Jennie\'s arms to the dining room floor.',
    '"Excuse us, I mean, Sir Isaac, wasn\'t having anything to do with his new leash," Jennie explains, trailing behind with his leash in hand.',
    '"Tip-tip-tap, tip-tip-tap, tip-tip-tap, tip-tip-tap."',
    'Isaac picks up the pace.',
    '"Isaac, where are you off to now?" Jennie, picking up her own pace behind Isaac, wonders.',
    '"Yap! Yap!"',
    '"Where is he?" Mrs. Lindsay asks.',
    '"I will go find the lovable little fellow," Mr. Lindsay offers as he begins his trek.',
    '"Tip-tip-tip-tap, tip-tip-tip-tap, tip-tip-tip-tap, tip-tip-tip-tap," the group hears before Mr. Lindsay is able to begin the dog hunt.',
    'The quickening rhythm of the paws returns to the cafe dining room.',
    '"Tip-tip-tip-tap, tip-tip-tip-tap."',
    'Isaac stops at Jennie.',
    '"What are you dragging, Isaac?" Josie wonders.',
    '"Oh, my! Isaac is a smart chihuahua!" Sarah marvels.',
    '"It\'s like he understands everything we are saying!" Mrs. Lindsay remarks.',
    '"He loves this leash!" Laurel notices.',
    '"Because it\'s blue!" Jennie says, scratching Isaac\'s head.',
    '"Yap! Yap!" Isaac concurs.',
  ],
  closing: 'Readers, foodies, and cozy cooks, enjoy the beginning of your fall season dreams, plans, and menus. Be sure to enjoy today\'s Letter Griddle puzzle, available all seasons, 24/7. 💙',
  closingLink: 'https://lettergriddle.com/play',
  closingLinkText: 'Play Letter Griddle 💙'
},
{
  id: 'zion-national-park-vacation-slides',
  title: 'Zion National Park Vacation Slides',
  subtitle: '🏜️ Now Available',
  date: 'September 2026',
  locked: false,
  content: [
    '"That was delicious!" The Lindsays chime.',
    '"Laurel, you\'ve outdone yourself!" Jennie says.',
    '"Yap! Yap!" Isaac is still happy to have his favorite blue leash.',
    '"What is on the agenda?" Sarah asks.',
    '"Well, there\'s…," Laurel starts.',
    '"Dessert?!" Josie asks.',
    '"Of course, but first, let\'s hear all about Zion National Park!" Josephine says.',
    '"I liked your Golden Hour Sunset Monolith photo," Josie says.',
    '"We took that from the back door of the motorhome," Mrs. Lindsay says. "When the sun briefly broke through the clouds to hit the monoliths, I got the perfect golden hour view."',
    '"I shared your \'Wading into The Narrows\' action shot of you both in your gear," Sarah adds.',
    '"We couldn\'t go during our visit because of the risk of flash flooding," Mr. Lindsay explains.',
    '"So we put on our gear, and had a party at the campground," Mrs. Lindsay continues.',
    '"Not to be outdone, I liked, shared, and commented on your Canyon Shuttle Wildlife reel," Taylor boasts, side-eyeing Josie and Sarah.',
    '"Due to rockfall debris cleanup, we stopped at The Grotto, stop #6, but it gave us a chance to make friends with the other travelers."',
    '"We had a grand time, but we missed our Letter Griddle crew, so naturally we loved the Instagram engagement!" Mr. Lindsay booms.',
    '"We are so glad to be back!" Mrs. Lindsay says.',
    '"And engage at Letter Griddle!" Mr. Lindsay booms.',
    '"The desert sunset was so very beautiful," Mrs. Lindsay explains. "I don\'t think we\'ll forget those beautiful oranges, terra cottas, and golden colors for the rest of our lives."',
    '"Wading in the Narrows was harrowing. If you plan to go, make sure you have a guide, guru or good weather forecast so that you don\'t get caught in a flash flood," Mr. Lindsay advises.',
    '"Our guide was vigilant about monitoring the local weather," Mrs. Lindsay adds.',
    '"We invited him to our party at the campground. We found out he was vigilant about making sure our ice cream was sweet enough," Mr. Lindsay gushes. "Turns out he\'s a craft ice cream maker in the off-season."',
    '"The gift shop sales girls were so sweet during those rainy days," Mrs. Lindsay says. "They promised your postcards should arrive by Halloween."',
    '"I got my answer firsthand of whether or not the motorhome will fit in the Zion-Mount Carmel Tunnel," Mr. Lindsay says.',
    '"It can\'t and it won\'t," Mrs. Lindsay adds.',
    '"As of June, RVs are no longer able to go in the tunnel," Mr. Lindsay explains. "They are too big, it\'s too dark in there, and it takes too long."',
    '"And for dessert?" Josie asks.',
    '"What\'s a perfect dessert for a return from the desert?" Taylor asks.',
    '"Red Rock Flash Flood Mud Cake!" Laurel proudly states.',
  ],
  closing: 'Friends, whether you\'re dreaming of desert sunsets or cozy cafe desserts, there\'s always a Letter Griddle puzzle waiting for you. 🏜️',
  closingLink: 'https://lettergriddle.com/play',
  closingLinkText: 'Play Letter Griddle 🏜️'
},
{
  id: 'autumn-rustles',
  title: 'Autumn Rustles',
  subtitle: '🍂 Now Available',
  date: 'September 2026',
  locked: false,
  content: [
    'Erasing the summer slate to start a new season, "Quite invigorating," Laurel says thinking aloud.',
    '"Falling for Fall" Laurel\'s initial brainstorm for the cafe\'s seasonal chalkboard fell short.',
    '"Sounds like the bulletin board at the hardware store or local Y," Laurel decides.',
    '"Rustles at the Cafe is the perfect heading for this board," Laurel says.',
    'Alternating using the shades of reds, oranges, and browns chalk colors, Laurel carefully forms the letters following the insides of the stencils. "\'Creativity abounds\' is a perfect tagline," she thinks to herself.',
    'Finished with the heading and tagline, taking a break in the corner booth, Laurel grabs her Letter Griddle Cafe notepad and pen, and begins listing the creative endeavors for the fall season:',
    'Create new pumpkin spice coffee recipes,',
    'Perfect cinnamon pancake recipe,',
    'Attend annual cinnamon festival in Griddle Falls,',
    'Talk-up September Night at the Cafe,',
    'Decorate for College Football Pep Rally Saturdays.',
    '"Just to name a few," she tells Griddles, who\'s emerged from a sunny corner of the cafe.',
    'Griddles the Cafe Cat, Gigi, or even simply Grids, all suitable ways to address this cafe kitty, who knows Laurel so well.',
    'Rubbing her ears against Laurel\'s leg, purring, the kitty is good company.',
    '"Griddles, creativity is whatever we want it to be. We can be creative in any way we choose," Laurel says to her tangerine-toned feline friend.',
    'Through purrs, continued chin-rubbing on Laurel\'s leg, and closed eyes, Griddles concurs.',
    '"Gigi, this fall is a journey! Let\'s discover new ways to be creative!"',
  ],
  closing: 'Friends, autumn leaves are rustling. What new creative journeys are you taking? For daily inspiration and a puzzle, visit lettergriddle.com/play 🍂',
  closingLink: 'https://lettergriddle.com/play',
  closingLinkText: 'Play Letter Griddle 🍂'
},
{
  id: 'cafe-adventures-in-mexico',
  title: 'Cafe Adventures in Mexico',
  subtitle: '🌮 Now Available',
  date: 'September 2026',
  locked: false,
  content: [
    '"Isaac, wear this sombrero," Jennie says, placing a miniature straw hat with a colorful band on her faithful chihuahua\'s head. "You are a handsome señor."',
    '"Yap, yap," a festive Isaac agrees. Yap translates to yap in any language.',
    '"I\'ve written some fun facts about beautiful Mexico to include in trivia!" Mr. Lindsay says.',
    '"Our trip to Chichen Itza two summers ago…like it was yesterday," Mrs. Lindsay reflects.',
    '"Trivia night at the Letter Griddle Cafe was never spicier, muchachos!" Taylor challenges his friends.',
    '"I set up the churros station," Josephine says.',
    '"How is this paper picado looking?" Josie asks from the counter.',
    '"Muy bueno!" Laurel compliments, eyeing colorful paper banner strung above the counter.',
    '"Time for some music!" Mr. and Mrs. Lindsay chime.',
    'Sarah asks, "Mariachi, cumbia, or ranchera?"',
    '"Mariachi music is queued up in Jukebox," Laurel responds.',
    '"Arriba!" Mr. Lindsay says, pleased.',
    '"The playlist is ready!" Sarah says.',
    '"Check the cake safe for sweet treats!" Mrs. Lindsay reminds the sweet-toothed in the group.',
    '"Churros, tres leches, and pan dulce, oh my!" Mr. Lindsay says after surveying the offerings.',
    '"Delicioso!" Mrs. Lindsay remarks.',
    '"Dessert case. Check. Churros station. Check." Josephine assures the group.',
    '"Excelente!" Mr. Lindsay says.',
    '"Grab some churros!" Laurel instructs her amigos. "Trivia starts…"',
    '"…now!" Taylor finishes.',
    '"Yap, yap," Isaac concurs. Yap translates to yap in any language. 🌮 🇲🇽',
  ],
  closing: 'Amigos, bienvenidos! Enjoy this time of celebrating Hispanic heritage with our fun adventure game at lettergriddle.com/adventures-in-mexico — currently in beta. Let us know what you think! 🌮',
  closingLink: 'https://lettergriddle.com/adventures-in-mexico',
  closingLinkText: 'Play Adventures in Mexico 🌮'
},
{
  id: 'ive-got-this',
  title: 'I\'ve got this!',
  subtitle: '💛 Now Available',
  date: 'October 2026',
  locked: false,
  content: [
    '"Have a great weekend," Laurel and Josephine reply in unison, as the regulars shuffle out of Letter Griddle Cafe.',
    '"It\'s \'me-time,\'" Laurel says to Josephine, locking the cafe door.',
    '"But, Laurel, we need to get ready for the lunch crowd," Josephine says, moving toward the shambles on the cafe counter.',
    '"It can wait…follow the money maven," Laurel playfully brags.',
    'Curious, Josephine sets down the serving tray and complies.',
    'Once the two are in her office, Laurel logs in to her computer, motions Josephine to lean in, and says, "I\'ve got this!"',
    'Josephine, unable to read the tiny print on the computer screen, nods her head, eventually smiles at her friend, and utters, "Yes…you do…"',
    '"This is kind of a ritual, or a practice," Laurel explains as she turns away from her computer screen.',
    'Josephine, trying to understand her friend, steps back.',
    '"I always peruse my pay stub on payday. It\'s a way of celebrating all that my paycheck does. So \'I\'ve got this\' has been what I say at my pay stub party. It\'s been a payday practice of mine for more years than I\'m willing to admit."',
    'Laurel continues, "Every payday, I take time to admire the power of my paycheck."',
    '"Laurel, you are the owner of your own business, so it\'s easy for you to…," Josephine pushes back.',
    '"It\'s easy for me because I\'ve been looking at my paychecks like this since my first job bussing tables," Laurel offers. "Anyone who earns a regular paycheck can do this…really. Anyone."',
    'The two lock eyes.',
    '"It\'s called a \'practice\' because it takes practice." Laurel adds, softening but not diluting what she\'s sharing.',
    'With tension easing and trust returning, Josephine opens up to her friend\'s words. She pulls out her phone, logs in to view her own pay stub and notices, as if for the first time, what she sees.',
    '"Now tell yourself," Laurel encourages her friend.',
    'Silence fills the tiny office.',
    'The coffee pot on the table by the small window sputters, breaking the tension, as if to encourage Josephine.',
    '"I\'ve…got…this," Josephine whispers.',
    '"A little louder, please. I didn\'t hear you." Laurel says, cupping her ear.',
    '"I\'ve…got this," Josephine repeats more audibly.',
    '"This party gets easier and more fun with each paycheck," Laurel shares.',
    'The coffee pot beeps three times.',
    '"I\'m listening," Josephine says, interest piqued.',
    '"Notice the amount going into your bank account and all it does for you — puts a roof over your head, food —," Laurel guides.',
    '"On the table…clothes…whatever Josie and I need…or want…bookshop splurges…fun…" Josephine adds.',
    '"Now you\'re getting it!" Laurel says, enjoying herself.',
    '"Laurel, what about all those de—," Josephine starts.',
    '"Deductions?" Laurel asks.',
    '"Yes, I mean it\'s so much that\'s taken out," Josephine winces. "It\'s hard to look at it. It\'s just so…" Josephine\'s voice trails off.',
    '"So, what, Josephine?" Laurel coaxes her friend to complete her thought.',
    '"The deductions are nearly a third of my earnings," Josephine says, justifying her reluctance to take in the numbers.',
    '"I agree. It is a lot, and it\'s because of your power and ability to support the common good. You are helping others who benefit from —," Laurel says.',
    'Laurel pauses, noticing her friend deep in thought, contemplating her words.',
    '"My contributions — giving — helping," Josephine says as she begins to appreciate her power.',
    '"Benefits provided by you, Josephine," Laurel shares, slowing down as Josephine takes in the power of her paycheck.',
    '"They are meant to do good," Josephine quietly completes her friend\'s thought.',
    '"Imagine each of the deductions and all that is deposited in your account as beautiful, energetic flowing streams carving the landscape so that its abundance is on display," Laurel continues.',
    'Josephine logs out, sets her phone down, opens her canvas work tote, and finds her personal notebook — not her Letter Griddle order pad — but a space where she jots, doodles, notes, lists, and reflects daily, usually during her break.',
    'Pulling out the pencil behind her ear, she starts drawing, and asks Laurel, "Do you do this often? I mean this little celebration?"',
    'Laurel, smiling, holding back a giggle, responds, "Just like I told you. Every payday. Without fail."',
    '"Laurel, you say that this will get easier?" Josephine asks.',
    '"Every time you get a deposit of money in the bank, especially when it\'s your paycheck, take a moment to appreciate it. It will get easier," Laurel assures her friend.',
    'Josephine says, pencil gliding across the page, "Adding a doodle to this pay stub party is getting the party started!"',
    'The coffee pot\'s warm-up light starts blinking.',
    'Laurel delights in her friend\'s enthusiasm and thinks to herself, "You\'ve got this, Josephine. You really do!"',
    'Josephine giggles and reveals the page in her notebook — a beautiful landscape with a powerful flowing stream, its energy creating a lovely scene of natural abundance.',
    'After a moment, Josephine abruptly pulls the notebook inward, adding more details, pencil moving feverishly.',
    'Laurel looks on, wondering, grinning, curious.',
    'Once satisfied, Josephine offers a second look, "Now it\'s complete."',
    'The coffee pot\'s green light remains steady.',
    '"I\'ve got this," says Josephine as she admires her artwork. "I really do."',
  ],
  closing: 'Friends, what do you think Josephine added to her doodle? For a deeper dive into how to celebrate your pay stub, visit LaurieHess.com to read an excerpt from the new book, From Awakening to Abundance. 💛',
  closingLink: 'https://lauriehess.com',
  closingLinkText: 'Visit LaurieHess.com 💛'
},

{
  id: 'cafe-adventures-in-canada',
  title: 'Cafe Adventures in Canada',
  subtitle: '🍁 Now Available',
  date: 'October 2026',
  locked: false,
  content: [
    '"Yap! Yap, eh!" Jennie remarks as she attaches Isaac\'s little maple leaf bandana to his collar.',
    '"Yap! Yap!" Isaac happily replies.',
    '"Now we are ready to greet everyone with a friendly Welcome, eh!" Jennie says.',
    'Jennie and her faithful chihuahua enter Letter Griddle Cafe.',
    '"He shoots! He scores!" Mr. Lindsay booms, eyeing Isaac. "Canada has won the most Olympic gold medals in hockey," he adds, reaching for his favorite chihuahua.',
    '"Noted and added to round three," Taylor says as he runs a trivia check with the Lindsays. "Ready, what is the mountain range that runs through British Columbia and Alberta?"',
    '"The RV got us to the mountain. We saw the most beautiful scenery at Banff National Park," Mrs. Lindsay remembers.',
    '"Canada\'s first national park and it\'s now a UNESCO World Heritage Site," Mr. Lindsay adds as if he\'s telling Isaac Canada trivia.',
    '"The Rockies! I remember that from my school report. I have found some great Canadian artists!" Josie shares with the busy group. "Celine, Drake and the Weeknd." She queues up the playlist on Jukebox.',
    '"Mr. and Mrs. Lindsay, Taylor, Jennie, Isaac, and Josie, thanks for your help," Laurel says. "What else are we working on before the adventure begins, eh?"',
    '"I\'m finishing up filling the syrup bottles!" Josephine shares. "I am being careful!"',
    '"It takes about 40 liters of maple sap to make just 1 liter of syrup!" Laurel says.',
    '"Taylor, do we have a trivia question about syrup?" Josephine asks.',
    '"Canada produces over 70% of the world\'s maple syrup!" Mr. Lindsay interjects.',
    '"Quebec alone accounts for about 90% of Canada\'s production," Mrs. Lindsay adds.',
    '"Canada is famous for sweet maple syrup and maple…" Taylor says.',
    '"Did someone say maple butter tarts?" Sarah asks, entering the cafe along with an aroma of deliciousness.',
    'Leaving their cozy corner booth, the crew meets Sarah at the door to inspect the lovely array of treats.',
    '"Beauty!" Laurel says.',
    '"Our adventure begins, eh!" Taylor announces.',
  ],
  closing: 'Friends, enjoy celebrating Canada with our fun adventure game at lettergriddle.com/adventures-in-canada — currently in beta. Let us know what you think! 🍁',
  closingLink: 'https://www.lettergriddle.com/adventures-in-canada',
  closingLinkText: 'Play Adventures in Canada 🍁'
},
{
  id: 'cinnamon-festival-in-griddle-falls',
  title: 'Cinnamon Festival in Griddle Falls! 🍂',
  subtitle: '🍂 Now Available',
  date: 'October 2026',
  locked: false,
  content: [
    '"Josephine, head to the flower shop first! There are some decorations for the Letter Griddle booth." Laurel taps and sends the text. 💐',
    '"Market Square and the whole town is so festive with its fall colors," Laurel notes as she sets up the Letter Griddle festival booth. "Griddle Falls is especially pretty this time of year."',
    'Swoosh. Ping.',
    'Picking up her phone, Laurel taps on the photo of Josie holding a beautiful fall arrangement. 💐',
    '"Can\'t wait to see you!" Josie texts the group chat. 🍁',
    '"The decorations from the flower shop look really pretty!" Laurel responds. 💐',
    'Swoosh. Ping.',
    '"You know I\'m looking for…," Taylor texts in his usual fill-in-the-blank style. 🤨',
    '"the cinnamon pancakes! There\'s enough for everybody," Laurel assures the group. Then adds a row of 🥞.',
    'Swoosh. Ping.',
    '"Taylor, just head straight down Main Street, it\'s the quickest route!" Sarah\'s GPS game has been on point for the crew\'s off-campus gatherings. 🧭',
    '"Isaac and I are taking a walk," Jennie texts the group. 🐾',
    '"Let Isaac say hi to the ducks, then keep moving!" Mr. and Mrs. Lindsay chime as they enter the chat. 🦆',
    '"Jennie, head toward the fountain," Sarah directs. ⛲️',
    '"Sarah, I found a shortcut through the park!" Jennie texts. 🌳',
    '"We didn\'t forget to stop at the bakery for cinnamon rolls!" Mr. and Mrs. Lindsay add. 🥐',
    '"The Lindsays will arrive at the Letter Griddle booth in three minutes according to my calculation," Sarah informs the group. 🕰️',
    '"Sarah, let us know when you\'ll be at our booth in Market Square," Laurel sends. ⌚️',
    '"Laurel, the booth looks fantastic," Josephine says as she and Josie arrive. "This arrangement will look perfect on the table."',
    '"Cinnamon has ancient roots." Taylor states as he joins the group.',
    '"Thanks for keeping our trivia skills honed, even on a festival day!" Laurel chides.',
    '"The cinnamon buns are in this decorative box," the Lindsays chime as they arrive.',
    '"The aroma alone is tempting us, or I mean, me," Mr. Lindsay adds.',
    '"They will look lovely displayed on this tray between the arrangement and the pancake griddle," Josephine says.',
    'Tip, tap, tip, tap, tip, tap.',
    '"Yap! Yap!" Isaac interjects, cuing the group to notice his cinnamon-hued doggie sweater vest.',
    '"I knitted Isaac\'s sweater vest," Jennie announces, donning a human sized sweater vest. "I made one for myself with the extra yarn."',
    '"Isaac is here, now…" Mr. Lindsay starts, does a quiet head count, and concludes, "we are missing…"',
    'The crew scrolls through the group text on their smart phones and sees a gray bubbled ellipsis next to Laurel\'s name. 💬',
    '"Sarah, where are…" Laurel tapping the text, looks up to see Sarah. 🗺️',
    'Setting her phone down, Laurel says, "Sarah, thank you for helping everyone get here!"',
    '"Of course, the Cinnamon Festival wouldn\'t be the same without our whole crew together," Sarah says.',
    'The crew pauses hungry for pancakes but more hungry for an explanation.',
    'Knowing that the crew will let the festival treats get cold in the crisp autumn air without her confessional, Sarah adds, "GPS only works when my phone battery isn\'t at zero…now how about some cinnamon pancakes?"',
  ],
  closing: 'Friends, enjoy gathering the Letter Griddle crew when you play our fun adventure game Letter Griddle Land, currently in beta. Let us know what you think! 🍂',
  closingLink: 'https://www.lettergriddle.com/griddle-land',
  closingLinkText: 'Play Letter Griddle Land 🍂'
},
{
  id: 'coffee-trivia-night',
  title: 'Coffee Trivia Night ☕',
  subtitle: '☕ Now Available',
  date: 'October 2026',
  locked: false,
  content: [
    'Hello Friend!',
    'Welcome!',
    'Come in and smell the fresh roast!',
    'You\'re just in time to join us for coffee trivia.',
    'The crew has set up the espresso bar, baked treats, and now they are going to learn about beans from around the world!',
    'Join the Lindsays in the corner booth.',
    'Taylor is already asking the group an important question about coffee. "This African country is considered the birthplace of coffee."',
    'Mr. Lindsay is mumbling to himself then announces, "Coffee was discovered in Ethiopia around the 9th century!"',
    '"Legend says a goat herder named Kaldi noticed his goats became energetic after eating berries from a certain tree," Mrs. Lindsay adds.',
    '"Ethiopia still grows some of the world\'s finest arabica beans," Mr. Lindsay says.',
    '"Mr. and Mrs. Lindsay! We\'d love to hear about your trip to the coffee farms!" Taylor says. "Maybe over a cup of \'this coffee drink named after Italian monks\' brown robes.\'"',
    '"Cappuccino is named after the Capuchin friars because the color of the drink resembles the brown robes they wear," Sarah chimes.',
    '"In Italy, cappuccino is traditionally only consumed in the morning, never after a meal!" Taylor responds.',
    '"The coffee cake is baking," Josephine tells the group.',
    '"Mom, the kitchen smells amazing!" Josie says.',
    'Now let\'s give our attention to the excitement in the trivia station.',
    '"The process of heating green coffee beans to develop their flavor is known as…" Taylor begins.',
    '"Coffee beans start out green and are transformed through roasting!" Jennie proudly states.',
    '"Right! Did you know that light roasts retain more caffeine and origin flavors, while dark roasts have bolder, smokier tastes with slightly less caffeine?" Taylor asks.',
    '"The \'first crack\' sound during roasting indicates light roast level," Laurel adds. "Beans used at Letter Griddle Cafe are roasted to perfection."',
    '"Josie, find some cozy coffeehouse music in the jukebox!" Josephine says.',
    '"Hey, everyone, I found the perfect acoustic playlist for coffee night!" Josie announces. "I will play it for…"',
    '"…ambiance." Josephine helps finish the thought.',
    '"One more trivia question before we take our coffee break. This Italian word means \'pressed out\' and describes a strong coffee," Taylor asks.',
    '"Espresso!" Jennie responds.',
    '"Yap! Yap!" Isaac emphasizes.',
    '"Espresso was invented in Italy in the early 1900s. The word means \'pressed out\' in Italian, referring to how hot water is forced through finely ground coffee," Taylor explains.',
    '"A proper espresso shot takes only 25-30 seconds to pull!" Laurel adds.',
    '"The coffeehouse playlist is ready to be turned up," Taylor cues Josie.',
    'Ambient instrumentals infuse the cafe.',
    '"Folks, be sure to check the cake safe for treats!" Taylor announces.',
    '"Coffee cake," Mr. Lindsay announces.',
    '"Tiramisu," Mrs. Lindsay chimes.',
    '"Biscotti," Sarah adds.',
    '"Oh my!" Jennie says.',
    '"Yap! Yap!" Isaac concurs.',
  ],
  closing: 'Thank you for joining us for trivia, coffee, and a treat. For more, gather at lettergriddle.com/adventures-in-coffee, still in beta. Let us know what you think! ☕',
  closingLink: 'https://www.lettergriddle.com/adventures-in-coffee',
  closingLinkText: 'Play Adventures in Coffee ☕'
},
{
  id: 'kitchen-inspiration',
  title: 'Kitchen Inspiration',
  subtitle: '🥞 Now Available',
  date: 'November 2026',
  locked: false,
  content: [
    '"Let me see if I have everything to make Favorite Pancakes in the Letter Griddle Cookbook," Sarah ponders in her galley kitchen.',
    'Sarah scans her kitchen canisters and refrigerator for the ingredients.',
    'Ingredients',
    '1¼ cups sifted all-purpose flour',
    '3 teaspoons baking powder',
    '1 tablespoon sugar',
    '½ teaspoon salt',
    '1 beaten egg',
    '1 cup milk*',
    '2 tablespoons salad oil',
    '*For thinner pancakes, add 2 tablespoons milk to batter',
    '"There\'s no way I can eat all of the pancakes that this recipe makes," she notices. "Any leftovers can be taken to the cafe tomorrow morning. The crew will have a tasty breakfast before setting up the booth at the bake sale."',
    '"Yes, the crew will love these pancakes that are inspired by what is in this kitchen!"',
  ],
  closing: 'Friends, we hope you experience kitchen inspiration. Feel free to share this recipe for Favorite Pancakes. 🥞',
  closingLink: 'https://www.lettergriddlecookbook.com/',
  closingLinkText: 'Visit the Letter Griddle Cookbook 🥞'
},
{
  id: 'room-for-new-friends-and-cinnamon-rolls',
  title: 'There\'s Always Room for New Friends and Cinnamon Rolls',
  subtitle: '🍥 Now Available',
  date: 'November 2026',
  locked: false,
  content: [
    '"It is all gone!" Josie beams, holding the cafe door for her mother.',
    '"The bake sale was a success," Josephine shares.',
    '"Everything sold out?" Laurel asks, plating a piping hot batch of cinnamon rolls in the cake safe.',
    '"Quickly," Josephine replies, helping herself to a cinnamon roll from the tray. "Thanks, Laurel."',
    '"What went the quickest?" Laurel asks.',
    '"Yes," Josephine answers. "I mean, it all went immediately. Delicious cinnamon roll."',
    '"Cookies, brownies, cakes, pies, all of it," Taylor announces, making his way to the cake safe. "Don\'t mind if I do. Thanks, Laurel," he adds as he plucks a cinnamon roll from the batch.',
    '"Sold out," Sarah says. "Oh, thanks, Laurel," she adds as she cues Laurel to hand her a cinnamon roll.',
    '"One minute we were getting the booth set up and the next we were turning away customers," Mr. Lindsay booms, holding the cafe door open.',
    '"By turning away customers, he means inviting them to Letter Griddle Cafe. Expect some new friends," Mrs. Lindsay shares, entering the cafe with Isaac.',
    '"Yap! Yap!" Isaac emphasizes.',
    '"Where\'s Jennie?" Laurel asks.',
    '"So as I was saying, Laurel is the baker who made the treats sold at the booth today," Jennie explains as the group she\'s with is entering the cafe.',
    '"Hi, I\'m Laurel," Laurel addresses the group. "Please enjoy," she says, lifting the cake safe lid.',
    '"Hi, Mrs. Peru! I\'ve never seen you outside of the art hallway at school!" Josie exclaims.',
    '"Josie! I\'ve never seen you outside of the art hallway either," Mrs. Peru exclaims as Josie runs to give her a hug.',
    '"What are you doing here?" Josie asks.',
    '"Josie," Josephine says in a hushed tone.',
    '"I would like to order four dozen of these delicious cinnamon rolls to be delivered to school next week," Mrs. Peru explains.',
    '"Very good!" Laurel says. "There\'s always room for cinnamon rolls."',
  ],
  closing: 'Friends, sometimes we create so much good that it is meant to be shared far and wide, and we know there\'s always more where that came from. 🍥',
  closingLink: 'https://lettergriddle.com/play',
  closingLinkText: 'Play Letter Griddle 🍥'
},
{
  id: 'how-much',
  title: 'How Much?',
  subtitle: '🎨 Now Available',
  date: 'November 2026',
  locked: false,
  content: [
    '"How much did we make?" Josie asks as Josephine is folding laundry.',
    '"Josie, we will count it up later together," Josephine says. "You are going to show me you know how to count money."',
    '"That\'s going to be exciting," Josie says.',
    '"For now, let\'s think about how much we appreciate the time we spent together," Josephine says.',
    '"It was fun," Josie says.',
    '"We made a lot of people happy with the treats we made," Josephine explains.',
    '"We sold out before the morning was over," Josie adds.',
    '"We were even able to get new customers to come to the cafe," Josephine reminds Josie.',
    '"I really liked seeing my art teacher at the cafe," Josie says.',
    '"She even ordered four dozen cinnamon rolls for the teachers at your school," Josephine says.',
    '"Can I draw a picture for her?" Josie asks.',
    '"Of course," Josephine replies. "You can also thank her for…"',
    '"…for teaching me how to draw, paint, and make fancy letters," Josie finishes her mother\'s thought.',
    '"Josie, the sale was about sharing what we made with the community and all it leads to," Josephine says.',
    'Josie pulls her colors and paper from the shelf, starts to create, and listens to her mother.',
    '"I will make you a picture next, Mom."',
  ],
  closing: 'Friends, you may be inspired to create a picture or a note expressing gratitude, or reflect on a recent experience where your good multiplied. 🎨',
  closingLink: 'https://lettergriddle.com/play',
  closingLinkText: 'Play Letter Griddle 🎨'
},
{
  id: 'legends-of-the-cafe',
  title: 'Legends of the Cafe',
  subtitle: 'Earning that status, one word at a time',
  date: 'November 2026',
  locked: false,
  content: [
    '“Just got that five letter word for—,” Laurel says.',
    '“Remember to add an s to make it plural,” Josephine reminds.',
    '“Coffee splatters all over the trivia—” Taylor announces, emerging from the trivia station, then asks, “What are you two doing?”',
    '“We are earning our Legend status,” Josephine answers, staring fixedly at her phone screen.',
    '“— for the day,” Laurel adds, as if to acknowledge Taylor and dismiss him all at once.',
    '“Laurel and Josephine. Letter Griddle legends in our own time,” Taylor chuckles, amusing himself.',
    '“We’ve got our streaks to keep up in the digital cafe world,” Josephine says, putting down her phone and engaging with Taylor in the actual cafe.',
    '“Digital cafe world—,” Taylor starts.',
    '“Here’s how to play,” Laurel says, not only joining the conversation but taking the lead. “First, we build words using the seven letters presented.”',
    '“Very important to know that reuse is allowed,” Josephine adds.',
    '“Every word must contain both of the puzzle’s focus letters for that puzzle,” Laurel says.',
    '“Focus letters are highlighted so you will focus on them when you’re playing,” Josephine says.',
    'Click click click—click click click—click click click.',
    '“Isaac, why are you here alone?” Josephine asks.',
    '“Isaac, are you wet?” Taylor wonders.',
    '“Splatters and more splat—” Mr. Lindsay booms, entering the cafe and following Isaac’s wet paw prints to the back room.',
    '“Lending a Paw needs to specify ‘dry’ paws,” Mrs. Lindsay giggles, following the trail.',
    '“Where were we—words must be at least four letters,” Laurel refocuses the group.',
    '“Correct words move your status up,” Josephine adds, improving her posture.',
    '“Music of course is courtesy of Jukebox,” Laurel says.',
    '“Play along with tunes as you level up,” Josephine says and continues, “The tracks are: Cafe Newbie, Cafe Regular, Cafe Enthusiast, Cafe Connoisseur, Cafe Aficionado, and the most esteemed, Cafe Legend.”',
    '“Players collect rewards with every correct word based on its length,” Laurel adds.',
    '🎵 ☕ 🍯 🧈 🥞 👑 🏆 💎',
    '“Laurel, did you mention that all seven letters will be used to make a pangram?” Josephine asks.',
    '“Something I’m working on figuring out for this game today,” Laurel shares.',
    '“Me too,” Josephine concurs.',
    '“So, let’s see the letters,” Taylor says.',
    '“S, P, L, T, R, E, A. Need a nine-letter word to earn Legend status,” Josephine proudly states as she shows Taylor her phone.',
    '“Same!” Laurel shares. “I need the pangram with the letters S, P, L, T, R, E, A.”',
    '“Yap! Yap!” Isaac makes his re-entry known.',
    '“So sorry for the splatters!” Mr. Lindsay apologizes, exiting the cafe with drenched Isaac under his arm.',
    '“We haven’t mentioned yet that the hints have a definition for each word,” Josephine says.',
    '“Let’s look at what the hint says for our last word,” Laurel suggests.',
    'Laurel and Josephine both tap the lightbulb icon, find the crown emoji, and read: Splash messily.',
    '“SPLATTERS!” Laurel and Josephine chime in unison, tap letters into their games, and post their results to their socials.',
    '“Now what were you saying, Taylor?” Laurel asks.',
  ],
  closing: 'Friends, we want all of you to reach Cafe Legend with today’s Letter Griddle Cafe Game.',
  closingLink: 'https://www.lettergriddlecafe.com/game',
  closingLinkText: 'Play the Letter Griddle Cafe Game',
},
];

// Puzzle data - expandable for future puzzles
const puzzles = {
  'trivia-night': {
    id: 'sunday-night',
    title: 'Sunday Night',
    category: 'Cafe Life',
    words: ['CAFE', 'TRIVIA', 'COFFEE', 'JUKEBOX', 'PANCAKES'],
    hints: ['Where friends gather', 'Sunday night game', 'Hot morning brew', 'Plays ambient tunes', 'Griddle favorites'],
    revealed: [
      { pos: 1, letter: 'A' },
      { pos: 2, letter: 'I' },
      { pos: 0, letter: 'C' },
      { pos: 4, letter: 'B' },
      { pos: 3, letter: 'C' }
    ],
    didYouKnow: 'The tradition of cafe culture dates back to the 1600s when coffeehouses became gathering places for conversation, news, and community. They were called "penny universities" because for the price of a coffee, you could engage in stimulating conversation and learn from others.'
  },
  'coffee-coffee-coffee': {
    id: 'cafe',
    title: 'Cafe',
    category: 'Cafe Life',
    words: ['MENU', 'SHARE', 'FRIEND', 'NOURISH', 'INTERACT'],
    hints: ['List of offerings', 'Give to others', 'Companion', 'Feed and nurture', 'Engage with others'],
    revealed: [
      { pos: 0, letter: 'M' },
      { pos: 2, letter: 'A' },
      { pos: 0, letter: 'F' },
      { pos: 4, letter: 'I' },
      { pos: 6, letter: 'C' }
    ],
    didYouKnow: 'The word "cafe" comes from the French café, meaning "coffee," which itself derives from the Italian caffè, ultimately tracing back through Ottoman Turkish kahve to the Arabic qahwa, which originally referred to a type of wine but was transferred to coffee due to its stimulating effect.'
  },
  'add-one-jukebox': {
    id: 'jukebox',
    title: 'Jukebox',
    category: 'Jukebox',
    words: ['TUNE', 'BLUES', 'VARIETY', 'COUNTRY', 'RECORDED'],
    hints: ['A melody', 'Sad music genre', 'Wide selection', 'Rural music style', 'Captured on tape'],
    revealed: [
      { pos: 0, letter: 'T' },
      { pos: 2, letter: 'U' },
      { pos: 0, letter: 'V' },
      { pos: 3, letter: 'N' },
      { pos: 2, letter: 'C' }
    ],
    didYouKnow: 'Jukeboxes started as nickel-in-slot phonographs in 1889, evolving from early recording devices. The name "jukebox" comes from "juke joints" where people danced to them in the 1930s. They helped revive the music industry during the Depression and offered a wide variety of music for soldiers during WWII.'
  },
  'cafe-kerflufflegrid': {
    id: 'kerflufflegrid',
    title: 'Kerflufflegrid',
    category: 'Kerflufflegrid',
    words: ['ZOOM', 'ELVIS', 'TREATS', 'CHARGED', 'PASSWORD'],
    hints: ['How the trivia crew connected when they couldn\'t meet in person', '"It\'s now or never" singer wafting through Laurel\'s Bluetooth', 'Jennie\'s box of goodies she couldn\'t share 🍩', 'Taylor B.\'s one-word response ✨', 'Kerflufflegrid was this for the virtual trivia night'],
    revealed: [
      { pos: 2, letter: 'O' },
      { pos: 2, letter: 'V' },
      { pos: 3, letter: 'A' },
      { pos: 2, letter: 'A' },
      { pos: 3, letter: 'S' }
    ],
    didYouKnow: 'Elvis Presley\'s "It\'s Now or Never" was based on the Italian song "O Sole Mio" and became one of his best-selling singles, reaching #1 in multiple countries in 1960.'
  },
  'new-year-retro-style': {
  id: 'retro-style',
  title: 'Retro Style',
  category: 'Retro Style',
  words: ['MALT', 'PHONE', 'SADDLE', 'VINTAGE', 'REMEMBER'],
  hints: [
    'Mr. Lindsay\'s favorite sip at the shop',
    '"Real" or "flip," the crew wants them back! 📱',
    'Josephine\'s classic two-tone footwear',
    'Style from years past, now trendy again',
    'What the crew does when sharing retro favorites'
  ],
  revealed: [
    { pos: 1, letter: 'A' },
    { pos: 2, letter: 'O' },
    { pos: 2, letter: 'D' },
    { pos: 2, letter: 'N' },
    { pos: 2, letter: 'M' }
  ],
  didYouKnow: 'Saddle shoes were invented in 1906 as "gym oxfords" for indoor sports. By the 1930s, they became everyday student wear, perfect for trips to the malt shop, those iconic 1940s-60s teen hangouts known for jukeboxes, spinning stools, and malted milkshakes!'
},'the-usual': {
    id: 'the-usual',
    title: 'Anticipation',
    category: 'Anticipation',
    words: ['HOPE', 'SAVOR', 'EXPECT', 'MOMENT', 'AWAITING'],
    hints: ['Optimistic feeling for the future', 'To enjoy something slowly and fully', 'To look forward to something', 'A point in time', 'Patiently staying for something to arrive'],
    revealed: [
      { pos: 0, letter: 'H' },
      { pos: 2, letter: 'V' },
      { pos: 3, letter: 'E' },
      { pos: 0, letter: 'M' },
      { pos: 4, letter: 'T' }
    ],
    didYouKnow: 'Anticipating something fun triggers your brain to release dopamine, creating "anticipatory joy." Studies show this waiting period can sometimes feel more pleasurable than the event itself. Your mind replays positive scenarios, turning the buildup into a bonus reward!'
  },
  'cinnamon-hour': {
    id: 'cinnamon-hour',
    title: 'Spice',
    category: 'Spice',
    words: ['BARK', 'SWEET', 'SAVORY', 'PANCAKE', 'CINNAMON'],
    hints: ['Outer layer of a tree', 'Sugary taste', 'Salty or spicy, not sweet', 'Griddle breakfast favorite', 'Popular winter spice from tropical tree bark'],
    revealed: [
      { pos: 0, letter: 'B' },
      { pos: 1, letter: 'W' },
      { pos: 2, letter: 'V' },
      { pos: 2, letter: 'N' },
      { pos: 3, letter: 'N' }
    ],
    didYouKnow: 'Cinnamon is known for boosting brain activity and its antioxidant properties. It enhances both sweet and savory dishes. Those rolled sticks? They\'re called quills!'
  },'tech-night': {
    id: 'tech-night',
    title: 'Home Screen',
    category: 'Home Screen',
    words: ['ICON', 'SHARE', 'ORANGE', 'DESKTOP', 'MERINGUE'],
    hints: [
      'A small image representing an app or program',
      'To give others access or distribute content',
      'A citrus fruit or its color',
      'The main screen of a computer where icons are displayed',
      'A fluffy topping made from whipped egg whites and sugar'
    ],
    revealed: [
      { pos: 0, letter: 'I' },
      { pos: 2, letter: 'A' },
      { pos: 0, letter: 'O' },
      { pos: 3, letter: 'K' },
      { pos: 4, letter: 'N' }
    ],
    didYouKnow: 'Using the Home Screen Letter Griddle app-like icon will make your day 99.99%* more fun! *Your mileage may vary.'
  },
  'winter-olympics': {
    id: 'winter-olympics',
    title: 'Winter Olympics',
    category: 'Winter Olympics',
    words: ['ICE', 'SNOW', 'MEDAL', 'RECORD', 'HISTORY'],
    hints: [
      'Frozen water used for skating and hockey',
      'White precipitation essential for skiing events',
      'Award given to top three finishers',
      'A best-ever achievement in a sport',
      'The story of past events over time'
    ],
    revealed: [
      { pos: 0, letter: 'I' },
      { pos: 1, letter: 'N' },
      { pos: 2, letter: 'D' },
      { pos: 3, letter: 'O' },
      { pos: 4, letter: 'O' }
    ],
    didYouKnow: 'The first Winter Olympics were held in 1924 in Chamonix, France, but were originally branded as an "International Winter Sports Week."  No Southern Hemisphere country has ever hosted the Winter Games.  Norway holds the record for the most total medals won in Winter Olympic history.'
  },
  'hoopla-pancakes-winter-olympics': {
  id: 'pep-rally',
  title: 'Pep Rally',
  category: 'Pep Rally',
  words: ['JAZZ', 'TAXES', 'HOOPLA', 'OLYMPIC', 'PASTRIES'],
  hints: [
    'Jukebox\'s familiar instrumental genre',
    'Tomorrow\'s pep rally topic!',
    'Tonight\'s trivia game on Taylor B.\'s screen',
    'Winter games to party with pancakes and pastries',
    'Cinnamon rolls and other sweet treats'
  ],
  revealed: [
    { pos: 2, letter: 'Z' },
    { pos: 2, letter: 'X' },
    { pos: 1, letter: 'O' },
    { pos: 3, letter: 'M' },
    { pos: 2, letter: 'S' }
  ],
  didYouKnow: 'The term "pep rally" dates back to at least 1915, with "pep" meaning vigor and energy, originating from "pepper" in the early 1900s.'
},
'orange-you-surprised': {
  id: 'oranges',
  title: 'Oranges',
  category: 'Oranges',
  words: ['PEEL', 'JUICE', 'CITRUS', 'VITAMIN', 'FRAGRANT'],
  hints: [
    'Remove the skin',
    'Squeeze for this liquid',
    'Orange, lemon, and lime family',
    'C is found in oranges',
    'Sweet-smelling aroma'
  ],
  revealed: [
    { pos: 2, letter: 'E' },
    { pos: 0, letter: 'J' },
    { pos: 0, letter: 'C' },
    { pos: 3, letter: 'A' },
    { pos: 4, letter: 'R' }
  ],
  didYouKnow: 'In ancient Greece, oranges were prized as food from the gods and were called "golden apples." They were also a prized fruit of the Chinese emperors. In one Chinese dialect, the word for "orange" means "gold."'
},
'new-new-new': {
  id: 'new-new-new',
  title: 'New, New, New',
  category: 'New, New, New',
  words: ['TECH', 'LETTER', 'YOGURT', 'GRANOLA', 'ESPRESSO'],
  hints: [
    'Taylor\'s check on the new games',
    'Griddle\'s first name',
    'Jennie\'s buy-one-get-one find',
    'Crunchy brunch topping',
    'Coffee-inspired game lane'
  ],
  revealed: [
    { pos: 0, letter: 'T' },
    { pos: 2, letter: 'T' },
    { pos: 2, letter: 'G' },
    { pos: 3, letter: 'N' },
    { pos: 4, letter: 'E' }
  ],
  didYouKnow: 'Stepping outside your comfort zone, even in small ways, builds emotional resilience, increases self-confidence, and encourages creativity. Novel experiences actually stimulate new neural connections, keeping the brain young and adaptive.'
},
'top-that': {
  id: 'casserole',
  title: 'Casserole',
  category: 'Casserole',
  words: ['DISH', 'SHARE', 'RECIPE', 'HOTDISH', 'COOKBOOK'],
  hints: [
    'A casserole is this type of food',
    'What the crew does with meals together',
    'Instructions for making the casserole',
    'Midwestern term for a warm casserole',
    'Where to find more delicious recipes'
  ],
  revealed: [
    { pos: 0, letter: 'D' },
    { pos: 2, letter: 'A' },
    { pos: 3, letter: 'I' },
    { pos: 3, letter: 'D' },
    { pos: 4, letter: 'B' }
  ],
  didYouKnow: 'The modern breakfast casserole is believed to have roots in a 19th-century German dish called Eiergeraeush, which literally translates to "egg noise." While casserole dishes are ancient, the "breakfast casserole" as we know it gained massive popularity in the 1950s due to the rise of convenience foods like canned soups and frozen hash browns.'
},
'food-for-thought': {
  id: 'top-ten',
  title: 'Top Ten',
  category: 'Top Ten',
  words: ['RUSH', 'VIBES', 'LEDGER', 'ANNUAL', 'PRESSURE'],
  hints: [
    'No need for this tonight',
    'Good ones all around!',
    'Well-worn book of Top Ten history',
    'Once-a-year tradition',
    'Mr. Lindsay says there\'s none of this'
  ],
  revealed: [
    { pos: 1, letter: 'U' },
    { pos: 1, letter: 'I' },
    { pos: 2, letter: 'D' },
    { pos: 2, letter: 'N' },
    { pos: 2, letter: 'E' }
  ],
  didYouKnow: '"Food for thought" refers to information, ideas, or insights that deserve serious contemplation or require time to "digest" mentally. It implies that ideas nourish the mind just as food nourishes the body, with roots in ancient philosophy and common usage since the 1800s.'
},
'stay-for-the-vibe': {
  id: 'stay-for-the-vibe',
  title: 'Stay for the Vibe',
  category: 'Stay for the Vibe',
  words: ['VIBE', 'CHEER', 'CHOOSE', 'CONNECT', 'ANNOUNCE'],
  hints: [
    'The feeling you choose to bring or how you get along found in the title',
    "The crew's enthusiastic response",
    'Pick your puzzle experience',
    'What a fresh puzzle sparks',
    'What Laurel does with the ledger entry'
  ],
  revealed: [
    { pos: 2, letter: 'B' },
    { pos: 1, letter: 'H' },
    { pos: 4, letter: 'S' },
    { pos: 3, letter: 'N' },
    { pos: 5, letter: 'N' }
  ],
  didYouKnow: 'Enjoyment is essential for well-being, lowering stress, heart rates, and boosting happiness. Otters hold hands while sleeping to stay together, smelling flowers improves mood, and buying experiences, such as trips and concerts, rather than objects brings lasting joy.'
},
'st-patricks-day-scavenger-hunt': {
  id: 'scavenger-hunt',
  title: 'Scavenger Hunt',
  category: 'Scavenger Hunt',
  words: ['STAR', 'GREEN', 'TEAPOT', 'MESSAGE', 'SNEAKERS'],
  hints: [
    'The first item on the scavenger hunt list ⭐️',
    'The color of Isaac\'s cardigan vest and a treat to share 🟢',
    'Item #2 on the hunt list 🫖',
    'A text, a note, or a greeting from anyone 🗒️',
    'Sarah reminds everyone to lace these up!'
  ],
  revealed: [
    { pos: 1, letter: 'T' },
    { pos: 2, letter: 'E' },
    { pos: 3, letter: 'P' },
    { pos: 3, letter: 'S' },
    { pos: 4, letter: 'K' }
  ],
  didYouKnow: 'Scavenger hunts, which originated as party games in the 1930s, are popular team-building activities that enhance problem-solving and collaboration. The largest, hosted in Provo, Utah in 2014, featured 2,079 participants, while the term itself is inspired by animals like raccoons. Modern hunts often use photo and video challenges over physical collecting.'
},
'a-scrapbook': {
  id: 'scrapbook',
  title: 'Scrapbook',
  category: 'Scrapbook',
  words: ['PAGE', 'ALBUM', 'MEMORY', 'JOURNAL', 'MEMENTOS'],
  hints: [
    'Where a scrapbook memory lives',
    'A collection of photos and keepsakes',
    'Isaac\'s green sweater selfie is one of these',
    'Laurel\'s coffee-splattered record from last year',
    'Scavenger hunt items worth commemorating'
  ],
  revealed: [
    { pos: 1, letter: 'A' },
    { pos: 2, letter: 'B' },
    { pos: 2, letter: 'M' },
    { pos: 3, letter: 'R' },
    { pos: 3, letter: 'E' }
  ],
  didYouKnow: 'Early scrapbooks, known as commonplace books, were used to compile recipes, quotes, and letters. Engaging in this creative hobby can reduce anxiety, improve focus, and strengthen neural networks.'
},
'top-ten-toast': {
  id: 'toast',
  title: 'Toast',
  category: 'Toast',
  words: ['LIFT', 'CLINK', 'CHEERS', 'RAISING', 'ADVENTURE'],
  hints: [
    'What Laurel does with her coffee cup',
    'The sound of mugs coming together',
    'Sarah\'s enthusiastic send-off',
    'What the crew does with their mugs as if choreographed',
    'Puzzles yet to be solved and experiences yet to be had'
  ],
  revealed: [
    { pos: 1, letter: 'I' },
    { pos: 2, letter: 'I' },
    { pos: 2, letter: 'E' },
    { pos: 3, letter: 'S' },
    { pos: 4, letter: 'N' }
  ],
  didYouKnow: 'In the 17th century, people literally dropped spiced, burnt bread into wine to make it taste better. Over time, the name stuck to the drink itself.'
},
'the-cafe-has-an-almanac': {
  id: 'cafe-almanac',
  title: 'Cafe History',
  category: 'Cafe History',
  words: ['FLAT', 'PARIS', 'DRAGON', 'ALMANAC', 'MUSHROOM'],
  hints: [
    'Josie\'s go-to school shoe, ballet style',
    'City that captivated the cafe during the 2024 Summer Olympics',
    'Josie drew cute pictures of these instead of reading romantasy',
    'The leather-bound tome Josie pulled off the cafe shelf',
    'The coffee trend that filled everyone\'s to-go cup in 2024'
  ],
  revealed: [
    { pos: 1, letter: 'L' },
    { pos: 1, letter: 'A' },
    { pos: 3, letter: 'G' },
    { pos: 3, letter: 'A' },
    { pos: 4, letter: 'R' }
  ],
  didYouKnow: 'Mushrooms have a history in traditional medicine, however, direct, extensive research on the combination with coffee is limited, with some experts attributing benefits to simply lower caffeine intake.'
},
'egg-spresso-lane': {
  id: 'easter',
  title: 'Easter',
  category: 'Easter',
  words: ['EGGS', 'TOAST', 'BONNET', 'MACHINE', 'ESPRESSO'],
  hints: [
    'Chocolate cups for the Egg-spresso surprise',
    'Laurel\'s Easter punchline and a menu idea',
    'Sarah\'s beautiful Easter headwear',
    'Taylor noticed there were a lot of this item',
    'The special treat brewing in the cafe'
  ],
  revealed: [
    { pos: 1, letter: 'G' },
    { pos: 2, letter: 'A' },
    { pos: 3, letter: 'N' },
    { pos: 4, letter: 'I' },
    { pos: 3, letter: 'R' }
  ],
  didYouKnow: 'Easter bonnets originated from a European tradition of wearing new clothes on Easter Sunday to symbolize spiritual renewal and the arrival of spring. Additionally, hot cross buns are traditionally eaten on Good Friday.'
},
'2015-falls-out': {
  id: '2015',
  title: '2015',
  category: '2015',
  words: ['BREW', 'PARIS', 'CRAYON', 'CLIMATE', 'AGREEMENT'],
  hints: [
    'Cold version of this became the order du jour in 2015',
    'City that gave its name to the 2015 landmark climate accord',
    'Josie\'s 48-pack gift to Sarah',
    'What 196 nations agreed to protect in 2015',
    'What those 196 nations signed in Paris'
  ],
  revealed: [
    { pos: 1, letter: 'R' },
    { pos: 1, letter: 'A' },
    { pos: 2, letter: 'A' },
    { pos: 3, letter: 'M' },
    { pos: 4, letter: 'E' }
  ],
  didYouKnow: 'Cold brew coffee is made by steeping grounds in cold water for 12–24 hours, resulting in a less acidic, sweeter, and more caffeinated drink than hot coffee.'
},
'unicorns-and-pokemon': {
  id: '2016',
  title: '2016',
  category: '2016',
  words: ['BOOK', 'LATTE', 'RECORD', 'UNICORN', 'STRANGER'],
  hints: [
    'Sarah\'s adult coloring version was rainbow-hued',
    'The unicorn version of this cafe drink was very Instagrammable',
    'That summer was the hottest one of this',
    'The pastel, glittery trend that inspired everything from food to hair bows',
    'The Things show that had Taylor\'s attention that summer'
  ],
  revealed: [
    { pos: 1, letter: 'O' },
    { pos: 2, letter: 'T' },
    { pos: 3, letter: 'O' },
    { pos: 3, letter: 'C' },
    { pos: 4, letter: 'N' }
  ],
  didYouKnow: 'In 2016, unicorn food emerged as a dominant, highly Instagrammable trend featuring pastel-hued, rainbow-colored, and glitter-topped items.'
},
'2017s-so-bright': {
  id: '2017',
  title: '2017',
  category: '2017',
  words: ['SPIN', 'TOAST', 'FIDGET', 'AVOCADO', 'EDUCATED'],
  hints: [
    'What fidget spinners do',
    'Avocado version became a 2017 cultural flashpoint',
    'Students were told to put these spinners away in school',
    'The brunch trend that dominated 2017',
    'Tara Westover\'s memoir Sarah recommended'
  ],
  revealed: [
    { pos: 1, letter: 'P' },
    { pos: 2, letter: 'A' },
    { pos: 3, letter: 'G' },
    { pos: 3, letter: 'C' },
    { pos: 4, letter: 'A' }
  ],
  didYouKnow: 'Avocado toast was an Instagram-fueled brunch trend that became a cultural flashpoint. It was controversially cited by Australian millionaire Tim Gurner in May 2017 as a reason millennials couldn\'t afford homes.'
},
'alexa-says': {
  id: '2018',
  title: '2018',
  category: '2018',
  words: ['ECHO', 'BAGEL', 'UNPLUG', 'VOLCANO', 'FORTNITE'],
  hints: [
    'Amazon\'s smart speaker that became a household name in 2018',
    'This bread was on the rise — pardon the pun',
    'What Alexa suggested Josie do with her devices',
    'The Kilauea eruption in Hawaii canceled the Lindsays\' beach vacation',
    'One of Josie\'s three choices for 2018 entertainment'
  ],
  revealed: [
    { pos: 1, letter: 'C' },
    { pos: 2, letter: 'G' },
    { pos: 3, letter: 'L' },
    { pos: 3, letter: 'C' },
    { pos: 4, letter: 'N' }
  ],
  didYouKnow: 'In 2018, major dictionaries added hundreds of new words reflecting technology, social trends, and food culture. Key additions included mansplain, glamping, dumpster fire, haptics, and bingeable.'
},
'2019-emoji-style': {
  id: '2019',
  title: '2019',
  category: '2019',
  words: ['SLOTH', 'SKUNK', 'WAFFLE', 'SERVICE', 'FLAMINGO'],
  hints: [
    'Josephine\'s 🦥 reaction to the new emoji drop',
    'Taylor\'s too-soon emoji with a story behind it 🦨',
    'Laurel\'s breakfast emoji that met its match 🧇',
    'One of the dog emojis that made Jennie say "I can\'t" 🐕‍🦺',
    'The pink emoji Josie can\'t wait to draw 🦩'
  ],
  revealed: [
    { pos: 1, letter: 'L' },
    { pos: 2, letter: 'U' },
    { pos: 3, letter: 'F' },
    { pos: 3, letter: 'V' },
    { pos: 4, letter: 'I' }
  ],
  didYouKnow: 'A waffle emoji was added in 2019, prompting debates on whether it was "too late" for breakfast. 🧇 The 2019 release also included a sloth and a flamingo, leading to jokes about setting up a digital zoo.'
},
'letter-griddle-zooms': {
  id: '2020',
  title: '2020',
  category: '2020',
  words: ['ZOOM', 'SPACE', 'BANANA', 'DALGONA', 'COOKBOOK'],
  hints: [
    'The platform that gave the crew trivia nights during lockdown',
    'SpaceX Crew Dragon and three Mars missions launched from here',
    'The comfort food bread everyone was baking at home',
    'The whipped instant coffee trend of 2020',
    'Ina Garten\'s Modern Comfort Food was Sarah\'s go-to this'
  ],
  revealed: [
    { pos: 1, letter: 'O' },
    { pos: 2, letter: 'A' },
    { pos: 3, letter: 'A' },
    { pos: 3, letter: 'G' },
    { pos: 4, letter: 'B' }
  ],
  didYouKnow: 'Ina Garten developed Modern Comfort Food to provide stress-reducing recipes timed for the 2020 election, intending to offer familiar, soul-satisfying dishes like Chicken Pot Pie Soup. She has never eaten boxed macaroni and cheese, believing it is just as fast to make from scratch.'
},
'2021-we-were-back': {
  id: '2021',
  title: '2021',
  category: '2021',
  words: ['MENU', 'LASSO', 'OUTAGE', 'PANCAKE', 'TOGETHER'],
  hints: [
    'The QR code version of this got a 2021 upgrade',
    'The Ted _____ viewing party brought the crew back together',
    'This took down Facebook, Instagram, and WhatsApp for six hours',
    'Cafe favorite that Isaac is enjoying in the cafe dining room 🐾',
    'The feeling of the crew\'s first Sunday back at the cafe'
  ],
  revealed: [
    { pos: 1, letter: 'E' },
    { pos: 2, letter: 'S' },
    { pos: 3, letter: 'A' },
    { pos: 3, letter: 'C' },
    { pos: 4, letter: 'T' }
  ],
  didYouKnow: '2021 was the year of al fresco dining. People wanted to be outside together again and cafe patios became the most coveted seats in town.'
},
'picnic-with-the-boss': {
  id: 'picnic',
  title: 'Picnic',
  category: 'Picnic',
  words: ['TRAY', 'MUSIC', 'RELISH', 'CLOSETS', 'OUTDOORS'],
  hints: [
    'Leigha\'s feast of olives and pickles arrived on this',
    'Born in the USA blasted from Leigha\'s car stereo',
    'The condiment tray the Boss is fond of',
    'Leigha\'s specialty with three of them redesigned that morning',
    'Where the picnic pavilion, grills, and badminton net were waiting'
  ],
  revealed: [
    { pos: 1, letter: 'R' },
    { pos: 2, letter: 'S' },
    { pos: 3, letter: 'I' },
    { pos: 3, letter: 'S' },
    { pos: 4, letter: 'O' }
  ],
  didYouKnow: 'Outdoor feasting was popular in ancient Greece, Rome, and even featured in tales of Robin Hood dining under the trees. In the early 19th century, a fashionable group in London formed a "Picnic Society," where members gathered regularly to share refreshments and entertainment.'
},
'froth-on-the-fourth': {
  id: 'bicentennial',
  title: '1976 Bicentennial',
  category: '1976 Bicentennial',
  words: ['FREE', 'UNITE', 'NATION', 'HUNDRED', 'OFFICIAL'],
  hints: [
    'What the Declaration of Independence proclaimed',
    'What the Bicentennial brought the country together to do',
    'The country celebrating 200 years in 1976',
    'Two of these years passed between 1776 and 1976',
    'The word on Gigi\'s Independence Froth recipe header'
  ],
  revealed: [
    { pos: 1, letter: 'R' },
    { pos: 2, letter: 'I' },
    { pos: 3, letter: 'I' },
    { pos: 3, letter: 'D' },
    { pos: 4, letter: 'C' }
  ],
  didYouKnow: 'The 1976 United States Bicentennial on the Fourth of July was a massive, nationwide celebration marking the 200th anniversary of the Declaration of Independence. It was a golden era of red, white, and blue nostalgia, featuring Tall Ships, time capsules, and blockbuster historical spectacles.'
},
'blending-the-froth': {
  id: 'froth',
  title: 'Froth',
  category: 'Froth',
  words: ['PINK', 'JUICE', 'FRUITY', 'VANILLA', 'SMOOTHIE'],
  hints: [
    'The patriotic shade the Independence Froth blends to',
    'Orange and fresh lemon versions go into the blender',
    'The flavor profile of frozen cherries and red grapes',
    'Extract added in Step 1 with milk and honey',
    'What the Independence Froth becomes after blending with ice'
  ],
  revealed: [
    { pos: 1, letter: 'I' },
    { pos: 2, letter: 'I' },
    { pos: 3, letter: 'I' },
    { pos: 3, letter: 'I' },
    { pos: 4, letter: 'T' }
  ],
  didYouKnow: 'Refreshing summer smoothies are the ultimate seasonal treat to beat the heat, but they are also packed with surprising science and history. They actually originated in the 1930s as "health milkshakes," and their velvety texture became a global phenomenon with the invention of the Waring Blender in 1937.'
},
'so-good': {
  id: 'so-good',
  title: 'So Good!',
  category: 'So Good!',
  words: ['NAME', 'TREAT', 'SUNDAE', 'TOPPING', 'SANDWICH'],
  hints: [
    'What the crew spent the whole vignette trying to agree on',
    'Taylor called them Trivia these',
    'The dish style of the So-Good dessert',
    'What made the "Top Thats" name a contender',
    'The ice cream version that started it all in 1900'
  ],
  revealed: [
    { pos: 1, letter: 'A' },
    { pos: 2, letter: 'E' },
    { pos: 3, letter: 'D' },
    { pos: 3, letter: 'P' },
    { pos: 4, letter: 'W' }
  ],
  didYouKnow: 'The modern ice cream sandwich was popularized in the early 1900s as a "one-penny" treat in New York City.'
},
'name-that-90s-july-song': {
  id: '1990-hit',
  title: 'Name that 1990 Hit',
  category: 'Name that 1990 Hit',
  words: ['SONG', 'VOICE', 'DEEJAY', 'REFRESH', 'NINETIES'],
  hints: [
    'What the trivia crowd was challenged to name',
    'Mr. Lindsay used his Isaac _____',
    'Josephine\'s role for music trivia night',
    'What Laurel did to the coffee bar before the first song',
    'The decade this anthem of empowerment belongs to'
  ],
  revealed: [
    { pos: 1, letter: 'O' },
    { pos: 2, letter: 'I' },
    { pos: 3, letter: 'J' },
    { pos: 3, letter: 'R' },
    { pos: 2, letter: 'N' }
  ],
  didYouKnow: 'Even though it only spent one week at number one, "Hold On" stayed on the charts so long that Billboard named it the #1 Single of the Year for 1990.'
},
'party-like-its-1999': {
  id: '1999',
  title: '1999',
  category: '1999',
  words: ['HITS', 'PARTY', 'DREAMS', 'JUMPING', 'SYLLABLE'],
  hints: [
    'What Taylor promised the crowd; another nineties these',
    'What Mr. Lindsay wanted to do like it was 1999',
    'Never give up on _____; a theme of the mystery song',
    'What Laurel was doing in front of the conga line',
    'The unit Sarah used to challenge the crowd; 20 of these'
  ],
  revealed: [
    { pos: 1, letter: 'I' },
    { pos: 2, letter: 'R' },
    { pos: 3, letter: 'A' },
    { pos: 3, letter: 'P' },
    { pos: 4, letter: 'A' }
  ],
  didYouKnow: '"You Only Get What You Give" peaked just inside the Top 40 in the US.  It ruled international charts and radio playlists throughout the summer of 1999, becoming one of the ultimate "don\'t give up" anthems of the decade.'
},
'unwritten-to-writing': {
  id: 'july-2006',
  title: 'July 2006',
  category: 'July 2006',
  words: ['HAND', 'HILLS', 'SILENT', 'WRITTEN', 'REQUESTS'],
  hints: [
    'Josephine\'s clue; the pen is in this',
    'The TV show that blasted this anthem every week as its theme',
    'How the trivia crowd fell when Sarah called five syllables',
    'The word in the song title that became the anthem\'s identity',
    'What Josephine was taking and Sarah was making that night'
  ],
  revealed: [
    { pos: 1, letter: 'A' },
    { pos: 2, letter: 'L' },
    { pos: 3, letter: 'E' },
    { pos: 3, letter: 'T' },
    { pos: 4, letter: 'E' }
  ],
  didYouKnow: 'Blasting through the TV every week as the theme for The Hills, "Unwritten" transformed into a meteoric slow-burner, eventually spending 42 weeks on the Billboard Hot 100 and becoming the most-played song on American radio for the year 2006.'
},
'enjoy-the-day-before-sunday': {
  id: 'saturday',
  title: 'Enjoy the Day Before Sunday',
  category: 'Enjoy the Day Before Sunday',
  words: ['ROLL', 'RELAX', 'INVENT', 'PERFECT', 'SATURDAY'],
  hints: [
    'What the crew will do into the cafe and what Laurel is on',
    'What Saturdays at Letter Griddle are designed for',
    'What Taylor announced Relaxation Saturday had been',
    'Mrs. Lindsay\'s one word response to the new plan',
    'The day before Sunday and the new Letter Griddle gathering day'
  ],
  revealed: [
    { pos: 1, letter: 'O' },
    { pos: 2, letter: 'L' },
    { pos: 3, letter: 'E' },
    { pos: 3, letter: 'F' },
    { pos: 4, letter: 'R' }
  ],
  didYouKnow: 'Saturday gets its name from Saturn, the Roman god of agriculture, wealth, and time. In Nordic languages like Swedish (lördag), the name stems from an old Norse word for bath, as Vikings traditionally washed up on Saturdays. In Sweden, Saturday (lördagsgodis) is traditionally the only day children are allowed to eat candy.'
},
'smile-youre-on': {
  id: 'instagram',
  title: 'Letter Griddle Insta',
  category: 'Letter Griddle Insta',
  words: ['LIKE', 'SHARE', 'FOLLOW', 'ACCOUNT', 'ENGAGING'],
  hints: [
    'What Josie wondered Sarah did on Letter Griddle\'s posts',
    'What Jennie wondered Sarah did with the colorful posts',
    'What Josephine wondered Sarah did with the account',
    'The Letter Griddle Instagram page Laurel pulled up on her phone',
    'What Josephine wondered — and what the posts are designed to be'
  ],
  revealed: [
    { pos: 1, letter: 'I' },
    { pos: 2, letter: 'A' },
    { pos: 3, letter: 'L' },
    { pos: 3, letter: 'O' },
    { pos: 4, letter: 'G' }
  ],
  didYouKnow: 'Originally called "Codename," the name Instagram comes from a mix of "instant camera" and "telegram." The platform now exceeds 2 billion monthly active users worldwide.'
},
'cicadas-black-bears-and-a-motorhome': {
  id: 'smoky-mountains',
  title: 'Great Smoky Mountains National Park',
  category: 'Great Smoky Mountains National Park',
  words: ['BEAR', 'PATCH', 'TRAVEL', 'CICADAS', 'HOMEMADE'],
  hints: [
    'The black ones caused traffic jams on the mountain roads',
    'The blackberry one was where the bears were spotted',
    'The Lindsays\' _______ mugs went back in the motorhome',
    'The nightly chorus that left the Lindsays\' ears ringing',
    'Sarah\'s mac and cheese is always this, never boxed'
  ],
  revealed: [
    { pos: 1, letter: 'E' },
    { pos: 2, letter: 'T' },
    { pos: 3, letter: 'V' },
    { pos: 3, letter: 'A' },
    { pos: 4, letter: 'M' }
  ],
  didYouKnow: 'The Great Smoky Mountains National Park is the "Salamander Capital of the World," housing 30 different species across five distinct families. It holds more salamander diversity than almost anywhere else on Earth. Their total weight in the park exceeds the weight of all mammals and birds combined.'
},
'hamburgers-watermelon-and-zion-national-park': {
  id: 'zion-national-park',
  title: 'Zion National Park',
  category: 'Zion National Park',
  words: ['PARK', 'ISAAC', 'CANYON', 'NARROWS', 'MONOLITH'],
  hints: [
    'Zion National ____ is the Lindsays\' next motorhome destination',
    'The CEO of valet parking at Letter Griddle, paws at 10 and 2',
    'The shuttle wildlife video Taylor planned to look for on Instagram',
    'The wading action shot Sarah was watching for on the Lindsays\' grid',
    'The golden hour sunset photo Josie requested for the \'gram'
  ],
  revealed: [
    { pos: 1, letter: 'A' },
    { pos: 2, letter: 'A' },
    { pos: 3, letter: 'Y' },
    { pos: 3, letter: 'R' },
    { pos: 4, letter: 'L' }
  ],
  didYouKnow: 'Any vehicle over 11 feet 4 inches tall or 7 feet 10 inches wide, which includes almost every standard motorhome, cannot physically fit in the historic 1.1-mile Zion-Mount Carmel Tunnel while staying in its own lane. To address this safety and traffic issue, the National Park Service banned all oversized vehicles from this section of the highway as of June 2026. The historic practice where rangers physically stopped oncoming traffic at both ends so a motorhome could drive down the double-yellow center line of the pitch-black tunnel has been permanently discontinued.'
},
'a-blue-by-any-other-name': {
  id: 'blue',
  title: 'Blue',
  category: 'Blue',
  words: ['TEAL', 'LEASH', 'CORDON', 'CHICKEN', 'RECIPES'],
  hints: [
    'Sarah\'s alternative shade suggestion for Cordon Bleu',
    'Isaac\'s blue treasure he dragged back to Jennie',
    'The French word in the dish name meaning blue ribbon',
    'The star ingredient of Laurel\'s cozy fall order',
    'What Laurel is ready to pull out for the fall season'
  ],
  revealed: [
    { pos: 1, letter: 'E' },
    { pos: 2, letter: 'A' },
    { pos: 3, letter: 'D' },
    { pos: 3, letter: 'C' },
    { pos: 4, letter: 'P' }
  ],
  didYouKnow: 'Chicken Cordon Bleu gets its name from a French term meaning "blue ribbon," which originally referred to an elite 16th-century order of knights who wore distinctive blue sashes.'
},
'zion-national-park-vacation-slides': {
  id: 'zion-slides',
  title: 'Zion National Park Vacation Slides',
  category: 'Zion National Park Vacation Slides',
  words: ['GOOD', 'GUIDE', 'TUNNEL', 'WEATHER', 'ROCKFALL'],
  hints: [
    'The Lindsays\' attitude about their grand time at Zion',
    'The vigilant one who turned out to be a craft ice cream maker',
    'The Zion-Mount Carmel one that RVs can no longer enter as of June',
    'What the guide monitored carefully to keep the crew safe',
    'The debris cleanup that rerouted the shuttle to The Grotto'
  ],
  revealed: [
    { pos: 1, letter: 'O' },
    { pos: 2, letter: 'I' },
    { pos: 3, letter: 'N' },
    { pos: 3, letter: 'T' },
    { pos: 4, letter: 'F' }
  ],
  didYouKnow: 'Those massive, 2,000-foot crimson and white vertical cliffs that everyone stares at? Millions of years ago, Zion wasn\'t a mountain canyon. It was a massive, sweeping desert landscape with the largest sand dunes on the planet. Over eons, those ancient sand dunes compressed and cemented together into the solid Navajo sandstone visible today.'
},
'autumn-rustles': {
  id: 'autumn',
  title: 'Autumn',
  category: 'Autumn',
  words: ['FALL', 'SPICE', 'RUSTLE', 'JOURNEY', 'GRIDDLES'],
  hints: [
    'The season Laurel is decorating the chalkboard for',
    'The pumpkin variety going into new coffee recipes',
    'The sound of autumn leaves and the cafe\'s seasonal heading',
    'What Laurel calls this fall season\'s creative adventure',
    'The tangerine-toned cafe cat who concurs through purrs'
  ],
  revealed: [
    { pos: 1, letter: 'A' },
    { pos: 2, letter: 'I' },
    { pos: 3, letter: 'T' },
    { pos: 3, letter: 'R' },
    { pos: 4, letter: 'D' }
  ],
  didYouKnow: 'The changing colors of autumn trigger emotional warmth and nostalgia, which help spark new, reflective ideas and creative problem-solving.'
},
'cafe-adventures-in-mexico': {
  id: 'adventures-in-mexico',
  title: 'Adventures in Mexico',
  category: 'Adventures in Mexico',
  words: ['CREW', 'AMIGO', 'MEXICO', 'CHURROS', 'SOMBRERO'],
  hints: [
    'The Letter Griddle trivia group; Taylor\'s muchachos',
    'What Laurel calls her friends at trivia night',
    'The beautiful country inspiring tonight\'s trivia',
    'The fried treat at Josephine\'s station',
    'The miniature straw hat Isaac wore so handsomely'
  ],
  revealed: [
    { pos: 1, letter: 'R' },
    { pos: 2, letter: 'I' },
    { pos: 3, letter: 'I' },
    { pos: 3, letter: 'R' },
    { pos: 4, letter: 'R' }
  ],
  didYouKnow: 'Mexico City is built on top of the drained Aztec lake bed of Tenochtitlán and sinks up to 50 centimeters, nearly 20 inches, every year.'
},
'ive-got-this': {
  id: 'paycheck',
  title: 'Your Paycheck is Powerful',
  category: 'Your Paycheck is Powerful',
  words: ['FLOW', 'CHECK', 'PERUSE', 'BENEFIT', 'NOTEBOOK'],
  hints: [
    'The energetic streaming abundance Laurel describes',
    'The pay stub Laurel celebrates every payday',
    'What Laurel does with her pay stub; her payday pracitce',
    'What deductions help provide for others',
    'Where Josephine draws her flowing landscape doodle'
  ],
  revealed: [
    { pos: 1, letter: 'L' },
    { pos: 2, letter: 'E' },
    { pos: 3, letter: 'U' },
    { pos: 3, letter: 'E' },
    { pos: 4, letter: 'B' }
  ],
  didYouKnow: 'Over 3.5 billion paychecks are issued to about 156 million workers across the United States every single year.'
},
'cafe-adventures-in-canada': {
  id: 'adventures-in-canada',
  title: 'Adventures in Canada',
  category: 'Adventures in Canada',
  words: ['GOLD', 'MAPLE', 'HOCKEY', 'BANDANA', 'CANADIAN'],
  hints: [
    'Canada\'s most Olympic medals in this sport are this color',
    'The syrup, the leaf, the butter tarts are all this flavor',
    'Invented in Canada in the 1870s',
    'Isaac\'s little maple leaf accessory around his collar',
    'Celine, Drake, and The Weeknd are all this nationality'
  ],
  revealed: [
    { pos: 1, letter: 'O' },
    { pos: 2, letter: 'P' },
    { pos: 3, letter: 'K' },
    { pos: 3, letter: 'D' },
    { pos: 4, letter: 'D' }
  ],
  didYouKnow: 'Ice hockey was invented in Canada in the 1870s! The first organized indoor game was played in Montreal in 1875. Canada has won the most Olympic gold medals in hockey.'
},
'cinnamon-festival-in-griddle-falls': {
  id: 'cinnamon-festival',
  title: 'Cinnamon Festival',
  category: 'Cinnamon',
  words: ['BAKE', 'SPICE', 'AROMA', 'BAKERY', 'PANCAKES'],
  hints: [
    'What you do with cinnamon rolls in the oven',
    'Cinnamon\'s ancient and valuable role in cooking',
    'What tempted Mr. Lindsay from the decorative box',
    'Where the Lindsays stopped for cinnamon rolls',
    'Laurel\'s cinnamon specialty at the festival booth'
  ],
  revealed: [
    { pos: 1, letter: 'A' },
    { pos: 2, letter: 'I' },
    { pos: 2, letter: 'O' },
    { pos: 3, letter: 'E' },
    { pos: 4, letter: 'A' }
  ],
  didYouKnow: 'In first-century Rome, Pliny the Elder noted that 350 grams of cinnamon cost about fifteen times the value of silver by weight. Written records of cinnamon in China date back to 2800 B.C., making it one of the oldest known spices in human history.'
},
'coffee-trivia-night': {
  id: 'coffee-trivia-night',
  title: 'Coffee Trivia Night',
  category: 'Coffee Trivia Night',
  words: ['CAKE', 'MUSIC', 'JUKEBOX', 'AMBIENT', 'ACOUSTIC'],
  hints: [
    'Josephine said this coffee treat was baking in the kitchen',
    'Josie\'s playlist filled the cafe with cozy this',
    'The cafe\'s classic machine for playing favorite tunes',
    'The kind of instrumentals that infused the cafe',
    'The style of playlist Josie found for coffee night'
  ],
  revealed: [
    { pos: 1, letter: 'A' },
    { pos: 2, letter: 'S' },
    { pos: 3, letter: 'E' },
    { pos: 3, letter: 'I' },
    { pos: 4, letter: 'S' }
  ],
  didYouKnow: 'Traditional American coffee cake is a sweet, spiced pastry or crumb cake named because it is meant to be eaten alongside a cup of coffee, not because it contains brewed coffee in the batter.'
},
'kitchen-inspiration': {
  id: 'favorite-pancakes-kitchen',
  title: 'Favorite Pancakes',
  category: 'Favorite Pancakes',
  words: ['MILK', 'SUGAR', 'GALLEY', 'KITCHEN', 'CANISTER'],
  hints: [
    'The 1 cup ingredient with an asterisk for thinner pancakes',
    '1 tablespoon needed',
    'The narrow kind of kitchen where Sarah is standing',
    'The room where inspiration strikes in the title',
    'Where Sarah scans for flour and other dry ingredients'
  ],
  revealed: [
    { pos: 1, letter: 'I' },
    { pos: 2, letter: 'G' },
    { pos: 3, letter: 'L' },
    { pos: 3, letter: 'C' },
    { pos: 5, letter: 'T' }
  ],
  didYouKnow: 'In the 1800s some American cooks stirred fresh snow into batter, believing it would make pancakes lighter.'
},
'room-for-new-friends-and-cinnamon-rolls': {
  id: 'cinnamon-rolls',
  title: 'Cinnamon Rolls',
  category: 'Cinnamon Rolls',
  words: ['SALE', 'BOOTH', 'THANKS', 'SUCCESS', 'CINNAMON'],
  hints: [
    'What the bake was, and why everything sold out',
    'Where the crew set up their treats at the bake sale',
    'What everyone says to Laurel with each roll',
    'How Josephine describes the bake sale',
    'The spice in the swirl of the rolls Laurel plated'
  ],
  revealed: [
    { pos: 1, letter: 'A' },
    { pos: 2, letter: 'O' },
    { pos: 3, letter: 'N' },
    { pos: 4, letter: 'E' },
    { pos: 5, letter: 'M' }
  ],
  didYouKnow: 'The spiral shape of cinnamon rolls spreads the cinnamon and sugar filling evenly through every single bite.'
},
'how-much': {
  id: 'how-much',
  title: 'How Much?',
  category: 'How Much?',
  words: ['ONE', 'FOUR', 'DOZEN', 'CREATE', 'PICTURE'],
  hints: [
    'The number of mornings that can lead to new experiences',
    'How many dozen cinnamon rolls Mrs. Peru ordered',
    'The unit for the cinnamon roll order, twelve to a set',
    'What Josie does with her colors and paper',
    'What Josie wants to draw for her art teacher'
  ],
  revealed: [
    { pos: 1, letter: 'N' },
    { pos: 2, letter: 'U' },
    { pos: 3, letter: 'E' },
    { pos: 4, letter: 'T' },
    { pos: 5, letter: 'R' }
  ],
  didYouKnow: 'When you do something kind for someone else, it can activate the brain\'s reward centers, much like receiving a reward does.'
},
'legends-of-the-cafe': {
  id: 'legends-of-the-cafe',
  title: 'Letter Griddle Cafe Game',
  category: 'Game Time',
  words: ['WORD', 'MUSIC', 'NEWBIE', 'PANGRAM', 'LEGENDS'],
  hints: [
    'What you build from seven letters',
    'Courtesy of Jukebox',
    'The first track on the way up',
    'Uses all seven letters at least once',
    'What Laurel and Josephine are earning status as',
  ],
  revealed: [
    { pos: 1, letter: 'O' },
    { pos: 3, letter: 'I' },
    { pos: 4, letter: 'I' },
    { pos: 1, letter: 'A' },
    { pos: 3, letter: 'E' },
  ],
  didYouKnow: 'Playing a word game daily offers consistent mental stimulation, can help build vocabulary, and many players find it a relaxing daily habit. Fresh, bite-sized puzzles make it easy to build a routine. 🔥',
},
};

// Mobile touch optimization styles - reusable objects
const touchOptimizationContainer = {
  touchAction: 'manipulation',
  overscrollBehavior: 'none',
  WebkitOverflowScrolling: 'touch'
};

const touchOptimizationInteractive = {
  touchAction: 'manipulation',
  userSelect: 'none',
  WebkitUserSelect: 'none',
  WebkitTapHighlightColor: 'transparent'
};

// Generate letters for a puzzle (excluding revealed letters)
function generateLetterPool(words, revealed) {
  const allLetters = words.join('').split('');
  
  // Remove revealed letters from the pool
  revealed.forEach((rev, wordIndex) => {
    if (rev) {
      const letterToRemove = rev.letter;
      const idx = allLetters.indexOf(letterToRemove);
      if (idx !== -1) {
        allLetters.splice(idx, 1);
      }
    }
  });
  
  // Shuffle the letters
  for (let i = allLetters.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [allLetters[i], allLetters[j]] = [allLetters[j], allLetters[i]];
  }
  return allLetters;
}

// Puzzle Component
function LetterGriddlePuzzle({ puzzle, storyTitle }) {
  const [letterPool, setLetterPool] = useState([]);
  const [guesses, setGuesses] = useState(puzzle.words.map(() => []));
  const [selectedLetter, setSelectedLetter] = useState(null);
  const [completed, setCompleted] = useState(puzzle.words.map(() => false));
  const [revealedHints, setRevealedHints] = useState(puzzle.words.map(() => false));
  const [activeWordIndex, setActiveWordIndex] = useState(0);
const [shareStatus, setShareStatus] = useState(null);
  useEffect(() => {
    setLetterPool(generateLetterPool(puzzle.words, puzzle.revealed));
    const initialGuesses = puzzle.words.map((word, wordIndex) => {
      const guess = Array(word.length).fill(null);
      const revealed = puzzle.revealed[wordIndex];
      if (revealed) {
        guess[revealed.pos] = { letter: revealed.letter, revealed: true };
      }
      return guess;
    });
    setGuesses(initialGuesses);
    setCompleted(puzzle.words.map(() => false));
  }, [puzzle]);

  // Keyboard handler
  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = e.key.toUpperCase();
      
      if (/^[A-Z]$/.test(key)) {
        const poolIndex = letterPool.findIndex(letter => letter === key);
        if (poolIndex !== -1) {
          const wordGuess = guesses[activeWordIndex];
          if (!wordGuess || completed[activeWordIndex]) return;
          
          const emptySlotIndex = wordGuess.findIndex(g => g === null);
          if (emptySlotIndex !== -1) {
            placeLetterInSlot(activeWordIndex, emptySlotIndex, key, poolIndex);
          }
        }
      }
      
      if (e.key === 'Backspace') {
        const wordGuess = guesses[activeWordIndex];
        if (!wordGuess || completed[activeWordIndex]) return;
        
        for (let i = wordGuess.length - 1; i >= 0; i--) {
          if (wordGuess[i] && !wordGuess[i].revealed) {
            removeLetterFromSlot(activeWordIndex, i);
            break;
          }
        }
      }
      
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        setActiveWordIndex(prev => {
          let next = (prev + 1) % puzzle.words.length;
          while (completed[next] && next !== prev) {
            next = (next + 1) % puzzle.words.length;
          }
          return next;
        });
      }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        setActiveWordIndex(prev => {
          let next = (prev - 1 + puzzle.words.length) % puzzle.words.length;
          while (completed[next] && next !== prev) {
            next = (next - 1 + puzzle.words.length) % puzzle.words.length;
          }
          return next;
        });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [letterPool, guesses, activeWordIndex, completed, puzzle.words.length]);

  // FIXED: Now stores the letter itself instead of relying on poolIndex
  const placeLetterInSlot = (wordIndex, slotIndex, letter, poolIndex) => {
    const newGuesses = [...guesses];
    newGuesses[wordIndex] = [...newGuesses[wordIndex]];
    // Store the letter - we'll add it back to the pool when removed
    newGuesses[wordIndex][slotIndex] = { letter };
    setGuesses(newGuesses);
    
    // Remove the letter from the pool by splicing it out entirely
    const newPool = letterPool.filter((_, idx) => idx !== poolIndex);
    setLetterPool(newPool);
    setSelectedLetter(null);
    
    const wordGuess = newGuesses[wordIndex];
    if (wordGuess.every(g => g !== null)) {
      const guessedWord = wordGuess.map(g => g.letter).join('');
      if (guessedWord === puzzle.words[wordIndex]) {
        const newCompleted = [...completed];
        newCompleted[wordIndex] = true;
        setCompleted(newCompleted);
        const nextIncomplete = newCompleted.findIndex((c, i) => !c && i > wordIndex);
        if (nextIncomplete !== -1) {
          setActiveWordIndex(nextIncomplete);
        } else {
          const firstIncomplete = newCompleted.findIndex(c => !c);
          if (firstIncomplete !== -1) {
            setActiveWordIndex(firstIncomplete);
          }
        }
      }
    }
  };

  // FIXED: Simply adds the letter back to the pool
  const removeLetterFromSlot = (wordIndex, slotIndex) => {
    const newGuesses = [...guesses];
    newGuesses[wordIndex] = [...newGuesses[wordIndex]];
    const returnedLetter = newGuesses[wordIndex][slotIndex];
    newGuesses[wordIndex][slotIndex] = null;
    setGuesses(newGuesses);
    
    // Simply add the letter back to the pool
    if (returnedLetter && returnedLetter.letter && !returnedLetter.revealed) {
      setLetterPool(prev => [...prev, returnedLetter.letter]);
    }
  };

  const handleLetterClick = (letter, poolIndex) => {
    if (selectedLetter?.poolIndex === poolIndex) {
      setSelectedLetter(null);
      return;
    }
    setSelectedLetter({ letter, poolIndex });
  };

  const handleSlotClick = (wordIndex, slotIndex) => {
    if (completed[wordIndex]) return;
    
    const currentGuess = guesses[wordIndex][slotIndex];
    
    if (currentGuess?.revealed) return;
    
    if (selectedLetter && !currentGuess) {
      placeLetterInSlot(wordIndex, slotIndex, selectedLetter.letter, selectedLetter.poolIndex);
    }
    else if (currentGuess && !currentGuess.revealed) {
      removeLetterFromSlot(wordIndex, slotIndex);
    }
  };

  const shuffleLetters = () => {
    setLetterPool(prev => {
      const shuffled = [...prev];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      return shuffled;
    });
  };

  const resetPuzzle = () => {
    setLetterPool(generateLetterPool(puzzle.words, puzzle.revealed));
    const initialGuesses = puzzle.words.map((word, wordIndex) => {
      const guess = Array(word.length).fill(null);
      const revealed = puzzle.revealed[wordIndex];
      if (revealed) {
        guess[revealed.pos] = { letter: revealed.letter, revealed: true };
      }
      return guess;
    });
    setGuesses(initialGuesses);
    setCompleted(puzzle.words.map(() => false));
    setRevealedHints(puzzle.words.map(() => false));
    setSelectedLetter(null);
    setActiveWordIndex(0);
  };

  const revealHint = (wordIndex) => {
    setRevealedHints(prev => {
      const newHints = [...prev];
      newHints[wordIndex] = true;
      return newHints;
    });
  };

  const handleShare = async () => {
    const shareText = `I solved the ${storyTitle} puzzle on Letter Griddle Cafe! ☕🥞🎶\nlettergriddlecafe.com\nPlay more games at lettergriddle.com`;
    
    if (navigator.share) {
      try {
        await navigator.share({ 
          text: shareText
        });
      } catch (err) {
        if (err.name !== 'AbortError') {
          copyToClipboard(shareText);
        }
      }
    } else {
      copyToClipboard(shareText);
    }
  };

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setShareStatus('copied');
      setTimeout(() => setShareStatus(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const allCompleted = completed.every(c => c);

  return (
    <div className="puzzle-container" style={touchOptimizationContainer}>
      <div className="puzzle-header">
        <span className="puzzle-icon">☕</span>
        <span className="puzzle-title">Letter Griddle</span>
        <span className="puzzle-icon">☕</span>
      </div>
      
      <div className="puzzle-category">{puzzle.title}</div>
      
      {/* Word rows */}
      <div className="word-rows">
        {puzzle.words.map((word, wordIndex) => (
          <div 
            key={wordIndex} 
            className={`word-row ${completed[wordIndex] ? 'completed' : ''} ${activeWordIndex === wordIndex && !completed[wordIndex] ? 'active' : ''}`}
            onClick={() => !completed[wordIndex] && setActiveWordIndex(wordIndex)}
            style={touchOptimizationInteractive}
          >
            {revealedHints[wordIndex] && !completed[wordIndex] && (
              <div className="hint-text">{puzzle.hints[wordIndex]}</div>
            )}
            <div className="word-row-content">
              <div className="word-length">{word.length} Letters</div>
              <div className="letter-slots">
                {Array(word.length).fill(null).map((_, slotIndex) => {
                  const guess = guesses[wordIndex]?.[slotIndex];
                  return (
                    <button
                      key={slotIndex}
                      className={`letter-slot ${guess ? 'filled' : ''} ${guess?.revealed ? 'revealed' : ''} ${completed[wordIndex] ? 'correct' : ''}`}
                      onClick={(e) => { e.stopPropagation(); handleSlotClick(wordIndex, slotIndex); }}
                      style={touchOptimizationInteractive}
                    >
                      {guess?.letter || ''}
                    </button>
                  );
                })}
              </div>
              {!completed[wordIndex] && !revealedHints[wordIndex] && (
                <button 
                  className="hint-btn"
                  onClick={(e) => { e.stopPropagation(); revealHint(wordIndex); }}
                  style={touchOptimizationInteractive}
                >
                  Hint
                </button>
              )}
            </div>
            {completed[wordIndex] && (
              <div className="word-complete-icon">☕</div>
            )}
          </div>
        ))}
      </div>

      {/* Letter pool - FIXED: No more null filtering issues */}
      <div className="letter-pool-container">
        <div className="letter-pool-header">
          <span className="skillet">🍳</span>
          <span>Letter Griddle</span>
          <span className="skillet">🍳</span>
        </div>
        <div className="letter-pool">
          {letterPool.map((letter, index) => (
            <button
              key={index}
              className={`pool-letter ${selectedLetter?.poolIndex === index ? 'selected' : ''}`}
              onClick={() => handleLetterClick(letter, index)}
              style={touchOptimizationInteractive}
            >
              {letter}
            </button>
          ))}
        </div>
        <button 
          className="shuffle-btn" 
          onClick={shuffleLetters}
          style={touchOptimizationInteractive}
        >
          Shuffle
        </button>
      </div>

      {/* Instructions */}
      <div className="puzzle-instructions">
        <p>• Click a letter, then click a slot to place it</p>
        <p>• Click a filled slot to return the letter</p>
        <p>• Desktop? Type letters directly! Use ↑↓ to switch words, Backspace to remove</p>
        <p>• Like a good recipe, sometimes you just have to try it and see!</p>
      </div>

      {/* Reset button */}
      <button 
        className="reset-btn" 
        onClick={resetPuzzle}
        style={touchOptimizationInteractive}
      >
        Reset Puzzle
      </button>

      {/* Completion celebration modal - full screen */}
      {allCompleted && (
        <div className="completion-modal-overlay">
          <div className="confetti-container">
            {[...Array(40)].map((_, i) => (
              <div 
                key={i} 
                className="confetti" 
                style={{
                  left: `${Math.random() * 100}%`,
                  top: '-20px',
                  animationDelay: `${Math.random() * 0.5}s`,
                  backgroundColor: ['#f59e0b', '#fbbf24', '#92400e', '#fde68a', '#d97706'][Math.floor(Math.random() * 5)]
                }}
              />
            ))}
          </div>
          <div className="completion-modal">
            <div className="completion-emoji">☕🍯🥞</div>
            <h3>Delicious!</h3>
            <p>You solved the puzzle!</p>
            <div className="completion-buttons">
            <button 
              className="completion-btn share" 
              onClick={handleShare}
              style={touchOptimizationInteractive}
            >
                {shareStatus === 'copied' ? '✓ Copied!' : 'Share'}
              </button>
              <button 
                className="completion-btn primary" 
                onClick={resetPuzzle}
                style={touchOptimizationInteractive}
              >
                Play Again
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
// Cast Modal Component
function CastModal({ onClose }) {
  return (
    <div className="cast-modal-overlay" onClick={onClose}>
      <div className="cast-modal" onClick={e => e.stopPropagation()}>
        <button className="cast-modal-close" onClick={onClose}>✕</button>
        <h2 className="cast-modal-title">Meet the Cast</h2>
        <div className="cast-modal-grid">
          {characters.map(character => (
            <div key={character.id} className="cast-card">
              <h3 className="cast-card-name">
                {character.emoji} {character.name}
              </h3>
              <ul className="cast-card-bio">
                {character.bio.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
              <p className="cast-card-fun-facts-label">Fun Facts:</p>
              <ul className="cast-card-fun-facts">
                {character.funFacts.map((fact, i) => (
                  <li key={i}>{fact}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
// Story Card Component
function StoryCard({ story, onClick }) {
  return (
    <button 
      className={`story-card ${story.locked ? 'story-card-locked' : ''}`}
      onClick={story.locked ? undefined : onClick}
      disabled={story.locked}
      style={touchOptimizationInteractive}
    >
      <p className="story-card-label">Story & Puzzle</p>
      <h3 className="story-card-title">{story.title}</h3>
      {story.locked ? (
        <p className="story-card-locked-text">{story.subtitle}</p>
      ) : (
        <p className="story-card-date">{story.date}</p>
      )}
    </button>
  );
}

// Story Detail Component
function StoryDetail({ story, puzzle, onBack }) {
  return (
    <div className="story-detail" style={touchOptimizationContainer}>
      <button 
        className="back-btn" 
        onClick={onBack}
        style={touchOptimizationInteractive}
      >
        ← Back to Stories
      </button>

      <div className="story-content-wrapper">
        {/* Story Section */}
        <div className="story-section">
          <div className="story-text-card">
            {story.content.map((paragraph, i) => (
  typeof paragraph === 'object' && paragraph.type === 'image'
    ? (
      <img
        key={i}
        src={paragraph.src}
        alt={paragraph.alt}
        className="story-image"
        style={{ width: '100%', maxWidth: '400px', borderRadius: '12px', margin: '16px auto', display: 'block' }}
      />
    )
    : (
      <p key={i} className="story-paragraph">{paragraph}</p>
    )
))}
            <div className="story-closing">
              <p>{story.closing}</p>
              {story.closingLink && (
                <a 
                  href={story.closingLink} 
                  className="story-closing-link"
                  style={touchOptimizationInteractive}
                >
                  {story.closingLinkText}
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Puzzle Section */}
        <div className="puzzle-section">
          <div className="did-you-know">
            <h3>Did You Know?</h3>
            <p>{puzzle.didYouKnow}</p>
          </div>
          
          <LetterGriddlePuzzle puzzle={puzzle} storyTitle={story.title} />
        </div>
      </div>
    </div>
  );
}

// Main App Component
export default function LetterGriddleCafe() {
  const [selectedStory, setSelectedStory] = useState(null); 
const [showCastModal, setShowCastModal] = useState(false);
  return (
    <div 
      className="cafe-app"
      style={touchOptimizationContainer}
    >
      {/* Header */}
      <header className="cafe-header">
        <div className="header-content">
          <h1 className="header-title">The Letter Griddle Cafe</h1>
<p className="header-subtitle">Word puzzles. Stories. Fun Facts.</p>
<button
  className="meet-the-cast-btn"
  onClick={() => setShowCastModal(true)}
>
  Meet the Cast
</button>
{showCastModal && <CastModal onClose={() => setShowCastModal(false)} />}
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {selectedStory ? (
          <StoryDetail 
            story={selectedStory} 
            puzzle={puzzles[selectedStory.id]}
            onBack={() => setSelectedStory(null)} 
          />
        ) : (
          <>
            <div className="stories-intro">
  <h2>Come for the trivia, pancakes, and coffee. Stay for the tea.</h2>
  <a href="https://griddlefalls.com" className="footer-link" style={{color: '#8B5A2B'}} target="_blank" rel="noopener noreferrer">
    ☕ Play Griddle Falls where it's always trivia night at the cafe
    </a>
    <br />
<a href="https://www.lettergriddlecafe.com/game" className="footer-link" style={{color: '#8B5A2B'}} target="_blank" rel="noopener noreferrer">
  👑 Play the Letter Griddle Cafe Game
</a>
<br />
<a href="https://www.lettergriddlecafe.com/jukebox" className="footer-link" style={{color: '#8B5A2B'}} target="_blank" rel="noopener noreferrer">
  🎵 Play the Letter Griddle Jukebox
</a>
</div>
            {(() => {
  const reversed = [...stories].reverse();
  const latestStories = reversed.slice(0, 2);
  const olderStories = reversed.slice(2);

  // Group older stories by month
  const groups = {};
  olderStories.forEach(story => {
    if (!groups[story.date]) groups[story.date] = [];
    groups[story.date].push(story);
  });

  return (
    <>
      {/* Latest 2 Vignettes */}
      <div className="latest-section">
        <h3 className="latest-header">☕ New at the Cafe</h3>
        <div className="story-grid">
          {latestStories.map(story => (
            <StoryCard
              key={story.id}
              story={story}
              onClick={() => {
  setSelectedStory(story);
  track('vignette_opened', { title: story.title, id: story.id });
}}
            />
          ))}
        </div>
      </div>

      {/* Older Stories Grouped by Month */}
      <div className="archive-section">
        <h3 className="archive-label">Previously at the Cafe</h3>
        {Object.entries(groups).map(([month, monthStories]) => (
          <div key={month} className="month-group">
            <h4 className="month-header">{month}</h4>
            <div className="story-grid">
              {monthStories.map(story => (
                <StoryCard
                  key={story.id}
                  story={story}
                  onClick={() => {
  setSelectedStory(story);
  track('vignette_opened', { title: story.title, id: story.id });
}}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
})()}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="cafe-footer">
        <p className="footer-text">
          Part of <a href="https://lettergriddle.com" className="footer-link">The Letter Griddle Games</a>
        </p>
        <div className="footer-social">
          <a href="https://instagram.com/letter_griddle" className="footer-link instagram-link" target="_blank" rel="noopener noreferrer">
            <svg className="instagram-icon" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            @letter_griddle
          </a>
        </div>
        <div className="footer-links">
          <a href="https://lettergriddle.com/privacy" className="footer-link">Privacy</a>
          <span className="footer-divider">•</span>
          <a href="https://lettergriddle.com/terms" className="footer-link">Terms</a>
        </div>
        <p className="footer-copyright">
          © {new Date().getFullYear()} Letter Griddle.
        </p>
      </footer>
    </div>
  );
}