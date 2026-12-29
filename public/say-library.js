// Stable IDs and topic families keep close variants out of the same game.
const sayPromptBank=[
  {
    "id": "congregation-001",
    "pack": "congregation",
    "group": "noah-logistics",
    "text": "Noah asks you to help organize the animals. What would you say before getting started?"
  },
  {
    "id": "congregation-002",
    "pack": "congregation",
    "group": "david-music",
    "text": "David offers to teach you to play the harp. What is your first question?"
  },
  {
    "id": "congregation-003",
    "pack": "congregation",
    "group": "ancient-technology",
    "text": "You are explaining a video call to someone from Bible times. What is your opening sentence?"
  },
  {
    "id": "congregation-004",
    "pack": "congregation",
    "group": "late-friend",
    "text": "Your friend says, “I’ll be ready in five minutes”—for the third time. What is your kind but honest reply?"
  },
  {
    "id": "congregation-005",
    "pack": "congregation",
    "group": "ruth-conversation",
    "text": "You get to ask Ruth one question over a meal. What would you say?"
  },
  {
    "id": "congregation-006",
    "pack": "congregation",
    "group": "shared-meal",
    "text": "Someone brings an empty dish to a meal and says, “I brought my appetite!” What is your friendly reply?"
  },
  {
    "id": "congregation-007",
    "pack": "congregation",
    "group": "meeting-song-mishap",
    "text": "You accidentally start singing the next verse too early. What do you whisper to the friend beside you?"
  },
  {
    "id": "congregation-008",
    "pack": "congregation",
    "group": "ancient-food",
    "text": "You are introducing ice cream to someone from Bible times. How would you describe it?"
  },
  {
    "id": "congregation-009",
    "pack": "congregation",
    "group": "overpacking",
    "text": "Your group has packed enough snacks for a one-hour trip to feed a small village. What would you say?"
  },
  {
    "id": "congregation-010",
    "pack": "congregation",
    "group": "martha-kitchen",
    "text": "Martha says, “I could use a little help in the kitchen.” What is your cheerful reply?"
  },
  {
    "id": "congregation-011",
    "pack": "congregation",
    "group": "group-chat",
    "text": "You need a group-chat name for a very enthusiastic Bible study group. What do you suggest?"
  },
  {
    "id": "congregation-012",
    "pack": "congregation",
    "group": "welcome-friend",
    "text": "A friend is nervous about meeting a new congregation. What would you say to help them feel welcome?"
  },
  {
    "id": "congregation-013",
    "pack": "congregation",
    "group": "barnabas-encouragement",
    "text": "You have one sentence to thank Barnabas for being encouraging. What would you say?"
  },
  {
    "id": "congregation-014",
    "pack": "congregation",
    "group": "forgotten-supplies",
    "text": "Your picnic group remembers the food, the blankets, and the games—but no spoons. What would you say?"
  },
  {
    "id": "congregation-015",
    "pack": "congregation",
    "group": "ancient-photos",
    "text": "Someone from Bible times asks why you have 37 photos of the same sunset. What is your explanation?"
  },
  {
    "id": "congregation-016",
    "pack": "congregation",
    "group": "long-walk",
    "text": "Your friend calls a two-hour walk “a quick stroll.” What would you say when you arrive?"
  },
  {
    "id": "friends-001",
    "pack": "friends",
    "group": "david-uriah",
    "text": "In an imagined future conversation, David meets Uriah again. What might David say first?"
  },
  {
    "id": "friends-002",
    "pack": "friends",
    "group": "jezebel-encounter",
    "text": "You are face-to-face with Jezebel. What is your very careful opening line?"
  },
  {
    "id": "friends-003",
    "pack": "friends",
    "group": "solomon-technology",
    "text": "You have to explain your smartphone’s screen-time report to Solomon. What would you say?"
  },
  {
    "id": "friends-004",
    "pack": "friends",
    "group": "peter-water",
    "text": "Peter discovers that your group chat is called “Walking on Water.” What is your explanation?"
  },
  {
    "id": "friends-005",
    "pack": "friends",
    "group": "jonah-travel",
    "text": "Jonah is writing a travel review. What would be its title?"
  },
  {
    "id": "friends-006",
    "pack": "friends",
    "group": "long-story",
    "text": "Your “quick story” now has three chapters and a flashback. How do you defend yourself?"
  },
  {
    "id": "friends-007",
    "pack": "friends",
    "group": "ancient-food",
    "text": "An ancient king asks why modern people photograph their food before eating. What is your reply?"
  },
  {
    "id": "friends-008",
    "pack": "friends",
    "group": "bad-directions",
    "text": "Your friend confidently gives the wrong directions for the third time. What is your gentlest response?"
  },
  {
    "id": "friends-009",
    "pack": "friends",
    "group": "research-rabbit-hole",
    "text": "You promised to look up one scripture. Now you have fourteen research tabs open. What would you say?"
  },
  {
    "id": "friends-010",
    "pack": "friends",
    "group": "david-music",
    "text": "You are introducing David to a modern music playlist. What is your first sentence?"
  },
  {
    "id": "friends-011",
    "pack": "friends",
    "group": "grocery-trip",
    "text": "Your friend insists they could have carried every grocery bag in one trip. What would you say?"
  },
  {
    "id": "friends-012",
    "pack": "friends",
    "group": "solomon-technology",
    "text": "Solomon asks you to explain an online product review that says “five stars, have not opened it yet.” What would you say?"
  },
  {
    "id": "friends-013",
    "pack": "friends",
    "group": "long-message",
    "text": "You have to explain a voice message that lasts seven minutes to someone who expected “one quick thing.” What would you say?"
  },
  {
    "id": "friends-014",
    "pack": "friends",
    "group": "martha-kitchen",
    "text": "You are organizing a meal with Martha and your only cooking skill is making toast. How do you introduce yourself?"
  },
  {
    "id": "friends-015",
    "pack": "friends",
    "group": "reminder-alarm",
    "text": "Your friend says, “I do not need a reminder,” just as their third reminder alarm goes off. What is your reply?"
  },
  {
    "id": "friends-016",
    "pack": "friends",
    "group": "quiet-plan",
    "text": "You have one sentence to persuade your friends that sitting quietly together still counts as a great plan. What would you say?"
  },
  {
    "id": "congregation-017",
    "pack": "congregation",
    "group": "bible-observer",
    "text": "If you could quietly listen in on one conversation in the Bible, which would you choose—and what would you hope to hear?"
  },
  {
    "id": "congregation-018",
    "pack": "congregation",
    "group": "moses-complaints",
    "text": "Imagine you are Moses and everyone has a different complaint. What would you say to get five minutes of peace?"
  },
  {
    "id": "congregation-019",
    "pack": "congregation",
    "group": "manna-menu",
    "text": "The family asks, “What is for dinner?” and the answer is manna again. What cheerful name do you give tonight’s meal?"
  },
  {
    "id": "congregation-020",
    "pack": "congregation",
    "group": "noah-logistics",
    "text": "It is your first day helping on the ark. What question do you wish you had asked before volunteering?"
  },
  {
    "id": "congregation-021",
    "pack": "congregation",
    "group": "jericho-quiet",
    "text": "You are trying to follow the instructions to stay quiet while walking around Jericho. What harmless thought makes that surprisingly difficult?"
  },
  {
    "id": "congregation-022",
    "pack": "congregation",
    "group": "babel-mime",
    "text": "At Babel, you realize your usual words are no longer working. What is the first thing you try to explain with gestures?"
  },
  {
    "id": "congregation-023",
    "pack": "congregation",
    "group": "ruth-kindness",
    "text": "You want to thank Ruth for an example of loyalty. What would you say in one simple sentence?"
  },
  {
    "id": "congregation-024",
    "pack": "congregation",
    "group": "daniel-houseguest",
    "text": "Daniel is coming over for dinner. What one thing do you want to get right before he arrives?"
  },
  {
    "id": "congregation-025",
    "pack": "congregation",
    "group": "elijah-delivery",
    "text": "A raven delivers your breakfast. What is your first question for the delivery service?"
  },
  {
    "id": "congregation-026",
    "pack": "congregation",
    "group": "gideon-small-team",
    "text": "Gideon announces the team is much smaller than expected. What encouraging thing would you say to the person beside you?"
  },
  {
    "id": "congregation-027",
    "pack": "congregation",
    "group": "nehemiah-organizing",
    "text": "Nehemiah asks what skill you can bring to a rebuilding project. What is your very honest answer?"
  },
  {
    "id": "congregation-028",
    "pack": "congregation",
    "group": "abigail-peacemaker",
    "text": "Abigail asks you to help calm an awkward disagreement. What is your opening sentence?"
  },
  {
    "id": "congregation-029",
    "pack": "congregation",
    "group": "eunuch-scroll",
    "text": "Someone asks you to explain a difficult verse while you are still trying to find the chapter. What would you say?"
  },
  {
    "id": "congregation-030",
    "pack": "congregation",
    "group": "paul-travel",
    "text": "Paul invites you on a journey but says to pack light. What unnecessary item are you tempted to bring anyway?"
  },
  {
    "id": "congregation-031",
    "pack": "congregation",
    "group": "esther-courage",
    "text": "A friend needs a little courage before a difficult conversation. What would you say using Esther’s example?"
  },
  {
    "id": "congregation-032",
    "pack": "congregation",
    "group": "new-world-hobby",
    "text": "In an imagined conversation about future hobbies, your friend chooses something wildly ambitious. What is your encouraging but practical reply?"
  },
  {
    "id": "friends-017",
    "pack": "friends",
    "group": "last-supper",
    "text": "Imagine you are one of the apostles at the evening meal and realize Jesus is speaking about Judas. What is the first thing you might quietly whisper to the apostle beside you?"
  },
  {
    "id": "friends-018",
    "pack": "friends",
    "group": "last-supper",
    "text": "In a fictional retelling of the evening meal, you need one calm sentence to make it clear that Judas’s plan is already known. What would you say?"
  },
  {
    "id": "friends-019",
    "pack": "friends",
    "group": "inner-rooms",
    "text": "Your friends are imagining a secret password for an “inner room” hideout. What password would everyone remember but nobody manage to say seriously?"
  },
  {
    "id": "friends-020",
    "pack": "friends",
    "group": "great-tribulation-packing",
    "text": "In an imagined urgent departure during the great tribulation, what completely unnecessary item would you catch yourself trying to pack?"
  },
  {
    "id": "friends-021",
    "pack": "friends",
    "group": "song-solomon",
    "text": "It is family Bible reading, and Song of Solomon is next. What would you say before volunteering to read the dialogue aloud?"
  },
  {
    "id": "friends-022",
    "pack": "friends",
    "group": "moses-complaints",
    "text": "If you were Moses and the Israelites started another round of complaints, what would be your calmest “let us all take a breath” announcement?"
  },
  {
    "id": "friends-023",
    "pack": "friends",
    "group": "bible-observer",
    "text": "You can be a fly on the wall for one Bible event—but you have to stay completely quiet. Which event do you choose, and what would be hardest not to react to?"
  },
  {
    "id": "friends-024",
    "pack": "friends",
    "group": "inner-rooms",
    "text": "Everyone remembers the secret hideout password except the person who invented it. What would that person say through the door?"
  },
  {
    "id": "friends-025",
    "pack": "friends",
    "group": "song-solomon",
    "text": "Your parents ask what stood out to you in Song of Solomon, just as you take a sip of water. What is your very composed first response?"
  },
  {
    "id": "friends-026",
    "pack": "friends",
    "group": "eden-first-monday",
    "text": "Imagine naming everyday chores in a world without office jargon. What would you call “a quick team meeting about the garden”?"
  },
  {
    "id": "friends-027",
    "pack": "friends",
    "group": "jonah-travel",
    "text": "Jonah asks you to write the smallest possible disclaimer for his next travel booking. What does it say?"
  },
  {
    "id": "friends-028",
    "pack": "friends",
    "group": "solomon-advice",
    "text": "Solomon asks what modern people mean when they say “I did my own research.” What is your careful explanation?"
  },
  {
    "id": "friends-029",
    "pack": "friends",
    "group": "samaritan-schedule",
    "text": "Your carefully planned day gets interrupted by someone who needs help. What would you say to remind yourself of the good Samaritan?"
  },
  {
    "id": "friends-030",
    "pack": "friends",
    "group": "peter-water",
    "text": "Peter invites you out of the boat. What question do you ask before moving your foot?"
  },
  {
    "id": "friends-031",
    "pack": "friends",
    "group": "philip-running",
    "text": "Philip sets off running and you have been calling a slow walk “cardio.” What do you say while trying to catch up?"
  },
  {
    "id": "friends-032",
    "pack": "friends",
    "group": "balaam-donkey",
    "text": "Imagine being nearby when Balaam’s donkey speaks. What completely ordinary question would suddenly seem very silly to ask?"
  },
  {
    "id": "friends-033",
    "pack": "friends",
    "group": "job-friends",
    "text": "You are about to offer advice, then remember Job’s friends. What sentence do you wisely delete before speaking?"
  },
  {
    "id": "friends-034",
    "pack": "friends",
    "group": "great-tribulation-packing",
    "text": "Your imagined emergency bag has room for one last item, and your friend hands you a decorative cushion. What would you say?"
  },
  {
    "id": "friends-035",
    "pack": "friends",
    "group": "zacchaeus-tree",
    "text": "You are helping Zacchaeus explain to a modern building manager why he is up a tree. What is the opening sentence?"
  },
  {
    "id": "friends-036",
    "pack": "friends",
    "group": "ancient-autocorrect",
    "text": "Your message to someone from Bible times has been changed by autocorrect. What is the most confusing harmless version it could send?"
  },
  {
    "id": "meeting-001",
    "pack": "meeting",
    "group": "meeting-sleep",
    "text": "You look over and your friend is falling asleep during the public talk. What is your kindest—and funniest—rescue plan?"
  },
  {
    "id": "meeting-002",
    "pack": "meeting",
    "group": "meeting-giggles",
    "text": "Invent the funniest harmless text you could receive during a meeting while trying to keep a straight face."
  },
  {
    "id": "meeting-003",
    "pack": "meeting",
    "group": "meeting-giggles",
    "text": "A friend whispers something completely harmless during the meeting and you nearly laugh. What might they have said?"
  },
  {
    "id": "meeting-004",
    "pack": "meeting",
    "group": "meeting-bodily-noise",
    "text": "What is the most inconvenient moment during a meeting to realize a very loud sneeze is on its way?"
  },
  {
    "id": "meeting-005",
    "pack": "meeting",
    "group": "meeting-trip",
    "text": "You catch your foot while walking to your seat, recover perfectly, and realize someone saw. What do you quietly say?"
  },
  {
    "id": "meeting-006",
    "pack": "meeting",
    "group": "meeting-mic",
    "text": "The microphone reaches you, but your voice decides to take the morning off. What is your first sentence?"
  },
  {
    "id": "meeting-007",
    "pack": "meeting",
    "group": "meeting-wrong-chapter",
    "text": "You confidently announce the wrong Bible chapter, then notice three people checking their screens. What is your graceful recovery line?"
  },
  {
    "id": "meeting-008",
    "pack": "meeting",
    "group": "meeting-bodily-noise",
    "text": "Your stomach makes a surprisingly dramatic noise in a very quiet moment. What would you whisper afterward?"
  },
  {
    "id": "meeting-009",
    "pack": "meeting",
    "group": "meeting-song-mishap",
    "text": "You sing one word confidently after everyone else has stopped. What does the friend beside you say?"
  },
  {
    "id": "meeting-010",
    "pack": "meeting",
    "group": "meeting-zoom-camera",
    "text": "You realize your camera has been on for five minutes while you were making a very serious face at a snack. What would you say?"
  },
  {
    "id": "meeting-011",
    "pack": "meeting",
    "group": "meeting-zoom-mute",
    "text": "You give a beautifully prepared comment, then hear, “You are muted.” What is your one-line response?"
  },
  {
    "id": "meeting-012",
    "pack": "meeting",
    "group": "meeting-quiet-noise",
    "text": "Your chair squeaks every time you move, and now you cannot stop thinking about it. What is your silent negotiation with the chair?"
  },
  {
    "id": "meeting-013",
    "pack": "meeting",
    "group": "meeting-child-comment",
    "text": "A little child loudly asks a very honest, harmless question at an extremely quiet moment. What might the question be?"
  },
  {
    "id": "meeting-014",
    "pack": "meeting",
    "group": "meeting-sleep",
    "text": "Your friend insists, “I was not asleep; I was listening with my eyes closed.” What is your gentle reply?"
  },
  {
    "id": "meeting-015",
    "pack": "meeting",
    "group": "meeting-quiet-noise",
    "text": "You drop a pen and it rolls farther than any pen has ever rolled. What would the pen’s travel announcement sound like?"
  },
  {
    "id": "meeting-016",
    "pack": "meeting",
    "group": "meeting-quiet-noise",
    "text": "You need one thing from your bag, but every item in it seems determined to make a noise. What are you thinking?"
  },
  {
    "id": "meeting-017",
    "pack": "meeting",
    "group": "meeting-mic",
    "text": "You have rehearsed your comment perfectly until the microphone arrives. What cheerful opening buys your brain a second?"
  },
  {
    "id": "meeting-018",
    "pack": "meeting",
    "group": "meeting-announcement",
    "text": "The announcement is “a brief reminder,” and your friend opens a fresh page of notes. What do you whisper afterward?"
  },
  {
    "id": "meeting-019",
    "pack": "meeting",
    "group": "meeting-giggles",
    "text": "Your friend texts, “Do not look at me or I will laugh.” What harmless thing could have happened just before that?"
  },
  {
    "id": "meeting-020",
    "pack": "meeting",
    "group": "meeting-bodily-noise",
    "text": "You try to hold in a sneeze and produce a sound you have never heard before. What would you call that sound?"
  },
  {
    "id": "meeting-021",
    "pack": "meeting",
    "group": "meeting-trip",
    "text": "You trip on absolutely nothing on the way to the platform. What would be your extremely dignified explanation?"
  },
  {
    "id": "meeting-022",
    "pack": "meeting",
    "group": "meeting-reserved-seat",
    "text": "You wave enthusiastically at someone who was actually waving to the person behind you. What is your recovery move?"
  },
  {
    "id": "meeting-023",
    "pack": "meeting",
    "group": "meeting-glasses",
    "text": "You spend a full minute looking for the glasses already on your face. What do you say when your friend notices?"
  },
  {
    "id": "meeting-024",
    "pack": "meeting",
    "group": "meeting-long-farewell",
    "text": "You say goodbye after the meeting, then meet the same person at the door, the car, and the exit. What is goodbye number four?"
  },
  {
    "id": "meeting-025",
    "pack": "meeting",
    "group": "meeting-newcomer",
    "text": "A visitor asks, “Does everyone here know everyone?” just as three people greet you by the wrong name. What would you say?"
  },
  {
    "id": "meeting-026",
    "pack": "meeting",
    "group": "meeting-note-taking",
    "text": "Your meeting notes contain one word you cannot read, and it seems to be the important word. What do you decide it probably says?"
  },
  {
    "id": "meeting-027",
    "pack": "meeting",
    "group": "meeting-before-comment",
    "text": "You finally decide to raise your hand just as the paragraph ends. What is the very dramatic thought in your head?"
  },
  {
    "id": "meeting-028",
    "pack": "meeting",
    "group": "meeting-quiet-noise",
    "text": "You have the loudest possible sweet wrapper at the quietest possible moment. What is your strategy?"
  },
  {
    "id": "meeting-029",
    "pack": "meeting",
    "group": "meeting-handshake",
    "text": "You go for a handshake while the other person goes for a wave, and both of you change plans twice. What do you say?"
  },
  {
    "id": "meeting-030",
    "pack": "meeting",
    "group": "meeting-rain",
    "text": "You arrive with one perfect patch of dry clothing and your friend says, “Nice weather!” What is your reply?"
  },
  {
    "id": "meeting-031",
    "pack": "meeting",
    "group": "meeting-calendar",
    "text": "You arrive wonderfully prepared—for next week’s material. What would you say about your advanced planning?"
  },
  {
    "id": "meeting-032",
    "pack": "meeting",
    "group": "meeting-giggles",
    "text": "Your friend passes you a note that says, “We need to discuss your facial expression afterward.” What expression were you probably making?"
  }
];
const packInfo={congregation:{name:'Congregation night',description:'Warm Bible-inspired situations and everyday fun.'},friends:{name:'Close friends',description:'Playful Bible what-ifs, awkward conversations, and gently cheeky humor.'},meeting:{name:'Meeting moments',description:'Sleepy friends, surprise sneezes, microphone mishaps, and trying not to laugh.'},mixed:{name:'A little of everything',description:'A varied mix of all 100 prompts, including close-friends scenarios.'}};
const sayPacks=Object.fromEntries(Object.entries(packInfo).map(([key,info])=>{const items=sayPromptBank.filter(p=>key==='mixed'||p.pack===key);return [key,{...info,prompts:items.map(p=>p.text),groups:items.map(p=>p.group),ids:items.map(p=>p.id)}]}));
function makeSayDeck(pack,random=()=>crypto.getRandomValues(new Uint32Array(1))[0]/4294967296){const data=typeof pack==='string'?sayPacks[pack]:pack;if(!data||!Array.isArray(data.prompts))throw Error('Unknown prompt pack.');const indices=data.prompts.map((_,i)=>i);for(let i=indices.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[indices[i],indices[j]]=[indices[j],indices[i]]}const used=new Set();return indices.filter(i=>{const group=data.groups?.[i]||'prompt-'+i;if(used.has(group))return false;used.add(group);return true})}
