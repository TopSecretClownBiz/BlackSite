// ============================================================
// THE FUNHOUSE BBS: CONTENT
// Everything the BBS says is in this file. Change the words freely; no code needed.
//
// PHONE NUMBERS: all numbers here use 555-01xx. That block is officially set aside for made-up numbers,
// so none of them can ever ring a real phone. Area code 702 is Nevada.
//
// COLORS: inside any line you can write {c}cyan{/}  {y}yellow{/}  {m}magenta{/}  {g}green{/}
//         {w}white{/}  {r}red{/}  {b}blue{/}  {k}gray{/}   and {#}text on a magenta bar{/}
//         (always close a color with {/}). Spaces are kept exactly as typed.
// ============================================================

const BBS = {
  name: 'THE FUNHOUSE BBS',
  sysop: 'xX_giggles_Xx',

  // The numbers the dialer understands (digits only, area code first)
  numbers: {
    main:   '7025550142',      // the Funhouse BBS. The sysop mentions this one in the Kidnapster chat.
    hidden: '7025550166'       // the backup line. Dr_Vance's post on the message board gives this one away.
  },
  // Numbers that answer with a voice, not a computer. { 'digits': ['lines of text'] }
  voices: {
    '7025550199': ['{y}VOICE ANSWERED:{/} "Honk! Mister Mustard Corn Dogs!"', '"Press 1 for corn dog. Press 2 for corn dog."', '(You hang up. The modem is not sure what happened.)']
  },

  // ---------- the message board ----------
  posts: [
    {
      from: 'xX_giggles_Xx', date: '10/28/89', subject: 'Welcome to the Funhouse',
      body: [
        'Welcome to the Funhouse, new caller!',
        '',
        'RULES: 1. Be nice. 2. No flame wars. 3. No clowns.',
        '',
        'Files are in the library. If a file is not in the library,',
        'it might still be on Kidnapster. Hash codes only work if',
        'you type them exactly. Capital letters are important.',
        '',
        '-- xX_giggles_Xx, sysop'
      ]
    },
    {
      from: 'custard_kid', date: '10/29/89', subject: 'banner on kidnapster',
      body: [
        'does anyone else\'s banner ad on Kidnapster keep knocking',
        'at night? like on the glass? from the inside?',
        '',
        'asking for a friend.'
      ]
    },
    {
      from: 'Dr_Vance', date: '10/30/89', subject: 'RE: node 66-B is down',
      body: [
        'If node 66-B stops answering, use the backup line:',
        '',
        '    {y}(702) 555-0166{/}',
        '',
        'Let it ring. It always picks up eventually.',
        'Do not dial it after midnight.'
      ]
    }
  ],

  // ---------- the file library (view only) ----------
  files: [
    {
      name: 'FUNHOUSE.TXT', size: '1K', desc: 'About this board',
      text: [
        '{y}THE FUNHOUSE BBS{/}  --  est. 1989',
        '',
        'Sysop ........ xX_giggles_Xx',
        'Voice line ... none (he does not answer it)',
        'Data line .... (702) 555-0142',
        'Speed ........ 2400 baud',
        'Hours ........ 24 hrs, except when the sysop is asleep',
        '',
        'Fun fact: the sysop has never been seen without the nose.'
      ]
    },
    {
      name: 'PHONES.TXT', size: '1K', desc: 'Numbers worth knowing',
      text: [
        '{y}NUMBERS WORTH KNOWING{/}',
        '',
        'The Funhouse BBS ................. (702) 555-0142',
        'Mister Mustard corn dog hotline .. (702) 555-0199',
        'ClownOps backup node ............. (702) 555-0166   {r}(do not call){/}',
        '',
        '{k}last updated by: Dr_Vance{/}'
      ]
    }
  ],

  // ---------- who called recently ----------
  callers: [
    { who: 'BOZO_ROOT',       when: 'always online', note: '(was not asked)' },
    { who: 'custard_kid',     when: '10/30/89  9:12 PM' },
    { who: 'wahwah_wendy',    when: '10/30/89  4:40 PM' },
    { who: 'ringmaster_dave', when: '10/29/89  8:01 PM' },
    { who: 'Dr_Vance',        when: '10/31/89  2:14 AM', note: '{r}(hung up mid-sentence){/}' }
  ],

  // ---------- paging the sysop ----------
  page: [
    'Paging xX_giggles_Xx...',
    '...',
    '{y}xX_giggles_Xx:{/} hey. i am here. i am just not typing back.',
    '{y}xX_giggles_Xx:{/} read the message board. read ALL of it.',
    '{y}xX_giggles_Xx:{/} honk.'
  ],

  // ---------- the hidden backup line ----------
  hidden: [
    '{r}*** CLOWNOPS NODE 66-B ***{/}',
    '{k}300 baud. Authorized personnel only.{/}',
    '',
    'LOGIN: {y}Dr_Vance{/}',
    'LAST COMMAND: purge sector 6',
    'MAILBOX: 1 UNREAD',
    '',
    '> "if you are reading this i did not get out.',
    '>  the patch is on Kidnapster. the code starts with HONK.',
    '>  it ends in a number and a letter. you already know it.',
    '>  do not run it when they ask nicely."',
    '',
    '{r}CARRIER LOST{/}'
  ]
};
