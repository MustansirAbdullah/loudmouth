// One card per line: the word, then everything that can be banned with it.
// Each time a card comes up the game bans five of them, picked at random.
// Run "npm test" after editing: it catches typos, repeats and bans that give the word away.

const TEXT = {
  Everyday: `
umbrella: rain, wet, open, handle, weather, storm, dry, cover
mirror: reflection, glass, look, face, bathroom, yourself, wall, see
alarm: clock, wake, morning, ring, bed, loud, snooze, fire
pillow: sleep, head, bed, soft, feathers, fight, case, night
key: lock, door, open, house, car, chain, metal, turn
candle: wax, flame, light, birthday, burn, wick, smell, melt
toothbrush: teeth, clean, mouth, paste, bristles, dentist, morning, electric
scissors: cut, paper, sharp, blades, hair, rock, craft, snip
wallet: money, cards, pocket, cash, leather, lose, purse, men
backpack: school, carry, straps, bag, books, hiking, shoulders, zip
blanket: warm, bed, cover, cold, soft, wool, baby, sleep
ladder: climb, steps, tall, up, rungs, roof, snakes, high
elevator: up, down, floor, building, button, stairs, lift, stuck
glasses: eyes, see, wear, lenses, sun, read, blind, frames
sofa: sit, couch, living, cushions, comfortable, television, furniture, lounge
fridge: cold, food, kitchen, freezer, milk, door, magnet, ice
toilet: flush, bathroom, sit, paper, seat, pee, water, bowl
soap: wash, hands, clean, bubbles, bar, shower, slippery, water
passport: travel, country, airport, stamp, photo, border, visa, identity
calendar: days, month, date, year, week, wall, schedule, plan
battery: charge, power, phone, dead, energy, remote, electricity, percent
balloon: air, party, pop, birthday, float, helium, blow, string
present: gift, birthday, wrap, christmas, surprise, box, bow, give
lipstick: makeup, red, mouth, kiss, wear, women, apply, tube
towel: dry, bath, shower, beach, wet, body, fold, wrap
curtain: window, close, light, fabric, stage, hang, theater, open
hammer: nail, hit, tool, thor, build, wood, bang, metal
vacuum: clean, carpet, floor, dust, suck, noise, dyson, dirt
envelope: letter, stamp, mail, seal, paper, address, lick, post
headphones: music, ears, listen, sound, wireless, loud, wear, songs
trash: garbage, throw, bin, can, waste, dirty, smell, bag
shadow: dark, light, sun, follow, behind, black, shape, ground
secret: tell, hide, know, whisper, keep, nobody, private, santa
nightmare: dream, sleep, scary, bad, wake, monster, freddy, scream
homework: school, teacher, assignment, student, math, dog, study, after
wedding: marry, bride, groom, ring, dress, cake, church, love
tattoo: ink, skin, needle, permanent, arm, pain, draw, artist
perfume: smell, spray, bottle, scent, wear, nice, chanel, women
password: login, secret, computer, forget, account, letters, type, security
selfie: photo, phone, yourself, camera, instagram, stick, front, pose
traffic: cars, jam, road, light, stuck, slow, rush, driving
rainbow: colors, sky, storm, sun, gold, seven, arch, after
volcano: lava, erupt, mountain, hot, explode, ash, magma, hawaii
moustache: hair, lip, face, shave, beard, men, mario, grow
hiccup: throat, breath, water, sound, scare, drink, hold, body
queue: line, wait, stand, people, behind, british, long, turn
pyjamas: sleep, night, wear, clothes, bed, comfortable, bananas, party
suitcase: travel, pack, clothes, wheels, airport, trip, luggage, zip
bicycle: ride, wheels, pedal, two, helmet, chain, tour, handlebars
snowman: winter, carrot, frosty, cold, build, olaf, scarf, melt`,
  Food: `
pizza: cheese, slice, italy, pepperoni, round, crust, dominos, delivery
popcorn: movie, butter, kernel, snack, cinema, salty, microwave, bucket
pancake: syrup, breakfast, flat, flip, batter, stack, maple, waffle
honey: bee, sweet, sticky, bear, hive, gold, pooh, tea
banana: yellow, peel, monkey, fruit, split, slip, bunch, minions
chocolate: sweet, brown, cocoa, bar, candy, milk, dark, valentine
sushi: japan, fish, rice, raw, roll, seaweed, chopsticks, wasabi
burger: bun, beef, patty, fries, mcdonalds, meat, cheese, grill
egg: chicken, yolk, shell, breakfast, boil, white, crack, easter
onion: cry, layers, chop, shrek, vegetable, rings, smell, peel
garlic: vampire, smell, breath, bread, clove, cook, white, strong
lemon: sour, yellow, juice, citrus, squeeze, lime, fruit, water
coffee: caffeine, morning, drink, beans, starbucks, tired, cup, black
tea: drink, hot, bag, england, leaves, kettle, cup, green
cheese: mouse, milk, yellow, holes, dairy, cow, melt, slice
ice cream: cold, cone, scoop, vanilla, dessert, melt, summer, truck
spaghetti: pasta, italy, noodles, meatballs, sauce, long, fork, tomato
sandwich: bread, lunch, slices, filling, subway, ham, cheese, toast
soup: hot, bowl, spoon, liquid, chicken, sick, tomato, slurp
donut: hole, homer, police, round, glaze, sweet, sprinkles, dunkin
watermelon: green, red, seeds, summer, fruit, big, juicy, slice
strawberry: red, seeds, fruit, cream, jam, sweet, shortcake, summer
carrot: orange, rabbit, vegetable, bugs, eyes, crunchy, snowman, stick
potato: fries, mash, chips, vegetable, couch, ireland, bake, ground
ketchup: tomato, red, fries, heinz, sauce, bottle, burger, squeeze
mushroom: fungus, mario, grow, forest, pizza, poison, cap, magic
pineapple: spongebob, yellow, pizza, hawaii, fruit, spiky, tropical, crown
coconut: tree, milk, tropical, island, hard, palm, water, white
taco: mexico, shell, tuesday, meat, crunchy, bell, tortilla, salsa
salad: lettuce, healthy, vegetables, green, dressing, caesar, bowl, diet
steak: meat, beef, cow, rare, grill, knife, medium, juicy
bacon: pig, breakfast, crispy, strips, fry, meat, eggs, smell
curry: india, spicy, rice, sauce, hot, chicken, naan, yellow
noodles: ramen, long, chopsticks, instant, soup, chinese, slurp, cup
cookie: chip, milk, bake, sweet, santa, monster, jar, crumble
cake: birthday, candles, bake, sweet, slice, icing, wedding, lie
avocado: green, toast, guacamole, pit, fruit, millennials, soft, expensive
broccoli: green, vegetable, kids, tree, healthy, steam, hate, cauliflower
peanut butter: jelly, spread, sandwich, nuts, jar, allergic, sticky, bread
toast: bread, burn, butter, breakfast, crunchy, brown, jam, cheers
milkshake: drink, vanilla, straw, cold, boys, yard, thick, diner
croissant: france, butter, pastry, breakfast, flaky, bakery, crescent, paris
lobster: red, claws, sea, expensive, shell, boil, crab, butter
chili: hot, pepper, spicy, red, burn, mouth, mexico, beans
cereal: breakfast, milk, bowl, box, crunchy, kellogg, spoon, morning
bubblegum: chew, pink, blow, sticky, pop, shoe, sweet, mint
marshmallow: white, fire, soft, sweet, roast, camping, chocolate, fluffy
gingerbread: man, christmas, house, cookie, bake, shrek, run, spice
cucumber: green, salad, pickle, water, spa, eyes, vegetable, cool
wine: grapes, red, bottle, glass, drink, cork, france, drunk`,
  Places: `
beach: sand, ocean, waves, swimsuit, sun, sea, towel, vacation
airport: plane, fly, luggage, travel, gate, security, passport, terminal
library: books, quiet, read, borrow, shelf, shh, study, building
museum: art, history, old, exhibit, visit, paintings, night, dinosaur
hospital: doctor, nurse, sick, patient, ambulance, surgery, bed, emergency
cinema: movie, popcorn, screen, tickets, watch, dark, film, seats
school: teacher, students, learn, class, kids, homework, bus, education
prison: jail, criminal, bars, cell, guard, escape, crime, locked
zoo: animals, cages, lion, visit, monkeys, tickets, kids, madagascar
farm: animals, cows, tractor, crops, barn, land, pig, country
desert: sand, hot, dry, camel, sahara, cactus, water, oasis
jungle: trees, tarzan, animals, monkeys, wild, mowgli, vines, amazon
island: water, surrounded, stranded, tropical, small, castaway, ocean, palm
castle: king, queen, princess, medieval, moat, tower, sand, knight
supermarket: food, shopping, cart, groceries, buy, aisle, store, cashier
gym: exercise, weights, muscles, treadmill, fitness, sweat, lift, workout
casino: gambling, money, vegas, poker, cards, slots, chips, bet
church: god, pray, sunday, priest, jesus, wedding, bell, religion
graveyard: dead, bury, bodies, tombstone, ghost, cemetery, scary, zombies
hotel: room, stay, vacation, reception, sleep, night, lobby, guests
restaurant: food, waiter, menu, eat, table, chef, order, tip
stadium: sports, football, crowd, match, seats, fans, concert, field
aquarium: fish, tank, water, glass, sharks, nemo, visit, sea
amusement park: rides, disney, rollercoaster, fun, tickets, theme, kids, cotton
paris: eiffel, france, tower, romantic, city, croissant, love, europe
london: england, big ben, queen, city, bridge, british, thames, eye
new york: city, apple, liberty, manhattan, times, yankees, empire, taxi
dubai: rich, tower, burj, desert, arab, gold, mall, luxury
egypt: pyramids, pharaoh, cairo, desert, mummy, nile, sphinx, africa
japan: tokyo, sushi, anime, asia, samurai, kimono, cherry, ninja
australia: kangaroo, sydney, down, koala, spiders, outback, continent, mate
antarctica: cold, ice, penguins, south, pole, continent, snow, bottom
hollywood: movies, stars, sign, actors, famous, california, film, hills
mars: planet, red, space, elon, rover, chocolate, aliens, fourth
moon: night, sky, space, neil, white, full, cheese, wolf
space: stars, planets, astronaut, rocket, nasa, black, galaxy, universe
subway: train, underground, sandwich, tunnel, station, metro, city, rails
bridge: water, cross, river, over, golden, connect, troll, london
lighthouse: sea, ships, tower, beam, night, coast, rocks, guide
waterfall: niagara, river, drop, wet, cliff, down, nature, flow
cave: dark, bats, rock, bear, underground, stone, batman, explore
bathroom: toilet, shower, sink, wash, pee, mirror, tub, towel
kitchen: cook, food, oven, sink, fridge, room, eat, gordon
garage: car, park, house, door, tools, band, repair, sale
attic: roof, top, house, storage, old, dusty, stairs, ghosts
swimming pool: water, dive, chlorine, summer, deep, swimsuit, laps, float
playground: slide, swings, kids, school, fun, recess, sandbox, children
barbershop: hair, cut, men, shave, scissors, chair, fade, beard
bakery: bread, cake, oven, smell, pastry, croissant, flour, fresh
haunted house: ghost, scary, halloween, spooky, creepy, old, scream, spirits`,
  Animals: `
penguin: ice, bird, waddle, black, antarctica, cold, tuxedo, happy
giraffe: neck, tall, africa, spots, leaves, long, zoo, yellow
octopus: eight, legs, sea, ink, tentacle, squid, suction, arms
spider: web, legs, eight, bite, crawl, scary, man, silk
camel: hump, desert, ride, water, sand, spit, egypt, milk
elephant: trunk, big, grey, tusks, africa, dumbo, memory, ears
kangaroo: jump, australia, pouch, hop, baby, boxing, tail, joey
shark: teeth, jaws, ocean, fin, bite, fish, attack, baby
snake: slither, venom, bite, long, hiss, reptile, skin, legs
lion: king, mane, roar, jungle, pride, simba, cat, africa
monkey: banana, tree, swing, tail, chimp, climb, zoo, ape
zebra: stripes, black, white, horse, africa, crossing, madagascar, marty
frog: green, jump, prince, pond, kermit, croak, tongue, lily
owl: night, hoot, wise, bird, potter, eyes, head, feathers
bat: vampire, night, fly, cave, baseball, wings, robin, blind
bee: honey, sting, buzz, yellow, hive, flower, queen, fly
butterfly: caterpillar, wings, fly, cocoon, colorful, insect, stomach, flower
crocodile: teeth, river, alligator, reptile, snap, green, hook, bite
dolphin: smart, sea, flipper, jump, mammal, swim, fish, miami
whale: big, ocean, blue, moby, water, mammal, killer, willy
turtle: shell, slow, ninja, green, sea, tortoise, rabbit, hide
panda: china, bamboo, black, white, bear, fat, cute, kung fu
koala: australia, bear, tree, eucalyptus, sleep, grey, cuddly, leaves
sloth: slow, lazy, tree, hang, zootopia, sleep, sin, claws
cow: milk, moo, farm, beef, grass, spots, udder, bull
pig: pink, oink, bacon, mud, farm, peppa, fat, snout
sheep: wool, count, farm, white, baa, lamb, sleep, shepherd
chicken: egg, farm, cross, road, kfc, wings, cluck, bird
duck: quack, pond, donald, bird, rubber, water, bread, yellow
horse: ride, gallop, saddle, race, neigh, cowboy, pony, farm
donkey: shrek, ass, ears, stubborn, eeyore, kong, mule, carry
goat: greatest, horns, milk, beard, messi, farm, eat, mountain
rabbit: ears, carrot, hop, easter, bunny, hole, magic, fluffy
mouse: cheese, small, mickey, cat, computer, trap, jerry, squeak
rat: dirty, sewer, ratatouille, big, plague, tail, rodent, lab
squirrel: nuts, tree, tail, park, acorn, bushy, climb, sandy
hedgehog: sonic, spikes, ball, roll, small, blue, garden, sharp
wolf: howl, moon, pack, dog, red, pigs, wild, wall street
fox: orange, sly, red, tail, clever, hunt, henhouse, say
bear: honey, brown, cave, grizzly, hibernate, winter, paddington, big
eagle: bird, america, bald, fly, freedom, claws, sharp, feathers
parrot: talk, pirate, bird, colorful, repeat, cracker, shoulder, cage
peacock: feathers, colorful, tail, bird, blue, beautiful, proud, male
flamingo: pink, leg, bird, stand, shrimp, long, water, florida
mosquito: bite, blood, itch, buzz, malaria, fly, summer, suck
ant: small, colony, picnic, queen, insect, hill, strong, crawl
snail: slow, shell, slime, garden, turbo, gary, france, trail
scorpion: sting, desert, tail, poison, zodiac, claws, king, pinch
dinosaur: extinct, jurassic, big, rex, fossil, meteor, bones, barney
unicorn: horn, horse, magic, rainbow, white, fantasy, scotland, myth`,
  Jobs: `
dentist: teeth, mouth, drill, cavity, doctor, brush, pain, floss
pilot: plane, fly, cockpit, captain, airport, sky, uniform, wings
chef: cook, kitchen, food, restaurant, hat, gordon, knife, recipe
plumber: pipe, toilet, leak, sink, water, mario, fix, crack
farmer: crops, animals, tractor, field, barn, cows, grow, straw
teacher: school, students, class, learn, homework, board, grade, kids
doctor: hospital, sick, medicine, patient, nurse, who, health, stethoscope
nurse: hospital, doctor, patient, care, sick, needle, help, scrubs
lawyer: court, law, suit, judge, saul, sue, case, defend
judge: court, gavel, guilty, robe, law, jury, prison, order
police officer: cop, arrest, badge, donut, crime, gun, siren, law
firefighter: hose, truck, burn, ladder, flames, rescue, red, water
astronaut: space, moon, nasa, rocket, suit, neil, float, stars
scientist: lab, experiment, coat, research, einstein, discover, chemistry, mad
magician: rabbit, hat, trick, wand, cards, disappear, illusion, show
clown: circus, funny, red, nose, scary, makeup, joker, balloon
actor: movie, famous, film, role, hollywood, oscar, play, stage
singer: song, voice, music, microphone, band, concert, pop, stage
dancer: music, move, ballet, stage, feet, tango, floor, body
photographer: camera, picture, wedding, model, flash, lens, shoot, smile
barber: hair, cut, shave, scissors, beard, men, sweeney, chair
butcher: meat, knife, cut, cow, shop, blood, apron, steak
baker: bread, cake, oven, flour, early, dough, pastry, shop
waiter: restaurant, tip, food, serve, order, menu, table, tray
bartender: drinks, alcohol, cocktail, pub, mix, pour, beer, serve
cashier: money, store, register, pay, change, supermarket, scan, receipt
secretary: office, phone, boss, assistant, typing, desk, schedule, notes
mechanic: car, fix, garage, engine, oil, repair, tools, wrench
electrician: wires, power, shock, lights, fix, voltage, switch, socket
carpenter: wood, build, hammer, furniture, saw, jesus, nails, table
architect: buildings, design, draw, houses, plans, blueprint, mosby, construction
soldier: army, war, gun, fight, uniform, military, battle, salute
spy: secret, bond, agent, undercover, russia, disguise, mission, kids
detective: clues, sherlock, crime, solve, mystery, police, murder, magnifying
taxi driver: yellow, uber, fare, passenger, car, cab, meter, street
bus driver: school, passengers, big, wheel, route, public, stop, vehicle
postman: letters, mail, deliver, dog, package, pat, stamp, door
librarian: books, quiet, glasses, shh, read, shelves, borrow, school
lifeguard: beach, swim, drown, save, pool, whistle, baywatch, chair
surgeon: operate, knife, hospital, doctor, cut, patient, scalpel, strange
vet: animals, sick, doctor, dog, cat, pets, army, clinic
gardener: plants, flowers, grass, mow, water, trim, dirt, lawn
fisherman: boat, sea, catch, net, rod, hook, salmon, bait
pirate: ship, treasure, patch, parrot, caribbean, hook, jack, sea
king: crown, queen, throne, castle, royal, lion, chess, ruler
president: country, white, leader, america, vote, obama, election, politics
priest: church, god, pray, confession, religion, collar, catholic, bless
babysitter: kids, parents, watch, night, care, children, money, teenager
model: runway, fashion, tall, pose, pretty, clothes, magazine, thin
referee: whistle, football, card, rules, match, foul, sports, fair`,
  Actions: `
sneeze: nose, cold, tissue, achoo, bless, pepper, allergy, sick
dance: music, move, party, feet, ballet, floor, body, tango
swim: water, pool, dive, stroke, float, fish, sea, wet
yawn: tired, mouth, sleep, bored, open, wide, contagious, air
juggle: balls, circus, throw, catch, clown, three, hands, air
snore: sleep, loud, night, nose, noise, bed, dad, breathe
whisper: quiet, secret, ear, talk, soft, voice, speak, low
scream: loud, scared, voice, horror, mouth, yell, ice cream, noise
laugh: funny, joke, happy, haha, smile, comedy, loud, sound
cry: tears, sad, eyes, baby, onion, tissue, upset, river
wink: eye, one, flirt, close, blink, face, quick, joke
kiss: lips, love, mouth, cheek, romantic, frog, french, mistletoe
hug: arms, squeeze, love, embrace, friend, warm, bear, hold
sleep: bed, night, tired, dream, eyes, pillow, snore, rest
jump: up, rope, air, high, feet, legs, leap, van halen
climb: up, mountain, ladder, tree, rope, high, rock, everest
crawl: baby, knees, floor, hands, slow, spider, walk, ground
drive: car, road, wheel, license, steer, speed, golf, vehicle
fishing: rod, hook, water, catch, boat, bait, lake, line
fly: wings, bird, sky, plane, insect, superman, air, buzz
fall: trip, down, autumn, ground, leaves, hurt, drop, gravity
sing: song, voice, music, shower, karaoke, loud, words, bird
draw: pencil, picture, paper, art, sketch, tie, paint, gun
paint: brush, color, wall, art, picasso, canvas, nails, artist
knit: wool, needles, grandma, sweater, scarf, yarn, sew, hands
shave: beard, razor, legs, face, hair, cream, men, cut
iron: clothes, hot, wrinkles, board, steam, press, man, metal
sweep: broom, floor, dust, clean, chimney, dirt, brush, kitchen
propose: ring, marry, knee, wedding, question, love, girlfriend, diamond
divorce: marriage, end, split, lawyer, husband, wife, papers, separate
gossip: talk, rumor, behind, secret, girl, friends, spread, people
argue: fight, disagree, yell, words, couple, mad, debate, shout
steal: thief, take, rob, money, illegal, bank, crime, shop
hide: seek, find, behind, secret, invisible, cover, hidden, skin
tickle: laugh, feet, feather, fingers, elmo, ribs, touch, armpit
scratch: itch, nails, cat, back, skin, dj, record, mark
clap: hands, applause, noise, sound, show, audience, together, thunder
salute: soldier, army, hand, head, respect, captain, flag, military
bow: arrow, bend, japan, ribbon, head, respect, actor, gift
surf: wave, board, ocean, internet, hawaii, beach, stand, channel
ski: snow, mountain, slope, winter, poles, alps, cold, lift
skateboard: wheels, tony, trick, ride, kick, ramp, stand, helmet
box: gloves, punch, ring, fight, ali, cardboard, square, tyson
wrestle: wwe, fight, ring, mat, john cena, pin, grab, sumo
bowling: pins, strike, ball, lane, shoes, roll, alley, ten
camping: tent, fire, woods, outside, marshmallow, sleep, nature, forest
karate: kid, belt, chop, kick, japan, black, fight, miyagi
yoga: stretch, mat, pose, breathe, flexible, calm, pants, india
meditate: calm, breathe, buddha, eyes, legs, quiet, peace, mind
vote: election, president, choose, ballot, democracy, box, politics, decide`,
};

export const parse = (text) => text.trim().split('\n').map((line) => {
  const [word, bans] = line.split(':');
  return [word.trim(), ...bans.split(',').map((b) => b.trim())];
});

export const DECKS = Object.fromEntries(Object.entries(TEXT).map(([name, text]) => [name, parse(text)]));
