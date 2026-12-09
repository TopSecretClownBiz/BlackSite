// ============================================================
// CLOWN MAIL: THE MESSAGES
// Every email in the game lives here. To write a new one, copy one block and change the words.
//
//   id       a short unique name, no spaces (used to deliver it)
//   start    true  = already in the inbox when the game begins
//            false = waits until some program delivers it (see below)
//   from     the sender's name         addr   their address
//   date     the date shown in the list (a made-up in-game date)
//   subject  the subject line
//   body     the message. Keep the backticks ` at both ends. You can use real line breaks.
//   attach   (optional) files the player can save to Downloads:
//            { name: 'file.txt', kb: 1, type: 'TXT' }   (type is TXT, MP3, EXE, JPG, ...)
//
// HOW OTHER PROGRAMS DELIVER MAIL:
//   Add the message id to the saved list "blacksite.mail", like this:
//     const m = JSON.parse(localStorage.getItem('blacksite.mail') || '{}');
//     if (!m['some-id']) { m['some-id'] = { read: false }; localStorage.setItem('blacksite.mail', JSON.stringify(m)); }
//   Clown Mail shows it right away, even if it is already open.
//   (Kidnapster does this for its welcome note, if you want to see a working example.)
// ============================================================

const MESSAGES = [
  {
    id: 'welcome', start: true,
    from: 'BigTop Systems', addr: 'admin@bigtop.fundos',
    date: 'Mon 10/30/1989 9:00 AM',
    subject: 'Welcome to Clown Mail!',
    body: `Welcome to Clown Mail, NewUser_1989!

Clown Mail is the premier way to receive messages from friends, family, and other people who found your address.

A few tips:

  * Messages in bold are unread. Messages in plain text have been read. Messages in red are watching you.

  * Deleted mail goes to Deleted Items and can always be moved back. We never throw anything away. We insist.

  * Do not forward chain letters. See "FW: FW: FW:" in your inbox.

Your mailbox is 98% full. Of what, we cannot say.

Honk regards,
The BigTop Systems Team`
  },
  {
    id: 'corndog', start: true,
    from: 'Mister Mustard', addr: 'corndogs@mustard.fundos',
    date: 'Mon 10/30/1989 11:42 AM',
    subject: '*** YOU HAVE BEEN SELECTED: FREE CORN DOG ***',
    body: `CONGRATULATIONS NEWUSER_1989!!!

YOU ARE OUR 1,000,000TH VISITOR!!!
(We have had 3 visitors. You are visitor number 3.)

Print the attached coupon and redeem it at any Mister Mustard location.

LOCATIONS:
  1. Terms and conditions do not apply.

Do not ask where we get the corn dogs.

MISTER MUSTARD
"It's a dog. It's on a stick. Don't think."`,
    attach: [{ name: 'free_corn_dog_coupon.txt', kb: 1, type: 'TXT' }]
  },
  {
    id: 'chain', start: true,
    from: 'Aunt Peggy', addr: 'peggy_p@tumblenet.fundos',
    date: 'Mon 10/30/1989 3:17 PM',
    subject: 'FW: FW: FW: RE: Funny clown pic!!!',
    body: `>>>> FWD THIS TO 10 FRIENDS IN THE NEXT 5 MINUTES
>>>> OR A CLOWN WILL VISIT YOU TONIGHT

Brenda from my knitting circle did not forward this and now there is a clown in her house. She says hello. She says it is very quiet in there.

I do not know how it got my address. I do not know how it got my other address.

Please forward. Love, Aunt Peggy

PS: I think the clown is in my house too. Is that normal?

>>>> ----- Forwarded message -----
>>>> From: Brenda
>>>> Subject: RE: RE: help
>>>> hello? hello?`
  },
  {
    id: 'bounce', start: true,
    from: 'Mail Delivery Subsystem', addr: 'MAILER-DAEMON@bigtop.fundos',
    date: 'Tue 10/31/1989 2:15 AM',
    subject: 'Undeliverable: are you still there?',
    body: `Your message could not be delivered to:

    Dr_Vance

REASON: The mailbox has been offline since 10/31/1989 02:14 AM.

This is a permanent error. (It does not feel permanent.)

----- Original message follows -----

> are you still there?`
  },
  {
    // Not in the inbox at the start. Kidnapster delivers this the first time it opens.
    id: 'kidnapster-welcome', start: false,
    from: 'Kidnapster Support', addr: 'support@kidnapster.fundos',
    date: 'Tue 10/31/1989 12:01 AM',
    subject: 'Welcome to Kidnapster! Your account is active.',
    body: `Thank you for joining Kidnapster, NewUser_1989!

The rules are simple:

  1. Share files.
  2. Do not ask where the files come from.
  3. Do not look in the banner.

Your connection is rated EXCELLENT. Your connection is rated EXCELLENT. Your connection is rated EXCELLENT.

Share the love. Hide the evidence.

BigTop Inc.`
  }
];
