import React, { useState, useMemo } from "react";

/* ============ KTC-STYLE DYNASTY VALUE DATABASE ============
   Baseline: KeepTradeCut SUPERFLEX market, 0–9999 scale.
   Stored below as value/100 for compactness; multiplied to
   the KTC scale at load. 1QB values are derived from the
   Superflex baseline with a visible adjustment formula.
   key: normalized "firstlast"; [pos, sfValue/100, archetype] */
const DB = {};
const add = (pos, arch, entries) => {
  for (const [name, v] of entries) {
    DB[name.toLowerCase().replace(/[^a-z]/gi, "")] = [pos, v, arch, name.replace(/([a-z])([A-Z])/g, "$1 $2")];
  }
};

add("QB","y",[["JaydenDaniels",97],["DrakeMaye",88],["CalebWilliams",80],["CJStroud",75],["BoNix",72],["CamWard",70],["JJMcCarthy",65],["JaxsonDart",62],["MichaelPenix",55],["FernandoMendoza",55],["BryceYoung",55],["JalenMilroe",48],["TySimpson",45],["AnthonyRichardson",35],["TylerShough",30],["DillonGabriel",28],["ShedeurSanders",28]]);
add("QB","p",[["JoshAllen",95],["LamarJackson",92],["JoeBurrow",88],["JalenHurts",85],["PatrickMahomes",82],["JustinHerbert",80],["JordanLove",78],["KylerMurray",60],["BrockPurdy",60],["TrevorLawrence",58],["JaredGoff",55],["BakerMayfield",50],["TuaTagovailoa",40],["SamDarnold",30]]);
add("QB","v",[["DakPrescott",45],["MatthewStafford",28],["GenoSmith",18],["DanielJones",32],["JacobyBrissett",8],["MacJones",14],["MalikWillis",14],["DeshaunWatson",4],["KirkCousins",6],["RussellWilson",5],["AaronRodgers",5],["SpencerRattler",12]]);

add("RB","y",[["BijanRobinson",96],["JahmyrGibbs",94],["AshtonJeanty",92],["JeremiyahLove",88],["DeVonAchane",85],["BuckyIrving",82],["OmarionHampton",80],["QuinshonJudkins",78],["TreVeyonHenderson",75],["RJHarvey",68],["KalebJohnson",60],["WoodyMarks",56],["CamSkattebo",55],["OllieGordon",55],["NicholasSingleton",55],["ZachCharbonnet",55],["BhayshulTuten",50],["JacoryCroskeyMerritt",50],["DylanSampson",50],["JordanMason",50],["TyroneTracy",45],["JaydonBlue",45],["BraelonAllen",45],["JonahColeman",45],["DJGiddens",45],["EmmettJohnson",45],["JaylenWarren",45],["JaydnOtt",42],["RayDavis",40],["DevinNeal",40],["JaylenWright",40],["KaytronAllen",40],["JadarianPrice",40],["JarquezHunter",38],["BrashardSmith",38],["AdamRandall",35],["DamienMartinez",35],["LeQuintAllen",35],["TahjBrooks",35],["JordanJames",34],["TrevorEtienne",32],["DemondClaiborne",30],["JamMiller",30],["IsaiahDavis",25],["KalelMullings",25],["IsaacGuerendo",22],["SethMcGowan",15],["KaelonBlack",15],["AudricEstime",14],["EliHeidenreich",10]]);
add("RB","p",[["SaquonBarkley",75],["JamesCook",72],["JonathanTaylor",70],["ChaseBrown",70],["BreeceHall",70],["KyrenWilliams",68],["JoshJacobs",65],["KennethWalker",58],["TreyBenson",50],["ChubaHubbard",50],["TravisEtienne",48],["NajeeHarris",44],["DAndreSwift",44],["RicoDowdle",38],["RhamondreStevenson",38],["TankBigsby",35],["WillShipley",35],["BlakeCorum",35],["JavonteWilliams",34],["IsiahPacheco",32],["MarShawnLloyd",28],["KimaniVidal",28],["JonathonBrooks",24],["KeatonMitchell",22],["RachaadWhite",32],["JeromeFord",20],["TylerAllgeier",28],["SeanTucker",15],["KyleMonangai",38],["MikeWashington",18],["ChrisRodriguez",10],["RoschonJohnson",12]]);
add("RB","v",[["ChristianMcCaffrey",52],["DerrickHenry",52],["JamesConner",34],["DavidMontgomery",36],["AlvinKamara",26],["AaronJones",22],["JoeMixon",16],["NickChubb",16],["TonyPollard",32],["JKDobbins",32],["BrianRobinson",36],["KareemHunt",8],["KendreMiller",14],["AustinEkeler",8],["KennethGainwell",10],["JaleelMcLaughlin",8],["SamajePerine",5],["JusticeHill",12],["JeremyMcNichols",4],["DevinSingletary",8],["MalikDavis",4],["GeorgeHolani",6],["MichaelCarter",4],["EmanuelWilson",6],["ChrisBrooks",6],["AntonioGibson",8],["ZamirWhite",5]]);

add("WR","y",[["JaMarrChase",99],["MalikNabers",92],["PukaNacua",93],["BrianThomas",86],["JaxonSmithNjigba",88],["TravisHunter",85],["LaddMcConkey",84],["DrakeLondon",85],["MarvinHarrison",80],["TetairoaMcMillan",78],["EmekaEgbuka",76],["RomeOdunze",75],["RasheeRice",75],["JordynTyson",70],["ZayFlowers",70],["JaydenHiggins",65],["MatthewGolden",65],["CarnellTate",65],["XavierWorthy",65],["JamesonWilliams",64],["LutherBurden",60],["MakaiLemon",60],["JoshDowns",58],["JordanAddison",58],["GermieBernard",55],["TreHarris",55],["ElicAyomanor",55],["JackBech",55],["RickyPearsall",55],["TroyFranklin",55],["KhalilShakir",55],["JaydenReed",54],["ToryHorton",50],["DenzelBoston",50],["KeonColeman",48],["MarvinMims",48],["ElijahSarratt",45],["PatBryant",45],["JaylinNoel",45],["KyleWilliams",44],["IsaiahBond",44],["KCConcepcion",44],["CedricTillman",44],["IsaacTeSlaa",40],["JalenRoyals",40],["ZachariahBranch",40],["XavierLegette",38],["DonteThornton",38],["MalikWashington",35],["MalachiFields",32],["TezJohnson",30],["SavionWilliams",30],["JaKobiLane",30],["ChrisBell",28],["AdonaiMitchell",28],["LukeMcCaffrey",28],["ParkerWashington",28],["ChrisBrazzell",25],["XavierRestrepo",25],["KevinColeman",22],["OmarCooper",22],["JaLynnPolk",18],["RomanWilson",18],["CalebDouglas",18],["KeAndreLambertSmith",16],["ChimereDike",15],["DeZhaunStribling",12],["SkylerBell",10],["BrenenThompson",10],["TedHurst",12],["JeffCaldwell",8],["CyrusAllen",12],["MalikBenson",12],["AntonioWilliams",18],["JermaineBurton",14]]);
add("WR","p",[["JustinJefferson",93],["AmonRaStBrown",90],["CeeDeeLamb",85],["NicoCollins",82],["GarrettWilson",84],["TeeHiggins",72],["AJBrown",70],["DevontaSmith",64],["GeorgePickens",62],["DJMoore",60],["ChrisOlave",60],["DKMetcalf",55],["JaylenWaddle",58],["JerryJeudy",44],["QuentinJohnston",30],["BrandonAiyuk",44],["JakobiMeyers",40],["ChristianWatson",34],["JauanJennings",38],["MichaelPittman",38],["CalvinRidley",38],["RashodBateman",38],["JalenMcMillan",38],["RashidShaheed",32],["DemarioDouglas",24],["DontayvionWicks",24],["JalenCoker",24],["DariusSlayton",14],["DevaughnVele",24],["MichaelWilson",24],["TreTucker",32],["KayshonBoutte",32],["WanDaleRobinson",28],["AndreiIosivas",18],["TyquanThornton",14],["JalenNailor",14],["RyanFlournoy",18],["JalenTolbert",10],["AlecPierce",24],["TutuAtwell",14],["CalvinAustin",18],["JahanDotson",14]]);
add("WR","v",[["MikeEvans",42],["TerryMcLaurin",42],["CourtlandSutton",38],["ChrisGodwin",36],["DeeboSamuel",28],["TyreekHill",28],["DavanteAdams",28],["CooperKupp",22],["KeenanAllen",20],["StefonDiggs",18],["DarnellMooney",30],["ChristianKirk",18],["MarquiseBrown",22],["JoshuaPalmer",18],["AmariCooper",8],["AdamThielen",6],["ElijahMoore",10]]);

add("TE","y",[["BrockBowers",90],["TreyMcBride",85],["TylerWarren",75],["ColstonLoveland",70],["TuckerKraft",65],["SamLaPorta",72],["HaroldFannin",60],["OrondeGadsden",55],["DaltonKincaid",52],["MasonTaylor",50],["KenyonSadiq",45],["IsaiahLikely",44],["MaxKlare",40],["JaTavionSanders",25],["GunnarHelm",35],["TerranceFerguson",35],["TheoJohnson",30],["BrentonStrange",30],["EliStowers",24],["OscarDelp",20],["EliRaridon",22],["AJBarner",20],["JakeTonges",14],["JuwanJohnson",18]]);
add("TE","p",[["TJHockenson",42],["JakeFerguson",38],["DavidNjoku",34],["KylePitts",38],["DallasGoedert",22],["EvanEngram",22],["PatFreiermuth",28],["CadeOtton",22],["MichaelMayer",24],["ChigoziemOkonkwo",16],["DaltonSchultz",14],["ColbyParkinson",10],["ColeKmet",18],["HunterHenry",16],["GregDulcich",4],["TaysomHill",12]]);
add("TE","v",[["GeorgeKittle",48],["TravisKelce",18],["MarkAndrews",36],["ZachErtz",8],["DarrenWaller",6],["TylerHigbee",8],["TylerConklin",6]]);
/* ================= SAMPLE LEAGUE ================= */
const SAMPLE = `Wonder Twins
Blake DiStefano - bdistefano8@gmail.com
Daniels,Jayden\tQB/WAS\t
Love,Jordan\tQB/GB\t
Achane,DeVon\tRB/MIA\t
Davis,Ray\tRB/BUF\t
Blue,Jaydon\tRB/DAL\t
Neal,Devin\tRB/NO\t
Etienne,Trevor\tRB/CAR\t1
Ott,Jaydn\tRB/KC\t
St Brown,AmonRa\tWR/DET\t
London,Drake\tWR/ATL\t
Higgins,Tee\tWR/CIN\t
Ridley,Calvin\tWR/TEN\t
Brown,Marquise\tWR/PHI\t
Pearsall,Ricky\tWR/SF\t
Bateman,Rashod\tWR/BAL\t
Washington,Malik\tWR/MIA\t
Thomas,Brian\tWR/JAC\t
Bond,Isaiah\tWR/CLE\t
Concepcion,KC\tWR/CLE\t
Worthy,Xavier\tWR/KC\t
Branch,Zachariah\tWR/ATL\t
Coleman,Kevin\tWR/MIA\t
Kincaid,Dalton\tTE/BUF\t
Johnson,Juwan\tTE/NO\t198
Chargers,Los Angeles\tTK/LAC\t105
Seahawks,Sea\tDF/SEA\t75
KM ENTERPRISE 21 4
Kyle Knapp - polariskk121@gmail.com
Lawrence,Trevor\tQB/JAC\t99
Young,Bryce\tQB/CAR\t131
Ward,Cam\tQB/TEN\t33
Brooks,Jonathon\tRB/CAR\t
Charbonnet,Zach\tRB/SEA\t
Tracy,Tyrone\tRB/NYG\t
Hampton,Omarion\tRB/LAC\t
Sampson,Dylan\tRB/CLE\t
Mitchell,Keaton\tRB/LAC\t45
Coleman,Jonah\tRB/DEN\t
Black,Kaelon\tRB/SF\t
McGowan,Seth\tRB/IND\t
Heidenreich,Eli\tRB/PIT\t
Jefferson,Justin\tWR/MIN\t
Aiyuk,Brandon\tWR/SF\t
Rice,Rashee\tWR/KC\t
Mims,Marvin\tWR/DEN\t121
Harrison,Marvin\tWR/ARI\t
Legette,Xavier\tWR/CAR\t
Williams,Kyle\tWR/NE\t357
Wicks,Dontayvion\tWR/PHI\t1
LambertSmith,KeAndre\tWR/LAC\t1
Tate,Carnell\tWR/TEN\t
Stribling,DeZhaun\tWR/SF\t
Thompson,Brenen\tWR/LAC\t
Andrews,Mark\tTE/BAL\t
Hockenson,TJ\tTE/MIN\t
Fannin,Harold\tTE/CLE\t
Ferguson,Terrance\tTE/LAR\t2
Rams,Los Angeles\tTK/LAR\t
Mr O
Brian Schrieber - schrieber14@hotmail.com
Burrow,Joe\tQB/CIN\t
Maye,Drake\tQB/NE\t
Mendoza,Fernando\tQB/LV\t
Cook,James\tRB/BUF\t
Mixon,Joe\tRB/FA\t
Warren,Jaylen\tRB/PIT\t
Gordon,Ollie\tRB/MIA\t
Lloyd,MarShawn\tRB/GB\t40
Hunt,Kareem\tRB/KC\t150
Monangai,Kyle\tRB/CHI\t
Smith,DeVonta\tWR/PHI\t
Coker,Jalen\tWR/CAR\t282
Lamb,CeeDee\tWR/DAL\t
SmithNjigba,Jaxon\tWR/SEA\t
McConkey,Ladd\tWR/LAC\t
Mitchell,Adonai\tWR/NYJ\t105
Iosivas,Andrei\tWR/CIN\t15
Sarratt,Elijah\tWR/BAL\t
Dotson,Jahan\tWR/ATL\t
Caldwell,Jeff\tWR/KC\t
McBride,Trey\tTE/ARI\t
Goedert,Dallas\tTE/PHI\t
Engram,Evan\tTE/DEN\t57
Sadiq,Kenyon\tTE/NYJ\t
Raridon,Eli\tTE/NE\t
Seahawks,Seattle\tTK/SEA\t1
Eagles,Phi\tDF/PHI\t1
Bend Over and Goff
Robert Fantauzzo - rfantauzzo@yahoo.com
Murray,Kyler\tQB/MIN\t
Stafford,Matthew\tQB/LAR\t44
McCarthy,JJ\tQB/MIN\t54
Gibbs,Jahmyr\tRB/DET\t
Taylor,Jonathan\tRB/IND\t
Pacheco,Isiah\tRB/DET\t
Montgomery,David\tRB/HOU\t
Pollard,Tony\tRB/TEN\t
Chubb,Nick\tRB/HOU\t
Miller,Kendre\tRB/NO\t
Vidal,Kimani\tRB/LAC\t234
Holani,George\tRB/SEA\t
Ekeler,Austin\tRB/WAS\t
Carter,Michael\tRB/TEN\t
Kupp,Cooper\tWR/SEA\t
Godwin,Chris\tWR/TB\t
Sutton,Courtland\tWR/DEN\t
McMillan,Jalen\tWR/TB\t
Allen,Keenan\tWR/LAC\t
Golden,Matthew\tWR/GB\t
Diggs,Stefon\tWR/FA\t
Adams,Davante\tWR/LAR\t
Flournoy,Ryan\tWR/DAL\t144
Bell,Chris\tWR/MIA\t
Douglas,Caleb\tWR/MIA\t
Kirk,Christian\tWR/SF\t
Kelce,Travis\tTE/KC\t
Okonkwo,Chigoziem\tTE/WAS\t88
Freiermuth,Pat\tTE/PIT\t
Spyglasses
Ben Forster - brewcrew164@comcast.net
Dart,Jaxson\tQB/NYG\t
Jones,Daniel\tQB/IND\t33
Shough,Tyler\tQB/NO\t
Barkley,Saquon\tRB/PHI\t
Henry,Derrick\tRB/BAL\t
Conner,James\tRB/ARI\t
Robinson,Brian\tRB/ATL\t
Dobbins,JK\tRB/DEN\t
Davis,Isaiah\tRB/NYJ\t44
Singletary,Devin\tRB/NYG\t11
Wilson,Garrett\tWR/NYJ\t
Nabers,Malik\tWR/NYG\t
Evans,Mike\tWR/SF\t
Meyers,Jakobi\tWR/JAC\t
Jennings,Jauan\tWR/MIN\t43
Robinson,WanDale\tWR/TEN\t
Addison,Jordan\tWR/MIN\t
Harris,Tre\tWR/LAC\t
TeSlaa,Isaac\tWR/DET\t
Dike,Chimere\tWR/TEN\t4
Allen,Cyrus\tWR/KC\t
Williams,Savion\tWR/GB\t
Likely,Isaiah\tTE/NYG\t
Parkinson,Colby\tTE/LAR\t6
Delp,Oscar\tTE/NO\t
Texans,Hou\tDF/HOU\t111
SKOL_79
Robert Stephenson - stephensonrob@ymail.com
Goff,Jared\tQB/DET\t
Stroud,CJ\tQB/HOU\t
Wright,Jaylen\tRB/MIA\t
Williams,Javonte\tRB/DAL\t
Harris,Najee\tRB/LAC\t
Irving,Bucky\tRB/TB\t
Harvey,RJ\tRB/DEN\t
Brooks,Tahj\tRB/CIN\t
Davis,Malik\tRB/DAL\t25
Singleton,Nicholas\tRB/TEN\t
Allen,LeQuint\tRB/JAC\t
Hunter,Jarquez\tRB/LAR\t
Brown,AJ\tWR/NE\t
Waddle,Jaylen\tWR/DEN\t
Moore,DJ\tWR/BUF\t
McLaurin,Terry\tWR/WAS\t
Shakir,Khalil\tWR/BUF\t
Tillman,Cedric\tWR/CLE\t
Bryant,Pat\tWR/DEN\t
Tyson,Jordyn\tWR/NO\t
Bernard,Germie\tWR/PIT\t
Ferguson,Jake\tTE/DAL\t
Dulcich,Greg\tTE/MIA\t1
Stowers,Eli\tTE/PHI\t
Lions,Detroit\tTK/DET\t9
Rams,Lar\tDF/LAR\t47
Team Caruso
David Caruso - dcaruso003@gmail.com
Hurts,Jalen\tQB/PHI\t
Herbert,Justin\tQB/LAC\t
Jeanty,Ashton\tRB/LV\t
Johnson,Kaleb\tRB/PIT\t
Giddens,DJ\tRB/IND\t
Smith,Brashard\tRB/KC\t
Gibson,Antonio\tRB/FA\t1
Price,Jadarian\tRB/SEA\t
Claiborne,Demond\tRB/MIN\t
Bigsby,Tank\tRB/PHI\t
James,Jordan\tRB/SF\t
Nacua,Puka\tWR/LAR\t
Mooney,Darnell\tWR/NYG\t
Franklin,Troy\tWR/DEN\t
Austin,Calvin\tWR/NYG\t1
McMillan,Tetairoa\tWR/CAR\t
Burden,Luther\tWR/CHI\t
Egbuka,Emeka\tWR/TB\t
Horton,Tory\tWR/SEA\t
Atwell,Tutu\tWR/MIA\t179
Cooper,Omar\tWR/NYJ\t
Bell,Skyler\tWR/BUF\t
Tolbert,Jalen\tWR/MIA\t
Kittle,George\tTE/SF\t
Kraft,Tucker\tTE/GB\t2
Loveland,Colston\tTE/CHI\t
Barner,AJ\tTE/SEA\t1
Mayer,Michael\tTE/LV\t
Bears,Chicago\tTK/CHI\t1
Steelers,Pit\tDF/PIT\t25
Such.Sweet.Suffering
Jason Conn - jconn216@gmail.com
Mahomes,Patrick\tQB/KC\t
Nix,Bo\tQB/DEN\t
Richardson,Anthony\tQB/IND\t2
Simpson,Ty\tQB/LAR\t
Robinson,Bijan\tRB/ATL\t
White,Rachaad\tRB/WAS\t
Allgeier,Tyler\tRB/ARI\t
Judkins,Quinshon\tRB/CLE\t
Ford,Jerome\tRB/WAS\t
Love,Jeremiyah\tRB/ARI\t
Randall,Adam\tRB/BAL\t
Benson,Trey\tRB/ARI\t
Reed,Jayden\tWR/GB\t
Shaheed,Rashid\tWR/SEA\t
Douglas,Demario\tWR/NE\t
Bech,Jack\tWR/LV\t
Royals,Jalen\tWR/KC\t89
Thornton,Donte\tWR/LV\t108
Palmer,Joshua\tWR/BUF\t3
Brazzell,Chris\tWR/CAR\t
Hurst,Ted\tWR/TB\t
Fields,Malachi\tWR/NYG\t
Lane,JaKobi\tWR/BAL\t
Pierce,Alec\tWR/IND\t10
LaPorta,Sam\tTE/DET\t
Gadsden,Oronde\tTE/LAC\t7
Taylor,Mason\tTE/NYJ\t666
Helm,Gunnar\tTE/TEN\t2
Chiefs,Kansas City\tTK/KC\t1
Jaguars,Jacksonville\tTK/JAC\t21
The Machine 79
Jason Deane - jason_deane@yahoo.com
Jackson,Lamar\tQB/BAL\t
Smith,Geno\tQB/NYJ\t25
Swift,DAndre\tRB/CHI\t
Spears,Tyjae\tRB/TEN\t
Brown,Chase\tRB/CIN\t
Tucker,Sean\tRB/TB\t
McCaffrey,Christian\tRB/SF\t
Marks,Woody\tRB/HOU\t
CroskeyMerritt,Jacory\tRB/WAS\t
Wilson,Emanuel\tRB/SEA\t1
Chase,JaMarr\tWR/CIN\t
Odunze,Rome\tWR/CHI\t
Metcalf,DK\tWR/PIT\t
Dell,Tank\tWR/HOU\t
McCaffrey,Luke\tWR/WAS\t
Jeudy,Jerry\tWR/CLE\t
Slayton,Darius\tWR/NYG\t49
Vele,Devaughn\tWR/NO\t3
Lance,Bryce\tWR/NO\t
Nailor,Jalen\tWR/LV\t
Bowers,Brock\tTE/LV\t
Hill,Taysom\tTE/NO\t25
Klare,Max\tTE/LAR\t
Vikings,Minnesota\tTK/MIN\t4
Jaguars,Jac\tDF/JAC\t6
Patriots,Ne\tDF/NE\t
Kick His Ass Seabass
Phil Silberman - pjsilberman@aol.com
Williams,Caleb\tQB/CHI\t
Mayfield,Baker\tQB/TB\t1
Jones,Mac\tQB/SF\t8
Willis,Malik\tQB/MIA\t
Etienne,Travis\tRB/NO\t
Williams,Kyren\tRB/LAR\t
Corum,Blake\tRB/LAR\t
Hubbard,Chuba\tRB/CAR\t
Henderson,TreVeyon\tRB/NE\t
Tuten,Bhayshul\tRB/JAC\t
Allen,Kaytron\tRB/WAS\t
Johnson,Emmett\tRB/KC\t
Rodriguez,Chris\tRB/JAC\t
Williams,Jameson\tWR/DET\t
Flowers,Zay\tWR/BAL\t
Downs,Josh\tWR/IND\t
Hunter,Travis\tWR/JAC\t
Higgins,Jayden\tWR/HOU\t
Noel,Jaylin\tWR/HOU\t
Boutte,Kayshon\tWR/NE\t387
Tucker,Tre\tWR/LV\t287
Williams,Antonio\tWR/WAS\t
Njoku,David\tTE/LAC\t
Strange,Brenton\tTE/JAC\t37
Pitts,Kyle\tTE/ATL\t
Warren,Tyler\tTE/IND\t
Cowboys,Dallas\tTK/DAL\t
Browns,Cle\tDF/CLE\t
Maddog Marzorini
Brian Marzorini - maddog14413@yahoo.com
Allen,Josh\tQB/BUF\t
Darnold,Sam\tQB/SEA\t45
Watson,Deshaun\tQB/CLE\t
Hall,Breece\tRB/NYJ\t
Walker,Kenneth\tRB/KC\t
Mason,Jordan\tRB/MIN\t
Shipley,Will\tRB/PHI\t
Skattebo,Cam\tRB/NYG\t
Allen,Braelon\tRB/NYJ\t
McNichols,Jeremy\tRB/WAS\t141
Hill,Justice\tRB/BAL\t55
Washington,Mike\tRB/LV\t
Perine,Samaje\tRB/CIN\t
Collins,Nico\tWR/HOU\t
Ayomanor,Elic\tWR/TEN\t
Doubs,Romeo\tWR/NE\t
Washington,Parker\tWR/JAC\t11
Johnson,Tez\tWR/TB\t29
Coleman,Keon\tWR/BUF\t
Lemon,Makai\tWR/PHI\t
Boston,Denzel\tWR/CLE\t
Benson,Malik\tWR/LV\t
Henry,Hunter\tTE/NE\t251
Johnson,Theo\tTE/NYG\t121
Waller,Darren\tTE/MIA\t3
Otton,Cade\tTE/TB\t
Steelers,Pittsburgh\tTK/PIT\t15
Broncos,Den\tDF/DEN\t5
Honyocks
Scott Read - scottread72@gmail.com
Purdy,Brock\tQB/SF\t
Prescott,Dak\tQB/DAL\t
Brissett,Jacoby\tQB/ARI\t139
Stevenson,Rhamondre\tRB/NE\t
Jacobs,Josh\tRB/GB\t
Kamara,Alvin\tRB/NO\t
Dowdle,Rico\tRB/PIT\t
Gainwell,Kenneth\tRB/TB\t77
McLaughlin,Jaleel\tRB/DEN\t129
Jones,Aaron\tRB/MIN\t
Brooks,Chris\tRB/GB\t
Miller,Jam\tRB/NE\t
Hill,Tyreek\tWR/FA\t
Olave,Chris\tWR/NO\t
Samuel,Deebo\tWR/WAS\t
Pickens,George\tWR/DAL\t
Watson,Christian\tWR/GB\t
Johnston,Quentin\tWR/LAC\t279
Thornton,Tyquan\tWR/KC\t59
Pittman,Michael\tWR/PIT\t
Wilson,Michael\tWR/ARI\t1
Ertz,Zach\tTE/WAS\t59
Schultz,Dalton\tTE/HOU\t69
Tonges,Jake\tTE/SF\t
Texans,Houston\tTK/HOU\t1`;
/* ================= VALUATION ================= */
const norm = (s) => s.toLowerCase().replace(/[^a-z]/g, "");
const keyFor = (last, first) => norm(first) + norm(last);
const lookup = (key, pos) => DB[key] || [pos, pos === "QB" ? 12 : 18, "y", null];

/* 1QB adjustment: KTC's 1QB market deflates QBs vs Superflex.
   Elite QBs keep ~half their SF value; fringe QBs keep ~a third.
   mult = 0.30 + 0.20 × (sfValue / 10000)  — applied to QBs only. */
function formatValue(pos, sfBase, superflex) {
  if (pos !== "QB" || superflex) return { base: sfBase, mult: 1, value: sfBase };
  const mult = 0.30 + 0.20 * (sfBase / 10000);
  return { base: sfBase, mult, value: Math.round(sfBase * mult) };
}
const calcString = (p) =>
  p.mult === 1 ? null : `${p.base} × ${p.mult.toFixed(2)} (1QB adj) = ${p.value}`;

/* Goal adjustment for pickups/trades:
   rebuild → young ×1.25, prime ×0.90, vet ×0.55
   win-now → young ×0.90, prime ×1.20, vet ×1.05 */
const GOAL_MULT = {
  rebuild: { y: 1.25, p: 0.9, v: 0.55 },
  winnow: { y: 0.9, p: 1.2, v: 1.05 },
  balanced: { y: 1, p: 1, v: 1 },
};
const goalAdj = (p, goal) => p.value * GOAL_MULT[goal][p.arch];
const goalCalc = (p, goal) => {
  const m = GOAL_MULT[goal][p.arch];
  return m === 1 ? null : `${p.value} × ${m.toFixed(2)} (${goal === "winnow" ? "win-now" : goal} ${p.arch === "y" ? "young" : p.arch === "p" ? "prime" : "vet"}) = ${Math.round(p.value * m)}`;
};

/* ================= PARSING ================= */
function parseRosters(text) {
  const lines = text.split(/\r?\n/);
  const teams = [];
  let pending = null;
  let cur = null;
  const playerRe = /^([^\t]+?)\t\s*(QB|RB|WR|TE|TK|DF|PK|K)\/([A-Za-z]{2,3})/;
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line === "/" || /^league rosters/i.test(line)) continue;
    if (line.includes("@") && line.includes("-")) {
      cur = { name: pending || "Unnamed Team", owner: line.split("-")[0].trim(), players: [] };
      teams.push(cur);
      pending = null;
      continue;
    }
    const m = raw.match(playerRe);
    if (m && cur) {
      const pos = m[2].toUpperCase();
      if (["TK", "DF", "PK", "K"].includes(pos)) continue;
      const parts = m[1].split(",");
      const last = (parts[0] || "").trim();
      const first = (parts[1] || "").trim();
      const key = keyFor(last, first);
      const [, v, arch] = lookup(key, pos);
      cur.players.push({
        name: `${first} ${last}`.trim(), pos, nfl: m[3].toUpperCase(),
        key, sfBase: v * 100, arch, known: !!DB[key],
      });
    } else if (!m) {
      pending = line;
    }
  }
  return teams.filter((t) => t.players.length > 0);
}

/* Apply league format → concrete values on every player */
function applyFormat(teams, superflex) {
  return teams.map((t) => ({
    ...t,
    players: t.players.map((p) => ({ ...p, ...formatValue(p.pos, p.sfBase, superflex) })),
  }));
}

/* ================= CLASSIFICATION ================= */
const TIERS = [
  { min: 8500, label: "Cornerstone", color: "#F2C744", desc: "Untouchable unless blown away" },
  { min: 7000, label: "Foundation", color: "#8FD19E", desc: "Core piece, build around" },
  { min: 5500, label: "Starter", color: "#7FB0D9", desc: "Weekly lineup contributor" },
  { min: 3800, label: "Depth", color: "#B8C2BB", desc: "Bench / flex / bye-week play" },
];
function classify(p) {
  for (const t of TIERS) if (p.value >= t.min) return t;
  if (p.arch === "y") return { label: "Dart Throw", color: "#C79BD9", desc: "Lottery ticket — hold if stash space allows" };
  if (p.arch === "v") return { label: "Fading Vet", color: "#D96C5F", desc: "Sell or cut — value only drops from here" };
  return { label: "Cut Candidate", color: "#8A948C", desc: "Replaceable off waivers" };
}

/* ================= TEAM ANALYSIS ================= */
const STARTERS = { QB: 1, RB: 2, WR: 3, TE: 1 };
function analyzeTeam(team, superflex) {
  const byPos = { QB: [], RB: [], WR: [], TE: [] };
  team.players.forEach((p) => byPos[p.pos] && byPos[p.pos].push(p));
  Object.values(byPos).forEach((arr) => arr.sort((a, b) => b.value - a.value));
  let starterVal = 0;
  const flexPool = [];
  for (const pos of Object.keys(STARTERS)) {
    const n = STARTERS[pos];
    byPos[pos].slice(0, n).forEach((p) => (starterVal += p.value));
    byPos[pos].slice(n).forEach((p) => flexPool.push(p));
  }
  flexPool.sort((a, b) => b.value - a.value);
  const flex = flexPool.filter((p) => p.pos !== "QB");
  if (flex[0]) starterVal += flex[0].value;
  let slots = 8;
  if (superflex) {
    slots = 9;
    const sfCand = flexPool.filter((p) => p !== flex[0]);
    if (sfCand[0]) starterVal += sfCand[0].value;
  }
  const total = team.players.reduce((s, p) => s + p.value, 0);
  const wsum = team.players.reduce((s, p) => s + p.value * (p.arch === "y" ? 2 : p.arch === "p" ? 1 : 0), 0);
  const youth = total ? wsum / (total * 2) : 0.5;
  const perSlot = starterVal / slots;
  const window =
    perSlot >= 6600 ? "Contender" : perSlot >= 5600 ? "Fringe Playoff" : youth > 0.62 ? "Rebuilding (on track)" : "Retool Needed";
  const posGrade = {};
  for (const pos of Object.keys(STARTERS)) {
    const n = STARTERS[pos];
    posGrade[pos] = byPos[pos].slice(0, n).reduce((s, p) => s + p.value, 0) / n || 0;
  }
  return { byPos, starterVal: Math.round(starterVal), total: Math.round(total), youth, window, posGrade };
}
const gradeLetter = (v) => (v >= 8200 ? "A" : v >= 7000 ? "B" : v >= 5500 ? "C" : v >= 4000 ? "D" : "F");

/* ================= TRADE ENGINE ================= */
function buildTrades(teams, myIdx, goal, superflex) {
  const me = teams[myIdx];
  if (!me) return [];
  const mine = analyzeTeam(me, superflex);
  const ideas = [];
  const myNeeds = Object.entries(mine.posGrade).sort((a, b) => a[1] - b[1]).map(([p]) => p);
  teams.forEach((them, ti) => {
    if (ti === myIdx) return;
    const theirs = analyzeTeam(them, superflex);
    const theirNeeds = Object.entries(theirs.posGrade).sort((a, b) => a[1] - b[1]).map(([p]) => p);
    for (const sendPos of theirNeeds.slice(0, 2)) {
      for (const getPos of myNeeds.slice(0, 2)) {
        if (sendPos === getPos) continue;
        const sendables = (mine.byPos[sendPos] || []).slice(1); // keep top starter
        const targets = theirs.byPos[getPos] || [];
        for (const s of sendables.slice(0, 4)) {
          for (const t of targets.slice(0, 4)) {
            if (s.value < 3000 || t.value < 3000) continue;
            const delta = t.value - s.value;
            if (Math.abs(delta) > Math.max(700, 0.12 * Math.max(s.value, t.value))) continue;
            const gain = goalAdj(t, goal) - goalAdj(s, goal);
            if (gain <= 0) continue;
            ideas.push({
              partner: them.name, give: [s], get: [t], gain: Math.round(gain), delta,
              note: `Fills your ${getPos} gap with ${t.name}; ${them.owner || them.name} upgrades at ${sendPos}, their weakest starting spot.`,
            });
          }
        }
      }
    }
    const allMine = me.players.filter((p) => p.value >= 3200 && p.value <= 6200).sort((a, b) => b.value - a.value);
    const bigTheirs = them.players.filter((p) => p.value >= 6800);
    if (goal !== "rebuild") {
      for (let i = 0; i < Math.min(allMine.length, 5); i++)
        for (let j = i + 1; j < Math.min(allMine.length, 6); j++) {
          const pair = [allMine[i], allMine[j]];
          const pv = pair[0].value + pair[1].value;
          for (const t of bigTheirs) {
            if (t.value < pv * 0.72 || t.value > pv * 0.92) continue;
            const gain = goalAdj(t, goal) - (goalAdj(pair[0], goal) + goalAdj(pair[1], goal)) * 0.72;
            if (gain <= 0) continue;
            ideas.push({
              partner: them.name, give: pair, get: [t], gain: Math.round(gain), delta: t.value - pv,
              note: `Consolidation: two roster spots become one true difference-maker. Depth-hungry teams take this.`,
            });
          }
        }
    } else {
      const myBig = me.players.filter((p) => p.value >= 6000 && p.arch !== "y");
      const theirYoung = them.players.filter((p) => p.arch === "y" && p.value >= 3500 && p.value <= 6500);
      for (const s of myBig)
        for (let i = 0; i < theirYoung.length; i++)
          for (let j = i + 1; j < theirYoung.length; j++) {
            const pkg = [theirYoung[i], theirYoung[j]];
            const pv = pkg[0].value + pkg[1].value;
            if (pv < s.value * 0.95 || pv > s.value * 1.35) continue;
            const gain = goalAdj(pkg[0], goal) + goalAdj(pkg[1], goal) - goalAdj(s, goal);
            if (gain <= 0) continue;
            ideas.push({
              partner: them.name, give: [s], get: pkg, gain: Math.round(gain), delta: pv - s.value,
              note: `Rebuild play: cash in ${s.name} for two ascending assets before his value curve turns.`,
            });
          }
    }
  });
  const seen = new Map();
  for (const idea of ideas) {
    const sig = idea.give.map((p) => p.key).sort().join() + "|" + idea.get.map((p) => p.key).sort().join();
    if (!seen.has(sig) || seen.get(sig).gain < idea.gain) seen.set(sig, idea);
  }
  return [...seen.values()].sort((a, b) => b.gain - a.gain).slice(0, 12);
}

/* ================= UI ================= */
const S = {
  app: { minHeight: "100vh", background: "#101816", color: "#E8EDE6", fontFamily: "'Segoe UI', system-ui, sans-serif", fontSize: 14 },
  head: { padding: "20px 24px 12px", borderBottom: "3px solid #F2C744", display: "flex", flexWrap: "wrap", gap: 12, alignItems: "baseline" },
  h1: { margin: 0, fontSize: 26, fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase" },
  tabs: { display: "flex", gap: 4, padding: "10px 24px 0", flexWrap: "wrap", borderBottom: "1px solid #2A3A30" },
  tab: (on) => ({
    padding: "8px 16px", cursor: "pointer", border: "1px solid #2A3A30", borderBottom: "none",
    background: on ? "#1B2822" : "transparent", color: on ? "#F2C744" : "#B8C2BB",
    fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", fontSize: 12, borderRadius: "6px 6px 0 0",
  }),
  main: { padding: 24, maxWidth: 1100, margin: "0 auto" },
  card: { background: "#16211B", border: "1px solid #2A3A30", borderRadius: 8, padding: 16, marginBottom: 16 },
  badge: (c) => ({ display: "inline-block", padding: "2px 8px", borderRadius: 4, background: c + "22", color: c, border: `1px solid ${c}66`, fontSize: 11, fontWeight: 700, letterSpacing: "0.05em" }),
  select: { background: "#0E1512", color: "#E8EDE6", border: "1px solid #3A4A40", borderRadius: 6, padding: "8px 10px", fontSize: 14 },
  btn: (primary) => ({ padding: "9px 18px", borderRadius: 6, border: "1px solid " + (primary ? "#F2C744" : "#3A4A40"), background: primary ? "#F2C744" : "transparent", color: primary ? "#101816" : "#E8EDE6", fontWeight: 700, cursor: "pointer", letterSpacing: "0.05em" }),
  posBar: { display: "flex", alignItems: "center", gap: 10, margin: "18px 0 8px", color: "#F2C744", fontWeight: 800, letterSpacing: "0.15em", fontSize: 13 },
  rule: { flex: 1, height: 1, background: "repeating-linear-gradient(90deg,#F2C74455 0 14px,transparent 14px 24px)" },
  row: { display: "grid", gridTemplateColumns: "minmax(150px,1.4fr) 64px 56px 1.4fr", gap: 8, alignItems: "center", padding: "7px 8px", borderBottom: "1px solid #1F2C25" },
  val: { fontFamily: "ui-monospace, monospace", fontWeight: 700, textAlign: "right" },
  calc: { fontFamily: "ui-monospace, monospace", fontSize: 11, color: "#6E7A72" },
  cfgLabel: { fontSize: 11, color: "#F2C744", letterSpacing: "0.12em", fontWeight: 800, marginBottom: 6 },
  toggle: (on) => ({ padding: "8px 16px", cursor: "pointer", borderRadius: 6, border: "1px solid " + (on ? "#F2C744" : "#3A4A40"), background: on ? "#F2C74422" : "transparent", color: on ? "#F2C744" : "#B8C2BB", fontWeight: 700 }),
};

const PosHeader = ({ pos }) => (
  <div style={S.posBar}><span>▮ {pos}</span><span style={S.rule} /></div>
);

const PlayerRow = ({ p }) => {
  const tier = classify(p);
  const calc = calcString(p);
  return (
    <div style={S.row}>
      <div>
        {p.name} <span style={{ color: "#6E7A72", fontSize: 12 }}>{p.nfl}</span>
        {!p.known && <span title="Not in value database — estimated" style={{ color: "#6E7A72" }}> *</span>}
      </div>
      <div>
        <div style={S.val}>{p.value.toLocaleString()}</div>
        {calc && <div style={{ ...S.calc, textAlign: "right" }}>{p.base.toLocaleString()} SF ×{p.mult.toFixed(2)}</div>}
      </div>
      <div style={{ fontSize: 11, color: "#8A948C" }}>{p.arch === "y" ? "YOUNG" : p.arch === "p" ? "PRIME" : "VET"}</div>
      <div><span style={S.badge(tier.color)}>{tier.label}</span> <span style={{ color: "#8A948C", fontSize: 12 }}>{tier.desc}</span></div>
    </div>
  );
};

const TradeSide = ({ label, color, players, goal }) => (
  <div>
    <div style={{ fontSize: 11, color, letterSpacing: "0.1em", marginBottom: 4 }}>{label}</div>
    {players.map((p) => (
      <div key={p.key} style={{ marginBottom: 4 }}>
        <b>{p.name}</b> <span style={{ color: "#8A948C" }}>{p.pos} · {p.value.toLocaleString()}</span>
        {calcString(p) && <div style={S.calc}>{calcString(p)}</div>}
        {goalCalc(p, goal) && <div style={S.calc}>{goalCalc(p, goal)}</div>}
      </div>
    ))}
    <div style={{ marginTop: 6, paddingTop: 6, borderTop: "1px solid #2A3A30", fontFamily: "ui-monospace,monospace", fontSize: 12 }}>
      raw {players.reduce((s, p) => s + p.value, 0).toLocaleString()} · adj {Math.round(players.reduce((s, p) => s + goalAdj(p, goal), 0)).toLocaleString()}
    </div>
  </div>
);

export default function DynastyGM() {
  const [raw, setRaw] = useState(SAMPLE);
  const [baseTeams, setBaseTeams] = useState(() => parseRosters(SAMPLE));
  const [superflex, setSuperflex] = useState(true);
  const [myIdx, setMyIdx] = useState(0);
  const [goal, setGoal] = useState("balanced");
  const [tab, setTab] = useState("setup");

  const teams = useMemo(() => applyFormat(baseTeams, superflex), [baseTeams, superflex]);
  const me = teams[myIdx];
  const analysis = useMemo(() => (me ? analyzeTeam(me, superflex) : null), [me, superflex]);
  const rosteredKeys = useMemo(() => new Set(teams.flatMap((t) => t.players.map((p) => p.key))), [teams]);

  const pickups = useMemo(() => {
    const out = [];
    for (const [key, [pos, v, arch, dname]] of Object.entries(DB)) {
      if (rosteredKeys.has(key) || v < 8) continue;
      out.push({ key, pos, arch, name: dname || key, ...formatValue(pos, v * 100, superflex) });
    }
    return out.sort((a, b) => goalAdj(b, goal) - goalAdj(a, goal)).slice(0, 25);
  }, [rosteredKeys, goal, superflex]);

  const trades = useMemo(() => buildTrades(teams, myIdx, goal, superflex), [teams, myIdx, goal, superflex]);

  const cuts = useMemo(() => {
    if (!me) return [];
    return me.players
      .filter((p) => classify(p).label === "Cut Candidate" || (classify(p).label === "Fading Vet" && p.value < 1500))
      .sort((a, b) => a.value - b.value);
  }, [me]);

  const league = useMemo(
    () => teams.map((t, i) => ({ t, i, a: analyzeTeam(t, superflex) })).sort((x, y) => y.a.starterVal - x.a.starterVal),
    [teams, superflex]
  );

  const windowColor = (w) => (w === "Contender" ? "#8FD19E" : w.startsWith("Rebuild") ? "#C79BD9" : "#F2C744");

  return (
    <div style={S.app}>
      <div style={S.head}>
        <h1 style={S.h1}>Dynasty War Room</h1>
        <span style={{ color: "#8A948C", fontSize: 13 }}>KTC-style values · tiers · pickups · trade targets</span>
        <div style={{ marginLeft: "auto", color: "#B8C2BB", fontSize: 13 }}>
          <span style={S.badge("#F2C744")}>{superflex ? "SUPERFLEX" : "1QB"}</span>{" "}
          <b>{me ? me.name : "—"}</b> · {goal === "winnow" ? "win now" : goal}
          <span style={{ color: "#6E7A72" }}> — change in League Setup</span>
        </div>
      </div>

      <div style={S.tabs}>
        {[["setup", "League Setup"], ["team", "My Team"], ["league", "League"], ["pickups", "Pickups"], ["trades", "Trade Ideas"]].map(([k, l]) => (
          <div key={k} style={S.tab(tab === k)} onClick={() => setTab(k)}>{l}</div>
        ))}
      </div>

      <div style={S.main}>
        {tab === "setup" && (
          <>
            <div style={{ ...S.card, display: "flex", flexWrap: "wrap", gap: 32 }}>
              <div>
                <div style={S.cfgLabel}>LEAGUE FORMAT</div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button style={S.toggle(superflex)} onClick={() => setSuperflex(true)}>Superflex / 2QB</button>
                  <button style={S.toggle(!superflex)} onClick={() => setSuperflex(false)}>1QB</button>
                </div>
                <div style={{ ...S.calc, marginTop: 8, maxWidth: 340 }}>
                  Baseline is the KTC Superflex market (0–9999). In 1QB mode every QB is deflated:
                  <br />value = SF base × (0.30 + 0.20 × SF base ÷ 10000)
                  <br />e.g. 9,700 → ×0.49 → 4,779 · 5,000 → ×0.40 → 2,000
                </div>
              </div>
              <div>
                <div style={S.cfgLabel}>MY TEAM</div>
                <select style={S.select} value={myIdx} onChange={(e) => setMyIdx(+e.target.value)}>
                  {teams.map((t, i) => (<option key={i} value={i}>{t.name} — {t.owner}</option>))}
                </select>
              </div>
              <div>
                <div style={S.cfgLabel}>MY GOAL</div>
                <select style={S.select} value={goal} onChange={(e) => setGoal(e.target.value)}>
                  <option value="winnow">Win Now</option>
                  <option value="balanced">Balanced</option>
                  <option value="rebuild">Rebuild</option>
                </select>
                <div style={{ ...S.calc, marginTop: 8, maxWidth: 280 }}>
                  Goal reweights pickups & trades: rebuild → young ×1.25 / prime ×0.90 / vet ×0.55; win-now → young ×0.90 / prime ×1.20 / vet ×1.05.
                </div>
              </div>
            </div>
            <div style={S.card}>
              <div style={S.cfgLabel}>ROSTER INGESTION</div>
              <p style={{ marginTop: 0, color: "#B8C2BB" }}>Paste league rosters (team name line, owner line with email, then <code>Last,First&nbsp;&nbsp;POS/NFL</code> rows). Kickers and defenses are ignored.</p>
              <textarea value={raw} onChange={(e) => setRaw(e.target.value)} rows={14} style={{ width: "100%", background: "#0E1512", color: "#CFE0D2", border: "1px solid #3A4A40", borderRadius: 6, padding: 12, fontFamily: "ui-monospace, monospace", fontSize: 12, boxSizing: "border-box" }} />
              <div style={{ marginTop: 12, display: "flex", gap: 10 }}>
                <button style={S.btn(true)} onClick={() => { setBaseTeams(parseRosters(raw)); setMyIdx(0); }}>Parse League</button>
                <span style={{ alignSelf: "center", color: "#8A948C" }}>{teams.length} teams · {teams.reduce((s, t) => s + t.players.length, 0)} players loaded</span>
              </div>
            </div>
            <p style={{ color: "#6E7A72", fontSize: 12 }}>
              Values are a built-in snapshot calibrated to KeepTradeCut's Superflex scale — the artifact can't pull live KTC data, so cross-check ktc.com before sending real offers. Players marked * aren't in the database and get a conservative estimate.
            </p>
          </>
        )}

        {tab === "team" && me && analysis && (
          <>
            <div style={{ ...S.card, display: "flex", flexWrap: "wrap", gap: 24 }}>
              <div><div style={{ fontSize: 11, color: "#8A948C", letterSpacing: "0.1em" }}>TEAM</div><div style={{ fontSize: 20, fontWeight: 800 }}>{me.name}</div><div style={{ color: "#8A948C" }}>{me.owner}</div></div>
              <div><div style={{ fontSize: 11, color: "#8A948C", letterSpacing: "0.1em" }}>STARTER VALUE</div><div style={{ fontSize: 26, fontWeight: 800, fontFamily: "ui-monospace,monospace" }}>{analysis.starterVal.toLocaleString()}</div></div>
              <div><div style={{ fontSize: 11, color: "#8A948C", letterSpacing: "0.1em" }}>TOTAL ASSETS</div><div style={{ fontSize: 26, fontWeight: 800, fontFamily: "ui-monospace,monospace" }}>{analysis.total.toLocaleString()}</div></div>
              <div><div style={{ fontSize: 11, color: "#8A948C", letterSpacing: "0.1em" }}>YOUTH INDEX</div><div style={{ fontSize: 26, fontWeight: 800, fontFamily: "ui-monospace,monospace" }}>{Math.round(analysis.youth * 100)}</div></div>
              <div><div style={{ fontSize: 11, color: "#8A948C", letterSpacing: "0.1em" }}>WINDOW</div><div><span style={S.badge(windowColor(analysis.window))}>{analysis.window}</span></div></div>
              <div>
                <div style={{ fontSize: 11, color: "#8A948C", letterSpacing: "0.1em" }}>POSITION GRADES</div>
                <div style={{ display: "flex", gap: 12, fontFamily: "ui-monospace,monospace", fontSize: 18, fontWeight: 800 }}>
                  {Object.entries(analysis.posGrade).map(([p, v]) => (
                    <span key={p}>{p} <span style={{ color: v >= 7000 ? "#8FD19E" : v >= 5500 ? "#F2C744" : "#D96C5F" }}>{gradeLetter(v)}</span></span>
                  ))}
                </div>
              </div>
            </div>
            {["QB", "RB", "WR", "TE"].map((pos) => (
              <div key={pos}>
                <PosHeader pos={pos} />
                {(analysis.byPos[pos] || []).map((p) => <PlayerRow key={p.key + p.name} p={p} />)}
              </div>
            ))}
            {cuts.length > 0 && (
              <div style={{ ...S.card, marginTop: 20, borderColor: "#D96C5F55" }}>
                <div style={{ fontWeight: 800, color: "#D96C5F", letterSpacing: "0.1em", marginBottom: 6 }}>ROSTER SPOTS TO RECLAIM</div>
                <div style={{ color: "#B8C2BB" }}>{cuts.map((p) => p.name).join(", ")} — lowest-value holds. Cutting frees space for the Pickups tab targets.</div>
              </div>
            )}
          </>
        )}

        {tab === "league" && (
          <div style={S.card}>
            <div style={{ ...S.row, gridTemplateColumns: "36px 1.6fr 1fr 100px 100px 70px 1fr", fontSize: 11, color: "#8A948C", letterSpacing: "0.08em" }}>
              <div>#</div><div>TEAM</div><div>OWNER</div><div style={{ textAlign: "right" }}>STARTERS</div><div style={{ textAlign: "right" }}>TOTAL</div><div style={{ textAlign: "right" }}>YOUTH</div><div>WINDOW</div>
            </div>
            {league.map(({ t, i, a }, rank) => (
              <div key={i} style={{ ...S.row, gridTemplateColumns: "36px 1.6fr 1fr 100px 100px 70px 1fr", background: i === myIdx ? "#F2C74411" : "transparent" }}>
                <div style={{ color: "#8A948C" }}>{rank + 1}</div>
                <div style={{ fontWeight: i === myIdx ? 800 : 500 }}>{t.name}{i === myIdx && " ◄"}</div>
                <div style={{ color: "#8A948C" }}>{t.owner}</div>
                <div style={S.val}>{a.starterVal.toLocaleString()}</div>
                <div style={S.val}>{a.total.toLocaleString()}</div>
                <div style={S.val}>{Math.round(a.youth * 100)}</div>
                <div><span style={S.badge(windowColor(a.window))}>{a.window}</span></div>
              </div>
            ))}
          </div>
        )}

        {tab === "pickups" && (
          <>
            <p style={{ color: "#B8C2BB" }}>
              Database players not rostered anywhere in your league, ranked for a <b style={{ color: "#F2C744" }}>{goal === "winnow" ? "win-now" : goal}</b> approach in <b style={{ color: "#F2C744" }}>{superflex ? "Superflex" : "1QB"}</b> format.
            </p>
            <div style={S.card}>
              {pickups.length === 0 && <div style={{ color: "#8A948C" }}>Deep league — everyone of note is rostered. Work the Trade Ideas tab instead.</div>}
              {pickups.map((p) => {
                const tier = classify(p);
                return (
                  <div key={p.key} style={S.row}>
                    <div>{p.name} <span style={{ color: "#6E7A72", fontSize: 12 }}>{p.pos}</span></div>
                    <div>
                      <div style={S.val}>{p.value.toLocaleString()}</div>
                      {calcString(p) && <div style={{ ...S.calc, textAlign: "right" }}>{p.base.toLocaleString()} SF ×{p.mult.toFixed(2)}</div>}
                    </div>
                    <div style={{ fontSize: 11, color: "#8A948C" }}>{p.arch === "y" ? "YOUNG" : p.arch === "p" ? "PRIME" : "VET"}</div>
                    <div>
                      <span style={S.badge(tier.color)}>{tier.label}</span>
                      {goalCalc(p, goal) && <span style={{ ...S.calc, marginLeft: 8 }}>{goalCalc(p, goal)}</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {tab === "trades" && me && (
          <>
            <p style={{ color: "#B8C2BB" }}>
              Generated for <b>{me.name}</b> · <b style={{ color: "#F2C744" }}>{superflex ? "Superflex" : "1QB"}</b> values · <b style={{ color: "#F2C744" }}>{goal === "winnow" ? "win-now" : goal}</b> goal.
              Offers are value-balanced (within ~12%) so partners have a reason to accept; "edge" is your goal-adjusted gain. Every adjustment is shown under each player.
            </p>
            {trades.length === 0 && <div style={S.card}>No clean value-balanced ideas found — try switching your goal, or your roster may already be optimally shaped.</div>}
            {trades.map((tr, i) => (
              <div key={i} style={S.card}>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                  <div style={{ fontWeight: 800, letterSpacing: "0.05em" }}>WITH {tr.partner.toUpperCase()}</div>
                  <div>
                    <span style={S.badge("#8FD19E")}>your edge +{tr.gain.toLocaleString()}</span>{" "}
                    <span style={S.badge(Math.abs(tr.delta) <= 500 ? "#7FB0D9" : "#F2C744")}>raw delta {tr.delta > 0 ? "+" : ""}{tr.delta.toLocaleString()}</span>
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 40px 1fr", gap: 8, marginTop: 10, alignItems: "start" }}>
                  <TradeSide label="YOU SEND" color="#D96C5F" players={tr.give} goal={goal} />
                  <div style={{ textAlign: "center", color: "#F2C744", fontSize: 20, alignSelf: "center" }}>⇄</div>
                  <TradeSide label="YOU RECEIVE" color="#8FD19E" players={tr.get} goal={goal} />
                </div>
                <div style={{ marginTop: 10, color: "#B8C2BB", fontSize: 13 }}>{tr.note}</div>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
