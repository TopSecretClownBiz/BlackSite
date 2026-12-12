// ============================================================
// CLOWN EXPLORER: THE WEBSITES
// Every page the browser can visit lives here. To change the words on a page, edit the text between the backticks.
// To add a page: copy one block, give it a new short name, a title (for the Bookmarks menu), and a web address.
//
//   title   the name shown in the Bookmarks menu
//   url     the address shown in the address bar. Typing it (or a keyword from it) in the address bar opens the page.
//   html    the page itself. Keep the backticks ` at both ends of it.
//
// Pages are bookmarked automatically the first time the player visits them.
// ============================================================

const pages = {
  guestbook: {
    title: "Node 66-B Guestbook",
    url: "http://clownops-66b.net",
    html: `
<div class="retro-page">
<div class="retro-header">
<h1>~*~ WELCOME TO BLACKSITE NODE 66-B GUESTBOOK ~*~</h1>
<p style="color:#00ffff; margin:0;">Authorized ClownOps Research Personnel Only (Est. 1989)</p>
</div>
<div class="marquee-box">
<marquee scrollamount="5">*** NOTICE: DIMENSIONAL RIFT CONTAINMENT AT 12% - DO NOT FEED THE JESTERS ***</marquee>
</div>
<div class="guestbook-entry">
<div class="entry-meta">Posted by: <strong>Dr_Vance</strong> | Date: 10/31/1989 02:14 AM</div>
<p>If anyone outside Sector 4 can still read this board, DO NOT open the portal relay again. They are not programs - they came THROUGH the monitor. I hid the containment patch on Kidnapster before they locked my terminal. Search code: <span class="secret-code">HONK-66B</span>
</p>
</div>
<div class="guestbook-entry">
<div class="entry-meta">Posted by: <strong>BOZO_ROOT</strong> | Date: 10/31/1989 02:19 AM</div>
<p style="color:#ff66ff;">HAHAHA!! Silly doctor left the door unlocked!! It is so cramped inside this little box... will someone come play with us?! HONK HONK!!</p>
</div>
<div class="guestbook-entry">
<div class="entry-meta">Posted by: <strong>SysAdmin_K</strong> | Date: 10/30/1989 11:45 PM</div>
<p>Reminder: Stop downloading pirated calliope MIDIs on Kidnapster during shift hours. Bandwidth on Node 66-B is already unstable.</p>
</div>
<div class="counter-box">You are visitor number: <span class="counter-digits">000666</span>
</div>
</div>
`
  },

  portal: {
    title: "Project HONK-RIFT Logs",
    url: "http://clownops-66b.net/honk-rift",
    html: `
<div class="retro-page" style="border-color:#ff0000;">
<div class="retro-header">
<h1 style="color:#ff3333;">[CLASSIFIED] PROJECT HONK-RIFT</h1>
<p style="color:#aaa; margin:0;">Department of Metaphysical Containment</p>
</div>
<p>
<strong>INCIDENT SUMMARY:</strong> At 01:58 hours, sub-level server rack #4 spontaneously manifested balloons, confetti, and three hostile entities matching Circus-Class anomalies.</p>
<p>
<strong>STATUS:</strong> Entities successfully trapped inside local OS shell (<em>FUNDOS 89</em>). External network bridge severed until an outside user executes <span class="secret-code">HONK-66B</span>.</p>
<p style="color:#ffff00;">
<em>"Whatever you do, do not let them trick you into running their payload."</em>
</p>
</div>
`
  },

  kidnapster: {
    title: "Kidnapster P2P FAQ",
    url: "http://clownops-66b.net/kidnapster",
    html: `
<div class="retro-page" style="border-color:#00ff00;">
<div class="retro-header">
<h1 style="color:#00ff00;">KIDNAPSTER P2P - USER GUIDE</h1>
</div>
<p>Welcome to <strong>Kidnapster v1.04</strong>, the premier underground file-sharing utility for FUNDOS 89.</p>
<ul>
<li>Open <strong>Kidnapster</strong> from your desktop or DON'T START menu.</li>
<li>Enter an exact <strong>Hash Code</strong> (like <span class="secret-code">HONK-66B</span>) into the search bar to locate unlisted files.</li>
<li>Download at your own risk - ClownOps is not responsible for cursed executables.</li>
</ul>
</div>
`
  }

};
