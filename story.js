window.CHRISTABEL_STORY = {
  "start": "intro1",
  "locations": {
    "woods": "01_In_the_Woods.gif",
    "gate": "02_Castle_Entrance.gif",
    "room": "03_Christabels_Room.gif",
    "door": "04_Christabels_Door.gif",
    "fire": "05_By_the_Fireplace.gif",
    "leolineDoor": "06_Sir_Leolines_Door.gif",
    "hall": "07_Barons_Presence_Room.gif",
    "dream": "08_Bracys_Dream.gif"
  },
  "nodes": {
    "intro1": {
      "id": "intro1",
      "location": "woods",
      "speaker": "Narrator",
      "text": "The night is chilly, but not dark.",
      "next": "intro2",
      "choices": null,
      "portrait": null,
      "chapter": "The Woods"
    },
    "intro2": {
      "id": "intro2",
      "location": "woods",
      "speaker": "Narrator",
      "text": "[Christabel] kneels beneath the huge oak tree,\nAnd in silence prayeth she.",
      "next": "intro3",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "intro3": {
      "id": "intro3",
      "location": "woods",
      "speaker": "Narrator",
      "text": "It moaned as near, as near can be,\nOn the other side it seems to be,\nOf the huge, broad-breasted, old oak tree.",
      "next": "choice_prayer",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "meet1": {
      "id": "meet1",
      "location": "woods",
      "speaker": "Geraldine",
      "text": "Mary mother, save me now!",
      "next": "choice_question",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "meet2": {
      "id": "meet2",
      "location": "woods",
      "speaker": "Christabel",
      "text": "And who art thou?",
      "next": "meet3",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "meet3": {
      "id": "meet3",
      "location": "woods",
      "speaker": "Geraldine",
      "text": "And my name is Geraldine:",
      "next": "warrior_flashback",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "choice_home": {
      "id": "choice_home",
      "location": "woods",
      "speaker": "Choice",
      "text": "Do you help Geraldine and bring her to your castle?",
      "next": null,
      "choices": [
        {
          "text": "Yes, let her in.",
          "next": "take1"
        },
        {
          "text": "No, it is too dangerous.",
          "next": "refuse1"
        }
      ],
      "portrait": null,
      "chapter": null
    },
    "take1": {
      "id": "take1",
      "location": "woods",
      "speaker": "Christabel",
      "text": "O well, bright dame! may you command\nThe service of Sir Leoline;\nBut we will move as if in stealth,\nAnd I beseech your courtesy,\nThis night, to share your couch with me.",
      "next": "take2",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "take2": {
      "id": "take2",
      "location": "woods",
      "speaker": "Narrator",
      "text": "They crossed the moat, and they crossed the court.",
      "next": "gate1",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "gate1": {
      "id": "gate1",
      "location": "gate",
      "speaker": "Narrator",
      "text": "The mastiff old did not awake,\nyet she an angry moan did make!",
      "next": "choice_dog",
      "choices": null,
      "portrait": "Old_Mastiff",
      "chapter": null,
      "sceneEffect": "mastiff",
      "sfx": "dog"
    },
    "normal_room1": {
      "id": "normal_room1",
      "location": "room",
      "speaker": "Narrator",
      "text": "And now have reached her chamber door;",
      "next": "room_join",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "normal_room2": {
      "id": "normal_room2",
      "location": "room",
      "speaker": "Christabel",
      "text": "Geraldine, I pray you, drink this cordial wine! My mother made it of wild flowers.",
      "next": "normal_room3",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "normal_room3": {
      "id": "normal_room3",
      "location": "room",
      "speaker": "Geraldine",
      "text": "And will your mother pity me?",
      "next": "normal_room4",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "normal_room4": {
      "id": "normal_room4",
      "location": "room",
      "speaker": "Christabel",
      "text": "She died the hour that I was born. O mother dear! that thou wert here!",
      "next": "normal_room5",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "normal_room5": {
      "id": "normal_room5",
      "location": "room",
      "speaker": "Geraldine",
      "text": "'Off, wandering mother! this hour is mine—Off, woman, off! 'tis given to me.'",
      "next": "normal_room6",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "normal_room6": {
      "id": "normal_room6",
      "location": "room",
      "speaker": "Geraldine",
      "text": "But now unrobe yourself; for I\nMust pray, ere yet in bed I lie.",
      "next": "choice_gown",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "normal_room7": {
      "id": "normal_room7",
      "location": "room",
      "speaker": "Christabel",
      "text": "So let it be!",
      "next": "normal_room8",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "normal_room8": {
      "id": "normal_room8",
      "location": "room",
      "speaker": "Narrator",
      "text": "Geraldine’s inner vest dropt to her feet,\nA sight to dream of, not to tell!",
      "next": "normal_room9",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "normal_room9": {
      "id": "normal_room9",
      "location": "room",
      "speaker": "Geraldine",
      "text": "In the touch of this bosom there worth a spell,\nWhich is lord of thy utterance!",
      "next": "bad_morning1",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "bad_morning1": {
      "id": "bad_morning1",
      "location": "room",
      "speaker": "Narrator",
      "text": "Next day.",
      "next": "bad_morning2",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "bad_morning2": {
      "id": "bad_morning2",
      "location": "room",
      "speaker": "Christabel",
      "text": "Sure I have sinn'd!",
      "next": "bad_morning3",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "bad_morning3": {
      "id": "bad_morning3",
      "location": "room",
      "speaker": "Narrator",
      "text": "So quickly she rose, and quickly arrayed\nHer maiden limbs.",
      "next": "bad_hall1",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "bad_hall1": {
      "id": "bad_hall1",
      "location": "hall",
      "speaker": "Narrator",
      "text": "The lovely maid and the lady tall\nEnter the Baron’s presence room.",
      "next": "bad_hall2",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "bad_hall2": {
      "id": "bad_hall2",
      "location": "hall",
      "speaker": "Narrator",
      "text": "Sir Leoline heard the lady’s tale.",
      "next": "bad_hall3",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "bad_hall3": {
      "id": "bad_hall3",
      "location": "hall",
      "speaker": "Sir Leoline",
      "text": "Lord Roland de Vaux of Tryermaine?",
      "next": "bad_hall4",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "bad_hall4": {
      "id": "bad_hall4",
      "location": "hall",
      "speaker": "Sir Leoline",
      "text": "Bard Bracy! bard Bracy!\nYe must ride up the hall\nto Lord Roland call,\nThy daughter is safe in Langdale hall!\nSir Leoline greets thee thus through me!",
      "next": "dream1",
      "choices": null,
      "portrait": null,
      "chapter": null,
      "sceneEffect": "bracy"
    },
    "dream1": {
      "id": "dream1",
      "location": "dream",
      "speaker": "Narrator",
      "text": "A bright green snake\nCoiled around its wings and neck.\nGreen as the herbs on which it couched,\nClose by the dove’s its head it crouched;\nAnd with the dove it heaves and stirs,\nSwelling its neck as she swelled hers!",
      "next": "eyes1",
      "choices": null,
      "portrait": "Green_Snake",
      "chapter": null,
      "sceneEffect": "dreamAnimals",
      "sfx": "snake"
    },
    "eyes1": {
      "id": "eyes1",
      "location": "hall",
      "speaker": "Narrator",
      "text": "Lady’s eyes they shrunk in her head,\nEach shrunk up to a serpent’s eye.",
      "next": "eyes2",
      "choices": null,
      "portrait": "Geraldine_Serpent_Eyes",
      "chapter": null,
      "sceneEffect": "serpentEyes"
    },
    "eyes2": {
      "id": "eyes2",
      "location": "hall",
      "speaker": "Narrator",
      "text": "One moment—and the sight was fled!",
      "next": "eyes3",
      "choices": null,
      "portrait": "Geraldine",
      "chapter": null,
      "sceneEffect": "geraldine"
    },
    "eyes3": {
      "id": "eyes3",
      "location": "hall",
      "speaker": "Narrator",
      "text": "And turning from his own sweet maid,\nThe agèd knight, Sir Leoline,\nLed forth the lady Geraldine!",
      "next": "ending_bad",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "ending_bad": {
      "id": "ending_bad",
      "location": "hall",
      "speaker": "Ending",
      "text": "And turning from his own sweet maid,\nThe agèd knight, Sir Leoline,\nLed forth the lady Geraldine!",
      "next": null,
      "choices": null,
      "portrait": null,
      "chapter": "THE SHADOW FALLS"
    },
    "refuse1": {
      "id": "refuse1",
      "location": "woods",
      "speaker": "Christabel",
      "text": "Alas, bright dame! the night is late;\nMy sire is weak, and barred the gate.\nI dare not break his troubled sleep,\nNor lead a stranger to our keep.\nAnd when the castle bell tolls morn,\nOur knights shall find you, though forlorn.",
      "next": "refuse2",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "refuse2": {
      "id": "refuse2",
      "location": "woods",
      "speaker": "Narrator",
      "text": "Christabel crossed the moat, and she crossed the court.",
      "next": "refuse3",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "refuse3": {
      "id": "refuse3",
      "location": "woods",
      "speaker": "Narrator",
      "text": "She hastened home and turned not round,\nNor heard the step that made no sound;\nBut close behind, like mist on mist,\nThe lady glided, pale and whist.",
      "next": "door_arrival1",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "door_arrival1": {
      "id": "door_arrival1",
      "location": "door",
      "speaker": "Narrator",
      "text": "Three times a knock, both soft and slow,\nLike fallen leaves on drifts of snow.",
      "next": "door_arrival2",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "door_arrival2": {
      "id": "door_arrival2",
      "location": "door",
      "speaker": "Geraldine",
      "text": "Sweet maid, the night is long and drear;\nOpen, for I am standing here.",
      "next": "door_arrival3",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "door_arrival3": {
      "id": "door_arrival3",
      "location": "door",
      "speaker": "Narrator",
      "text": "Christabel holds the door a finger’s span,\nand searched the dark as best she can.",
      "next": "door_arrival4",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "door_arrival4": {
      "id": "door_arrival4",
      "location": "door",
      "speaker": "Geraldine",
      "text": "Alas! sweet maid, I pray thee, hear;\nA word I bring, and bring it near.\nShut not thine ear, nor bar the door,\nFor what I know concerns thee sore.\nThy father and my father, too,\nthey had been friends in youth;\nBut whispering tongues can poison truth;\nEach spake words of high disdain\nAnd insult to his heart's best brother:\nThey parted—ne'er to meet again!\nBut never either found another.",
      "next": "choice_door",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "choice_door": {
      "id": "choice_door",
      "location": "door",
      "speaker": "Choice",
      "text": "After hearing her story, do you let her in?",
      "next": null,
      "choices": [
        {
          "text": "Yes, let her in.",
          "next": "allow1"
        },
        {
          "text": "No, what if the story is made up?",
          "next": "deny1"
        }
      ],
      "portrait": null,
      "chapter": null
    },
    "allow1": {
      "id": "allow1",
      "location": "door",
      "speaker": "Christabel",
      "text": "I knew no tale of friends estranged;\nForgive my doubt; my mind is changed.\nWithin these walls, one night, abide,\nFor safety’s sake, till morning-tide.",
      "next": "choice_bed",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "choice_bed": {
      "id": "choice_bed",
      "location": "door",
      "speaker": "Choice",
      "text": "Do you share your bed with Geraldine?",
      "next": null,
      "choices": [
        {
          "text": "Yes, share a bed with her.",
          "next": "share1"
        },
        {
          "text": "No, kindly offer her the sofa in the hall",
          "next": "couch1"
        }
      ],
      "portrait": null,
      "chapter": null
    },
    "share1": {
      "id": "share1",
      "location": "room",
      "speaker": "Christabel",
      "text": "I beseech your courtesy,\nThis night, to share your couch with me.",
      "next": "room_join",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "couch1": {
      "id": "couch1",
      "location": "door",
      "speaker": "Christabel",
      "text": "Sweet lady, by the hall-fire rest;\nThe embers glow, the couch is best.\nMy chamber’s narrow, dim, and cold—\nGod keep you till the dawn’s first gold.",
      "next": "couch2",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "couch2": {
      "id": "couch2",
      "location": "door",
      "speaker": "Geraldine",
      "text": "I thank thee, maid, with heart sincere;\nThy gentle word has stilled my fear.",
      "next": "fire1",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "fire1": {
      "id": "fire1",
      "location": "fire",
      "speaker": "Narrator",
      "text": "She crossed the hall with noiseless tread,\nAnd on the couch she laid her head;\nHer lips drew tight, her smile had fled,\nAs one whose snare had failed to spread.",
      "next": "hall_alternative1",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "hall_alternative1": {
      "id": "hall_alternative1",
      "location": "hall",
      "speaker": "Narrator",
      "text": "Next day.",
      "next": "hall_alternative2",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "hall_alternative2": {
      "id": "hall_alternative2",
      "location": "hall",
      "speaker": "Narrator",
      "text": "The lovely maid and the lady tall,\nEnter the Baron’s presence room.",
      "next": "choice_truth",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "choice_truth": {
      "id": "choice_truth",
      "location": "hall",
      "speaker": "Choice",
      "text": "Do you tell the truth to your father?",
      "next": null,
      "choices": [
        {
          "text": "Yes, tell him.",
          "next": "truth1"
        },
        {
          "text": "No, conceal the truth.",
          "next": "conceal1"
        }
      ],
      "portrait": null,
      "chapter": null
    },
    "truth1": {
      "id": "truth1",
      "location": "hall",
      "speaker": "Christabel",
      "text": "Father, a stranger, pale and worn,\nCraved shelter here till break of morn.\nShe is Lord Roland’s child, she says,\nThy friend of old in younger days.",
      "next": "bad_hall3",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "conceal1": {
      "id": "conceal1",
      "location": "hall",
      "speaker": "Christabel",
      "text": "Father, a traveller, spent and worn,\nSought shelter here, and stayed till morn.\nThe hour is late; the road lies plain;\nLet us now send her home again.",
      "next": "conceal2",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "conceal2": {
      "id": "conceal2",
      "location": "hall",
      "speaker": "Narrator",
      "text": "Sir Leoline bade the porter call,\nAnd sent her forth from hearth and hall;\nShe passed the gate without a word,\nAnd what she was was never heard.",
      "next": "ending_good",
      "choices": null,
      "portrait": null,
      "chapter": null,
      "sceneEffect": "porter"
    },
    "ending_good": {
      "id": "ending_good",
      "location": "hall",
      "speaker": "Ending",
      "text": "Sir Leoline bade the porter call,\nAnd sent her forth from hearth and hall;\nShe passed the gate without a word,\nAnd what she was was never heard.",
      "next": null,
      "choices": null,
      "portrait": null,
      "chapter": "THE DAWN REMAINS"
    },
    "deny1": {
      "id": "deny1",
      "location": "door",
      "speaker": "Christabel",
      "text": "I hear thy tale, and mourn thy plight;\nOur fathers’ feud grieves me tonight.\nYet in this house my word is slight;\nI cannot grant thee room or light.",
      "next": "leoline_knock1",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "leoline_knock1": {
      "id": "leoline_knock1",
      "location": "leolineDoor",
      "speaker": "Narrator",
      "text": "She bowed her head and made no stir,\nAnd seemed to yield, and say \"Aye, maid\";\nBut soft she crept, with secret tread,\nAnd knocked at Leoline’s door instead.",
      "next": "leoline_knock2",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "leoline_knock2": {
      "id": "leoline_knock2",
      "location": "leolineDoor",
      "speaker": "Geraldine",
      "text": "Sir Leoline, good lord, give ear;\nA wanderer, lost, stands waiting here.\nI bear a word for thee alone,\nA secret that must now be known.",
      "next": "leoline_knock3",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "leoline_knock3": {
      "id": "leoline_knock3",
      "location": "leolineDoor",
      "speaker": "Sir Leoline",
      "text": "What maid is this, at such an hour,\nWho knocks upon the Baron's tower?",
      "next": "leoline_knock4",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "leoline_knock4": {
      "id": "leoline_knock4",
      "location": "leolineDoor",
      "speaker": "Geraldine",
      "text": "Five warriors seized me yestermorn,\nAnd left me in the wood forlorn.",
      "next": "leoline_roland",
      "choices": null,
      "portrait": null,
      "chapter": null,
      "sceneEffect": "warriors"
    },
    "leoline_knock5": {
      "id": "leoline_knock5",
      "location": "leolineDoor",
      "speaker": "Sir Leoline",
      "text": "Lord Roland de Vaux of Tryermaine?",
      "next": "leoline_knock6",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "leoline_knock6": {
      "id": "leoline_knock6",
      "location": "leolineDoor",
      "speaker": "Geraldine",
      "text": "I am, his daughter, lost and forlorn.",
      "next": "leoline_knock7",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "leoline_knock7": {
      "id": "leoline_knock7",
      "location": "leolineDoor",
      "speaker": "Narrator",
      "text": "The Baron's eyes grew dim and wet;\nThe friend of youth he'd not forget.",
      "next": "leoline_knock8",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "leoline_knock8": {
      "id": "leoline_knock8",
      "location": "leolineDoor",
      "speaker": "Narrator",
      "text": "Sir Leoline took her by the hand,\nAnd led her where his daughter’s room did stand;\nHe knocked; and Christabel, aroused,\nUnbarred the door, and stood, half drowsed.",
      "next": "forced1",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "forced1": {
      "id": "forced1",
      "location": "door",
      "speaker": "Sir Leoline",
      "text": "Go, Christabel, my daughter dear,\nAnd tend this guest without a fear!\nTo thy own chamber lead her straight,\nAnd share thy couch, thy warmth, thy state.",
      "next": "forced2",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "forced2": {
      "id": "forced2",
      "location": "door",
      "speaker": "Narrator",
      "text": "She bowed her head in silent grace,\nThough secret dread crept o’er her face;\nAgainst her sire she had no might,\nAnd yielded to the fatal night.",
      "next": "forced_join",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "warrior_flashback": {
      "id": "warrior_flashback",
      "location": "woods",
      "speaker": "Geraldine",
      "text": "Five warriors seized me yestermorn,\nthe tallest of the five placed me underneath this oak;\nHe swore they would return with haste;",
      "next": "meet3_followup",
      "choices": null,
      "portrait": null,
      "chapter": "THE STRANGER’S ACCOUNT",
      "sceneEffect": "warriors"
    },
    "meet3_followup": {
      "id": "meet3_followup",
      "location": "woods",
      "speaker": "Geraldine",
      "text": "Whither they went I cannot tell—\nStretch forth thy hand.\nAnd help a wretched maid to flee.",
      "next": "choice_home",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "leoline_roland": {
      "id": "leoline_roland",
      "location": "leolineDoor",
      "speaker": "Geraldine",
      "text": "My sire is Lord Roland de Vaux\nOf Tryermaine—sir, dost thou know?",
      "next": "leoline_knock5",
      "choices": null,
      "portrait": "Lord_Roland",
      "chapter": null
    },
    "choice_prayer": {
      "id": "choice_prayer",
      "location": "woods",
      "speaker": "Choice",
      "text": "What do you do now?",
      "next": null,
      "choices": [
        {
          "text": "Keep praying",
          "next": "meet1"
        },
        {
          "text": "Check what’s behind the tree",
          "next": "meet1"
        }
      ],
      "portrait": null,
      "chapter": null
    },
    "choice_question": {
      "id": "choice_question",
      "location": "woods",
      "speaker": "Choice",
      "text": "What do you ask Geraldine?",
      "next": null,
      "choices": [
        {
          "text": "And who art thou?",
          "next": "meet2"
        },
        {
          "text": "Why art thou here, at this dark hour?",
          "next": "meet2_alt"
        }
      ],
      "portrait": null,
      "chapter": null
    },
    "meet2_alt": {
      "id": "meet2_alt",
      "location": "woods",
      "speaker": "Christabel",
      "text": "Why art thou here, at this dark hour?",
      "next": "meet3",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "choice_dog": {
      "id": "choice_dog",
      "location": "gate",
      "speaker": "Choice",
      "text": "What do you do about it?",
      "next": null,
      "choices": [
        {
          "text": "Give her a treat",
          "next": "normal_room1"
        },
        {
          "text": "Throw her a toy",
          "next": "normal_room1"
        }
      ],
      "portrait": null,
      "chapter": null,
      "sceneEffect": "mastiff"
    },
    "room_join": {
      "id": "room_join",
      "location": "room",
      "speaker": "Narrator",
      "text": "And now doth Geraldine press down\nThe rushes of the chamber floor.",
      "next": "normal_room2",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "choice_gown": {
      "id": "choice_gown",
      "location": "room",
      "speaker": "Choice",
      "text": "Do you take your clothes off to sleep?",
      "next": null,
      "choices": [
        {
          "text": "Yes, there is no harm in it.",
          "next": "normal_room7"
        },
        {
          "text": "No, politely keep your gown on.",
          "next": "gown_no1"
        }
      ],
      "portrait": null,
      "chapter": null
    },
    "gown_no1": {
      "id": "gown_no1",
      "location": "room",
      "speaker": "Christabel",
      "text": "Good lady, I must bid thee nay;\nThe night is cold, my gown shall stay.",
      "next": "gown_no2",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "gown_no2": {
      "id": "gown_no2",
      "location": "room",
      "speaker": "Christabel",
      "text": "Keep thou thyself from cold as well;\nTake this warm cloak, and rest thee well.",
      "next": "gown_dark",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "gown_dark": {
      "id": "gown_dark",
      "location": "room",
      "speaker": "Narrator",
      "text": "She breathed upon the candle’s flame;\nIt shuddered, sank, and out it came;\nSo black the dark, so thick the gloom,\nNo eye could see within the room.",
      "next": "gown_morning",
      "choices": null,
      "portrait": null,
      "chapter": null,
      "sceneEffect": "darkness"
    },
    "gown_morning": {
      "id": "gown_morning",
      "location": "hall",
      "speaker": "Narrator",
      "text": "Next day.",
      "next": "gown_hall",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "gown_hall": {
      "id": "gown_hall",
      "location": "hall",
      "speaker": "Narrator",
      "text": "The lovely maid and the lady tall\nEnter the Baron’s presence room.",
      "next": "conceal1",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "forced_room2": {
      "id": "forced_room2",
      "location": "room",
      "speaker": "Christabel",
      "text": "Geraldine, I pray you, drink this cordial wine! My mother made it of wild flowers.",
      "next": "forced_room3",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "forced_room3": {
      "id": "forced_room3",
      "location": "room",
      "speaker": "Geraldine",
      "text": "And will your mother pity me?",
      "next": "forced_room4",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "forced_room4": {
      "id": "forced_room4",
      "location": "room",
      "speaker": "Christabel",
      "text": "She died the hour that I was born. O mother dear! that thou wert here!",
      "next": "forced_room5",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "forced_room5": {
      "id": "forced_room5",
      "location": "room",
      "speaker": "Geraldine",
      "text": "'Off, wandering mother! this hour is mine—Off, woman, off! 'tis given to me.'",
      "next": "forced_room6",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "forced_room6": {
      "id": "forced_room6",
      "location": "room",
      "speaker": "Geraldine",
      "text": "But now unrobe yourself; for I\nMust pray, ere yet in bed I lie.",
      "next": "normal_room7",
      "choices": null,
      "portrait": null,
      "chapter": null
    },
    "forced_join": {
      "id": "forced_join",
      "location": "room",
      "speaker": "Narrator",
      "text": "And now doth Geraldine press down\nThe rushes of the chamber floor.",
      "next": "forced_room2",
      "choices": null,
      "portrait": null,
      "chapter": null
    }
  }
};
