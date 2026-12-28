// Jahr|Titel|Interpret. Vor der Zeile # international, danach deutsch.
const RAW=`1956|Hound Dog|Elvis Presley
1957|Jailhouse Rock|Elvis Presley
1958|Johnny B. Goode|Chuck Berry
1961|Stand by Me|Ben E. King
1963|Ring of Fire|Johnny Cash
1964|Oh, Pretty Woman|Roy Orbison
1965|(I Can't Get No) Satisfaction|The Rolling Stones
1965|Yesterday|The Beatles
1966|Paint It Black|The Rolling Stones
1967|Respect|Aretha Franklin
1968|Hey Jude|The Beatles
1969|Sweet Caroline|Neil Diamond
1969|Bad Moon Rising|Creedence Clearwater Revival
1970|Let It Be|The Beatles
1971|Take Me Home, Country Roads|John Denver
1971|Imagine|John Lennon
1972|Rocket Man|Elton John
1974|Waterloo|ABBA
1975|Bohemian Rhapsody|Queen
1976|Dancing Queen|ABBA
1977|Stayin' Alive|Bee Gees
1977|We Will Rock You|Queen
1978|Y.M.C.A.|Village People
1979|Highway to Hell|AC/DC
1979|Gimme! Gimme! Gimme!|ABBA
1979|I Was Made for Lovin' You|KISS
1980|Another One Bites the Dust|Queen
1980|Back in Black|AC/DC
1981|Don't Stop Believin'|Journey
1981|In the Air Tonight|Phil Collins
1982|Eye of the Tiger|Survivor
1982|Africa|Toto
1983|Sweet Dreams (Are Made of This)|Eurythmics
1983|Every Breath You Take|The Police
1984|Last Christmas|Wham!
1984|Footloose|Kenny Loggins
1984|Wake Me Up Before You Go-Go|Wham!
1986|The Final Countdown|Europe
1986|Livin' on a Prayer|Bon Jovi
1987|Never Gonna Give You Up|Rick Astley
1987|I Wanna Dance with Somebody|Whitney Houston
1988|Don't Worry, Be Happy|Bobby McFerrin
1989|Like a Prayer|Madonna
1990|Nothing Compares 2 U|Sinéad O'Connor
1990|Vogue|Madonna
1990|Ice Ice Baby|Vanilla Ice
1991|Smells Like Teen Spirit|Nirvana
1991|Losing My Religion|R.E.M.
1991|Enter Sandman|Metallica
1992|Rhythm Is a Dancer|Snap!
1992|I Will Always Love You|Whitney Houston
1993|What Is Love|Haddaway
1994|Zombie|The Cranberries
1994|All I Want for Christmas Is You|Mariah Carey
1995|Wonderwall|Oasis
1995|Gangsta's Paradise|Coolio
1996|Wannabe|Spice Girls
1997|Barbie Girl|Aqua
1997|Bitter Sweet Symphony|The Verve
1997|Angels|Robbie Williams
1998|...Baby One More Time|Britney Spears
1998|Believe|Cher
1999|I Want It That Way|Backstreet Boys
1999|Mambo No. 5|Lou Bega
1999|Californication|Red Hot Chili Peppers
2000|It's My Life|Bon Jovi
2000|Beautiful Day|U2
2000|Stan|Eminem
2001|Can't Get You Out of My Head|Kylie Minogue
2001|Whenever, Wherever|Shakira
2002|Lose Yourself|Eminem
2002|The Ketchup Song|Las Ketchup
2003|Crazy in Love|Beyoncé
2003|Hey Ya!|OutKast
2003|Seven Nation Army|The White Stripes
2003|Where Is the Love?|The Black Eyed Peas
2003|Dragostea din tei|O-Zone
2003|Numb|Linkin Park
2004|Yeah!|Usher
2004|American Idiot|Green Day
2004|Call on Me|Eric Prydz
2005|Hung Up|Madonna
2006|Hips Don't Lie|Shakira
2006|Crazy|Gnarls Barkley
2006|Rehab|Amy Winehouse
2007|Umbrella|Rihanna
2007|No One|Alicia Keys
2008|Viva la Vida|Coldplay
2008|Poker Face|Lady Gaga
2008|I'm Yours|Jason Mraz
2008|Sex on Fire|Kings of Leon
2008|Single Ladies|Beyoncé
2008|I Kissed a Girl|Katy Perry
2009|I Gotta Feeling|The Black Eyed Peas
2009|Bad Romance|Lady Gaga
2009|TiK ToK|Kesha
2009|Empire State of Mind|JAY-Z
2010|Rolling in the Deep|Adele
2010|Waka Waka|Shakira
2010|Love the Way You Lie|Eminem
2010|Barbra Streisand|Duck Sauce
2011|Party Rock Anthem|LMFAO
2011|Levels|Avicii
2011|Someone Like You|Adele
2011|We Found Love|Rihanna
2011|Somebody That I Used to Know|Gotye
2011|Call Me Maybe|Carly Rae Jepsen
2012|Gangnam Style|PSY
2012|Thrift Shop|Macklemore & Ryan Lewis
2012|Diamonds|Rihanna
2013|Wake Me Up|Avicii
2013|Get Lucky|Daft Punk
2013|Royals|Lorde
2013|Happy|Pharrell Williams
2013|Counting Stars|OneRepublic
2014|Uptown Funk|Mark Ronson
2014|Shake It Off|Taylor Swift
2014|Chandelier|Sia
2015|Hello|Adele
2015|Lean On|Major Lazer
2015|Sorry|Justin Bieber
2016|One Dance|Drake
2016|Can't Stop the Feeling!|Justin Timberlake
2016|Closer|The Chainsmokers
2016|Starboy|The Weeknd
2017|Shape of You|Ed Sheeran
2017|Despacito|Luis Fonsi
2017|Believer|Imagine Dragons
2017|Havana|Camila Cabello
2018|In My Mind|Dynoro
2018|God's Plan|Drake
2018|Shallow|Lady Gaga
2019|Blinding Lights|The Weeknd
2019|Dance Monkey|Tones and I
2019|bad guy|Billie Eilish
2020|Levitating|Dua Lipa
2020|Dynamite|BTS
2021|Bad Habits|Ed Sheeran
2021|Easy on Me|Adele
2021|Stay|The Kid LAROI
2022|As It Was|Harry Styles
2022|Anti-Hero|Taylor Swift
2022|I'm Good (Blue)|David Guetta
2022|Unholy|Sam Smith
2023|Flowers|Miley Cyrus
2023|vampire|Olivia Rodrigo
2023|Paint the Town Red|Doja Cat
2024|Espresso|Sabrina Carpenter
2024|Beautiful Things|Benson Boone
2024|Texas Hold 'Em|Beyoncé
2024|Birds of a Feather|Billie Eilish
2024|Too Sweet|Hozier
2024|APT.|ROSÉ
2024|Die with a Smile|Lady Gaga
2025|Abracadabra|Lady Gaga
2025|Ordinary|Alex Warren
2025|Golden|HUNTR/X
2025|The Fate of Ophelia|Taylor Swift
#
1965|Marmor, Stein und Eisen bricht|Drafi Deutscher
1969|Mendocino|Michael Holm
1972|Michaela|Bata Illic
1972|Fiesta Mexicana|Rex Gildo
1973|Der Junge mit der Mundharmonika|Bernd Clüver
1974|Griechischer Wein|Udo Jürgens
1974|Über den Wolken|Reinhard Mey
1976|Ein Bett im Kornfeld|Jürgen Drews
1976|Aber bitte mit Sahne|Udo Jürgens
1977|Mit 66 Jahren|Udo Jürgens
1979|Dschinghis Khan|Dschinghis Khan
1980|Santa Maria|Roland Kaiser
1981|Skandal im Sperrbezirk|Spider Murphy Gang
1981|Der Kommissar|Falco
1982|Ich war noch niemals in New York|Udo Jürgens
1982|Ich will Spaß|Markus
1982|Ein bißchen Frieden|Nicole
1982|Da Da Da|Trio
1983|99 Luftballons|Nena
1983|Sonderzug nach Pankow|Udo Lindenberg
1984|Männer|Herbert Grönemeyer
1984|Flugzeuge im Bauch|Herbert Grönemeyer
1984|1000 und 1 Nacht|Klaus Lage
1984|Fürstenfeld|STS
1985|Rock Me Amadeus|Falco
1988|Hier kommt Alex|Die Toten Hosen
1990|Verdammt, ich lieb' dich|Matthias Reim
1992|Die da!?!|Die Fantastischen Vier
1993|Schrei nach Liebe|Die Ärzte
1995|Sie ist weg|Die Fantastischen Vier
1996|Zehn kleine Jägermeister|Die Toten Hosen
1997|Engel|Rammstein
1997|Du hast|Rammstein
1998|Männer sind Schweine|Die Ärzte
1998|Guildo hat euch lieb|Guildo Horn
1999|MfG|Die Fantastischen Vier
1999|Anton aus Tirol|DJ Ötzi
1999|Maschen-Draht-Zaun|Stefan Raab
2000|Großer Bruder|Zlatko & Jürgen
2000|Wadde hadde dudde da?|Stefan Raab
2001|Sonne|Rammstein
2002|Mensch|Herbert Grönemeyer
2003|Für dich|Yvonne Catterfeld
2004|Symphonie|Silbermond
2004|Perfekte Welle|Juli
2005|Durch den Monsun|Tokio Hotel
2005|Emanuela|Fettes Brot
2005|Dieser Weg|Xavier Naidoo
2006|'54, '74, '90, 2006|Sportfreunde Stiller
2007|Vom selben Stern|Ich + Ich
2007|Ein Stern|DJ Ötzi
2008|Haus am See|Peter Fox
2009|Krieger des Lichts|Silbermond
2010|Satellite|Lena
2010|Geboren um zu leben|Unheilig
2011|Nur noch kurz die Welt retten|Tim Bendzko
2012|Tage wie diese|Die Toten Hosen
2012|Lila Wolken|Marteria
2013|Atemlos durch die Nacht|Helene Fischer
2014|Auf uns|Andreas Bourani
2014|Au revoir|Mark Forster
2014|Traum|Cro
2015|Astronaut|Sido
2015|Lieblingsmensch|Namika
2016|80 Millionen|Max Giesinger
2017|Was du Liebe nennst|Bausa
2018|Cordula Grün|Josh.
2018|Mama Laudaaa|Almklausi & Specktakel
2018|Je ne parle pas français|Namika
2019|Vermissen|Juju
2019|Deutschland|Rammstein
2019|Roller|Apache 207
2022|Layla|DJ Robin & Schürze
2023|Komet|Udo Lindenberg & Apache 207
2023|Friesenjung|Ski Aggu
2024|Bauch Beine Po|Shirin David`;
const SONGS=RAW.split('#').flatMap((p,d)=>p.trim().split('\n').map(l=>{const[y,t,a]=l.split('|');return{y:+y,t,a,d}}));
const norm=s=>s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss').replace(/[^a-z0-9]+/g,' ').trim();
// Sucht im iTunes-Ergebnis die passende Aufnahme und verwirft Cover, Karaoke und Remixe
function pick(results,s){
  const t=norm(s.t.replace(/\(.*?\)/g,' '))||norm(s.t),a=norm(s.a).split(' ').filter(w=>w!='the'&&w!='die')[0]||norm(s.a);
  const ok=results.filter(r=>r.previewUrl&&norm(r.artistName||'').includes(a)&&norm(r.trackName||'').includes(t)&&!/karaoke|tribute|cover|instrumental/i.test(r.trackName+' '+r.artistName+' '+r.collectionName));
  const bad=r=>/live|remix|mix\b|acoustic|version|edit|sped|slowed/i.test(r.trackName)?1:0;
  return ok.sort((x,y)=>bad(x)-bad(y))[0]||null;
}
