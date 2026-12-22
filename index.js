(()=>{
/**
 * Badgespoof 1.9.9 by sy — Endcord/Revenge/Bunny.
 * Full Discord detectables catalog (CDN ~25k / ~10k hooked).
 * Venus-style hooked games via science.
 * Full audit 1.9.9: pickGames id-dedupe, stream finite ms, empty-pool guards, progress tick cleanup.
 * Variety 25k · hours 9e12 · events fixed/game.
 */
var storage=vendetta.plugin.storage,logger=vendetta.logger,metro=vendetta.metro,ui=vendetta.ui||{};
function log(){try{var a=["[Badgespoof]"];for(var i=0;i<arguments.length;i++)a.push(arguments[i]);if(logger&&logger.log)logger.log.apply(logger,a);}catch(_e){}}
function toast(m){try{if(ui.toasts&&ui.toasts.showToast)ui.toasts.showToast(String(m));}catch(_e){}log("toast:",m);}
function fbp(){try{if(metro.findByProps)return metro.findByProps.apply(metro,arguments);}catch(_e){}return null;}
function fbs(n){try{if(metro.findByStoreName)return metro.findByStoreName(n);}catch(_e){}return null;}

var API="https://discord.com/api/v9";
var SCIENCE=API+"/science";
var ME_ANALYTICS=API+"/users/@me?with_analytics_token=true";
var GAMES_CDN="https://cdn.discordapp.com/detectables/games.json";
var UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) discord/1.0.9266 Chrome/156.0.8078.80 Electron/42.11.11 Safari/537.36";
var BUILD=675174;
var SCIENCE_BATCH=2,SCIENCE_DELAY=500,SCIENCE_WOBBLE=150,MAX_SESSION_MS=6*3600*1000,MAX_EVENTS_PER_POST=16;
var MAX_GAMES_SAFE=250,MAX_GAMES_HARD=999999999,MAX_VARIETY_HARD=25000;
var MAX_HOURS=9000000000000,MAX_STREAM_HOURS=9000000000000,MAX_STREAM_CHUNKS=48;
var MAX_EVENTS_PER_GAME=5;

var FALLBACK=[["356875221078245376", "Overwatch", "overwatch.exe", true], ["356875762940379136", "World of Warcraft", "_retail_/wow.exe", true], ["356875890958925834", "Hearthstone", "hearthstone.exe", true], ["356875988589740042", "Dota 2", "osx64/dota2.app", true], ["356876590342340608", "Rainbow Six Siege", "tom clancy's rainbow six siege/rainbowsix.exe", true], ["356877880938070016", "Rocket League", "rocketleague.exe", true], ["356878860190613504", "Heroes of the Storm", "heroes.app", true], ["356879032584896512", "Garry's Mod", ">hl2_osx", true], ["356881342321000448", "Z1: Battle Royale", "h1z1 king of the kill/h1z1.exe", true], ["356887282982191114", "ARK: Survival Evolved", "shootergame.exe", true], ["356888453796986880", "Path of Exile", "path of exile/pathofexilesteam.exe", true], ["356888577310851072", "Team Fortress 2", ">hl2_osx", true], ["356889262362329098", "FINAL FANTASY XIV ONLINE", "boot/ffxivboot.exe", true], ["356942674672091136", "Geometry Dash", "geometrydash.exe", true], ["356943187589201930", "Dolphin", "dolphin.exe", true], ["356944273133928458", "Brawlhalla", "brawlhalla.app", true], ["356953358952562688", "The Walking Dead", "walkingdead101.exe", true], ["356953520278339584", "Sonic Mania", "sonicmania.exe", true], ["356954034701205504", "Golf With Your Friends", "golf with your friends.exe", true], ["356954111901433856", "Cities: Skylines", "cities.exe", true], ["356954176338788352", "Arma 3", "arma 3/arma3_x64.exe", true], ["356954277803065354", "Left 4 Dead 2", ">hl2_osx", true], ["357606193918771210", "Project 64", "project64.exe", true], ["357606832899883008", "RuneScape", "osbuddy64.exe", true], ["357607133254254632", "Dead by Daylight", "deadbydaylight-egs-shipping.exe", true], ["357607478105604096", "War Thunder", "aces.exe", true], ["358417041981571082", "Battlefield 1", "bf1.exe", true], ["358420454764969994", "The Binding of Isaac: Rebirth", "the binding of isaac rebirth.app", true], ["358421399670358026", "Black Squad", "steam/steamapps/common/black squad/binaries/win32/steamlauncher.exe", true], ["358421573071536128", "HIVESWAP: Act 1", "hiveswap-act1.exe", true], ["358421669603311616", "Hearts of Iron IV", "hoi4.exe", true], ["358421781398421514", "Blade & Soul", "bns/bin64/client.exe", true], ["358421904601776138", "Sid Meier's Civilization V", "civilizationv_dx11.exe", true], ["358422012990849024", "SMITE", "smiteeac.exe", true], ["358422126602223616", "Factorio", "factorio.exe", true], ["358425751197974528", "Diablo III", "diablo iii.exe", true], ["358425800766128128", "StarCraft II: Battle Chest", "sc2.app", true], ["359507724196773888", "The Elder Scrolls V: Skyrim", "skyrim special edition/skyrimselauncher.exe", true], ["359507798930751488", "Tom Clancy's The Division", "thedivision.exe", true], ["359508004078616586", "Don't Starve Together", "don't starve together/bin/dontstarve.exe", true], ["359508342571401216", "ShellShock Live", "shellshocklive.exe", true], ["359508404034600990", "Space Engineers", "spaceengineers.exe", true], ["359508941782122496", "Portal 2", "portal2.exe", true], ["359509007423242240", "The Sims 4", "ts4_x64.exe", true], ["359509332490059776", "Call of Duty: Black Ops III", "call of duty black ops iii/boiii.exe", true], ["359509387670192128", "Stardew Valley", "stardew valley/stardew valley.exe", true], ["359509500199436288", "DARK SOULS III", "darksoulsiii.exe", true], ["359509666876751872", "Counter-Strike: Source", "counter-strike source/hl2.exe", true], ["359509759642042378", "Fallout 4", "fallout4.exe", true], ["359509858728542208", "Fallout: New Vegas", "falloutnv.exe", true], ["359510095811444736", "MapleStory", "maple/maplestory.exe", true], ["359510249486417920", "The Witcher 3: Wild Hunt", "witcher3.exe", true], ["359510373361254400", "Half-Life 2", "hl2hl2.exe", true], ["359510680459673610", "Battlefield 4", "bf4.exe", true], ["359510740878491658", "XCOM 2", "xcom2.exe", true], ["359511228445491200", "Guild Wars 2", "gw2-64.exe", true], ["359801269008859136", "The Elder Scrolls V: Skyrim - Special Edition", "skyrim special edition/skyrimse.exe", true], ["363408634568376320", "Outlast", "olgame.exe", true], ["363408709495291934", "Depth", "depthgame.exe", true], ["363408834095742976", "Tabletop Simulator", "tabletop simulator.exe", true], ["363408909962182683", "Stellaris", "stellaris.exe", true], ["363409000399634432", "Trove", "trove/glyphclientapp.exe", true], ["363409129643180032", "Gang Beasts", "gang beasts.exe", true], ["363409179668512788", "The Forest", "theforest.exe", true], ["363409417632481280", "Europa Universalis IV", "eu4.exe", true], ["363409453699170304", "Town of Salem", "townofsalem.exe", true], ["363409532480913408", "Robocraft", "robocraftclient.exe", true], ["363409575321403402", "Golf It!", "golfit-win64-shipping.exe", true], ["363409615620407316", "Shadowverse", "shadowverse.exe", true], ["363409643973771264", "7 Days to Die", "7daystodie.exe", true], ["363409749175173120", "Killing Floor 2", "kfgame.exe", true], ["363409793119158272", "StarCraft", "starcraft.exe", true], ["363409849859571722", "UNDERTALE", "undertale.exe", true], ["363411278527594516", "Business Tour - Online Multiplayer Board Game", "businesstour.exe", true], ["363411364552638464", "Fallout Shelter", "falloutshelter.exe", true], ["363411395854991400", "Slime Rancher", "slimerancher.exe", true], ["363411421553360896", "Last Man Standing", "lms.exe", true], ["363411468441354240", "Titanfall 2", "titanfall2.exe", true], ["363412167934083072", "Star Wars Battlefront", "starwarsbattlefront.exe", true], ["363412302998929418", "Mount & Blade: Warband", "wse/wseloader.exe", true], ["363412489599188992", "Star Wars: The Old Republic", "swtor.exe", true], ["363412528308682752", "PlanetSide 2", "planetside2_x86.exe", true], ["363412675650125825", "Psychonauts", "psychonauts.exe", true], ["363412728888557568", "Call of Duty: World at War", "installers/pbsvc.exe", true], ["363412799117852672", "Crossout Remastered", "crossout-d3d9.exe", true], ["363412841862266880", "Dofus", "dofus.exe", true], ["363413176605212682", "Comedy Night", "comedy night.exe", true], ["363413202090065920", "Enter the Gungeon", "enter the gungeon/etg.exe", true], ["363413225578037248", "Elite: Dangerous", "elitedangerous64.exe", true], ["363413310474813450", "Wizard101", "wizard101.exe", true], ["363413365667921930", "AdVenture Capitalist", "adventure-capitalist.exe", true], ["363413389021675530", "Age of Empires II: HD Edition", "age2_x1.exe", true], ["363413402300710912", "EVE Online", "eve online.app", true], ["363413452976553984", "Heat Signature", "heat_signature.exe", true], ["363413465584500737", "RimWorld", "rimworldwin.exe", true], ["363413743335374859", "BeamNG.drive", "beamng.drive.x64.exe", true], ["363413834301571072", "Sid Meier's Civilization VI", "civilizationvi.exe", true], ["363413894602948608", "The Elder Scrolls Online", "launcher/bethesda.net_launcher.exe", true], ["363413961967927306", "DOOM", "doomx64.exe", true], ["363414030188150801", "FTL: Faster Than Light", "ftlgame.exe", true], ["363414084542005258", "Realm of the Mad God", "realm of the mad god.exe", true], ["363414140502671360", "Just Cause 3", "justcause3.exe", true], ["363414173457186826", "Portal", "hl2p.exe", true], ["363414398129274890", "FIFA 17", "fifa17.exe", true], ["363414443129831444", "Dragon Ball: Xenoverse 2", "db xenoverse 2/xv2ins.exe", true], ["363414482615271434", "Friday the 13th: The Game", "summercamp.exe", true], ["363414635812093962", "Prison Architect", "prison architect.exe", true], ["363414667797725184", "Tekken 7", "tekkengame-win64-shipping.exe", true], ["363414712186306560", "The Escapists 2", "theescapists2.exe", true], ["363414742661988352", "Crusader Kings II", "ck2game.exe", true], ["363414852410015744", "Microtransaction Simulator", "microtransaction_simulator/microsimulator.exe", true], ["363424997080956928", "Middle-earth: Shadow of Mordor", "shadowofmordor.exe", true], ["363425113879609344", "Metal Gear Solid V: The Phantom Pain", "mgsvtpp.exe", true], ["363425133274333214", "Idle Champions of the Forgotten Realms", "idledragons.exe", true], ["363425169051615262", "HuniePop", "huniepop.exe", true], ["363425213905371146", "Ultimate Chicken Horse", "ultimatechickenhorse.exe", true], ["363425276300099584", "NieR:Automata", "nierautomata.exe", true], ["363426741269692416", "DARK SOULS II: Scholar of the First Sin", "game/x360ce_x64.exe", true], ["363426802640617482", "Total War: Warhammer II", "warhammer2.exe", true], ["363426862363574272", "Skullgirls", "skullgirls.exe", true], ["363426921612181504", "Farming Simulator 17", "farmingsimulator2017game.exe", true], ["363427044333191169", "100% Orange Juice", "100orange.exe", true], ["363427270024626176", "Call of Duty: Black Ops II", "call of duty black ops ii/t6mp.exe", true], ["363427419249442816", "Sonic Adventure 2", "sonic2app.exe", true], ["363427574707257354", "Dishonored", "dishonored.exe", true], ["363427674309263360", "Sven Co-op", "svencoop.exe", true], ["363427800088313856", "Tower Unite", "tower-win64-shipping.exe", true], ["363427839137153024", "Dying Light", "dyinglightgame.exe", true], ["363427969324023808", "Chivalry: Medieval Warfare", "cmw.exe", true], ["363428011980357632", "Squad", "squad/squadgame/binaries/win64/squadgame.exe", true], ["363428060604792832", "ASTRONEER", "astro-win64-shipping.exe", true], ["363428103919239168", "Creativerse", "creativerse.exe", true], ["363428220617621504", "Oddworld: Abe's Oddysee", "oddworld abes oddysee/abewin.exe", true], ["363428336749379604", "Tom Clancy's Ghost Recon: Wildlands", "grw.exe", true], ["363429268577058816", "Warhammer: End Times - Vermintide", "vermintide.exe", true], ["363429388156403712", "Killing Floor", "killingfloor.exe", true], ["363429406376722442", "Kerbal Space Program", "ksp_x64.exe", true], ["363429423728427008", "Rise of the Tomb Raider", "rottr.exe", true], ["363429491034554368", "Infestation: The New Z", "thenewz.exe", true], ["363429532377677824", "Mirage: Arcane Warfare", "tbl-win64-shipping.exe", true], ["363429654540845056", "Fistful of Frags", "fistful of frags/sdk/hl2.exe", true], ["363429717698936852", "Star Wars Battlefront II", "starwarsbattlefrontii.exe", true], ["363430002181668864", "Cuphead", "cuphead.exe", true], ["363430045970071552", "Naruto Shippuden: Ultimate Ninja Storm 4", "naruto shippuden ultimate ninja storm 4/x360ce.exe", true], ["363430088521547786", "TERA", "tera.exe", true], ["363430103306338304", "Saints Row IV", "saintsrowiv.exe", true], ["363430239134547978", "Absolver", "absolver-win64-shipping.exe", true], ["363430260810973194", "Total War: Warhammer", "total war warhammer/launcher/launcher.exe", true], ["363430304746176512", "Scrap Mechanic", "scrapmechanic.exe", true], ["363430471322828800", "Oxygen Not Included", "oxygennotincluded.exe", true], ["363430548028522496", "Half-Life", "hl.exe", true], ["363430560942653440", "Nuclear Throne", "nuclearthrone.exe", true], ["363430673694064640", "No More Room in Hell", "no more room in hell/sdk/hl2.exe", true], ["363430739456425994", "The Sims 3", "ts3w.exe", true], ["363430797257998356", "Divinity: Original Sin - Enhanced Edition", "divinity original sin/bin/eocapp.exe", true], ["363430881811234816", "Ravenfield", "ravenfield.exe", true], ["363430904867192832", "Life Is Strange", "lifeisstrange.exe", true], ["363431029484027904", "Hollow Knight", "hollow_knight.exe", true], ["363431107527704576", "Saints Row: The Third", "saintsrowthethird_dx11.exe", true], ["363431197960962049", "Planet Coaster", "planetcoaster.exe", true], ["363431216000532480", "Dishonored 2", "dishonored2.exe", true], ["363431307629559808", "Clustertruck", "clustertruck.exe", true], ["363431341599096842", "Crush Crush", "crushcrush.exe", true], ["363431403469144064", "Battlefield 3", "bf3.exe", true], ["363431447119527956", "WWII Online", "wwiionline/ww2.exe", true], ["363431541336047616", "Company of Heroes 2", "reliccoh2.exe", true], ["363431556301193216", "Realm Grinder", "realmgrinderdesktop.exe", true], ["363431703504748544", "Project CARS", "pcars64.exe", true], ["363431787214536704", "Half-Life: C.A.G.E.D.", "half_life_caged/hl.exe", true], ["363431817312731136", "Guitar Hero III: Legends of Rock", "gh3.exe", true], ["363445589247131668", "ROBLOX", "roblox.exe", true], ["363447565905166336", "Grand Theft Auto: San Andreas", "gta_sa.exe", true], ["372438022647578634", "Destiny 2", "destiny2.exe", true], ["372440317493903380", "Hob", "hob.exe", true], ["372825995084038144", "Fallout: A Post Nuclear Role Playing Game", "falloutw.exe", true], ["372826898465685519", "Middle-earth: Shadow of War", "shadowofwar.exe", true], ["376171871873400832", "Wolfenstein: The New Order", "wolfneworder_x64.exe", true], ["376180187806695462", "Day of Infamy", "dayofinfamy.exe", true], ["376180386801123358", "Deceit", "deceit.exe", true], ["376180518749995028", "Darkest Dungeon", "darkest.exe", true], ["376180724291731472", "Bendy and the Ink Machine", "batim.exe", true], ["376181155868966912", "Besiege", "besiege.exe", true], ["376181248596508672", "Life Is Strange: Before the Storm", "life is strange - before the storm.exe", true], ["376181312890863616", "Guns Up!", "guns up.exe", true], ["385537545276096522", "H1Z1", "h1z1/h1z1_be.exe", true], ["385537699366305792", "Yu-Gi-Oh! Duel Links", "yu-gi-oh! duel links/dlpc.exe", true], ["385537854320934922", "FIFA 18", "fifa18.exe", true], ["385537957806866432", "Sanctum 2", "sanctumgame-win32-shipping.exe", true], ["385538103831429120", "Human: Fall Flat", "human.exe", true], ["385538388419280896", "Assassin's Creed Origins", "acorigins.exe", true], ["385538625221165056", "CS2D", "cs2d.exe", true], ["385538682184269834", "Wolfenstein II: The New Colossus", "newcolossus_x64vk.exe", true], ["385538724592746496", "DayZ", "dayz_x64.exe", true], ["385538840162467860", "Br\u00fctal Legend", "brutallegend.exe", true], ["387375748262002710", "Zombidle: Remonstered", "zombidle.exe", true], ["387376045269057564", "Shadowrun: Hong Kong - Extended Edition", "srhk.exe", true], ["387402304158040074", "Rising Storm 2: Vietnam", "vngame.exe", true], ["387402716965634066", "The Bureau: XCOM Declassified", "thebureau.exe", true], ["387402920238383122", "Elsword", "data/x2.exe", true], ["387403734080159763", "Total War: Rome II", "rome2.exe", true], ["389964632527339534", "Freddy Fazbear's Pizzeria Simulator", "freddy fazbear's pizzeria simulator/pizzeria simulator.exe", true], ["389968138688659466", "Getting Over It with Bennett Foddy", "getting over it/gettingoverit.exe", true], ["390293569832878098", "Guns of Icarus Online", "gunsoficarusonline.exe", true], ["390293932199772160", "Guns of Icarus Alliance", "gunsoficarusonline.exe", true], ["393178973129015328", "Zombidle: REMONSTERED", "zombidle.exe", true], ["393511930838515742", "Guns N' Boxes", "gunsnboxes.exe", true], ["398632010442211348", "VRChat", "vrchat/start_protected_game.exe", true], ["403373728290963478", "War Trigger 3", "red crucible firestorm/red crucible.exe", true], ["406637677199360030", "Assassin's Creed IV Black Flag", "ac4bfsp.exe", true], ["406637848297472017", "Escape from Tarkov", "escapefromtarkov.exe", true], ["406637935417622558", "SCP: Secret Laboratory", "scpsl.exe", true], ["406638043894775819", "They Are Billions", "theyarebillions.exe", true], ["406638150857785344", "The Long Dark", "tld.exe", true], ["406638244835622912", "Pok\u00e9mon Trading Card Game Online", "pokemon trading card game online.exe", true], ["406638362196312074", "Kingdom: Classic", "kingdom.exe", true], ["406643893007024149", "Don't Starve", "dontstarve.exe", true], ["406644036963663890", "Long Live Santa!", "long live santa.exe", true], ["406645058599780368", "Kingdoms and Castles", "kingdomsandcastles.exe", true], ["406645260987662366", "Broforce", "broforce_beta.exe", true], ["406645350506561547", "CrossFire BR", "crossfire br/crossfire.exe", true], ["406645401437863936", "Neverwinter", "neverwinter/live/gameclient.exe", true], ["406645450863804416", "Tibia", "tibia.exe", true], ["406645580375392256", "Papers, Please", "papersplease.exe", true], ["406645631864537088", "Closers", "closers/cw.exe", true], ["406645798680657920", "Spore", "sporeapp.exe", true], ["406645878980476928", "Plague Inc: Evolved", "plagueincevolved.exe", true], ["406645950782636041", "Borderlands: The Pre-Sequel", "borderlandspresequel.exe", true], ["406646037571436544", "Hotline Miami", "hotlinemiami.exe", true], ["406646102297804826", "Homefront", "homefront.exe", true], ["406646161563189258", "theHunter: Call of the Wild", "thehuntercotw_f.exe", true], ["406646264093212682", "Tomb Raider", "tombraider.exe", true], ["406646308309434378", "The Binding of Isaac", "binding_of_isaac.exe", true], ["406646387875250186", "We Were Here", "we were here.exe", true], ["406646471098892298", "This War of Mine", "this war of mine.exe", true], ["406646550731816960", "Hotline Miami 2: Wrong Number", "hotlinemiami2.exe", true], ["410909667334684672", "Wulverblade", "wulverblade.exe", true], ["418232964783144980", "Hand Simulator", "hand simulator.exe", true], ["419267878014025728", "Kingdom Come: Deliverance", "kingdomcomedeliverance/bin/win64/kingdomcome.exe", true], ["419268865667629056", "Dragon Ball FighterZ", "win64/red-win64-shipping.exe", true], ["419271532087607296", "Battalion Legacy", "win64/battalionclient-win64-shipping.exe", true], ["419272031960432651", "World of Tanks: Blitz", "wotblitz.exe", true], ["421150676710588416", "Dark Souls: Prepare to Die Edition", "dark souls prepare to die edition/data/darksouls.exe", true], ["421150683329462272", "Total War: Arena", "total_war_arena/arena.exe", true], ["421150694683312138", "Doki Doki Literature Club!", "ddlc.exe", true], ["421150698168909834", "Borderlands 2", "borderlands2.exe", true], ["421858437039783936", "SoulWorker", "soulworker.exe", true], ["424719708785344525", "Warcraft III: Reign of Chaos", "warcraft iii.app", true], ["425433703041335346", "Assassin's Creed Chronicles: China", "accgame-win32-shipping.exe", true], ["425434983080001556", "Assassin's Creed Rogue", "acc.exe", true], ["425435152634609664", "Assassin's Creed Unity", "assassin's creed unity/acu.exe", true], ["425435232788021258", "Assassin's Creed Brotherhood", "acbmp.exe", true], ["425436928041680931", "Assassin's Creed Revelations", "acrsp.exe", true], ["425437076188561408", "Batman: Arkham Knight", "batmanak.exe", true], ["425437243822571550", "Batman: Arkham Origins", "batmanorigins.exe", true], ["425437344758366216", "Batman: Arkham VR", "arkhamvr.exe", true], ["425437404854222858", "Beyond Good & Evil", "bge.exe", true], ["425437484735004682", "F.E.A.R.", "fear.exe", true], ["425437598836719616", "F.E.A.R. 2: Project Origin", "fear2.exe", true], ["425437856169721856", "F.E.A.R. 3", "f.e.a.r. 3.exe", true], ["425437906363219968", "Far Cry", "farcry.exe", true], ["425437961669181477", "Far Cry 2", "farcry2.exe", true], ["425438134709518336", "Far Cry 4", "farcry4.exe", true], ["425438207631556608", "Far Cry: Primal", "fcprimal.exe", true], ["425438403819995145", "For Honor", "forhonor.exe", true], ["425438526491066388", "Injustice: Gods Among Us - Ultimate Edition", "injustice.exe", true], ["425438596883939328", "Just Dance 2017", "jd2017.exe", true], ["425439134551900190", "LEGO The Hobbit", "legohobbit.exe", true], ["425439198733008896", "LEGO Worlds", "lego_worlds_dx11.exe", true], ["425439256001904650", "Mad Max", "madmax.exe", true], ["425439413972238366", "Mortal Kombat: Komplete Edition", "mkke.exe", true], ["425439470075117573", "Mortal Kombat X", "mk10.exe", true], ["425439545983500288", "Rayman Legends", "rayman legends.exe", true], ["425439593882714133", "Rayman Origins", "rayman origins.exe", true], ["425439633917214720", "Rocksmith 2014 Edition: Remastered", "rocksmith2014/rocksmith2014.exe", true], ["425439683938353162", "Scribblenauts Unlimited", "scribblenauts/scribble.exe", true], ["425439790746566666", "Steep", "steep.exe", true], ["425439876939382804", "The Crew", "thecrew.exe", true], ["425439950553481216", "The LEGO Movie Videogame", "legoemmet.exe", true], ["425440004983226378", "Tom Clancy's Ghost Recon: Future Soldier", "future soldier dx11.exe", true], ["425440094263050250", "Tom Clancy's Splinter Cell", "splintercell.exe", true], ["425440144829448192", "Tom Clancy's Splinter Cell: Blacklist", "blacklist_dx11_game.exe", true], ["425440195966664704", "TrackMania Turbo", "trackmaniaturbo.exe", true], ["425440259539599390", "Trials Fusion", "trials_fusion.exe", true], ["425440319509626881", "Watch_Dogs", "watch_dogs.exe", true], ["425440363688493066", "Watch Dogs 2", "watchdogs2.exe", true], ["425440525286637577", "Fade to Silence", "whitesilence-win64-shipping.exe", true], ["425440563337232394", "Impossible Creatures", "impossible creatures/ic.exe", true], ["425440642173239296", "Ori and the Blind Forest: Definitive Edition", "oride.exe", true], ["425440700335915028", "Red Faction", "redfaction.exe", true], ["425440832238387200", "The Guild 3", "guild3.exe", true], ["425440941793345536", "Firewatch", "firewatch.exe", true], ["425441014292152320", "The Witness", "witness64_d3d11.exe", true], ["425441094482919464", "The Talos Principle", "talos.exe", true], ["425441321512075264", "The Surge", "thesurge.exe", true], ["425441408242155530", "Rebel Galaxy", "rebelgalaxysteam.exe", true], ["425441448410873866", "Fractured Space", "spacegame-win64-shipping.exe", true], ["425441571656433664", "Hyper Light Drifter", "hyperlightdrifter.exe", true], ["425441650878316564", "Stonehearth", "stonehearth.exe", true], ["425441688152965142", "Obduction", "obduction-win64-shipping.exe", true], ["425441726736629760", "Shovel Knight", "shovelknight.exe", true]];
var allGames=[],hookedGames=[];
var analytics="",seq=0,hbSession="",launchSig="",clientLaunchId="";
var _realXspCache="",_realXspAt=0;
var busy=false,stopFlag=false,jobId=0,progressIv=null;
var lastStatus="idle";
var stats={ok:0,fail:0,events:0,batches:0,done:0,total:0};
var catalogMeta={total:0,hooked:0,source:"none",newGames:0,lastFetch:0};
var catalogTimer=null;
var knownIds={};
var catalogLoading=false;
var M={React:null,RN:null,Forms:null,Auth:null};
var defaultsInited=false;

function uuid(){try{if(typeof crypto!=="undefined"&&crypto.randomUUID)return crypto.randomUUID();}catch(_e){}return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(c){var r=Math.random()*16|0;return(c==="x"?r:(r&0x3|0x8)).toString(16);});}
function sleep(ms){return new Promise(function(r){setTimeout(r,Math.max(0,ms|0));});}
function nextSeq(){seq+=1;return seq;}
function shuffle(arr){var a=arr.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}

function ensureOnce(){
  if(defaultsInited)return;
  defaultsInited=true;
  try{
    if(typeof storage.hours!=="number"||!(storage.hours>=0))storage.hours=10;
    else storage.hours=clampHours(storage.hours);
    if(typeof storage.gamesCount!=="number")storage.gamesCount=40;
    else storage.gamesCount=clampGames(storage.gamesCount);
    if(typeof storage.varietyCount!=="number")storage.varietyCount=40;
    else storage.varietyCount=clampVariety(storage.varietyCount);
    if(typeof storage.streamHours!=="number"||!(storage.streamHours>0))storage.streamHours=5;
    else storage.streamHours=clampInt(storage.streamHours,1,MAX_STREAM_HOURS);
    if(typeof storage.streamChunks!=="number"||!(storage.streamChunks>0))storage.streamChunks=8;
    else storage.streamChunks=clampInt(storage.streamChunks,1,MAX_STREAM_CHUNKS);
    if(typeof storage.preferReal!=="boolean")storage.preferReal=true;
    if(typeof storage.safeMode!=="boolean")storage.safeMode=true;
    if(typeof storage.autoFetch!=="boolean")storage.autoFetch=true;
    if(typeof storage.fetchSec!=="number"||!(storage.fetchSec>0))storage.fetchSec=60;
    if(typeof storage.fetchSec!=="number"||!(storage.fetchSec>0))storage.fetchSec=60;
    if(typeof storage.locale!=="string")storage.locale="en-US";
    if(typeof storage.lastCatalogFetch!=="number")storage.lastCatalogFetch=0;
    if(typeof storage.lastCatalogTotal!=="number")storage.lastCatalogTotal=0;
    if(typeof storage.lastCatalogHooked!=="number")storage.lastCatalogHooked=0;
  }catch(_e){}
}
function readNum(key,defv){try{var n=Number(storage[key]);if(storage[key]===""||storage[key]==null)return defv;return isFinite(n)?n:defv;}catch(_e){return defv;}}
function clampInt(n,lo,hi){n=Number(n);if(!isFinite(n)||n!==n)n=lo;n=Math.floor(n);if(n<lo)n=lo;if(n>hi)n=hi;return n;}
function clampHours(n){return clampInt(n,1,MAX_HOURS);}
function clampGames(n){return clampInt(n,0,MAX_GAMES_HARD);}
function clampVariety(n){return clampInt(n,0,MAX_VARIETY_HARD);}
function startProgressTick(bumpFn){
  try{if(progressIv)clearInterval(progressIv);}catch(_e){}
  progressIv=null;
  try{
    progressIv=setInterval(function(){
      try{if(typeof bumpFn==="function")bumpFn();}catch(_b){}
    },500);
  }catch(_e2){}
}
function stopProgressTick(){
  try{if(progressIv)clearInterval(progressIv);}catch(_e){}
  progressIv=null;
}
function preferReal(){try{return storage.preferReal!==false;}catch(_e){return true;}}

function resolveMods(){
  try{M.React=(metro.common&&metro.common.React)||fbp("useState","useEffect","createElement");}catch(_e){}
  try{M.RN=(ui.components&&ui.components.General)||(metro.common&&metro.common.ReactNative)||fbp("View","Text","ScrollView");}catch(_e2){}
  try{M.Forms=(ui.components&&ui.components.Forms)||fbp("FormSection","FormRow","FormSwitch","FormInput")||fbp("FormRow","FormInput","FormSwitch");}catch(_e3){}
  try{M.Auth=fbs("AuthenticationStore")||fbp("getToken")||fbp("getToken","getId");}catch(_e4){}
}
function getToken(){
  try{if(M.Auth&&typeof M.Auth.getToken==="function"){var t=M.Auth.getToken();if(t&&String(t).length>20)return String(t).replace(/^Bot\s+/i,"").trim();}}catch(_e){}
  try{var m=fbp("getToken");if(m&&m.getToken){var t2=m.getToken();if(t2)return String(t2).replace(/^Bot\s+/i,"").trim();}}catch(_e2){}
  return "";
}
function isMobileClient(){
  try{
    if(M.RN&&(M.RN.Platform||M.RN.View))return true;
    if(typeof navigator!=="undefined"&&navigator.product==="ReactNative")return true;
  }catch(_e){}
  return false;
}
function getRealXsp(){
  var now=Date.now();
  if(_realXspCache&&(now-_realXspAt)<60000)return _realXspCache;
  try{
    var m=fbp("getSuperPropertiesString")||fbp("getSuperProperties","getSuperPropertiesString");
    if(m&&typeof m.getSuperPropertiesString==="function"){
      var s=m.getSuperPropertiesString();
      if(s&&typeof s==="string"&&s.length>12){_realXspCache=s;_realXspAt=now;return s;}
    }
  }catch(_e){}
  try{
    var m2=fbp("encode","getSuperProperties");
    if(m2&&typeof m2.getSuperPropertiesString==="function"){
      var s2=m2.getSuperPropertiesString();
      if(s2&&typeof s2==="string"&&s2.length>12){_realXspCache=s2;_realXspAt=now;return s2;}
    }
  }catch(_e2){}
  return "";
}
function superProps(){
  if(!clientLaunchId)clientLaunchId=uuid();
  if(!hbSession)hbSession=uuid();
  if(!launchSig)launchSig=uuid();
  var mobile=isMobileClient();
  if(mobile){
    return {os:"Android",browser:"Discord Android",device:"",system_locale:storage.locale||"en-US",has_client_mods:false,browser_user_agent:"Discord-Android/256000",browser_version:"256.0",os_version:"13",referrer:"",referring_domain:"",referrer_current:"",referring_domain_current:"",release_channel:"stable",client_build_number:BUILD,client_event_source:null,client_version:"256.0",os_arch:"arm64",app_arch:"arm64",client_launch_id:clientLaunchId,launch_signature:launchSig,client_heartbeat_session_id:hbSession,client_app_state:"focused"};
  }
  return {os:"Windows",browser:"Discord Client",device:"",system_locale:storage.locale||"en-US",has_client_mods:false,browser_user_agent:UA,browser_version:"42.11.11",os_version:"10.0.19045",referrer:"",referring_domain:"",referrer_current:"",referring_domain_current:"",release_channel:"stable",client_build_number:BUILD,client_event_source:null,client_version:"1.0.9266",os_arch:"x64",app_arch:"x64",client_launch_id:clientLaunchId,launch_signature:launchSig,client_heartbeat_session_id:hbSession,client_app_state:"focused"};
}
function b64(o){var s=JSON.stringify(o);try{return btoa(unescape(encodeURIComponent(s)));}catch(_e){try{return btoa(s);}catch(_e2){return"";}}}
function headers(){
  var t=getToken();
  var xsp=getRealXsp();
  if(!xsp)xsp=b64(superProps());
  var ua=UA;
  try{if(isMobileClient())ua="Discord-Android/256000";}catch(_e){}
  return {"Authorization":t||"","Content-Type":"application/json","Accept":"*/*","Origin":"https://discord.com","Referer":"https://discord.com/channels/@me","User-Agent":ua,"X-Super-Properties":xsp,"X-Discord-Locale":storage.locale||"en-US","Accept-Language":"en-US,en;q=0.9"};
}

function request(method,url,body,extraHeaders){
  var h=headers();
  if(extraHeaders){var k;for(k in extraHeaders)if(Object.prototype.hasOwnProperty.call(extraHeaders,k))h[k]=extraHeaders[k];}
  var isCdn=url.indexOf("detectables")!==-1;
  if(!h.Authorization&&!isCdn)return Promise.resolve({status:401,error:"no token"});
  if(isCdn){delete h.Authorization;h["User-Agent"]="Mozilla/5.0";}
  var opts={method:method,headers:h};
  if(body!==undefined&&body!==null&&method!=="GET")opts.body=JSON.stringify(body);
  if(typeof fetch==="function"){
    return fetch(url,opts).then(function(r){return r.text().then(function(txt){var data=null;try{data=txt?JSON.parse(txt):null;}catch(_e){}return{status:r.status,data:data,text:txt||""};});}).catch(function(e){return{status:0,error:String(e)};});
  }
  return new Promise(function(resolve){
    try{
      var x=new XMLHttpRequest();x.open(method,url,true);
      var k;for(k in h)if(Object.prototype.hasOwnProperty.call(h,k)&&h[k]!=null&&h[k]!=="")try{x.setRequestHeader(k,h[k]);}catch(_e){}
      x.onload=function(){var data=null;try{data=x.responseText?JSON.parse(x.responseText):null;}catch(_e){}resolve({status:x.status,data:data,text:x.responseText||""});};
      x.onerror=function(){resolve({status:0,error:"network"});};
      x.send(body!==undefined&&body!==null&&method!=="GET"?JSON.stringify(body):null);
    }catch(e){resolve({status:0,error:String(e)});}
  });
}

function parseGameEntry(g){
  if(!g||typeof g!=="object")return null;
  var id=String(g.id||g.application_id||g.game_id||"");
  var name=String(g.name||g.game_name||"");
  if(!id||!name)return null;
  var exe="",isLauncher=false,os="win32";
  var exes=g.executables||g.exe||[];
  if(typeof exes==="string")exe=exes;
  else if(Array.isArray(exes)&&exes.length){
    var pick=null;
    for(var i=0;i<exes.length;i++){
      var e=exes[i];
      if(typeof e==="string"){pick={name:e,is_launcher:false,os:"win32"};break;}
      if(!e||typeof e!=="object")continue;
      if(e.is_launcher)continue;
      var eos=String(e.os||"win32").toLowerCase();
      if(eos&&eos.indexOf("win")===-1&&eos!=="win32"&&eos!=="windows")continue;
      pick=e;break;
    }
    if(!pick){
      var e0=exes[0];
      pick=typeof e0==="object"?e0:{name:String(e0)};
    }
    exe=String(pick.name||pick.path||"");
    isLauncher=!!pick.is_launcher;
    os=String(pick.os||"win32");
  }
  if(!exe)exe=name.replace(/\s+/g,"")+".exe";
  return {id:id,name:name,exe:exe,hook:g.hook===true||g.hook===1,launcher:isLauncher,os:os};
}

function applyFallback(){
  allGames=FALLBACK.map(function(t){return{id:String(t[0]),name:String(t[1]),exe:String(t[2]),hook:!!t[3],launcher:false,os:"win32"};});
  hookedGames=allGames.filter(function(g){return g.hook;});
  catalogMeta={total:allGames.length,hooked:hookedGames.length,source:"fallback"};
}

async function loadGames(opts){
  opts=opts||{};
  if(catalogLoading&&!opts.force)return false;
  catalogLoading=true;
  var prevIds=knownIds;
  var prevCount=Object.keys(prevIds).length;
  try{
    /* cache-bust so Discord CDN returns newest detectables */
    var url=GAMES_CDN+(GAMES_CDN.indexOf("?")>=0?"&":"?")+"v="+Date.now();
    var res=await request("GET",url,null,{"User-Agent":"Mozilla/5.0","Cache-Control":"no-cache"});
    var raw=null;
    if(res.status===200){
      if(Array.isArray(res.data))raw=res.data;
      else if(res.data)raw=res.data.games||res.data.detectables||null;
    }
    if(raw&&raw.length){
      var nextAll=[],nextHook=[],seen={},newCount=0;
      for(var i=0;i<raw.length;i++){
        var g=parseGameEntry(raw[i]);
        if(!g||g.launcher)continue;
        if(seen[g.id])continue;
        seen[g.id]=1;
        nextAll.push(g);
        if(g.hook&&g.exe)nextHook.push(g);
        if(prevCount&&!prevIds[g.id])newCount++;
      }
      /* don't wipe mid-job unless force + not busy prefer merge */
      allGames=nextAll;
      hookedGames=nextHook;
      knownIds=seen;
      catalogMeta={total:allGames.length,hooked:hookedGames.length,source:"cdn",newGames:newCount,lastFetch:Date.now()};
      try{
        storage.lastCatalogFetch=catalogMeta.lastFetch;
        storage.lastCatalogTotal=catalogMeta.total;
        storage.lastCatalogHooked=catalogMeta.hooked;
      }catch(_e){}
      log("catalog fetch total="+allGames.length+" hooked="+hookedGames.length+" new="+newCount);
      if(newCount>0&&prevCount>0)toast("new detectables: +"+newCount+" · total "+allGames.length);
      catalogLoading=false;
      return true;
    }else log("cdn status",res.status,res.error||"");
  }catch(e){log("loadGames",String(e));}
  if(!allGames.length)applyFallback();
  catalogMeta.lastFetch=Date.now();
  catalogLoading=false;
  return allGames.length>0;
}

function autoFetchEnabled(){try{return storage.autoFetch!==false;}catch(_e){return true;}}
function fetchIntervalMs(){
  var sec=60;
  try{
    if(storage.fetchSec!=null){var n=Number(storage.fetchSec);if(isFinite(n)&&n>0)sec=Math.min(3600,Math.max(15,n));}
    else if(storage.fetchHours!=null){var h=Number(storage.fetchHours);if(isFinite(h)&&h>0)sec=Math.min(3600,Math.max(15,Math.floor(h*3600)));}
  }catch(_e){}
  return Math.floor(sec*1000);
}
function catalogStale(){
  var last=0;
  try{last=Number(storage.lastCatalogFetch)||catalogMeta.lastFetch||0;}catch(_e){}
  if(!last)return true;
  return (Date.now()-last)>=fetchIntervalMs();
}

async function refreshCatalogIfNeeded(reason){
  if(!autoFetchEnabled()&&reason!=="manual"&&reason!=="boot")return;
  if(reason!=="manual"&&reason!=="boot"&&!catalogStale())return;
  if(busy&&reason==="interval")return; /* don't thrash mid-job */
  log("auto-fetch",reason||"");
  await loadGames({force:reason==="manual"});
}

function startCatalogTimer(){
  try{if(catalogTimer){clearInterval(catalogTimer);catalogTimer=null;}}catch(_e){}
  if(!autoFetchEnabled())return;
  var ms=fetchIntervalMs();
  catalogTimer=setInterval(function(){
    refreshCatalogIfNeeded("interval").catch(function(e){log("interval fetch",String(e));});
  }, Math.max(60000, ms));
  log("catalog timer every",ms,"ms");
}

function poolForJob(){
  if(preferReal()&&hookedGames.length)return hookedGames;
  if(allGames.length)return allGames;
  applyFallback();
  return preferReal()?hookedGames:allGames;
}

/** n<=0 → capped ALL. hardCap overrides for variety (up to 25k). */
function pickGames(n,hardCap){
  var pool=poolForJob();
  if(!pool.length){applyFallback();pool=poolForJob();}
  if(!pool.length)return [];
  var cap=hardCap!=null?Number(hardCap):MAX_GAMES_HARD;
  if(!isFinite(cap)||cap<=0)cap=MAX_GAMES_HARD;
  /* safe mode only shrinks implicit ALL (n<=0); explicit counts keep user's number */
  try{if(storage.safeMode!==false&&hardCap==null&&!(n>0))cap=Math.min(cap,MAX_GAMES_SAFE);}catch(_e){}
  if(hardCap!=null){
    try{cap=Math.min(cap,MAX_VARIETY_HARD);}catch(_e2){}
  }
  var want;
  if(!(n>0))want=cap;
  else want=Math.min(Math.floor(n),cap);
  if(want<1)want=1;
  if(want>=pool.length)return shuffle(pool);
  var out=[], seen={}, tries=0, maxTries=want*12;
  while(out.length<want&&tries<maxTries){
    tries++;
    var j=Math.floor(Math.random()*pool.length);
    var g=pool[j];
    if(!g||seen[g.id])continue;
    seen[g.id]=1;
    out.push(g);
  }
  if(out.length<want){
    var rest=shuffle(pool);
    for(var i=0;i<rest.length&&out.length<want;i++){
      if(rest[i]&&!seen[rest[i].id]){seen[rest[i].id]=1;out.push(rest[i]);}
    }
  }
  return out;
}

async function fetchAnalytics(){
  var res=await request("GET",ME_ANALYTICS);
  if(res.status!==200||!res.data){analytics="";return"";}
  analytics=String(res.data.analytics_token||res.data.analyticsToken||"");
  return analytics;
}
async function ensureReady(){
  resolveMods();
  if(!getToken())return "no token";
  if(!analytics){await fetchAnalytics();if(!analytics)return "analytics_token failed";}
  if(!allGames.length)await loadGames();
  if(!allGames.length)return "no games catalog";
  /* keep launch identity stable for the job — do not rotate every ensureReady */
  if(!hbSession)hbSession=uuid();
  if(!launchSig)launchSig=uuid();
  if(!clientLaunchId)clientLaunchId=uuid();
  seq=0;
  return null;
}

function launchEvent(gid,name,exe){
  var now=Date.now();
  return {type:"launch_game",properties:{client_track_timestamp:now,client_heartbeat_session_id:hbSession,event_sequence_number:nextSeq(),game:name,game_id:gid,verified:true,elevated:false,is_launcher:false,game_platform:"desktop",detection_method:"verified_game",is_overlay_enabled:false,is_overlay_game_enabled:true,is_overlay_game_source:"OOP_DEFAULT_DATABASE",fullscreen_type:"UNKNOWN",hardware_display_count:1,overlay_method:"Disabled",activity_status_enabled:true,activity_status_shared_guilds:[],current_user_status:"online",game_detection_enabled:true,executable_path:exe,executable_fingerprint:null,voice_channel_id:null,voice_channel_type:null,voice_channel_bitrate:null,voice_channel_guild_id:null,hidden_by_distributor:false,game_metadata:null,client_performance_cpu:null,client_performance_memory:null,cpu_core_count:null,accessibility_features:0,rendered_locale:storage.locale||"en-US",launch_signature:launchSig,client_rtc_state:null,client_app_state:"focused",client_send_timestamp:now}};
}
function hbEvent(gid,name,exe,durationMs,sid,initial,finalHb,ts){
  ts=ts==null?Date.now():ts;
  return {type:"running_game_heartbeat",properties:{client_track_timestamp:ts,client_heartbeat_session_id:hbSession,event_sequence_number:nextSeq(),game_id:gid,game_name:name,game_metadata:null,game_executable:exe,game_detection_enabled:true,initial_heartbeat:!!initial,final_heartbeat:!!finalHb,game_session_id:sid,duration_tracked_ms:durationMs,rtc_connection_id:null,media_session_id:null,launch_signature:launchSig,client_app_state:"focused",client_send_timestamp:ts}};
}
function sessionEvents(gid,name,exe,durationMs){
  /* event COUNT fixed — duration only fills property fields */
  durationMs=Math.max(1000,Math.min(Math.floor(Number(durationMs)||1000),MAX_SESSION_MS));
  try{durationMs=Math.max(1000,Math.min(Math.floor(durationMs*(1+(Math.random()*2-1)*0.08)),MAX_SESSION_MS));}catch(_e){}
  var sid=uuid(),now=Date.now(),start=Math.max(0,now-durationMs);
  var events=[hbEvent(gid,name,exe,0,sid,true,false,start),launchEvent(gid,name,exe)];
  if(durationMs>=5*60*1000)events.push(hbEvent(gid,name,exe,Math.floor(durationMs/2),sid,false,false,start+Math.floor(durationMs/2)));
  if(durationMs>=60*60*1000)events.push(hbEvent(gid,name,exe,Math.floor(durationMs*0.75),sid,false,false,start+Math.floor(durationMs*0.75)));
  events.push(hbEvent(gid,name,exe,durationMs,sid,false,true,now));
  if(events.length>MAX_EVENTS_PER_GAME)events=events.slice(0,MAX_EVENTS_PER_GAME);
  return events;
}
function sessionsForHours(gid,name,exe,hours){
  /* 9e12 hours → still ONE bounded session. Never proportional event storms. */
  hours=Number(hours);
  if(!isFinite(hours)||hours<=0)hours=0.05;
  var totalMs=hours*3600*1000;
  if(!isFinite(totalMs)||totalMs>MAX_SESSION_MS)totalMs=MAX_SESSION_MS;
  if(totalMs<1000)totalMs=1000;
  return sessionEvents(gid,name,exe,totalMs);
}
function streamEvents(durationMs){
  durationMs=Math.max(60000,Math.floor(durationMs));
  var now=Date.now(),media=uuid(),rtc=uuid(),streamKey="call:0:1";
  return [
    {type:"screenshare_started",properties:{client_track_timestamp:now-durationMs,client_heartbeat_session_id:hbSession,event_sequence_number:nextSeq(),media_session_id:media,rtc_connection_id:rtc,stream_key:streamKey,context:"STREAM",desktop_capturer_type:"DXGI",soundshare_session:false,application_id:null,game_name:null,game_id:null}},
    {type:"screenshare_finished",properties:{client_track_timestamp:now,client_heartbeat_session_id:hbSession,event_sequence_number:nextSeq(),media_session_id:media,rtc_connection_id:rtc,stream_key:streamKey,context:"STREAM",duration_ms:durationMs,screenshare_frames:Math.max(1,Math.floor(durationMs/33)),total_frames:Math.max(1,Math.floor(durationMs/33)),desktop_capturer_type:"DXGI",soundshare_session:false,application_id:null,game_name:null,game_id:null}},
    {type:"stream_ended",properties:{client_track_timestamp:now,client_heartbeat_session_id:hbSession,event_sequence_number:nextSeq(),media_session_id:media,duration_ms:durationMs,stream_key:streamKey,viewer_count:1,context:"STREAM"}}
  ];
}
function chunkEvents(events){
  var chunks=[],cur=[];
  for(var i=0;i<events.length;i++){cur.push(events[i]);if(cur.length>=MAX_EVENTS_PER_POST){chunks.push(cur);cur=[];}}
  if(cur.length)chunks.push(cur);
  return chunks;
}

async function postScience(events){
  if(!events||!events.length)return 0;
  if(!analytics){await fetchAnalytics();if(!analytics)return 401;}
  var parts=chunkEvents(events),last=0;
  for(var p=0;p<parts.length;p++){
    if(stopFlag)return last;
    var body={token:analytics,events:parts[p]},done=false;
    for(var attempt=0;attempt<2&&!done;attempt++){
      if(stopFlag)return last;
      var res=await request("POST",SCIENCE,body);
      last=res.status||0;
      if(res.status===204){stats.events+=parts[p].length;stats.batches++;done=true;break;}
      /* 401/403: one analytics refresh only — then hard stop (prevents logout cascade) */
      if((res.status===401||res.status===403)&&attempt<1){
        await fetchAnalytics();
        body.token=analytics;
        await sleep(300);
        continue;
      }
      if(res.status===401||res.status===403){
        stopFlag=true;
        toast("science "+res.status+" — stopped (logout risk)");
        return last;
      }
      if(res.status===429){var wait=2;try{if(res.data&&res.data.retry_after)wait=parseFloat(res.data.retry_after)||2;}catch(_e){}await sleep(Math.min(wait,20)*1000);continue;}
      stats.fail++;done=true;
    }
    if(last===401||last===403){stopFlag=true;return last;}
    if(p<parts.length-1){
      var d=SCIENCE_DELAY;
      try{if(storage.safeMode!==false)d=Math.max(d,350);}catch(_e){}
      await sleep(d);
    }
  }
  return last;
}

async function runOverPool(kind,pick,perGameFn){
  if(!pick||!pick.length){stats.total=0;stats.done=0;lastStatus=kind+" empty pool";return;}
  stats.total=pick.length;stats.done=0;
  var batchSize=SCIENCE_BATCH;
  try{if(storage.safeMode!==false)batchSize=1;}catch(_e){}
  for(var i=0;i<pick.length;i+=batchSize){
    if(stopFlag)break;
    var batch=pick.slice(i,i+batchSize);
    var events=[];
    for(var b=0;b<batch.length;b++){
      if(stopFlag)break;
      try{events=events.concat(perGameFn(batch[b]));}catch(e){log("perGame",String(e));stats.fail++;}
    }
    if(!events.length){stats.done=Math.min(pick.length,i+batch.length);continue;}
    var st=await postScience(events);
    events=null; /* free for GC */
    stats.done=Math.min(pick.length,i+batch.length);
    if(st===204)stats.ok+=batch.length;
    lastStatus=kind+" "+stats.done+"/"+pick.length+" · st="+st+" · ok="+stats.ok+" · bat="+stats.batches;
    if(st===401||st===403){toast("science "+st);break;}
    /* yield to RN event loop so UI stays alive */
    var d=SCIENCE_DELAY+Math.random()*SCIENCE_WOBBLE;
    try{if(storage.safeMode!==false)d=Math.max(d,450);}catch(_e2){}
    await sleep(d);
  }
}

async function runGametime(hours,gamesCount){
  if(busy){toast("job running");return;}
  hours=clampHours(hours);
  gamesCount=clampGames(gamesCount);
  var my=++jobId;busy=true;stopFlag=false;stats={ok:0,fail:0,events:0,batches:0,done:0,total:0};
  lastStatus="gametime…";
  var label=(!(gamesCount>0)?"capped ALL":String(gamesCount));
  toast("gametime "+hours+"h · "+label+" games · "+(preferReal()?"hooked":"all"));
  try{
    var err=await ensureReady();if(err){lastStatus=err;toast(err);return;}
    if(my!==jobId)return;
    var pick=pickGames(gamesCount);
    if(!pick||!pick.length){lastStatus="no games in pool";toast(lastStatus);return;}
    var hoursEach=hours/Math.max(1,pick.length);
    if(!isFinite(hoursEach)||hoursEach<=0)hoursEach=0.05;
    lastStatus="gametime "+pick.length+"/"+poolForJob().length+" · "+(catalogMeta&&catalogMeta.source)||"?";
    await runOverPool("gt",pick,function(g){return sessionsForHours(g.id,g.name,g.exe,hoursEach);});
    lastStatus="gametime done · gamesOk="+stats.ok+"/"+stats.done+" fail="+stats.fail+" batches="+stats.batches+" ev="+stats.events;
    toast(lastStatus+" · lag 1–2d");
  }catch(e){lastStatus=String(e&&e.message||e);}
  finally{if(my===jobId){busy=false;stopProgressTick();}}
}

async function runVariety(count){
  if(busy){toast("job running");return;}
  count=clampVariety(count);
  var my=++jobId;busy=true;stopFlag=false;stats={ok:0,fail:0,events:0,batches:0,done:0,total:0};
  lastStatus="variety…";
  var label=(!(count>0)?"capped ALL":String(count));
  toast("variety "+label+" · "+(preferReal()?"hooked":"all"));
  try{
    var err=await ensureReady();if(err){lastStatus=err;toast(err);return;}
    if(my!==jobId)return;
    var pick=pickGames(count, MAX_VARIETY_HARD);
    if(!pick||!pick.length){lastStatus="no games in pool";toast(lastStatus);return;}
    lastStatus="variety "+pick.length+"/"+poolForJob().length;
    await runOverPool("var",pick,function(g){return sessionEvents(g.id,g.name,g.exe,60*1000);});
    lastStatus="variety done · gamesOk="+stats.ok+"/"+stats.done+" fail="+stats.fail+" batches="+stats.batches;
    toast(lastStatus+" · lag 1–2d");
  }catch(e){lastStatus=String(e&&e.message||e);}
  finally{if(my===jobId){busy=false;stopProgressTick();}}
}

async function runStream(hours,chunks){
  if(busy){toast("job running");return;}
  hours=clampInt(hours,1,MAX_STREAM_HOURS);
  chunks=clampInt(chunks,1,MAX_STREAM_CHUNKS);
  var my=++jobId;busy=true;stopFlag=false;stats={ok:0,fail:0,events:0,batches:0,done:0,total:0};
  lastStatus="stream…";
  toast("stream "+hours+"h · "+chunks);
  try{
    var err=await ensureReady();if(err){lastStatus=err;toast(err);return;}
    if(my!==jobId)return;
    var totalMs=hours*3600*1000;
    if(!isFinite(totalMs)||totalMs<=0)totalMs=MAX_SESSION_MS;
    if(totalMs>MAX_SESSION_MS*chunks)totalMs=MAX_SESSION_MS*chunks;
    var per=Math.max(60000,Math.floor(totalMs/Math.max(1,chunks)));
    if(!isFinite(per)||per>MAX_SESSION_MS)per=MAX_SESSION_MS;
    stats.total=chunks;
    for(var i=0;i<chunks;i++){
      if(stopFlag||my!==jobId)break;
      var st=await postScience(streamEvents(per));
      stats.done=i+1;
      if(st===204)stats.ok++;
      lastStatus="stream "+stats.done+"/"+chunks+" · st="+st+" · ok="+stats.ok;
      if(st===401||st===403){toast("science "+st);break;}
      await sleep(SCIENCE_DELAY+Math.random()*SCIENCE_WOBBLE);
    }
    lastStatus="stream done · batchesOk="+stats.batches+" fail="+stats.fail+" ev="+stats.events;
    toast(lastStatus);
  }catch(e){lastStatus=String(e&&e.message||e);}
  finally{if(my===jobId){busy=false;stopProgressTick();}}
}

function onLoad(){
  try{
    ensureOnce();resolveMods();
    log("onLoad Badgespoof 1.9.9 auto-fetch");
    toast("Badgespoof 1.9.9 · endless games · audit");
    setTimeout(function(){
      refreshCatalogIfNeeded("boot").then(function(){
        toast("catalog · total="+catalogMeta.total+" hooked="+catalogMeta.hooked+(catalogMeta.newGames?(" · +"+catalogMeta.newGames+" new"):"")+" · "+(catalogMeta&&catalogMeta.source)||"?");
        startCatalogTimer();
      }).catch(function(){startCatalogTimer();});
    },500);
  }catch(e){log("onLoad",String(e));}
}
function onUnload(){
  stopFlag=true;jobId++;busy=false;stopProgressTick();
  try{if(catalogTimer){clearInterval(catalogTimer);catalogTimer=null;}}catch(_e){}
}


function statusLine(){
  try{
    return (busy?"RUNNING "+stats.done+"/"+stats.total:"idle")+" · "+lastStatus
      +" · pool "+(preferReal()?"hooked "+hookedGames.length:"all "+allGames.length)
      +" · gamesOk "+stats.ok+"/"+ (stats.total||stats.done||0)
      +" fail "+stats.fail+" batches "+stats.batches+" ev "+stats.events
      +" · "+(catalogMeta&&catalogMeta.source)||"?"
      +(catalogMeta.newGames?(" · +"+catalogMeta.newGames+" new"):"");
  }catch(_e){return lastStatus||"idle";}
}

function Settings(){
  try{
    resolveMods();
    try{if(vendetta.storage&&vendetta.storage.useProxy)vendetta.storage.useProxy(storage);}catch(_e){}
    var React=M.React,RN=M.RN,Forms=M.Forms;
    if(!React||!React.createElement){
      try{M.React=(metro.common&&metro.common.React)||fbp("useState","createElement");React=M.React;}catch(_e2){}
      if(!React||!React.createElement)return null;
    }
    if(!RN){
      try{M.RN=(ui.components&&ui.components.General)||(metro.common&&metro.common.ReactNative)||fbp("View","Text","ScrollView","FlatList","TextInput");RN=M.RN;}catch(_e3){}
    }
    var setTick=null;
    try{
      if(React.useState){
        var st=React.useState(0);
        setTick=st[1];
      }
    }catch(_us){}
    function bump(){try{if(typeof setTick==="function")setTick(function(x){return (x||0)+1;});}catch(_b){}}
    /* live progress: keep settings screen updating while job runs */
    try{
      if(busy)startProgressTick(bump);
    }catch(_pi){}
    try{
      if(React.useEffect){
        React.useEffect(function(){
          return function(){try{if(progressIv){clearInterval(progressIv);progressIv=null;}}catch(_c){};};
        },[]);
      }
    }catch(_ue){}

    var status="idle";
    try{status=statusLine();}catch(_e4){status=String(lastStatus||"idle");}

    function parseAny(v,defv){
      if(v==null||v==="")return defv;
      var dig=String(v).replace(/[^0-9]/g,"");
      if(!dig)return defv;
      var n=Number(dig);
      if(!isFinite(n)||n<0)return defv;
      return n;
    }
    function setHours(v){try{storage.hours=clampHours(parseAny(v,10));bump();}catch(_e){}}
    function setGames(v){try{storage.gamesCount=clampGames(parseAny(v,40));bump();}catch(_e){}}
    function setVariety(v){try{storage.varietyCount=clampVariety(parseAny(v,40));bump();}catch(_e){}}
    function setStreamH(v){try{storage.streamHours=clampInt(parseAny(v,5),1,MAX_STREAM_HOURS);bump();}catch(_e){}}

    function doGametime(){
      if(busy){stopFlag=true;jobId++;stopProgressTick();toast("stopping…");bump();return;}
      var h=clampHours(readNum("hours",10));
      var g=clampGames(readNum("gamesCount",40));
      storage.hours=h;storage.gamesCount=g;
      toast("gametime "+h+"h · "+(g||"ALL")+" games");
      runGametime(h,g).then(function(){stopProgressTick();bump();}).catch(function(){stopProgressTick();bump();});
      startProgressTick(bump);
      bump();
    }
    function doVariety(){
      if(busy){stopFlag=true;jobId++;stopProgressTick();toast("stopping…");bump();return;}
      var v=clampVariety(readNum("varietyCount",40));
      storage.varietyCount=v;
      toast("variety "+(v||"capped ALL")+" games (max "+MAX_VARIETY_HARD+")");
      runVariety(v).then(function(){stopProgressTick();bump();}).catch(function(){stopProgressTick();bump();});
      startProgressTick(bump);
      bump();
    }
    function doBoth(){
      if(busy){stopFlag=true;jobId++;stopProgressTick();toast("stopping…");bump();return;}
      var h=clampHours(readNum("hours",10));
      var g=clampGames(readNum("gamesCount",40));
      var v=clampVariety(readNum("varietyCount",40));
      storage.hours=h;storage.gamesCount=g;storage.varietyCount=v;
      toast("BOTH gt "+h+"h/"+g+" · var "+v);
      startProgressTick(bump);
      (async function(){
        await runGametime(h,g);
        if(stopFlag){stopProgressTick();bump();return;}
        await runVariety(v);
        stopProgressTick();bump();
      })();
      bump();
    }
    function doStream(){
      if(busy){stopFlag=true;jobId++;stopProgressTick();toast("stopping…");bump();return;}
      var h=clampInt(readNum("streamHours",5),1,MAX_STREAM_HOURS);
      var c=clampInt(readNum("streamChunks",8),1,MAX_STREAM_CHUNKS);
      storage.streamHours=h;
      startProgressTick(bump);
      runStream(h,c).then(function(){stopProgressTick();bump();}).catch(function(){stopProgressTick();bump();});
      bump();
    }

    var items=[];
    function push(kind,id,props){items.push({kind:kind,id:id,props:props});}

    push("label","ver",{title:"Badgespoof 1.9.9",sub:status});
    push("label","prog",{title:busy?"● LIVE PROGRESS":"Progress",sub:status+" · games≤"+MAX_GAMES_HARD+" · hours≤9e12 · ≤"+MAX_EVENTS_PER_GAME+" events/game"});
    push("label","cat",{title:"Catalog",sub:"total "+(catalogMeta.total||0)+" hooked "+(catalogMeta.hooked||0)+" · "+((catalogMeta&&catalogMeta.source)||"?"||"?")});
    push("btn","real",{title:preferReal()?"Real detectables: ON":"Real detectables: OFF",sub:"Venus-style hooked games",fn:function(){try{storage.preferReal=!preferReal();toast(preferReal()?"hooked ON":"all");}catch(_e){}}});
    push("btn","safe",{title:(storage.safeMode!==false)?"Safe mode: ON":"Safe mode: OFF",sub:"smaller batches · stop on 401 · reduces logout risk",fn:function(){try{storage.safeMode=!(storage.safeMode!==false);toast((storage.safeMode!==false)?"safe ON":"safe OFF");}catch(_e){}}});
    push("btn","auto",{title:autoFetchEnabled()?"Auto-fetch: ON":"Auto-fetch: OFF",sub:"every "+(Number(storage.fetchSec)||60)+"s",fn:function(){
      try{
        storage.autoFetch=!autoFetchEnabled();
        if(autoFetchEnabled())startCatalogTimer();
        else{try{if(catalogTimer)clearInterval(catalogTimer);catalogTimer=null;}catch(_e){}}
        toast(autoFetchEnabled()?"auto on":"auto off");
      }catch(_e2){}
    }});
    push("btn","fetch",{title:"Fetch detectables now",sub:"CDN games.json",fn:function(){
      refreshCatalogIfNeeded("manual").then(function(){toast("total="+(catalogMeta.total||0)+" hooked="+(catalogMeta.hooked||0));});
    }});

    /* —— input fields —— */
    push("input","in_hours",{title:"Gametime hours (max "+MAX_HOURS+")",value:String(clampHours(readNum("hours",10))),placeholder:"1–"+MAX_HOURS,onChange:setHours});
    push("input","in_games",{title:"Gametime games (0=ALL, max=pool · endless)",value:String(clampGames(readNum("gamesCount",40))),placeholder:"0 = ALL · or any count",onChange:setGames});
    push("input","in_var",{title:"Variety games (0=capped ALL, max "+MAX_VARIETY_HARD+")",value:String(clampVariety(readNum("varietyCount",40))),placeholder:"0–"+MAX_VARIETY_HARD,onChange:setVariety});
    push("input","in_stream",{title:"Stream hours (max "+MAX_STREAM_HOURS+")",value:String(clampInt(readNum("streamHours",5),1,MAX_STREAM_HOURS)),placeholder:"1–"+MAX_STREAM_HOURS,onChange:setStreamH});

    /* —— spoof buttons —— */
    push("btn","spoof_gt",{title:busy?"STOP":"SPOOF GAMETIME",sub:readNum("hours",10)+"h · "+(readNum("gamesCount",0)||"ALL")+" games",fn:doGametime});
    push("btn","spoof_var",{title:busy?"STOP":"SPOOF VARIETY",sub:(readNum("varietyCount",0)||"ALL")+" games · 60s each",fn:doVariety});
    push("btn","spoof_both",{title:busy?"STOP":"SPOOF BOTH (gametime + variety)",sub:"runs gametime then variety",fn:doBoth});
    push("btn","spoof_stream",{title:busy?"STOP":"SPOOF STREAMTIME",sub:readNum("streamHours",5)+"h",fn:doStream});
    push("label","foot",{title:"Status",sub:status});

    function renderRow(item){
      var p=item.props||{};
      if(item.kind==="input"){
        if(Forms&&Forms.FormInput){
          return React.createElement(Forms.FormInput,{
            title:p.title,
            value:p.value,
            placeholder:p.placeholder||"",
            onChange:function(v){try{p.onChange(v);}catch(_e){}}
          });
        }
        if(RN&&RN.TextInput){
          return React.createElement(RN.View,{style:{paddingHorizontal:16,paddingVertical:8}},
            React.createElement(RN.Text,{style:{color:"#bbb",marginBottom:4}},p.title),
            React.createElement(RN.TextInput,{
              value:p.value,
              placeholder:p.placeholder||"",
              placeholderTextColor:"#666",
              keyboardType:"number-pad",
              onChangeText:function(v){try{p.onChange(v);}catch(_e){}},
              style:{color:"#fff",borderBottomWidth:1,borderBottomColor:"#444",paddingVertical:8,fontSize:16}
            })
          );
        }
      }
      if(Forms&&Forms.FormRow){
        return React.createElement(Forms.FormRow,{
          label:p.title,
          subLabel:p.sub||undefined,
          onPress:p.fn||undefined
        });
      }
      var Touch=RN&&(RN.TouchableOpacity||RN.Pressable)||null;
      var Wrap=Touch||(RN&&RN.View)||React.Fragment;
      return React.createElement(Wrap,{onPress:p.fn||undefined,style:{paddingVertical:14,paddingHorizontal:16,borderBottomWidth:1,borderBottomColor:"#2a2a2a"}},
        RN&&RN.Text?React.createElement(RN.Text,{style:{color:"#fff",fontSize:16,fontWeight:p.fn?"700":"400"}},p.title):null,
        (p.sub&&RN&&RN.Text)?React.createElement(RN.Text,{style:{color:"#888",fontSize:12,marginTop:2}},p.sub):null
      );
    }

    if(RN&&RN.FlatList){
      return React.createElement(RN.FlatList,{
        data:items,
        keyExtractor:function(it){return it.id;},
        style:{flex:1},
        contentContainerStyle:{paddingBottom:120},
        keyboardShouldPersistTaps:"handled",
        showsVerticalScrollIndicator:true,
        nestedScrollEnabled:true,
        renderItem:function(info){return renderRow(info.item);}
      });
    }

    var maxH=640;
    try{var Dim=RN&&RN.Dimensions;if(Dim&&Dim.get)maxH=Math.floor(Dim.get("window").height*0.8);}catch(_e){}
    var kids=[];
    for(var i=0;i<items.length;i++)kids.push(React.createElement(React.Fragment,{key:items[i].id},renderRow(items[i])));
    if(RN&&RN.ScrollView){
      return React.createElement(RN.ScrollView,{
        style:{maxHeight:maxH},
        contentContainerStyle:{paddingBottom:120},
        keyboardShouldPersistTaps:"handled",
        showsVerticalScrollIndicator:true,
        nestedScrollEnabled:true
      },kids);
    }
    return React.createElement(React.Fragment,null,kids);
  }catch(e){log("Settings",String(e));}
  return null;
}


return{onLoad:onLoad,onUnload:onUnload,settings:Settings};
})()
