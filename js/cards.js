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
snowman: winter, carrot, frosty, cold, build, olaf, scarf, melt
chair: sit, legs, table, wood, seat, musical, back
table: chair, eat, wood, legs, dinner, tennis, four
desk: office, work, school, write, computer, drawer
lamp: light, genie, bulb, shade, bright, table
clock: time, tick, hands, wall, numbers, big ben
watch: time, wrist, apple, look, rolex, tick
door: open, knock, handle, close, knob, enter
window: glass, open, look, curtain, house, see
stairs: up, down, steps, climb, elevator, floor
carpet: floor, magic, vacuum, rug, soft, aladdin
fireplace: warm, wood, chimney, santa, logs, cozy
bookshelf: read, novels, wood, library, ikea, store
bunk bed: top, two, brothers, ladder, sleep, kids
mattress: sleep, bed, soft, spring, memory foam, lie
bed sheet: ghost, white, sleep, cover, wash, fitted
teddy bear: soft, toy, cuddle, child, stuffed, roosevelt
bathtub: water, bubbles, wash, duck, soak, sit
shower: water, wash, sing, wet, soap, baby
shampoo: hair, wash, bottle, conditioner, bubbles, head
toothpaste: brush, teeth, tube, mint, squeeze, colgate
hairbrush: comb, long, tangle, sing, bristles, head
comb: hair, teeth, brush, moustache, barber, plastic
razor: shave, sharp, blade, beard, legs, gillette
nail polish: paint, fingers, color, red, hands, remover
mascara: eyes, makeup, lashes, black, cry, brush
deodorant: smell, armpit, sweat, spray, old spice, stink
sunscreen: beach, burn, skin, lotion, white, summer
band-aid: cut, sticky, blood, knee, plaster, wound
medicine: sick, pills, doctor, pharmacy, cure, spoon
pill: swallow, medicine, small, water, doctor, matrix
wheelchair: disabled, sit, roll, legs, hospital, ramp
crutches: broken, leg, walk, two, hop, injury
walking stick: old, cane, hike, lean, grandpa, wood
contact lenses: eyes, see, glasses, clear, finger, vision
sunglasses: eyes, sun, cool, dark, beach, ray ban
hat: head, wear, top, cat, cowboy, magician
baseball cap: head, sport, backwards, brim, wear, team
scarf: neck, winter, warm, knit, wool, wrap
gloves: hands, winter, fingers, warm, boxing, wear
mittens: hands, kittens, winter, warm, thumb, wool
jacket: coat, cold, wear, leather, zip, sleeves
raincoat: yellow, wet, wear, storm, paddington, hood
sweater: warm, wool, knit, ugly, christmas, grandma
t-shirt: wear, sleeves, cotton, short, casual, top
jeans: blue, denim, pants, levis, legs, pockets
shorts: legs, summer, pants, wear, knees, small
skirt: girls, wear, mini, legs, school, spin
dress: woman, wear, wedding, prom, gown, party
suit: tie, formal, business, wedding, jacket, wear
tie: neck, suit, knot, wear, office, father
bow tie: neck, tuxedo, formal, chicken, james bond, wear
belt: pants, waist, buckle, leather, karate, seat
suspenders: pants, hold, shoulders, straps, clown, minions
underwear: boxers, briefs, pants, calvin klein, private
bra: women, victoria, straps, chest, support, wear
bikini: beach, two, girl, swimsuit, atoll, pool
socks: feet, pair, lost, wear, shoes, dobby
shoes: feet, laces, wear, nike, walk, pair
sneakers: shoes, nike, run, feet, laces, rubber
high heels: shoes, women, tall, walk, pain, stiletto
boots: feet, cowboy, puss, wear, dora
slippers: feet, home, soft, warm, cinderella, wear
flip flops: beach, feet, toes, summer, sandals, wear
crocs: ugly, holes, shoes, rubber, comfortable, colorful
shoelace: tie, knot, bunny ears, trip, bow, sneaker
necklace: jewelry, pearls, gold, chain, titanic
earrings: jewelry, pierce, hoops, lobe, pearl, gold
bracelet: wrist, jewelry, charm, arm, friendship, gold
ring finger: wedding, hand, engaged, marry, fourth, left
handbag: woman, purse, carry, gucci, shoulder, keys
zipper: pants, fly, jacket, up, teeth, stuck
button: shirt, press, elevator, sew, belly, push
pocket: pants, jeans, hands, kangaroo, inside, phone
fork: spoon, knife, eat, prongs, dinglehopper, stab
spoon: fork, soup, stir, eat, cuddle, bend
knife: sharp, cut, fork, stab, kitchen, blade
plate: food, dinner, dish, greek, round, eat
bowl: cereal, soup, round, food, super, dish
cup: tea, drink, coffee, world, handle, mug
straw: drink, plastic, paper, suck, camel, hay
bottle: water, drink, message, wine, plastic, baby
can opener: tin, kitchen, metal, lid, soup, twist
corkscrew: wine, twist, bottle, open, spiral, sommelier
frying pan: egg, cook, tangled, stove, hot, oil
kettle: tea, boil, hot, water, whistle, england
toaster: bread, pop, breakfast, slots, hot, kitchen
blender: smoothie, mix, kitchen, fruit, loud, spin
oven: bake, hot, kitchen, pizza, cake, dutch
chopsticks: china, sushi, two, eat, wood, noodles
napkin: wipe, mouth, table, paper, restaurant, lap
apron: cook, kitchen, wear, chef, kiss, clean
rolling pin: dough, bake, flat, kitchen, wood, grandma
lunchbox: school, food, sandwich, kids, pack, carry
sponge: bob, clean, dishes, absorb, wet, yellow
broom: sweep, witch, floor, fly, harry, quidditch
mop: floor, wet, clean, bucket, water, hair
bucket: water, kick, list, sand, mop, handle
bleach: white, hair, clean, chemical, anime, toxic
iron board: clothes, flat, press, wrinkles, steam, fold
clothesline: dry, laundry, pegs, hang, outside, wrestling
hanger: clothes, closet, wire, shirt, mommie dearest, coat
closet: clothes, come out, skeleton, narnia, hang, inside
drawer: socks, pull, desk, open, junk, artist
light switch: on, off, wall, flick, dark, lamp
plug: socket, electricity, bath, wall, charger, hair
candlestick: jack, clue, lumiere, holder, wax, jump
vase: flowers, water, glass, ming, break, table
flower: rose, petals, smell, garden, girl, bouquet
rose: red, thorns, flower, valentine, titanic, jack
sunflower: yellow, tall, van gogh, seeds, field, petals
tulip: holland, flower, spring, bulbs, dutch, amsterdam
cactus: desert, spiky, green, plant, water, mexico
tree: leaves, green, branches, trunk, christmas, climb
leaf: tree, green, autumn, fall, canada, plant
grass: green, lawn, mow, cow, garden, touch
mud: dirt, wet, pig, brown, wrestling, puddle
puddle: water, splash, jump, wet, peppa, street
rock: hard, stone, music, dwayne, scissors, paper
sand: beach, castle, desert, grains, anakin, time
snow: white, winter, cold, flakes, john, christmas
ice: cold, frozen, water, cube, skate, slip
rain: wet, umbrella, clouds, purple, water, cats
cloud: sky, white, fluffy, storage, nine, weather
wind: blow, weather, air, kite, turbine, gone with
lightning: thunder, storm, bolt, mcqueen, flash, thor
thunder: lightning, storm, loud, boom, thor, imagine
fog: thick, horn, london, weather, see, mist
sunset: evening, orange, sky, beach, down, romantic
sunrise: morning, early, sky, orange, up, east
campfire: marshmallow, songs, tent, wood, burn, stories
matches: fire, light, strike, box, tinder, candle
lighter: fire, cigarette, flame, smoke, bic, flick
cigarette: smoke, lung, cancer, lighter, tobacco, addiction
ashtray: smoke, cigarette, glass, table, butts, old
trash bag: black, garbage, bin, plastic, smelly, take out
cardboard: box, brown, moving, amazon, recycle, paper
tape: sticky, duct, scotch, wrap, measure, roll
glue: stick, sticky, horse, elmer, paste, craft
stapler: paper, office, click, red, metal, attach
paper clip: office, clippy, metal, hold, bend, attach
pencil: write, eraser, sharpen, wood, john wick, case
pen: write, ink, blue, click, pineapple, mightier
eraser: pencil, rub, mistake, pink, school, rubber
ruler: measure, inches, school, straight, line, king
crayon: color, wax, kids, draw, crayola, box
marker: whiteboard, permanent, draw, color, sharpie, thick
notebook: write, paper, school, lines, spiral, romantic
diary: secret, dear, write, wimpy kid, private, lock
newspaper: read, daily, paperboy, print, headlines
magazine: read, vogue, pages, celebrity, gun, waiting room
book: read, pages, chapter, library, author, novel
dictionary: words, meaning, definition, spelling, oxford, look up
map: treasure, world, directions, google, dora, lost
globe: world, round, spin, earth, snow, countries
compass: north, direction, lost, needle, magnetic, circle
sticker: laptop, label, kids, peel, collect
postcard: vacation, send, mail, picture, stamp, wish you were
stamp: letter, mail, collect, lick, passport, foot
coin: money, flip, metal, heads, change, mario
piggy bank: save, coins, money, break, pink, kids
receipt: shop, paper, buy, proof, return, long cvs
price tag: cost, expensive, jessie j, shop, label, scan
shopping cart: supermarket, push, wheels, groceries, wobbly, store
shopping bag: carry, plastic, groceries, store, mall, paper
gift card: money, store, birthday, present, amazon, lazy
wrapping paper: gift, christmas, tape, tear, scissors, present
ribbon: bow, gift, hair, tie, cut, award
christmas tree: star, lights, presents, green, ornaments, pine
stocking: christmas, fill, fireplace, santa, legs, hang
snow globe: shake, glass, water, white, souvenir, round
fireworks: sky, new year, bang, colorful, july, katy
confetti: party, throw, colorful, paper, wedding, clean
party hat: birthday, cone, wear, elastic, celebrate, head
pinata: hit, candy, stick, mexico, blindfold, party
costume: halloween, dress up, wear, party, pretend, mask
mask: face, covid, jim carrey, zorro, wear, hide
wig: hair, fake, bald, sia, judge, wear
fake teeth: dentures, grandpa, glass, old, mouth, plastic
fake nails: acrylic, long, glue, salon, fingers, women
dice: roll, six, numbers, casino, monopoly, cube
playing cards: deck, poker, ace, king, shuffle, hearts
monopoly: money, board, properties, jail, hotels, hat
scrabble: letters, words, board, points, tiles, spell
jenga: tower, wood, blocks, fall, stack, pull
lego: bricks, step on, build, denmark, movie, pain
puzzle: pieces, jigsaw, picture, thousand, solve, fit
rubiks cube: colors, solve, twist, sides, eighties, square
doll: barbie, girl, toy, voodoo, annabelle, play
action figure: toy, collect, superhero, plastic, boys, pose
kite: fly, wind, string, sky, mary poppins, diamond
marbles: glass, lose, small, roll, game, round
slinky: stairs, spring, metal, toy, coil, dog
bubble wrap: pop, package, plastic, protect, fragile, satisfying
bubbles: blow, soap, float, bath, michael, pop
play dough: kids, squeeze, colorful, soft, shape, eat
water gun: squirt, summer, toy, kids, plastic, shoot
swing: playground, back, forth, push, tarzan, kids
slide: playground, down, water, cha cha, kids, powerpoint
sandbox: kids, playground, cat, shovel, dig, castle
seesaw: up, down, playground, two, balance, kids
stroller: baby, push, wheels, walk, parents, carriage
diaper: baby, poop, change, pampers, smell, wear
pacifier: baby, suck, mouth, cry, maggie, rubber
crib: baby, sleep, mtv, bars, bed, newborn
high chair: baby, feed, tall, messy, sit, tray
rocking chair: grandma, back, forth, porch, sit, old
hammock: relax, trees, beach, nap, rope, lie
lawn mower: grass, cut, loud, push, garden, summer
garden hose: water, long, rubber, snake, spray, plants
watering can: plants, garden, flowers, pour, metal, spout
shovel: dig, snow, dirt, hole, bury, garden
wheelbarrow: garden, push, dirt, one, carry, handles
fence: garden, picket, white, neighbor, wood, wall
mailbox: letters, post, flag, red, street, america
doorbell: ring, ding dong, visitor, press, house, button
doormat: welcome, feet, wipe, front, shoes, entrance
peephole: look, small, visitor, eye, spy, see
smoke detector: fire, beep, battery, ceiling, alarm, burn
fire extinguisher: red, spray, foam, flames, emergency, wall
toolbox: hammer, screwdriver, wrench, handyman, bob, carry
screwdriver: turn, tool, flat, phillips, sonic, vodka
drill: hole, dentist, loud, tool, wall, fire
saw: cut, wood, horror, tool, jigsaw, teeth
nail: hammer, finger, wood, wall, bang, sharp
screw: twist, driver, metal, tool, loose, tighten
axe: chop, wood, lumberjack, murder, throw, sharp
chainsaw: texas, massacre, trees, loud, cut, horror
rope: tie, climb, pull, knot, skip, tug
duct tape: sticky, silver, fix, strong, grey, repair
paintbrush: art, bristles, wall, artist, color
ladder truck: fire, rescue, tall, red, hose, siren
flash drive: usb, small, save, computer, files, stick
magnifying glass: detective, big, small, sherlock, look, ants
binoculars: see, far, birds, spy, eyes, safari
photo album: pictures, memories, family, old, pages, wedding
picture frame: wall, photo, hang, glass, art, square
painting: art, museum, canvas, mona lisa, brush, wall
statue: stone, liberty, still, david, sculpture, park
mannequin: shop, clothes, fake, person, window, challenge
antique: old, valuable, furniture, grandma, shop, collect
rubbish: trash, bin, british, garbage, throw, bad
dust: clean, small, sneeze, old, vacuum
rust: metal, orange, old, water, iron, nail
toothpick: teeth, wood, olive, small, cocktail, bridge
cotton candy: fair, pink, sweet, fluffy, stick, sugar
ear plugs: noise, sleep, loud, block, concert, foam
eye patch: pirate, one, cover, black, injury, nick fury
hand sanitizer: gel, covid, germs, clean, alcohol, pump
tissue box: nose, blow, sneeze, cry, kleenex, soft
toilet paper: roll, wipe, bathroom, hoard, soft, white
plunger: toilet, clogged, rubber, dalek, mario, stick
air freshener: smell, car, tree, spray, bathroom, nice
scale: weight, fish, bathroom, kilos, measure, diet
rearview mirror: car, behind, driver, look, fuzzy dice, reverse
steering wheel: car, drive, turn, hands, horn, round
seat belt: car, safety, click, strap, buckle, plane
airbag: car, crash, inflate, safety, steering, pop
license plate: car, number, letters, metal, state, police
horn: car, beep, loud, unicorn, honk, bull
tire: car, rubber, flat, michelin, round, spare
gas station: car, fill, petrol, pump, snacks, shell
parking ticket: car, fine, police, windshield, pay, meter
traffic light: red, green, yellow, stop, cars, wait
stop sign: red, octagon, car, road, eight, halt
speed bump: slow, road, car, hump, school, bounce
road trip: car, friends, snacks, long, songs, drive
potholes: road, car, bump, repair, street, tire
crosswalk: zebra, road, street, beatles, pedestrian
street light: lamp, night, road, bright, pole, dark
motorcycle: two, wheels, engine, harley, helmet, loud
scooter: two, wheels, kick, electric, vespa, ride
truck: big, driver, monster, load, road, trailer
van: big, white, delivery, family, drive, ice cream
ambulance: hospital, siren, emergency, injured, white, 911
fire truck: red, siren, ladder, hose, emergency, water
police car: siren, blue, chase, arrest, lights, cop
school bus: yellow, kids, driver, wheels, stop, students
taxi: yellow, cab, driver, new york, fare, uber
limousine: long, fancy, black, prom, celebrity, car
convertible: roof, car, down, top, wind, summer
sports car: ferrari, fast, red, expensive, lamborghini, engine
minivan: mom, soccer, family, kids, seats, car
tractor: farm, big, wheels, field, slow, green
bulldozer: construction, push, yellow, demolish, big, dirt
crane: construction, tall, lift, bird, origami, building
forklift: warehouse, pallets, drive, heavy, certified
helicopter: fly, propeller, spin, kobe, rescue, hover
airplane: fly, wings, pilot, sky, boeing, travel
hot air balloon: basket, fly, float, fire, up, cappadocia
parachute: jump, plane, sky, fall, soldier, open
jet ski: water, fast, ride, lake, motor, summer
boat: water, row, fish, sail, i'm on a, ship
canoe: paddle, river, boat, indian, tip, wood
submarine: underwater, yellow, beatles, navy, periscope, torpedo
yacht: rich, boat, luxury, sea, party, captain
cruise ship: vacation, sea, buffet, big, tom, cabins
ferry: boat, cross, cars, water, passengers, island
anchor: ship, heavy, drop, tattoo, popeye, news
life jacket: float, boat, orange, safety, swim, wear
train: tracks, choo choo, station, thomas, rails, ticket
tram: rails, street, city, electric, melbourne, wires
roller skates: wheels, disco, rink, feet, four, seventies
segway: two, wheels, mall cop, stand, tourists, lean
shuttle bus: airport, hotel, parking, free, ride, transport
aquarium light: fish, tank, glow, blue, plants, water
alarm system: burglar, code, house, beep, sensor, security
apartment key: door, landlord, lock, copy, rent, metal
baby bottle: milk, feed, warm, formula, nipple, newborn
baby monitor: listen, crying, screen, room, parents, sleep
baby shower: pregnant, gifts, party, games, cake, mother
bath mat: feet, wet, floor, slip, shower, soft
bath robe: towel, soft, hotel, hugh, tie, warm
bath bomb: fizzy, tub, colorful, lush, soak, scent
beach ball: inflatable, colorful, summer, bounce, sand, blow
beach towel: sand, dry, lie, summer, stripes, sun
bean bag: soft, sit, throw, chair, lazy, toss
bed frame: wood, mattress, ikea, headboard, legs, sleep
bedtime story: read, kids, book, night, parents, sleep
bicycle helmet: head, safety, ride, protect, strap, crash
bird feeder: seeds, garden, squirrel, hang, tree
birthday card: envelope, money, message, sign, age, happy
birthday party: cake, balloons, presents, friends, games, age
blindfold: eyes, cover, pinata, dark, see, sandra bullock
board game: monopoly, dice, family, pieces, rules, players
bookmark: page, read, save, fold, browser, place
bobby pin: hair, hold, lose, small, lock, clip
boxing day: december, sales, christmas, after, shopping, 26
briefcase: business, work, carry, papers, lawyer, handle
buckle: belt, seat, safety, shoes, metal, up
bus ticket: ride, pay, driver, travel, paper, fare
business card: name, phone, wallet, company, hand out
candy wrapper: trash, sweet, plastic, open, pocket, litter
car keys: ignition, lost, start, remote, pocket, drive
car seat: baby, safety, strap, back, toddler, drive
car trunk: back, luggage, spare, open, storage, boot
cat food: tin, meow, bowl, whiskers, wet, feed
ceiling fan: spin, hot, blades, air, room, cool
chalk: blackboard, white, write, teacher, draw, climb
cheese grater: shred, metal, kitchen, holes, parmesan, knuckles
chewing gum: mint, shoe, bubble, singapore, stick, jaw
chimney: santa, smoke, roof, sweep, fireplace, brick
christmas card: december, santa, mail, family, envelope, photo
christmas lights: tree, december, tangled, house, colorful, bulbs
chore: clean, kids, allowance, list, dishes, boring
coaster: drink, table, ring, roller, wet, under
coat rack: hang, hooks, entrance, jacket, door, stand
coffee filter: paper, brew, beans, machine, grounds, morning
coffee mug: handle, drink, hot, morning, world's best, ceramic
coffee table: living room, magazines, shin, low, sofa, books
computer chair: spin, wheels, office, desk, sit, gaming
cookie cutter: shapes, dough, bake, metal, star, christmas
cookie jar: lid, hand, steal, kitchen, sweet, kids
cork board: pins, wall, notes, detective, push, bulletin
cough syrup: medicine, spoon, cherry, throat, sick, bottle
coupon: discount, save, cut, store, money, free
crossword: puzzle, clues, letters, newspaper, down, across
cutting board: chop, kitchen, wood, knife, vegetables, onion
dental floss: teeth, string, mint, between, dance, dentist
detergent: laundry, clothes, tide, pods, wash, liquid
dinner plate: food, round, eat, table, china, ceramic
dishcloth: wipe, kitchen, dry, wet, sink, clean
dog bowl: water, food, drink, floor, pet, feed
dog collar: neck, name, tag, leash, pet, buckle
dollhouse: toy, small, miniature, furniture, girls, rooms
door handle: turn, open, push, metal, grab, entrance
dustpan: broom, sweep, floor, dirt, brush, pick up
electric fence: shock, farm, zap, cows, jurassic, voltage
extension cord: plug, long, electricity, wall, cable, socket
eye drops: dry, red, liquid, contact, blink, itchy
eyeliner: makeup, black, wing, pencil, cat, amy
face mask: covid, skincare, cucumber, wear, surgery, breathe
fairy lights: bedroom, christmas, string, tiny, glow, garden
fan: hot, blow, celebrity, spin, air, support
fishing rod: hook, bait, line, reel, catch, lake
flag: country, wave, pole, stripes, colors, capture
flagpole: tall, raise, school, stand, metal, rope
flower pot: plant, clay, soil, garden, grow, ceramic
flyer: paper, hand out, advertise, party, street, leaflet
folding chair: camping, wwe, metal, portable, event, sit
fountain pen: ink, write, fancy, nib, old, signature
frisbee dog: catch, jump, park, throw, disc, fetch
front door: entrance, knock, bell, house, open, lock
fruit bowl: apples, bananas, table, kitchen, oranges, center
garage door: car, opener, remote, up, roll, park
garbage truck: trash, early, loud, bins, green, smelly
garden gnome: beard, red hat, small, lawn, pointy, statue
gas mask: poison, breathe, army, filter, war, doctor who
gift bag: present, tissue, ribbon, birthday, handles, paper
glitter: sparkle, craft, kesha, everywhere, shiny, mess
glow stick: rave, party, snap, neon, light, bracelet
glue gun: craft, hot, sticky, burn, diy, trigger
golf cart: drive, small, course, caddy, electric, clubs
grocery list: milk, shopping, eggs, paper, supermarket, forget
guest room: visitor, extra, bed, stay, spare, relatives
hair dryer: hot, blow, loud, wet, salon, bathroom
hair gel: spiky, wet, style, slick, sticky, men
hair straightener: iron, hot, curly, flat, plates, burn
hair tie: ponytail, elastic, wrist, lose, band, scrunchie
hairspray: hold, can, musical, eighties, stiff, tracy
hand towel: dry, bathroom, small, sink, wipe, kitchen
handkerchief: nose, pocket, magician, tissue, cloth, suit
hearing aid: deaf, old, listen, ear, small, loud
helmet: head, protect, bike, motorcycle, safety, football
hole punch: paper, office, circles, binder, confetti, two
hoodie: sweatshirt, hacker, zip, warm, pocket, drawstring
hot tub: bubbles, warm, jacuzzi, time machine, party, relax
hot water bottle: warm, rubber, bed, cramps, winter, cozy
house plant: green, water, leaves, indoor, pot, decorate
house party: loud, neighbors, music, drinks, project x, parents
ice pack: cold, injury, frozen, swelling, gel, knee
ice tray: cubes, freezer, water, cold, twist, plastic
id card: photo, name, age, license, club, fake
incense: smell, smoke, stick, burn, hippie, temple
inflatable pool: summer, garden, kids, air, blow, water
junk mail: letters, spam, post, advertising, trash, flyers
keyring: chain, metal, souvenir, hold, bottle opener, janitor
kitchen sink: dishes, tap, water, wash, drain, everything but
kitchen timer: egg, minutes, ding, oven, beep, countdown
kleenex box: tissues, nose, cry, sneeze, soft, blow
label: name, jar, clothes, sticker, record, price
ladle: soup, big spoon, kitchen, scoop, serve, pour
lamp shade: light, cover, head, drunk, table, fabric
lava lamp: seventies, blobs, colorful, hippie, wax, glow
lawn chair: garden, summer, sit, fold, plastic, outside
leaf blower: autumn, loud, garden, yard, air, machine
letter opener: envelope, knife, mail, desk, sharp, slice
lightsaber toy: star wars, glow, sword, jedi, kids, plastic
lint roller: clothes, cat hair, sticky, dust, fuzz, suit
lip balm: chapped, dry, winter, mouth, stick, cherry
litter: trash, ground, cats, puppies, throw, street
lost and found: school, missing, box, jacket, items, search
lottery ticket: win, millions, numbers, scratch, lucky, jackpot
luggage: suitcase, airport, pack, lost, carousel, heavy
measuring tape: long, inches, tailor, length, metal, build
menu: restaurant, order, food, waiter, choose, options
mouse trap: cheese, snap, tom, rodent, spring, board game
movie ticket: cinema, seat, popcorn, stub, watch, showtime
moving truck: boxes, new house, furniture, van, relocate, uhaul
music box: ballerina, wind, spin, jewelry, tune, creepy
nail clippers: cut, fingers, toes, trim, short, bathroom
nail file: smooth, fingers, prison, manicure, rough, shape
name tag: hello, sticker, wear, conference, shirt, work
night light: dark, kids, plug, scared, glow, bedroom
night stand: bed, lamp, book, drawer, one, bedroom
note: sticky, music, write, message, pass, reminder
oil change: car, mechanic, garage, engine, miles, filter
origami: paper, fold, japan, crane, swan, art
ornament: christmas, tree, hang, ball, decorate, glass
oven mitt: hot, hand, kitchen, bake, glove, protect
paper airplane: fold, throw, school, fly, class, wings
paper bag: brown, groceries, lunch, breathe, recycle, carry
paper cut: finger, ouch, small, hurt, blood, sting
paper plate: party, picnic, disposable, barbecue, throw away, cheap
paper towel: kitchen, roll, wipe, spill, absorb, bounty
paperweight: desk, heavy, glass, hold, office, round
parking spot: car, find, empty, mall, reverse, space
patio: garden, outside, chairs, barbecue, stone, back
pencil sharpener: wood, point, shavings, school, twist, blunt
phone case: protect, drop, cover, crack, plastic, iphone
phone booth: superman, london, red, call, coins, box
picnic basket: yogi, sandwiches, blanket, park, wicker, carry
picnic table: park, bench, wood, outside, eat, barbecue
pill box: days, week, medicine, grandma, vitamins, small
pillow fight: feathers, sleepover, bed, hit, girls, soft
pin: needle, sharp, grenade, badge, bowling, bank
pizza box: cardboard, delivery, square, grease, stack, slice
pizza cutter: wheel, slice, roll, sharp, kitchen, crust
plastic bag: groceries, carry, ocean, katy perry, ban, supermarket
poker chips: casino, bet, stack, vegas, colorful, all in
potholder: hot, kitchen, crochet, oven, protect, grandma
potted plant: soil, green, water, windowsill, leaves, ceramic
power outlet: plug, wall, socket, electricity, charger, shock
price: cost, tag, right, money, expensive, katie
purse strap: shoulder, bag, carry, leather, long, woman
rag: cloth, clean, wipe, old, doll, dirty
rain boots: puddle, rubber, wet, yellow, splash, wellies
raffle: ticket, win, prize, draw, numbers, charity
rake: leaves, garden, sideshow bob, autumn, step, lawn
rattle: baby, shake, snake, noise, toy, crib
reading glasses: old, books, small, nose, see, grandpa
recipe: cook, ingredients, book, steps, grandma, secret
recliner: chair, lean back, tv, dad, footrest, lazy
recycle bin: computer, paper, green, delete, plastic, trash
refund: money, return, receipt, store, back, karen
remote car: toy, battery, drive, control, antenna, kids
rolling suitcase: wheels, airport, travel, handle, pack, pull
rubber band: stretch, elastic, snap, office, bank robber, shoot
rubber duck: bath, yellow, squeak, ernie, float, toy
rug: floor, carpet, persian, doug, big lebowski, pull
safe: lock, money, code, bank, sound, combination
safety pin: diaper, metal, clothes, hold, punk, sharp
salt shaker: pepper, table, pour, holes, kitchen, white
sandals: summer, feet, beach, toes, socks, jesus
sandpaper: rough, wood, smooth, scratch, carpenter, grit
sewing machine: needle, thread, fabric, singer, clothes, foot
shaving cream: foam, beard, white, razor, face, can
sheet music: notes, piano, read, paper, orchestra, treble
shelf: books, wall, elf on, wood, store, ikea
shoe box: cardboard, nike, store, lid, hamster, receipts
shoe polish: black, shiny, brush, leather, boots, army
shoe rack: entrance, organize, closet, pairs, hallway, store
shopping list: groceries, paper, milk, write, supermarket, eggs
shower cap: hair, dry, plastic, hotel, head, wet
shower curtain: bathroom, water, rings, psycho, plastic, wet
shower head: water, spray, bathroom, pressure, wash, rain
silver spoon: rich, born, mouth, shiny, cutlery, spoiled
sink: water, tap, kitchen, titanic, dishes, drain
skateboard ramp: jump, tony, wood, park, trick, half pipe
sleeping bag: camping, zip, tent, warm, cocoon, floor
sled: snow, hill, santa, ride, rosebud, dogs
sleep mask: eyes, dark, plane, night, cover, silk
slingshot: rock, shoot, rubber, bart, y shape, dennis
snow boots: winter, warm, wet, ugg, feet, waterproof
snow plow: road, winter, truck, clear, mr, push
soap bubbles: blow, pop, float, wand, bath, kids
soap dispenser: hands, pump, liquid, bathroom, wash, sink
soccer ball: kick, round, goal, pump, hexagons
spare key: under mat, copy, rock, hidden, neighbor, lock
spatula: flip, kitchen, pancake, spongebob, burger, scrape
spice rack: kitchen, jars, cinnamon, pepper, organize, herbs
sprinkler: water, lawn, dance, garden, summer, kids
squirt bottle: cat, spray, water, plants, clean, hair
staircase: steps, up, railing, spiral, floors, hogwarts
stepladder: small, climb, reach, paint, fold, kitchen
stool: sit, bar, three legs, poop, tall, kitchen
stopwatch: time, race, coach, seconds, click, run
storage unit: boxes, rent, auction, locker, stuff, wars
stove: cook, hot, kitchen, gas, pan, burner
straw hat: summer, farmer, luffy, beach, sun, scarecrow
string: tie, yarn, cat, guitar, kite, cheese
study guide: exam, notes, learn, school, book, revise
sugar bowl: coffee, white, spoon, lid, table, sweet
suntan lotion: beach, skin, rub, brown, burn, bottle
swim goggles: eyes, water, pool, wear, see, michael
swim trunks: men, beach, pool, wear, shorts, summer
tablecloth: magician, cover, dinner, white, spill, fancy
tackle box: fishing, hooks, bait, lures, organize, lake
tea bag: hot water, string, dip, cup, steep, england
teapot: handle, spout, pour, chip, beauty
telescope lens: stars, zoom, glass, see, space, far
tent pole: camping, stand, metal, fabric, pitch, support
thread: needle, sew, cotton, twitter, button, spool
thumbtack: pin, wall, poster, sharp, step, board
tic tac toe: x, o, three, row, game, grid
ticket stub: concert, movie, keep, rip, memory, paper
tinfoil: silver, hat, wrap, leftovers, shiny, kitchen
tissue: nose, cry, sneeze, soft, box, blow
to do list: tasks, check, write, busy, organized, chores
tongs: grab, barbecue, salad, metal, kitchen, click
tool belt: tim, hammer, batman, waist, construction, usher
tooth fairy: money, pillow, kids, coin, night, dwayne
top hat: magician, lincoln, monopoly, tall, black, rabbit
toy box: kids, clean up, lid, bedroom, store, wood
toy car: small, wheels, push, kids, hot wheels, race
travel pillow: neck, plane, sleep, u shape, airport, soft
treat jar: dog, cookies, reward, lid, sit, kitchen
tripod: camera, three legs, stand, photo, hold, steady
trophy case: school, awards, glass, win, display, sports
tupperware: leftovers, lid, plastic, container, lost, lunch
turtleneck: steve jobs, sweater, warm, black, throat, winter
tweezers: eyebrows, pluck, splinter, small, pinch, hair
twin bed: small, single, hotel, two, brothers, kids
typewriter: old, keys, ding, letters, paper, tom hanks
umbrella stand: entrance, wet, hallway, door, rain, tonks
uniform: school, police, same, wear, army, work
vending machine: snacks, coins, stuck, buttons, soda, shake
vest: sleeveless, bulletproof, safety, suit, wear, sweater
vitamin: c, pill, healthy, gummies, oranges, d
waffle iron: breakfast, squares, hot, batter, syrup, press
walkie talkie: over, copy, radio, stranger, roger
wall clock: time, tick, kitchen, hands, hang, battery
wallpaper: decorate, pattern, phone, glue, peel, room
wardrobe: clothes, narnia, hang, malfunction, bedroom, doors
washcloth: face, wet, small, bath, scrub, soap
water bottle: drink, plastic, gym, thirsty, refill, hydrate
water balloon: throw, summer, splash, fight, burst, kids
water cooler: office, gossip, drink, cups, bubbles, chat
wedding ring: finger, gold, married, propose, left, forever
wedding dress: bride, white, veil, long, aisle, lace
wedding invitation: guests, rsvp, save the date, card, envelope, plus one
welcome mat: door, wipe, feet, home, shoes, front
whiteboard: marker, erase, teacher, office, write, meeting
whoopee cushion: fart, sit, prank, air, chair, joke
wind chime: noise, porch, breeze, metal, garden, hang
window blinds: close, string, light, slats, office, privacy
windshield: car, wipers, glass, bug, crack, front
windshield wipers: car, rain, swish, glass, front, squeak
wine glass: stem, red, drink, fragile, fancy, toast
wooden spoon: stir, mom, kitchen, threat, last place, cook
wool sweater: itchy, sheep, warm, shrink, knit, winter
wrench: tool, dodgeball, tighten, mechanic, plumber, bolt
yard sale: old, cheap, sunday, garage, sell, stuff
yarn: knit, cat, ball, grandma, crochet, wool
yearbook: school, photos, sign, class, quotes, seniors
yoga mat: stretch, roll, gym, floor, pose, purple
new year: resolution, fireworks, january, midnight, countdown, party
halloween: costume, candy, october, pumpkin, scary, trick
thanksgiving: turkey, november, family, pie, gravy, america
easter: eggs, bunny, chocolate, spring, jesus, hunt
valentines day: love, february, hearts, roses, chocolate, cupid
christmas: santa, tree, december, presents, snow, jingle
st patricks day: green, ireland, march, beer, pinch, shamrock
fourth of july: fireworks, america, independence, summer, barbecue, flag
mothers day: flowers, may, card, parent, sunday
fathers day: tie, june, card, parent, barbecue, socks
black friday: shopping, sales, november, discount, crowds, deals
april fools: prank, joke, trick, first, spring, laugh
monday: garfield, week, work, sunday, first, blues
weekend: saturday, sunday, the singer, relax, party, two days
summer: hot, beach, sun, vacation, june, grease
winter: cold, snow, christmas, december, coat, coming
autumn: leaves, fall, orange, september, halloween, sweater
spring: flowers, season, april, jump, coil, easter
birthday: cake, party, age, candles, presents, born
anniversary: wedding, years, couple, celebrate, forget, dinner
graduation: cap, gown, school, diploma, throw, university
funeral: dead, black, coffin, sad, bury, church
baptism: water, church, baby, priest, godfather, holy
bachelor party: groom, vegas, stag, drunk, friends, before
honeymoon: wedding, couple, vacation, beach, after, romantic
prom: dance, dress, limo, king, corsage, high school
sleepover: friends, pyjamas, night, movies, kids, pillow
blind date: dinner, stranger, setup, first, restaurant, awkward
job interview: nervous, suit, questions, hire, resume, boss
exam: test, study, school, pencil, grade, fail
report card: school, grades, parents, teacher, a plus, reward
field trip: school, bus, museum, class, frizzle
snow day: school, cancelled, winter, kids, home, cold
detour: road, different, way, sign, construction, route
rush hour: traffic, jackie chan, cars, busy, commute, five
power cut: dark, candles, electricity, lights, storm, out
flat tire: car, spare, puncture, road, jack, air
blackout: dark, electricity, drunk, lights, power, candles
allowance: kids, money, parents, chores, weekly, pocket
babysitting: kids, money, watch, parents, night out, teenager
neighbor: next door, fence, totoro, sugar, noisy, street
roommate: share, apartment, college, rent, sheldon, dishes
best friend: forever, bff, close, dog, pinky, together
grandma: old, cookies, knit, wolf, reindeer, mother
grandpa: old, stories, fishing, up, abe, father
mother in law: wife, husband, jennifer, annoying, family, monster
twin sister: identical, same, parent trap, born, sibling, two
stepmother: cinderella, evil, new, dad, wicked, family
uncle: sam, ben, aunt, brother, family, bob
cousin: aunt, family, itt, related, uncle, kids
family tree: ancestors, branches, relatives, grandparents, history, names
boyfriend: girl, dating, love, couple, justin, relationship
girlfriend: boy, dating, love, avril, couple, relationship
husband: wife, married, wedding, man, spouse, groom
crush: like, love, orange, secret, school, grape
imaginary friend: invisible, kids, pretend, drop dead fred, bing bong, lonely
stranger: danger, things, unknown, candy, van, never met`,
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
wine: grapes, red, bottle, glass, drink, cork, france, drunk
apple: fruit, red, doctor, tree, steve, newton
orange: fruit, color, juice, peel, round, citrus
grapes: wine, bunch, purple, fruit, green, raisin
cherry: red, fruit, pit, tree, top, blossom
peach: georgia, fuzzy, fruit, pit, mario, juicy
pear: fruit, green, partridge, shape, tree, juicy
plum: purple, fruit, sugar, professor, prune, pit
mango: tropical, india, yellow, juicy, fruit, lassi
kiwi: green, fuzzy, new zealand, bird, fruit, brown
lime: green, sour, coconut, tequila, citrus, margarita
grapefruit: bitter, pink, big, citrus, breakfast, half
blueberry: small, muffin, fruit, violet, pancakes, round
raspberry: red, fruit, tongue, jam, small, pi
blackberry: phone, fruit, dark, bush, jam, small
cranberry: sauce, thanksgiving, juice, red, turkey, zombie
pomegranate: seeds, red, persephone, juicy, crunchy, messy
papaya: tropical, orange, fruit, seeds, mexico, soft
dragon fruit: pink, seeds, exotic, white, asia, scales
fig: fruit, purple, newton, leaf, sweet, dried
dates: sweet, desert, dried, ramadan, romantic, palm
raisins: dried, grapes, wrinkly, cookies, disappoint, small
tomato: red, ketchup, fruit, vegetable, throw, sauce
lettuce: green, salad, leaf, burger, crunchy, iceberg
spinach: popeye, green, strong, leaves, iron, smoothie
kale: green, healthy, smoothie, leaf, chips, hipster
cabbage: green, leaves, sauerkraut, coleslaw, patch, round
cauliflower: white, vegetable, broccoli, rice, cheese, head
celery: green, crunchy, stick, peanut butter, stalk, juice
pepper: salt, red, sneeze, spicy, bell, black
jalapeno: spicy, green, hot, mexican, poppers, nachos
eggplant: purple, emoji, vegetable, aubergine, parmesan, big
zucchini: green, long, courgette, noodles, squash, vegetable
pumpkin: orange, halloween, carve, spice, pie, cinderella
corn: yellow, cob, popped, maize, field
peas: green, small, princess, pod, frozen, round
green beans: long, vegetable, casserole, side, string, thanksgiving
beetroot: purple, red, dwight, vegetable, salad, stain
radish: red, small, salad, crunchy, spicy, vegetable
asparagus: green, pee, stalk, vegetable, smell, spear
artichoke: heart, dip, green, leaves, spinach, vegetable
ginger: root, spicy, ed sheeran, tea, hair, sushi
olive: green, oil, martini, pizza, popeye, pit
pickle: cucumber, sour, jar, rick, burger, vinegar
rice: white, grains, asian, fried, bowl, paddy
bread: slice, bake, butter, loaf, flour, sandwich
bagel: round, cream cheese, hole, new york, breakfast, jewish
baguette: france, long, bread, crusty, paris, stick
pretzel: twist, salty, germany, knot, snack, mustard
tortilla: mexico, wrap, burrito, flat, corn, chips
naan: indian, flat, garlic, curry, tandoor, bread
garlic bread: italian, butter, side, pasta, toast, breath
muffin: blueberry, top, breakfast, man, drury lane, cupcake
cupcake: small, frosting, birthday, sprinkles, sweet, bake
brownie: chocolate, square, weed, bake, fudge, girl scout
cheesecake: factory, new york, strawberry, creamy, dessert, crust
apple pie: american, dessert, crust, cinnamon, grandma, bake
pie: apple, crust, bake, math, dessert, slice
tiramisu: coffee, italian, dessert, ladyfingers, layers, cocoa
pudding: chocolate, dessert, soft, cup, christmas
jelly: wobble, peanut butter, belly, fish, sweet, dessert
custard: yellow, creamy, dessert, egg, british, sauce
whipped cream: white, can, spray, sweet, hot chocolate, dessert
waffles: syrup, eggo, belgian, breakfast, squares, eleven
french toast: breakfast, egg, syrup, bread, cinnamon, fry
oatmeal: breakfast, porridge, healthy, raisins, bowl, quaker
granola: bar, oats, healthy, crunchy, nuts, yogurt
yogurt: greek, dairy, strawberry, cup, frozen, bacteria
milk: cow, white, drink, bones, cereal, calcium
butter: bread, yellow, spread, toast, dairy, fly
cream cheese: bagel, spread, white, philadelphia, soft, dairy
mozzarella: pizza, white, sticks, stretchy, italian, buffalo
parmesan: pasta, italian, grate, hard, cheese, salty
nachos: cheese, mexican, chips, libre, salsa, movies
quesadilla: cheese, mexican, tortilla, melted, folded, triangle
burrito: mexican, wrap, beans, chipotle, rice, big
guacamole: avocado, green, dip, chips, extra, mexican
hummus: chickpeas, dip, pita, middle east, spread, tahini
falafel: chickpeas, fried, balls, pita, middle east, vegetarian
kebab: skewer, meat, drunk, turkey, stick, shish
shawarma: wrap, meat, avengers, garlic, middle east, spit
biryani: india, rice, spicy, chicken, layers, saffron
samosa: triangle, india, fried, potato, snack, chutney
butter chicken: india, curry, creamy, naan, orange, rice
lasagna: garfield, layers, pasta, italian, cheese, oven
macaroni: cheese, pasta, elbow, yankee doodle, kraft, kids
ravioli: pasta, stuffed, square, italian, pillow, can
meatballs: spaghetti, ikea, italian, sauce, round, cloudy
risotto: rice, italian, gordon, creamy, mushroom, stir
pepperoni: pizza, meat, round, spicy, topping, slice
hot dog: sausage, bun, mustard, baseball, ketchup, eating contest
sausage: meat, breakfast, long, german, grill, party
ham: pig, christmas, sandwich, cheese, eggs, slice
turkey: thanksgiving, bird, gobble, country, stuffing, november
fried chicken: kfc, crispy, bucket, colonel, wings, southern
chicken nuggets: mcdonalds, dip, small, kids, dinosaur, happy meal
chicken wings: buffalo, spicy, hot, sauce, bones, super bowl
drumstick: chicken, leg, music, bone, kfc, nick cannon
ribs: barbecue, meat, bones, sauce, messy, adam
lamb: mary, sheep, chops, mint, baby, meat
meatloaf: ground, singer, mom, dinner, american, ketchup
stew: beef, pot, slow, thick, winter, carrots
roast beef: sunday, meat, british, oven, gravy, sandwich
gravy: brown, sauce, mashed, thanksgiving, boat, pour
french fries: potato, mcdonalds, ketchup, salty, side, fast food
mashed potatoes: gravy, soft, thanksgiving, butter, side, creamy
hash browns: potato, breakfast, shredded, crispy, mcdonalds, fry
potato chips: bag, crunchy, lays, salty, snack, pringles
onion rings: fried, round, side, burger, crispy, batter
fish and chips: british, fried, newspaper, vinegar, cod, england
tuna: fish, can, sandwich, sushi, mayo, melt
salmon: pink, fish, upstream, bear, smoked, omega
shrimp: small, seafood, bubba, pink, cocktail, peel
crab: claws, sideways, sea, mr krabs, legs, shell
oyster: pearl, shell, slimy, raw, seafood, aphrodisiac
calamari: squid, fried, rings, seafood, lemon, squidward
caviar: fish eggs, expensive, black, rich, russia, salty
ramen: noodles, japan, soup, naruto, egg, cheap
dumplings: china, steamed, dough, filling, soy, soup
spring roll: chinese, fried, vegetables, wrap, crispy, dip
fried rice: chinese, egg, uncle roger, wok, soy, leftovers
soy sauce: black, salty, sushi, asian, dip, chinese
wasabi: green, spicy, sushi, japan, nose, burn
kimchi: korea, cabbage, spicy, fermented, red, side
tofu: soy, white, vegetarian, soft, block, asian
pad thai: noodles, peanuts, thailand, shrimp, lime, bangkok
mustard: yellow, hot dog, colonel, dijon, sauce, spicy
mayonnaise: white, egg, sandwich, sauce, instrument, fries
barbecue: grill, summer, meat, smoky, ribs, outside
hot sauce: spicy, tabasco, burn, bottle, red, wings
salsa: tomato, dance, chips, spicy, mexican, dip
vinegar: sour, salad, baking soda, chips, smell, pickles
olive oil: italy, cook, popeye, pour, salad, green
salt: pepper, white, sea, fries, bae, shaker
sugar: sweet, white, cubes, spice, maroon, diabetes
cinnamon: spice, bun, brown, challenge, stick, roll
vanilla: ice cream, bean, white, plain, extract, flavor
mint: green, gum, fresh, toothpaste, leaf, mojito
basil: herb, green, pesto, italian, pizza, faulty
peanut: butter, allergy, elephant, shell, snoopy, circus
almond: nut, milk, joy, california, brown, oval
walnut: nut, brain, shell, crack, brownies, wrinkly
cashew: nut, curved, expensive, salty, chicken, white
pistachio: green, nut, shell, ice cream, crack, salty
hazelnut: nutella, coffee, squirrel, chocolate, ferrero, spread
nutella: chocolate, spread, hazelnut, jar, toast, crepes
crepe: thin, france, pancake, nutella, paper, fold
syrup: maple, sticky, pancakes, sweet, canada, pour
jam: strawberry, toast, traffic, jar, spread, basketball
lollipop: stick, suck, candy, lil wayne, sweet, round
candy cane: christmas, red, stripes, hook, mint, white
jelly beans: small, colorful, easter, reagan, chew, flavors
gummy bears: chewy, colorful, haribo, candy, small, bounce
licorice: black, red, twist, rope, candy, anise
caramel: sticky, sweet, popcorn, brown, apple, salted
fudge: chocolate, soft, dessert, square, sweet, sundae
marzipan: almond, cake, sweet, paste, shapes, german
toffee: sticky, brown, sweet, chewy, hard, butter
cotton: candy, soft, white, shirt, fabric, plant
sundae: ice cream, cherry, fudge, bowl, nuts, dessert
banana split: ice cream, cherry, dessert, sauce, scoops, boat
popsicle: ice, stick, summer, frozen, lick, flavor
gelato: italian, ice cream, scoop, creamy, cold, rome
smoothie: fruit, blend, healthy, straw, thick, breakfast
lemonade: stand, summer, beyonce, sour, kids, drink
orange juice: breakfast, squeeze, pulp, vitamin, morning, drink
apple juice: drink, kids, box, yellow, sweet, fruit
soda: fizzy, coke, bubbles, can, sugar, pop
coca cola: red, pepsi, drink, polar bear, bubbles, secret
energy drink: red bull, wings, caffeine, awake, monster, gamers
hot chocolate: winter, marshmallows, cocoa, mug, warm, sweet
espresso: coffee, small, strong, italian, shot, sabrina
cappuccino: foam, coffee, italian, milk, cup, starbucks
latte: milk, coffee, pumpkin spice, foam, starbucks, art
iced tea: cold, lemon, long island, summer, sweet, ice t
bubble tea: boba, tapioca, straw, taiwan, balls, milk
beer: drink, pub, foam, germany, homer, bottle
champagne: bubbles, celebrate, cork, new year, france, toast
whiskey: scotland, brown, glass, jack daniels, drink, irish
vodka: russia, clear, strong, shots, potato, drink
tequila: mexico, lime, salt, shot, worm, agave
cocktail: umbrella, bar, mix, drink, alcohol, fancy
margarita: tequila, salt, pizza, lime, frozen, drink
martini: olive, shaken, james bond, glass, gin, vodka
mojito: mint, rum, lime, cuba, cocktail, refreshing
milk chocolate: brown, sweet, bar, cadbury, hershey, creamy
fortune cookie: chinese, paper, message, crack, future, restaurant
birthday cake: candles, blow, wish, slice, party, icing
wedding cake: tiers, bride, white, couple, cut, big
icing: cake, sweet, sugar, decorate, white, top
sprinkles: colorful, donut, ice cream, salt bae, small, top
dough: bread, bake, knead, pizza, cookie, homer
flour: white, bake, bread, powder, wheat, plant
yeast: bread, rise, beer, infection, bake, fungus
baking soda: volcano, vinegar, white, powder, cake, fridge
omelette: eggs, breakfast, france, fold, cheese, pan
scrambled eggs: breakfast, mix, fried, yellow, pan, toast
boiled egg: shell, water, hard, soldiers, peel, easter
grilled cheese: sandwich, melt, bread, tomato soup, kids, pan
blt: bacon, sandwich, tomato, letters, lettuce, toast
caesar salad: croutons, rome, chicken, dressing, parmesan, romaine
coleslaw: cabbage, kfc, side, mayo, carrots, creamy
croutons: bread, salad, crunchy, cubes, soup, caesar
buffet: warren, plates, hotel, unlimited, line
leftovers: fridge, yesterday, food, microwave, tupperware, tomorrow
takeout: food, chinese, box, delivery, order, home
fast food: mcdonalds, quick, burger, drive, unhealthy, kfc
junk food: unhealthy, chips, fat, candy, snack, diet
snack: small, between, hungry, chips, eat, crackle pop
appetizer: starter, first, before, small, menu, meal
dessert: sweet, after, dinner, cake, ice cream, last
breakfast: morning, first, cereal, eggs, tiffany, club
brunch: late, sunday, mimosa, morning, avocado toast, lunch
picnic: basket, blanket, park, ants, yogi, outside
barbecue sauce: ribs, brown, sweet, smoky, dip, tiktok
ice cube: cold, water, rapper, freezer, drink, square
tap water: drink, sink, free, faucet, restaurant, kitchen
coconut water: drink, tropical, healthy, green, hydrating, vita
maple syrup: canada, tree, pancakes, sticky, sweet, sap
quinoa: healthy, grain, pronounce, salad, protein, vegan
lentils: soup, small, beans, india, protein, dal
chickpeas: hummus, round, beans, falafel, can, garbanzo
baked beans: can, toast, british, tomato, fart, heinz
kidney beans: red, chili, can, organ, vegetables, shape
seaweed: green, ocean, sushi, wrap, salty, japan
truffle: mushroom, expensive, pig, chocolate, oil, italy
liver: organ, onions, hannibal, meat, drink, body
spam: can, meat, email, hawaii, monty python, junk
jerky: beef, dried, chewy, meat, snack, slim jim
pancetta: bacon, italian, carbonara, pork, salty, cubes
carbonara: pasta, egg, bacon, italian, cheese, creamy
pesto: green, basil, pasta, sauce, nuts, italian
bruschetta: tomato, italian, toast, starter, basil, garlic
paella: spain, rice, seafood, yellow, pan, saffron
tapas: spain, small, plates, share, bar, bites
goulash: hungary, stew, paprika, beef, soup, budapest
schnitzel: german, breaded, vienna, fried, veal, flat
fondue: cheese, dip, swiss, melted, pot, stick
haggis: scotland, sheep, stomach, weird, robert burns, meat
poutine: canada, fries, gravy, cheese, quebec, curds`,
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
haunted house: ghost, scary, halloween, spooky, creepy, old, scream, spirits
eiffel tower: paris, france, tall, metal, romantic, landmark
statue of liberty: new york, green, torch, france, freedom, island
big ben: london, clock, bell, tower, england, bong
taj mahal: india, white, love, wife, marble, tomb
mount everest: tall, climb, nepal, snow, highest, sherpa
grand canyon: arizona, big, hole, colorado, river, deep
niagara falls: canada, water, barrel, big, border, honeymoon
golden gate bridge: san francisco, red, california, fog, water, cars
white house: president, washington, america, oval office, lawn, biden
buckingham palace: queen, london, guards, royal, england
times square: new york, lights, billboards, new year, ball, crowd
central park: new york, trees, horses, jog, zoo, big
brooklyn bridge: new york, manhattan, walk, cables, river, sell
burj khalifa: dubai, tallest, tower, tom cruise, building, high
sydney opera house: australia, white, sails, music, harbor, shells
mount rushmore: presidents, faces, rock, dakota, four, carved
machu picchu: peru, inca, mountain, ruins, llama, hike
christ the redeemer: brazil, rio, statue, arms, mountain, jesus
pyramids of giza: egypt, pharaoh, desert, camel, tomb, sphinx
area 51: aliens, nevada, secret, military, desert, raid
bermuda triangle: ships, disappear, planes, atlantic, mystery, lost
las vegas: casino, gambling, nevada, strip, hangover, elvis
los angeles: california, hollywood, traffic, lakers, angels, beach
san francisco: golden gate, hills, california, fog, tram, tech
miami: florida, beach, will smith, heat, vice, cuban
chicago: bulls, windy, deep dish, musical, bean, illinois
texas: cowboys, big, houston, chainsaw, lone star, barbecue
florida: man, alligators, disney, retirement, miami, orange
hawaii: island, surf, lei, aloha, pineapple, volcano
california: beach, los angeles, sunny, gurls, hollywood, west
alaska: cold, bears, north, state, salmon, palin
boston: tea party, massachusetts, celtics, accent, marathon, harvard
washington: president, george, capital, white house, america, denzel
america: united states, flag, eagle, burgers, freedom, captain
canada: maple, cold, hockey, moose, sorry, toronto
mexico: tacos, sombrero, spanish, border, cancun, tequila
brazil: football, rio, carnival, amazon, samba, portuguese
argentina: messi, tango, steak, don't cry, buenos aires, football
peru: llama, machu picchu, inca, lima, paddington, south america
cuba: cigars, castro, havana, old cars, island, rum
jamaica: bob marley, reggae, usain, island, bobsled, jerk chicken
england: london, tea, queen, football, british, rain
scotland: kilt, bagpipes, haggis, whiskey, nessie, edinburgh
ireland: green, leprechaun, guinness, potatoes, shamrock, dublin
wales: dragon, sheep, bale, cardiff, britain, rugby
france: paris, baguette, eiffel, croissant, wine, snails
spain: madrid, bullfighting, paella, siesta, barcelona, flamenco
portugal: ronaldo, lisbon, spain, custard tart, europe
italy: pizza, rome, pasta, boot, venice, mario
germany: beer, berlin, sausage, oktoberfest, bmw, europe
switzerland: chocolate, watches, cheese, alps, neutral, banks
netherlands: amsterdam, tulips, windmills, orange, bikes, clogs
belgium: waffles, chocolate, brussels, fries, europe, beer
austria: vienna, mozart, alps, sound of music, arnold, europe
greece: athens, zeus, islands, feta, olympics, ancient
turkey country: istanbul, kebab, bird, bazaar, baths
russia: moscow, vodka, cold, putin, bear, big
ukraine: kyiv, war, zelensky, blue, yellow, europe
poland: warsaw, pierogi, europe, white, red, chopin
norway: vikings, fjords, cold, oslo, salmon, frozen
sweden: ikea, abba, meatballs, stockholm, blonde, spotify
denmark: lego, copenhagen, hamlet, mermaid, pastry, europe
finland: helsinki, sauna, nokia, santa, happy, cold
iceland: volcano, cold, bjork, reykjavik, green, hot springs
greenland: ice, big, white, cold, denmark, buy
china: wall, panda, beijing, dragon, asia, rice
south korea: k-pop, seoul, kimchi, samsung, squid game, gangnam
north korea: kim, dictator, missiles, closed, communist, south
india: curry, taj mahal, bollywood, cows, cricket, gandhi
pakistan: cricket, karachi, asia, mango, malala, lahore
nepal: everest, mountains, kathmandu, himalayas, flag, momos
sri lanka: tea, island, elephants, colombo, cricket, india
thailand: bangkok, beach, elephant, noodles, massage, hangover
vietnam: war, pho, hanoi, forrest, jungle, motorbikes
singapore: clean, city, chewing gum, airport, asia, rich
indonesia: bali, jakarta, islands, komodo, volcano, asia
bali: beach, indonesia, island, yoga, eat pray love, temple
philippines: manila, islands, pacquiao, jollibee, asia, karaoke
new zealand: kiwi, sheep, hobbit, haka, rugby, lord of
saudi arabia: oil, mecca, desert, riyadh, camel, king
qatar: world cup, doha, desert, rich, airline, gulf
israel: jerusalem, holy, tel aviv, jewish, middle east, dead sea
south africa: mandela, cape town, safari, rugby, trevor, penguins
kenya: safari, runners, nairobi, lion, africa, marathon
nigeria: prince, lagos, jollof, email, afrobeats, africa
morocco: marrakech, tea, casablanca, desert, tagine, africa
africa: safari, continent, toto, lions, desert, elephant
asia: continent, china, big, japan, india, east
london bridge: falling down, fergie, thames, england, tower, river
venice: gondola, canals, italy, water, masks, bridge
rome: colosseum, italy, gladiator, pope, empire, when in
barcelona: messi, gaudi, spain, football, beach, camp nou
madrid: spain, real, football, ronaldo, capital, casillas
berlin: wall, germany, techno, capital, kebab, money heist
amsterdam: canals, bikes, tulips, weed, red light, anne
moscow: russia, red square, kremlin, cold, mule, capital
tokyo: japan, city, drift, anime, sushi, neon
hong kong: jackie chan, city, skyscrapers, harbour, phooey, asia
beijing: china, capital, forbidden city, olympics, duck, smog
mumbai: india, bollywood, city, slumdog, crowded, trains
istanbul: turkey, bosphorus, mosque, constantinople, cats, bazaar
cairo: egypt, capital, pyramids, nile, crowded, museum
rio de janeiro: brazil, carnival, christ, beach, copacabana, blue bird
monaco: rich, casino, formula one, yachts, prince, small
vatican: pope, rome, church, small, swiss guard, sistine
north pole: santa, elves, cold, bear, workshop, top
south pole: penguins, cold, antarctica, bottom, explorer, ice
amazon rainforest: trees, brazil, jungle, river, parrots, deforestation
sahara: desert, sand, hot, camel, africa, dunes
himalayas: mountains, everest, nepal, snow, yeti, tall
alps: mountains, skiing, switzerland, heidi, snow, europe
dead sea: float, salt, israel, jordan, water, mud
pacific ocean: water, big, hawaii, moana, america, japan
arctic: cold, ice, polar bear, north, monkeys, circle
equator: middle, hot, line, earth, zero, latitude
great barrier reef: australia, coral, nemo, fish, dive, ocean
disneyland: mickey, castle, rides, california, paris, happiest
universal studios: harry, rides, movies, orlando, minions, park
seaworld: orca, shows, dolphins, blackfish, park, orlando
theme park: rides, rollercoaster, tickets, queue, disney, fun
water park: slides, pool, lazy river, summer, swimsuit, wet
carnival: rides, rio, clown, games, cotton candy, ferris
circus: clown, tent, elephant, acrobat, lion tamer, ringmaster
funfair: rides, candy, bumper cars, games, prizes, lights
arcade: games, coins, pac man, tokens, machines, tickets
bowling alley: pins, shoes, lanes, strike, ball, birthday
ice rink: skate, cold, hockey, slip, blades, fall
skate park: ramps, tricks, board, teenagers, helmet, concrete
mini golf: windmill, small, putt, holes, date, ball
nightclub: dance, dj, bouncer, drinks, music, loud
pub: beer, british, darts, drink, quiz, football
bar: drink, alcohol, chocolate, stool, counter, night
coffee shop: starbucks, laptop, barista, latte, friends, muffin
cafe: coffee, cake, paris, tables, sit, small
diner: american, milkshake, waitress, booth, burger, fifties
drive thru: mcdonalds, car, window, order, fast food, speaker
food court: mall, tables, trays, restaurants, noisy, pizza
shopping mall: stores, clothes, escalator, santa, teenagers, buy
department store: macys, clothes, floors, big, shopping, perfume
bookstore: read, novels, buy, shelves, barnes, quiet
pharmacy: medicine, pills, drugs, prescription, white coat, sick
clothing store: buy, shirts, fitting room, zara, hangers, sale
toy store: kids, lego, dolls, buy, geoffrey, fao
thrift store: second hand, cheap, macklemore, used, clothes, donate
flea market: used, cheap, stalls, haggle, antiques, bugs
farmers market: vegetables, fresh, stalls, organic, local, saturday
gas station bathroom: dirty, key, road trip, smelly, toilet, emergency
hair salon: cut, dye, blow dry, women, chairs, magazine
nail salon: polish, manicure, hands, feet, gel, women
spa: massage, relax, cucumber, facial, robe, hot tub
sauna: hot, sweat, wood, finland, towel, steam
laundromat: washing, coins, machines, clothes, quarters, dryer
bank: money, robbery, loan, account, river, teller
atm: cash, money, card, pin, machine, withdraw
post office: stamps, mail, letters, packages, queue, send
police station: arrest, cops, jail, cell, report, officers
fire station: truck, pole, dalmatian, hose, siren, slide down
courtroom: judge, jury, lawyer, trial, gavel, order
city hall: mayor, government, building, marriage, permits, council
embassy: country, passport, visa, ambassador, foreign, abroad
parliament: politicians, government, laws, london, vote, building
military base: soldiers, army, barracks, secret, fence, tanks
kindergarten: kids, small, naps, cop, paint, school
university: study, degree, students, campus, college, monsters
classroom: teacher, desks, students, whiteboard, school, learn
cafeteria: lunch, school, trays, food fight, tables, line
principals office: school, trouble, headmaster, detention, wait, call
detention: school, punishment, breakfast club, late, bart, saturday
laboratory: science, experiment, dexter, coats, test, chemicals
planetarium: stars, dome, space, projector, school trip, galaxy
art gallery: paintings, quiet, walls, exhibition, museum, frames
theater: stage, actors, play, curtain, audience, broadway
backstage: concert, behind, pass, theater, dressing room, performers
recording studio: music, microphone, headphones, album, booth, sing
newsroom: anchor, tv, journalist, camera, breaking, desk
film set: director, camera, action, actors, lights, cut
bus stop: wait, bench, late, school, shelter, forrest
train station: platform, tickets, tracks, late, nine and, wait
parking lot: cars, spaces, lines, mall, find
car wash: soap, brushes, rose royce, clean, vacuum, walter
highway: fast, cars, lanes, hell, road, trucks
tunnel: dark, underground, train, cars, mountain
airport lounge: free food, business, wait, wifi, flight, rich
hotel lobby: reception, check in, chandelier, bellboy, sofa, entrance
hotel room: bed, key card, minibar, towels, service, clean
campsite: tent, fire, outdoors, sleeping bag, woods, bears
cabin: woods, log, lake, horror, cozy, small
cottage: small, countryside, cheese, cute, snow white, old
mansion: big, rich, house, luigi, playboy, butler
penthouse: top, rich, apartment, expensive, view, city
apartment: rent, building, floor, neighbors, small, city
treehouse: kids, wood, ladder, bart, high, secret
igloo: ice, blocks, snow, cold, pingu, dome
tent: camp, circus, poles, fabric, zip, outside
basement: under, dark, stairs, nerd, storage, parents
backyard: garden, barbecue, behind, kids, fence, grass
balcony: romeo, juliet, high, outside, apartment, railing
front porch: swing, steps, door, southern, chair, outside
driveway: car, park, basketball, garage, front, concrete
laundry room: washing, dryer, detergent, clothes, socks, iron
living room: sofa, tv, family, carpet, relax, fireplace
bedroom: sleep, bed, posters, private, door, pyjamas
dining room: table, chairs, eat, chandelier, dinner, formal
hallway: corridor, long, school, lockers, doors, shining
rooftop: high, city, view, bar, helicopter, building
river: water, flow, fish, bank, boat, nile
lake: water, swim, boat, still, house, superior
pond: ducks, small, frogs, water, fish, lily
swamp: shrek, alligators, mud, thing, wet, louisiana
forest: trees, woods, gump, animals, dark, camp
field: grass, farm, crops, big, football, open
meadow: flowers, grass, bambi, open, butterflies, picnic
hill: jack, jill, climb, up, kate bush, small
valley: silicon, mountains, low, uncanny, between, river
cliff: fall, edge, high, jump, rocks, coyote
sand dunes: desert, timothee, slide, beach, wind, hills
oasis: desert, water, wonderwall, palm, mirage, camel
coral reef: fish, ocean, nemo, colorful, dive, bleach
harbor: boats, dock, ships, pearl, sea, port
pier: fishing, wood, water, santa monica, walk, ferris
garden: flowers, plants, vegetables, eden, grass, gnome
greenhouse: plants, glass, hot, effect, tomatoes, warm
vineyard: grapes, wine, rows, france, tasting, vines
orchard: apples, trees, pick, fruit, farm, rows
corn maze: lost, halloween, field, children of, tall, puzzle
wishing well: coin, throw, deep, water, snow white, dream
construction site: hard hat, crane, bricks, workers, dangerous, building
junkyard: cars, trash, dog, old, metal, wall-e
factory: workers, chocolate, machines, willy wonka, make, products
warehouse: boxes, storage, big, forklift, amazon, shelves
power plant: electricity, homer, nuclear, towers, smoke, energy
oil rig: ocean, drill, platform, texas, gas, sea
gold mine: dig, underground, dwarfs, cart, pickaxe, dark
submarine base: navy, underwater, secret, military, dock, ships
space station: astronaut, orbit, nasa, float, zero gravity, international
wall street: money, stocks, new york, wolf, bankers, bull
silicon valley: tech, california, startups, google, apple, computers
broadway: theater, musicals, new york, hamilton, lights, shows
abbey road: beatles, crossing, album, london, barefoot, studio
hogwarts: harry, magic, castle, train, school, wizards
narnia: wardrobe, lion, aslan, witch, snow, books
gotham city: batman, joker, dark, crime, robin, bruce
atlantis: lost, underwater, city, myth, sank, aquaman
heaven: angels, clouds, god, stairway, gates, die
hell: devil, fire, hot, demons, kitchen, underground`,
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
unicorn: horn, horse, magic, rainbow, white, fantasy, scotland, myth
dog: bark, puppy, leash, bone, pet
cat: meow, whiskers, pet, litter, nine lives, purr
puppy: dog, small, cute, baby, bark, train
kitten: cat, small, cute, baby, meow, mittens
hamster: wheel, small, cage, cheeks, pet, rodent
guinea pig: small, pet, experiment, rodent, squeak, fluffy
goldfish: orange, bowl, memory, pet, small, three seconds
gerbil: small, pet, rodent, cage, desert, wheel
ferret: long, pet, weasel, skinny, smelly, pants
chinchilla: soft, fur, dust bath, rodent, fluffy, coat
poodle: curly, dog, fancy, france, haircut, fluffy
bulldog: wrinkly, english, face, french, strong, dog
chihuahua: small, dog, mexico, taco bell, angry, purse
dalmatian: spots, dog, 101, fire, black, cruella
german shepherd: police, dog, big, guard, ears, smart
golden retriever: dog, blonde, friendly, air bud, fetch, family
husky: sled, dog, snow, blue eyes, wolf, voice
pug: wrinkly, dog, small, flat face, curly tail, breathe
dachshund: sausage, dog, long, german, short legs, wiener
greyhound: fast, dog, race, bus, skinny
corgi: queen, short, dog, butt, legs, royal
labrador: dog, yellow, blind, guide, chocolate, marley
great dane: scooby, big, dog, tall, denmark, marmaduke
tiger: stripes, orange, tony, big cat, king, tail
leopard: spots, cat, fast, tree, print, snow
cheetah: fast, spots, girls, run, cat, africa
jaguar: car, cat, spots, amazon, black, big
black cat: bad luck, halloween, witch, superstition, cross, salem
gorilla: harambe, king kong, ape, chest, banana, silver
chimpanzee: ape, monkey, banana, jane goodall, smart, tarzan
orangutan: orange, ape, borneo, tree, jungle book, king louie
baboon: red, butt, monkey, rafiki, teeth, africa
lemur: madagascar, tail, ring, king julien, eyes, tree
hippo: water, hungry, big, mouth, river, moto
rhino: horn, big, grey, africa, charge, skin
buffalo: wings, horns, new york, herd, bill, soldier
bison: buffalo, america, herd, big, horns, brown
moose: antlers, canada, big, sven, forest, chocolate
reindeer: santa, rudolph, sleigh, antlers, red nose, north pole
deer: bambi, headlights, antlers, forest, hunt, john
elk: antlers, forest, big, call, deer, canada
antelope: africa, run, horns, gazelle, plains, lion
gazelle: fast, africa, legs, shakira, lion, jump
llama: spit, peru, wool, drama, emperor, neck
alpaca: fluffy, wool, peru, llama, cute, sweater
ostrich: big, bird, head, sand, egg, run
emu: australia, war, big, bird, run, feathers
turkey vulture: bald, dead, bird, circle, ugly, scavenger
vulture: dead, bird, bald, circle, desert, culture
hawk: bird, tony, eye, sharp, marvel, prey
falcon: bird, fast, winter soldier, atlanta, millennium, hunt
seagull: beach, chips, steal, bird, white, mine
pelican: beak, bird, big, fish, brief, pouch
swan: white, lake, bird, neck, ballet, ugly duckling
goose: golden, honk, egg, duck, mother, angry
pigeon: city, bird, grey, poop, carrier, feed
crow: black, bird, caw, scare, murder, sheryl
raven: black, bird, poe, nevermore, baltimore, smart
robin: red, bird, batman, breast, worm, hood
sparrow: small, bird, jack, brown, chirp, captain
woodpecker: tree, woody, bird, knock, beak
hummingbird: small, fast, wings, nectar, flowers, hover
kingfisher: bird, blue, water, beak, beer
stork: baby, deliver, bird, long legs, white, beak
toucan: beak, colorful, fruit loops, tropical, sam, bird
dodo: extinct, bird, fat, mauritius, stupid, wonderland
rooster: morning, cock a doodle, farm, male, wake up, chicken
chick: small, yellow, easter, baby, bird, egg
bull: red, horns, matador, spain, china shop, ride
calf: baby, cow, leg, muscle, small, farm
ox: strong, cow, plow, horns, year, big
yak: hairy, tibet, horns, mountain, cow, milk
lamb chop: meat, sheep, puppet, grill, mint, bone
mule: donkey, horse, stubborn, carry, moscow, hybrid
pony: small, horse, my little, ride, tail, hair
stallion: horse, male, megan, wild, strong, black
otter: hold hands, river, cute, swim, shell, fur
beaver: dam, teeth, wood, tail, justin, canada
raccoon: trash, mask, rocket, stripes, night, bandit
skunk: smell, spray, stripe, black, pepe, stink
badger: honey, black, stripes, hufflepuff, dig, don't care
porcupine: quills, spikes, sharp, back, rodent, hedgehog
mole: dig, blind, underground, skin, spy, whack
groundhog: day, february, shadow, winter, phil, spring
chipmunk: alvin, cheeks, stripes, nuts, small, dale
weasel: pop, sneaky, small, brown, ron, long
meerkat: timon, stand, desert, africa, small, simples
hyena: laugh, lion king, africa, scavenger, spots, pack
armadillo: shell, ball, texas, roll, armor, small
anteater: tongue, long nose, insects, snout, eat
platypus: perry, australia, beak, weird, mammal, eggs
tasmanian devil: looney tunes, spin, australia, cartoon, taz, tornado
wombat: australia, cube, poop, burrow, small, marsupial
dingo: australia, dog, baby, wild, ate, desert
polar bear: white, ice, coca cola, arctic, cold, seal
walrus: tusks, moustache, big, i am the, arctic, wonka
seal: clap, ball, navy, club, water
sea lion: clap, zoo, bark, balance, ball
manatee: cow, sea, florida, slow, big, gentle
killer whale: free willy, black, white, seaworld, orca, dolphin
narwhal: horn, unicorn, sea, whale, arctic, tusk
squid: ink, game, tentacles, sea, giant, calamari
jellyfish: sting, sea, pee, tentacles, squishy, transparent
starfish: patrick, five, arms, sea, pink, regrow
seahorse: male, pregnant, small, tail, ocean, curl
stingray: steve irwin, flat, sea, tail, corvette
clownfish: nemo, orange, anemone, stripes, coral, sea
piranha: teeth, bite, river, amazon, small, flesh
swordfish: nose, sharp, sea, long, john travolta, steak
electric eel: shock, long, water, volts, river, slimy
eel: long, slimy, water, ursula, shock, sushi
lobster trap: cage, sea, maine, catch, rope, claws
hermit crab: shell, small, pet, beach, borrow, claws
clam: shell, pearl, chowder, happy, closed, sea
barracuda: fish, teeth, fast, sea, song, long
hammerhead: shark, weird, wide, eyes, tool, flat
great white: shark, jaws, big, teeth, bite, ocean
koi: fish, pond, japan, orange, tattoo, carp
tadpole: frog, small, baby, pond, tail, swim
toad: frog, warts, mario, ugly, prince, stool
lizard: reptile, tail, tongue, geico, scales, spiderman
gecko: lizard, walls, stick, geico, small, feet
iguana: green, lizard, reptile, big, pet, spikes
chameleon: change, color, karma, tongue, tangled, eyes
komodo dragon: lizard, big, indonesia, venom, bite, island
alligator: crocodile, florida, swamp, teeth, boots, later
cobra: snake, kai, hood, venom, charmer, king
python: snake, monty, squeeze, code, long, big
rattlesnake: tail, shake, desert, venom, bite, noise
anaconda: snake, nicki, big, don't, movie, squeeze
tortoise: slow, hare, shell, old, land, turtle
worm: dirt, early bird, fish, wiggle, apple, bait
earthworm: soil, dirt, pink, wiggle, jim, fishing
slug: slow, slime, no shell, garden, salt, bullet
caterpillar: hungry, butterfly, leaves, legs, green, fuzzy
moth: lamp, light, butterfly, clothes, night, eat
cockroach: disgusting, nuclear, kitchen, survive, bug, brown
ladybug: red, spots, black, insect, luck, miraculous
grasshopper: jump, green, insect, ant, legs, kung fu
cricket insect: chirp, night, jump, jiminy, silence, small
dragonfly: wings, pond, insect, fast, long, colorful
firefly: light, glow, night, jar, owl city, bug
wasp: sting, yellow, angry, nest, ant man, insect
hornet: sting, green, nest, charlotte, angry, yellow
tarantula: spider, hairy, big, pet, eight, legs
black widow: spider, natasha, scarlett, venom, red, husband
centipede: hundred, legs, human, long, bug, creepy
flea: jump, dog, small, itch, bite, circus
tick: blood, dog, lyme, small, clock, bite
lice: hair, itch, school, comb, small, shampoo
bed bugs: bite, mattress, sleep tight, hotel, itch, small
praying mantis: head, green, kung fu, female, insect, eat
beetle: volkswagen, insect, dung, john, shell, juice
stick insect: twig, camouflage, branch, thin, bug, tree
termite: wood, eat, house, small, mound, insect
mammoth: extinct, ice age, wool, elephant, tusks, manny
t-rex: dinosaur, arms, short, big, jurassic, teeth
triceratops: three horns, dinosaur, sara, extinct, frill, jurassic
pterodactyl: fly, dinosaur, wings, silent p, extinct, beak
velociraptor: clever girl, dinosaur, fast, claws, jurassic, blue
saber tooth: tiger, long, extinct, ice age, diego, fangs
pet shop: buy, animals, puppy, fish, cages, store
bird nest: eggs, twigs, tree, chicks, build, soup
spider web: silk, charlotte, sticky, fly, trap, corner
beehive: honey, queen, buzz, hexagon, hair, sting
dog house: snoopy, outside, trouble, small, sleep, yard
cat litter: box, poop, sand, scoop, smell, clump
dog leash: walk, collar, pull, rope, park, hold
fish tank: water, glass, bubbles, pet, filter, castle
bird cage: parrot, bars, hang, tweety, locked, small
horseshoe: lucky, metal, nail, throw, u, hoof
feather: bird, light, tickle, fly, pillow, soft
paw: dog, cat, foot, patrol, print, high five
tail: wag, dog, animal, behind, chase, mermaid
antlers: deer, horns, moose, head, gaston, reindeer
fur: animal, coat, soft, hair, peta, warm`,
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
referee: whistle, football, card, rules, match, foul, sports, fair
accountant: money, numbers, taxes, ben affleck, calculator, boring
engineer: build, design, machines, math, bridges, train
programmer: code, computer, software, bugs, keyboard, java
banker: money, suit, loan, monopoly, rich, wall street
salesman: sell, door to door, car, death of a, commission, pitch
real estate agent: houses, sell, property, commission, sign, open house
receptionist: front desk, phone, hello, appointments, hotel, pam
manager: boss, karen, store, speak to, team, office
ceo: boss, company, top, rich, founder, chief
intern: coffee, unpaid, young, learn, summer, student
janitor: clean, mop, school, floors, keys, scruffy
maid: clean, hotel, house, uniform, bed, housekeeping
butler: alfred, mansion, serve, rich, tray, sir
nanny: kids, mcphee, mary poppins, fran, care, parents
chauffeur: limo, drive, rich, hat, door, private
delivery driver: package, amazon, pizza, van, doorbell, tip
truck driver: long, highway, horn, big, haul, cap
flight attendant: plane, drinks, seatbelt, uniform, safety, coffee or tea
air traffic control: planes, tower, radar, runway, land, headset
train conductor: tickets, choo choo, hat, whistle, polar express, tracks
captain: ship, crew, sea, team, hook, leader
sailor: ship, sea, navy, popeye, moon, white
lumberjack: trees, axe, flannel, beard, timber, pancakes
miner: underground, gold, coal, pickaxe, helmet, dig
construction worker: hard hat, build, drill, vest, village people, whistle
bricklayer: wall, cement, build, trowel, red, construction
roofer: shingles, ladder, house, top, tiles, high
painter: walls, brush, bob ross, art, colors, ladder
interior designer: decorate, house, furniture, colors, cushions, style
fashion designer: clothes, runway, gucci, sketch, sew, versace
tailor: suit, sew, measure, clothes, swift, needle
shoemaker: elves, leather, boots, repair, cobbler, sole
jeweler: diamonds, rings, gold, shop, expensive, watch
hairdresser: cut, salon, scissors, dye, wash, women
makeup artist: lipstick, face, brush, foundation, bride, movies
tattoo artist: ink, needle, skin, permanent, draw, miami
personal shopper: clothes, buy, rich, style, stores, bags
masseuse: back, oil, relax, spa, hands, rub
physiotherapist: injury, muscles, exercise, back, sports, stretch
pharmacist: pills, medicine, prescription, white coat, drugs, counter
paramedic: ambulance, emergency, 911, siren, stretcher, save
psychologist: mind, feelings, couch, freud, talk, mental
therapist: talk, feelings, couch, problems, listen, marriage
optician: eyes, glasses, lenses, test, letters, vision
veterinarian: animals, sick, pets, doctor, cat, vaccines
zookeeper: animals, feed, cages, lions, clean, visitors
beekeeper: honey, sting, suit, hive, smoke, jason statham
dog walker: leash, park, poop bags, many, pets, paws
dog trainer: sit, stay, treats, caesar, obey, puppy
horse trainer: ride, saddle, stable, gallop, race, whisperer
shepherd: sheep, crook, field, dog, nativity, flock
cowboy boots: texas, leather, heel, spurs, country, wear
florist: flowers, roses, bouquet, wedding, valentine, shop
farmer's wife: field, eggs, apron, barn, cut off tails
barista: coffee, starbucks, name, milk, latte art, cup
sommelier: wine, taste, restaurant, grapes, bottle, pour
pastry chef: cakes, desserts, croissants, bake, chocolate, sugar
food critic: restaurant, taste, review, ratatouille, ego, stars
dishwasher worker: plates, restaurant, soap, kitchen, sink, scrub
fast food worker: burgers, fries, drive thru, uniform, minimum wage, spongebob
ice cream man: truck, music, summer, kids, cones, street
milkman: morning, bottles, deliver, white, doorstep, father
paperboy: news, bike, throw, morning, porch, kid
garbage man: trash, truck, bins, early, smell, street
window cleaner: glass, squeegee, tall, building, bucket, high
chimney sweep: mary poppins, soot, brush, roof, bert, dirty
pest control: rats, bugs, spray, ghostbusters, termites, exterminate
security guard: mall, night, uniform, watch, paul blart, protect
bodyguard: protect, whitney, celebrity, sunglasses, kevin, suit
bouncer: club, door, big, id, list, muscles
prison guard: cells, keys, jail, inmates, bars, uniform
private investigator: follow, spy, camera, cheating, clues, magnum
fbi agent: america, open up, badge, mulder, crime, black suit
sheriff: badge, west, i shot the, woody, star, county
bounty hunter: wanted, reward, boba fett, dog, criminals, mandalorian
hitman: kill, john wick, agent 47, hired, assassin, target
bank robber: money, mask, gun, bonnie, vault, getaway
thief: steal, robber, lightning, night, pickpocket, burglar
pickpocket: wallet, steal, crowd, fingers, tourist, oliver
con artist: scam, trick, fake, catch me, money, lie
drug dealer: walter white, corner, illegal, sell, weed, cartel
gangster: mafia, al capone, crime, paradise, tommy gun, mob
politician: vote, lies, speech, government, election, suit
mayor: city, town, election, leader, sash, key
prime minister: britain, leader, country, downing street, churchill, politics
ambassador: country, embassy, represent, foreign, diplomat, flag
diplomat: country, negotiate, embassy, immunity, foreign, peace
royal guard: buckingham, hat, still, red, queen, fluffy
astronomer: stars, telescope, space, galileo, planets, night
archaeologist: dig, bones, indiana, ancient, ruins, brush
geologist: rocks, earth, minerals, volcano, randy marsh, study
marine biologist: ocean, fish, whale, coral, science
chemist: chemicals, lab, breaking bad, mix, test tube, science
mathematician: numbers, equations, beautiful mind, proof, smart, algebra
historian: past, books, wars, study, dates, museum
professor: university, teach, lectures, snape, smart, elbow patches
school principal: headmaster, office, skinner, trouble, boss
substitute teacher: replace, sick, jack black, key and peele, class, day
tutor: private, homework, help, lessons, math, student
lunch lady: school, ladle, hairnet, sloppy joe, cafeteria, adam sandler
crossing guard: school, stop sign, street, kids, vest, road
gym teacher: whistle, shorts, dodgeball, school, sports, run
swim instructor: pool, float, kids, armbands, lessons, water
ski instructor: snow, pizza, slope, lessons, mountain, french fries
yoga teacher: stretch, breathe, mat, namaste, flexible, calm
dance teacher: steps, mirror, studio, ballet, abby lee, five six seven
driving instructor: car, lessons, brake, patient, test, wheel
music teacher: piano, lessons, school, instruments, notes, recorder
author: book, write, novel, stephen king, publish, pen
journalist: news, write, lois lane, interview, notebook, press
news anchor: ron burgundy, tv, desk, breaking, suit, report
weatherman: rain, forecast, map, tv, sunny, bill murray
reporter: news, microphone, april, interview, camera, live
editor: magazine, red pen, cut, video, newspaper, correct
poet: rhyme, words, shakespeare, roses, verse, romantic
comedian: jokes, funny, stand up, laugh, microphone, kevin hart
stand up comic: jokes, mic, brick wall, laughs, heckler, stool
talk show host: ellen, desk, guests, late night, jimmy, interview
game show host: questions, prizes, bob barker, wheel, final answer, contestants
film director: movie, action, chair, spielberg, cut, camera
movie star: famous, hollywood, red carpet, actor, sunglasses, oscar
stuntman: dangerous, jump, movies, falls, ryan gosling, explosions
voice actor: cartoon, microphone, simpsons, animation, sounds, booth
extra: background, movie, not famous, crowd, more, ricky gervais
puppeteer: strings, muppets, hands, dolls, show
ventriloquist: dummy, lips, puppet, talk, jeff dunham, scary
acrobat: circus, flips, trapeze, rope, flexible, balance
tightrope walker: balance, high, wire, circus, twin towers, pole
lion tamer: circus, whip, chair, big cat, roar, brave
ringmaster: circus, top hat, red coat, announce, tent
mime: silent, white face, invisible box, france, gloves, black
street performer: hat, coins, statue, music, busker, crowd
fortune teller: crystal ball, future, palm, tarot, scarf, predict
psychic: mind, future, read, medium, shawn spencer, predict
hypnotist: sleepy, pocket watch, chicken, eyes, trance, swing
santa helper: elf, toys, mall, green, christmas, workshop
wedding planner: bride, flowers, jennifer lopez, organise, party, guests
party planner: balloons, birthday, organise, events, angela, decorations
photobooth attendant: pictures, strip, curtain, props, wedding, camera
travel agent: holiday, book, flights, tickets, brochure, hotels
tour guide: museum, flag, follow, tourists, history, bus
park ranger: yogi, forest, hat, bears, trees, leslie
fire lookout: forest, tower, smoke, binoculars, alone, trees
diver: water, tank, suit, olympics, pool, deep
race car driver: fast, helmet, ferrari, track, lewis hamilton, speed
jockey: horse, small, race, whip, colorful, boxers
football coach: ted lasso, whistle, team, tactics, sideline, shout
agent: secret, celebrity, 47, orange, sports, jerry maguire
influencer: instagram, followers, selfie, brand, hashtag, tiktok
youtuber: subscribe, videos, channel, vlog, camera, pewdiepie
streamer: twitch, games, live, chat, webcam, party
gamer: video games, headset, chair, controller, energy drink, console
blogger: write, internet, online, posts, julie, food
graphic designer: photoshop, logo, fonts, computer, art, creative
animator: cartoon, disney, draw, pixar, frames, movement
game designer: levels, play, video, create, characters, fun
data scientist: numbers, computer, statistics, python, charts, predict
it support: computer, turn it off, restart, help, roy, password
telemarketer: phone, annoying, sell, call, script, dinner
call center worker: phone, headset, complaints, customers, hold, desk
customer service: help, complain, phone, returns, refund, smile
stockbroker: wall street, shares, buy, sell, money, wolf
insurance agent: jake, state farm, car, policy, claims, accident
tax collector: money, government, irs, pay, bible, april
undertaker: wwe, funeral, dead, coffin, bury, black
gravedigger: shovel, cemetery, hamlet, bury, dirt, coffin
nun: church, habit, black, sister act, convent, whoopi
monk: bald, temple, robe, silence, detective, buddha
pope: vatican, catholic, white hat, rome, francis, church
rabbi: jewish, synagogue, beard, religious, bar mitzvah, hat
imam: mosque, prayer, muslim, friday, lead, islam
missionary: church, spread, religion, abroad, position, mormon
fighter pilot: top gun, jet, maverick, military, fast, eject
general: army, leader, stars, hospital, military, medals
sniper: rifle, hide, scope, long distance, american, headshot
bomb disposal: wire, red, blue, explode, hurt locker, cut
housewife: home, desperate, cook, children, real, clean
model scout: tall, agency, pretty, runway, discover, photos
art dealer: gallery, paintings, sell, expensive, collector, auction
auctioneer: going once, gavel, sold, bid, fast talk, hammer
judge on tv: simon cowell, talent, buzzer, panel, golden, mean
bellboy: hotel, luggage, uniform, tip, trolley, hat
elevator operator: buttons, floor, up, down, old, hotel
lighthouse keeper: lonely, sea, rocks, ships, lamp
toy maker: geppetto, wood, santa, dolls, workshop, kids
clockmaker: time, gears, cuckoo, repair, swiss, tick
blacksmith: iron, hammer, anvil, horse shoes, fire, sword
locksmith: keys, door, stuck outside, pick, open, safe
potter: clay, harry, wheel, ghost, bowl, hands
glassblower: hot, vase, bubble, mouth, melt
candle maker: wax, scent, wick, nursery rhyme, butcher, baker
beautician: facial, eyebrows, wax, skin, salon, nails
stylist: clothes, celebrity, hair, fashion, outfit, wardrobe
life coach: advice, motivation, goals, happy, sessions, positive
motivational speaker: chris farley, van, inspire, stage, believe, tony
matchmaker: couples, love, mulan, dating, fiddler, set up
surrogate: baby, carry, pregnant, phoebe, nine months, parents
midwife: birth, baby, push, pregnant, call the, hospital
paediatrician: children, doctor, lollipop, check up, baby, vaccines
cardiologist: heart, doctor, beat, surgery, ecg, chest
brain surgeon: smart, head, operate, not rocket, skull, doctor
plastic surgeon: nose job, botox, face, hollywood, doctor, implants
anaesthetist: sleep, needle, surgery, gas, numb`,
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
vote: election, president, choose, ballot, democracy, box, politics, decide
run: fast, legs, forrest, jog, shoes, nose
walk: feet, slow, dog, legs, moon, steps
hop: one leg, bunny, frog, foot, jump, hip
skip: rope, happy, jump, miss, kids, step
march: soldiers, month, band, left right, penguins, step
tiptoe: quiet, toes, tulips, sneak, ballet, walk
stomp: foot, loud, angry, giant, yard, hard
kick: foot, ball, karate, leg, football, hit
punch: fist, hit, boxing, fight, fruit, face
slap: hand, face, will smith, hit, cheek, bass
throw: ball, hands, catch, far, up, toss
catch: ball, throw, hands, cold, pokemon, fish
push: shove, door, pull, salt n pepa, away, button
pull: push, door, tug, rope, leg, towards
lift: up, heavy, weights, elevator, carry, raise
carry: hold, bags, baby, heavy, lift, on wayward son
drop: fall, fumble, ball, rain, slip, let go
squeeze: lemon, hug, tight, press, orange, toothpaste
pinch: fingers, salt, hurt, crab, st patrick, cheek
poke: finger, facebook, touch, bowl, eye, annoying
point: finger, rude, direction, show, sharp, there
wave: hand, hello, goodbye, ocean, surf, royal
high five: hands, slap, celebrate, palm, up high, self
fist bump: knuckles, greeting, hands, explode, bro, obama
thumbs up: like, good, finger, facebook, hitchhike, approve
handshake: greeting, business, firm, grip, meeting, deal
shrug: shoulders, don't know, kevin, atlas, whatever, emoji
nod: head, yes, agree, up and down, sleepy, neck
shake head: no, side, disagree, neck, left, right
blink: eyes, 182, fast, doctor who, close, lids
stare: look, eyes, contest, rude, long, bear
squint: eyes, bright, sun, see, narrow, clint eastwood
frown: sad, face, mouth, upside down, forehead, smile
smile: teeth, happy, mouth, photo, mona lisa, grin
grin: smile, teeth, cheshire, big, wide, bear it
pout: lips, selfie, duck, sulk, victoria, sad
bite: teeth, apple, vampire, chew, snack, mike tyson
chew: gum, mouth, teeth, food, bacca, jaw
swallow: throat, food, pill, bird, gulp, down
lick: tongue, ice cream, stamp, lollipop, dog, tsunade
suck: straw, vacuum, lollipop, thumb, bad, vampire
spit: mouth, llama, saliva, gross, rap, camel
burp: gas, belch, soda, baby, rude, shrek
fart: smell, gas, loud, silent, bum, beans
cough: throat, sick, cold, chest, covid, cover
vomit: sick, throw up, drunk, stomach, gross, exorcist
sweat: hot, gym, armpit, water, shorts, nervous
shiver: cold, teeth, scared, shake, timbers, freeze
blush: red, cheeks, embarrassed, makeup, pink, shy
faint: pass out, dizzy, fall, unconscious, goat, blood
trip over: fall, shoelace, stumble, rock, clumsy, feet
slip: banana, ice, wet floor, fall, slide, soap
slide down: pole, playground, banister, fast, water, fun
roll over: dog, bed, trick, beethoven, turn, side
spin: dizzy, around, ballerina, wheel, dj, bottle
twist: turn, shout, chubby checker, cap, plot, ankle
stretch: yoga, rubber, muscles, yawn, long, warm up
lean: tower, wall, on me, side, pisa, back
kneel: propose, knees, down, pray, knight
sit down: chair, stand, rest, bum, sofa, seat
stand up: legs, comedy, rise, sit, rights, feet
lie down: bed, rest, flat, floor, sleep, sofa
stumble: trip, fall, walk, drunk, feet, upon
limp: leg, walk, injury, bizkit, hurt, crutch
sneak: quiet, tiptoe, night, thief, peek, shoes
chase: run, police, cat, mouse, car, bank
escape: run away, prison, room, pina colada, free, break
follow: behind, instagram, leader, lead, stalk, yellow brick
wait: time, patient, line, doctor, stop, for it
hurry: fast, late, quick, rush, white rabbit, slow
stop: red, sign, go, halt, hammer time, end
start: begin, go, engine, stop, button, race
cook: food, kitchen, chef, pan, recipe, stove
bake: oven, cake, bread, flour, mary berry, cookies
fry: oil, pan, egg, futurama, potato, chicken
boil: water, hot, egg, kettle, bubbles, pasta
chop: knife, cut, vegetables, wood, karate, onion
peel: banana, skin, orange, potato, emma, sticker
stir: spoon, soup, coffee, mix, crazy, pot
pour: water, glass, liquid, jug, rain, tea
mix: blend, stir, bowl, dj, ingredients, together
taste: tongue, food, flavor, sense, sweet, try
smell: nose, perfume, stink, flower, sense, bad
eat: food, mouth, hungry, dinner, chew, restaurant
drink: water, thirsty, glass, bottle, bar, sip
sip: tea, drink, small, coffee, straw, juice
toast glasses: cheers, drink, clink, wedding, champagne, speech
wash hands: soap, water, covid, happy birthday, sink, clean
brush teeth: toothpaste, morning, mouth, dentist, night, two minutes
comb hair: brush, tangle, barber, straight, long, head
take a shower: wash, water, soap, naked, wet, steam
take a bath: bubbles, water, duck, tub, soak, relax
blow nose: tissue, cold, sneeze, snot, loud, sick
pick nose: finger, booger, gross, kids, snot, eat
wash dishes: sink, sponge, plates, soap, dirty, kitchen
do laundry: clothes, fold, detergent, dirty, socks
fold clothes: laundry, shirt, neat, drawer, marie kondo, tidy
make the bed: sheets, pillow, morning, blanket, tidy, neat
set the table: fork, plates, knife, dinner, napkins, before
take out trash: garbage, bins, smell, bag, chore, dad
mow the lawn: grass, cut, sunday, machine, garden, dad
water plants: garden, flowers, can, grow, thirsty, hose
rake leaves: autumn, pile, garden, tree, jump, fall
shovel snow: winter, driveway, cold, white, back, dig
wash the car: soap, sponge, bucket, hose, summer, shiny
change a tire: flat, car, jack, spare, wheel, road
change a diaper: baby, poop, wipe, smell, clean, pampers
walk the dog: leash, park, poop, yo-yo, pet, morning
feed the birds: bread, pigeons, park, mary poppins, tuppence, seeds
milk a cow: udder, farm, bucket, squeeze, dairy, stool
ride a horse: saddle, gallop, cowboy, reins, stable, hooves
ride a bike: pedal, two wheels, helmet, balance, never forget, training
drive a car: wheel, road, license, pedals, gears, seatbelt
park a car: parallel, reverse, space, garage, ticket, spot
fly a kite: wind, string, sky, mary poppins, charlie brown, high
build a snowman: frozen, carrot, winter, elsa, scarf, cold
snowball fight: throw, winter, cold, kids, white, hide
build a sandcastle: beach, bucket, spade, waves, moat, kids
light a candle: match, fire, flame, birthday, wax, dark
blow out candles: birthday, wish, cake, breath, age, party
open a present: birthday, christmas, wrap, gift, tear, surprise
unwrap: gift, paper, open, candy, mummy, present
wrap: gift, paper, burrito, tape, sandwich, christmas
pack a suitcase: clothes, travel, zip, fold, holiday, sit on
catch a bus: stop, late, run, wait, driver, ticket
miss a flight: airport, late, gate, home alone, plane, run
hitchhike: thumb, road, ride, stranger, galaxy, car
get lost: map, directions, wrong way, gps, maze, find
take a photo: camera, smile, click, selfie, phone, flash
take a nap: sleep, afternoon, short, tired, sofa, rest
wake up: alarm, morning, sleep, bed, eyes, coffee
sleepwalk: night, bed, arms out, zombie, dream, asleep
daydream: imagine, window, awake, think, class, believer
think: brain, head, thought, ed sheeran, statue, idea
remember: memory, forget, coco, past, titans, elephant
forget: memory, remember, keys, dory, mind, lost
learn: school, study, teach, knowledge, lesson, book
read a book: pages, library, story, quiet, words
write a letter: pen, envelope, paper, dear, stamp, love
type: keyboard, computer, fingers, fast, blood, write
text: phone, message, thumbs, driving, emoji, send
answer the phone: ring, hello, call, pick up, moshi moshi, speak
hang up: phone, call, end, clothes, rude, you first
take notes: write, pen, class, lecture, paper, listen
raise hand: question, class, teacher, permission, hermione, up
give a speech: nervous, audience, podium, wedding, talk, king
tell a joke: funny, laugh, knock knock, punchline, comedian, dad
tell a lie: truth, pinocchio, false, nose, fib, detector
keep a secret: whisper, tell, promise, pinky, shh, quiet
make a promise: pinky, swear, keep, word, break, vow
say sorry: apologize, bieber, wrong, forgive, regret, canadian
say goodbye: leave, wave, farewell, bye, hug, see you
say thank you: grateful, manners, please, ariana, welcome, polite
shake hands: meet, greeting, business, firm, germs, deal
introduce yourself: name, hello, meet, first time, party, my name is
hold hands: couple, romantic, walk, beatles, fingers, sweaty
go on a date: dinner, romantic, movie, flowers, nervous, couple
break up: couple, sad, ice cream, text, relationship, ross
get married: wedding, ring, bride, church, i do, vows
slow dance: prom, couple, romantic, song, hold, sway
twerk: miley, dance, bum, shake, nicki, low
moonwalk dance: michael, backwards, slide, glove, billie jean, shoes
breakdance: floor, spin, head, hip hop, street, windmill
tap dance: shoes, noise, fred astaire, feet, happy feet, click
belly dance: stomach, hips, shakira, middle east, coins, shake
line dance: country, row, cowboy, steps, boots, together
conga line: dance, party, hips, follow, chain, wedding
limbo: bar, low, bend, back, how low, dance
crowd surf: concert, hands, lift, rock, fall, stage
headbang: rock, metal, hair, neck, wayne, music
play guitar: strum, strings, chords, rock, fingers, band
play drums: sticks, beat, ringo, loud, hit, band
play piano: keys, fingers, mozart, music, pedals, bench
lip sync: mouth, fake, words, tiktok, song, battle
sing karaoke: microphone, bar, screen, lyrics, drunk, night
applaud: clap, hands, audience, performance, bravo, cheer
cheer: crowd, happy, pom poms, team, loud, hooray
boo: ghost, crowd, bad, scare, monsters inc, thumbs down
celebrate: party, birthday, win, happy, good times, dance
toast marshmallows: campfire, stick, burn, smores, sweet, sticky
go camping: tent, fire, woods, sleeping bag, bugs, outdoors
go fishing: rod, lake, bait, boat, catch, patience
go shopping: mall, money, clothes, bags, store, spree
go bowling: pins, shoes, lane, ball, strike, roman
go skiing: snow, mountain, poles, slope, winter, chalet
go swimming: pool, water, wet, goggles, trunks, chlorine
go hunting: gun, deer, forest, bugs bunny, shoot, good will
go hiking: mountain, trail, boots, backpack, walk, nature
do yoga: mat, stretch, pose, downward dog, breathe, leggings
do a push up: floor, arms, army, exercise, chest, twenty
do a cartwheel: hands, legs, gymnastics, spin, grass, sideways
lift weights: gym, muscles, heavy, arms, bar, strong
tie shoelaces: bunny ears, knot, bow, feet, trip, kids
put on makeup: lipstick, mirror, face, brush, mascara, clown
put on socks: feet, shoes, morning, pair, toes, cold
paint nails: polish, color, fingers, red, dry, salon
get dressed: clothes, morning, wear, naked, outfit, closet
try on clothes: store, fitting room, mirror, size, fit, buy
sew: needle, thread, button, machine, fabric, grandma
crochet: yarn, hook, grandma, wool, blanket, hobby
weave: basket, hair, loom, spider, thread, carpet
sculpt: clay, statue, art, michelangelo, hands, stone
take a selfie: phone, arm, pose, instagram, duck face, stick
sketch: draw, pencil, art, comedy, titanic, rough
color in: crayons, book, kids, lines, pencils, inside
play chess: board, king, checkmate, queen, think, pawns
play cards: deck, poker, shuffle, deal, ace, uno
play hide and seek: count, find, ten, ready or not, closet, kids
play video games: controller, console, mario, screen, xbox, thumbs
play fetch: dog, ball, stick, throw, park, bring back
play tag: it, run, touch, kids, chase, you're it
flip a coin: heads, tails, two face, decide, air, thumb
roll dice: six, casino, board game, numbers, shake, monopoly
throw a party: birthday, music, guests, dj, house, invite
pop a balloon: needle, loud, bang, burst, party, air
pull a prank: joke, trick, april, funny, jim
scare someone: boo, jump, surprise, halloween, ghost, scream
sleep in: late, sunday, bed, alarm, lazy, noon
stay up late: night, tired, midnight, movies, party, bedtime
watch tv: sofa, remote, show, screen, channel, popcorn
listen to music: headphones, song, spotify, ears, radio, dance
look in the mirror: reflection, yourself, vain, bathroom, wall, bad hair
hold your breath: air, underwater, lungs, hiccups, blue, long
scratch your back: itch, reach, nails, help, stick, bear
crack knuckles: fingers, sound, pop, annoying, hands, arthritis
bite nails: nervous, fingers, habit, teeth, short, stress
cross fingers: luck, hope, lie, two, hand, superstition
snap fingers: thanos, click, thumb, sound, addams, beat
clear throat: ahem, cough, attention, voice, speech, umbridge
roll eyes: annoyed, sarcastic, liz lemon, teenager, up, whatever
raise eyebrow: the rock, surprised, face, spock, one, suspicious
suck thumb: baby, mouth, habit, kid, finger, linus
drool: saliva, sleep, homer, baby, mouth, dog
crawl under: bed, limbo, fence, knees, low, army
swing on a rope: tarzan, jungle, lake, monkey, tree, indiana
parallel park: car, driving test, reverse, street, austin powers, difficult
do the splits: legs, gymnast, van damme, flexible, floor, stretch
walk on hands: upside down, circus, balance, gymnast, feet up, palms
chop wood: axe, lumberjack, logs, tree, fire, beard
pick flowers: garden, bouquet, daisies, meadow, love, smell
climb a tree: branches, kids, cat, up, high, monkey
dig a hole: shovel, dirt, dog, holes, deep, beach
pitch a tent: camp, poles, pegs, outdoors, build, instructions
start a fire: matches, sticks, billy joel, camp, wood, rub
arrest: police, handcuffs, crime, rights, jail, officer
handcuff: police, wrists, metal, lock, arrest, keys
rob a bank: money, mask, gun, vault, heist, getaway
break a window: glass, ball, baseball, shatter, stone, smash
smash: hulk, break, bros, guitar, avocado, hammer
explode: bomb, boom, volcano, tnt, blast, loud
shoot: gun, basketball, camera, arrow, target, stars
stab: knife, caesar, sword, murder, back, psycho
wrestle an alligator: florida, swamp, crocodile, steve, teeth, dangerous
tame a dragon: hiccup, toothless, fire, train, ride, viking
cast a spell: wand, wizard, harry, magic, witch, abracadabra
turn invisible: sue storm, cloak, harry, disappear, see, frodo
travel through time: machine, past, future, marty, tardis, back
read minds: professor x, thoughts, psychic, edward, telepathy, head`,
  'Movies and TV': `
titanic: ship, iceberg, jack, rose, sink, leonardo, boat, door
star wars: jedi, vader, lightsaber, luke, yoda, space, force, galaxy
harry potter: wizard, hogwarts, magic, scar, wand, voldemort, ron, books
frozen: elsa, anna, olaf, let it go, ice, disney, snow, sisters
shrek: ogre, green, donkey, swamp, fiona, onion, layers, dreamworks
the lion king: simba, mufasa, scar, africa, disney, hakuna, pride, animals
finding nemo: fish, clown, dory, ocean, marlin, pixar, lost, orange
toy story: woody, buzz, andy, pixar, cowboy, infinity, friend, play
jurassic park: dinosaurs, island, rex, spielberg, extinct, goldblum, amber, raptor
the matrix: neo, pill, red, keanu, simulation, bullets, morpheus, green
avatar: blue, pandora, cameron, aliens, tree, navi, long, 3d
jaws: shark, bigger boat, beach, spielberg, bite, ocean, music, teeth
rocky: boxing, balboa, stallone, stairs, philadelphia, fight, adrian, punch
batman: robin, joker, gotham, cave, bruce, dark, cape, alfred
superman: krypton, clark, cape, fly, lois, red, strong, kent
spiderman: web, peter, parker, tobey, marvel, red, climb, bite
iron man: tony, stark, marvel, suit, robert, armor, jarvis, avengers
the hulk: green, angry, smash, bruce, marvel, big, banner, strong
wonder woman: amazon, lasso, diana, female, truth, gal, superhero, dc
deadpool: ryan, reynolds, red, swords, funny, wade, marvel, chimichanga
captain america: shield, steve, avengers, star, marvel, rogers, soldier, blue
thor: hammer, thunder, marvel, loki, asgard, blonde, chris, god
the avengers: marvel, assemble, iron man, team, heroes, thanos, endgame, hulk
black panther: wakanda, marvel, forever, king, africa, chadwick, vibranium, claws
joker: batman, clown, laugh, smile, crazy, heath, joaquin, serious
james bond: spy, 007, martini, agent, gadgets, british, shaken, daniel
indiana jones: hat, whip, snakes, archaeologist, harrison, ark, adventure, boulder
back to the future: time, delorean, marty, doc, eighties, car, travel, lightning
ghostbusters: slimer, call, proton, marshmallow, new york, spirits, spooky, bill
terminator: arnold, back, robot, skynet, sarah, future, machine, sunglasses
the godfather: mafia, offer, family, italian, corleone, horse, marlon, pacino
forrest gump: run, chocolates, tom, hanks, bench, jenny, shrimp, box
home alone: kevin, christmas, burglars, traps, forgot, scream, new york, macaulay
elf: buddy, christmas, will, ferrell, santa, green, syrup, north pole
the grinch: green, christmas, steal, whoville, max, heart, mean, jim
mean girls: pink, wednesdays, regina, fetch, lindsay, plastics, school, burn book
clueless: cher, as if, plaid, beverly, alicia, nineties, high school, fashion
barbie: doll, pink, ken, margot, blonde, mattel, dreamhouse, ryan
oppenheimer: bomb, atomic, cillian, nolan, scientist, nuclear, hat, war
inception: dream, spinning, leonardo, nolan, totem, layers, sleep, idea
interstellar: space, black hole, nolan, time, daughter, corn, planet, matthew
gladiator: rome, arena, maximus, entertained, russell, sword, emperor, fight
grease: summer, danny, sandy, lightning, travolta, musical, leather, fifties
la la land: jazz, emma, ryan, musical, los angeles, dance, stars, city
mamma mia: abba, greece, wedding, fathers, meryl, sing, island, here
moana: ocean, maui, disney, island, boat, heart, rock, hawaii
aladdin: genie, lamp, carpet, jasmine, wishes, disney, monkey, arabian
cinderella: slipper, midnight, pumpkin, stepmother, glass, ball, prince, fairy
snow white: apple, dwarfs, seven, mirror, poison, princess, queen, sleep
mulan: china, war, dragon, disguise, army, mushu, reflection, girl
tangled: rapunzel, hair, tower, frying pan, flynn, lanterns, disney, long
the incredibles: family, superheroes, pixar, dash, violet, red, suits, elastic
up: balloons, house, old, pixar, carl, scout, dog, fly
wall-e: robot, trash, eve, pixar, earth, space, clean, plant
cars: lightning, mcqueen, race, pixar, mater, red, speed, kachow
inside out: emotions, joy, sadness, anger, riley, pixar, mind, memories
minions: yellow, banana, gru, goggles, despicable, small, bob, overalls
kung fu panda: po, noodles, dragon, warrior, bear, china, tigress, fat
ice age: mammoth, sloth, acorn, sid, manny, cold, squirrel, frozen
madagascar: zoo, zebra, lion, penguins, move it, alex, giraffe, king julien
friends: ross, rachel, coffee, joey, chandler, monica, sitcom, central perk
the office: michael, dwight, jim, pam, paper, scranton, dunder, boss
breaking bad: walter, meth, jesse, chemistry, heisenberg, saul, teacher, rv
game of thrones: dragons, winter, stark, jon snow, iron, hbo, king, dany
stranger things: eleven, upside down, netflix, hawkins, demogorgon, waffles, eighties, will
the simpsons: homer, bart, yellow, springfield, marge, donut, cartoon, lisa
spongebob: squarepants, pineapple, patrick, bikini, yellow, sea, krabby, squidward
south park: cartman, kenny, colorado, kyle, cartoon, killed, rude, stan
family guy: peter, stewie, brian, griffin, cartoon, lois, quahog, meg
squid game: korea, netflix, green, doll, red light, players, money, masks
the walking dead: zombies, rick, apocalypse, negan, daryl, survivors, carl, amc
sherlock: detective, watson, holmes, benedict, baker, london, moriarty, clues
doctor who: tardis, time, daleks, police, box, british, regenerate, travel
scooby doo: dog, shaggy, mystery, velma, snacks, van, monster, mask
tom and jerry: cat, mouse, chase, cartoon, cheese, house, fight, silent
pokemon: pikachu, ash, catch, ball, nintendo, cards, trainer, evolve
the muppets: kermit, piggy, puppets, frog, fozzie, animal, show, gonzo
sesame street: elmo, big bird, cookie, puppets, kids, learn, oscar, ernie
peppa pig: george, muddy, puddles, pink, british, cartoon, snort, kids
love island: villa, dating, couples, reality, british, summer, bikini, coupled
psycho: shower, norman, bates, hitchcock, motel, knife
the shining: jack, twins, hotel, axe, redrum, here's johnny
the exorcist: priest, demon, head spin, vomit, possessed, girl
scream movie: ghostface, phone, knife, sidney, mask, horror
it movie: clown, balloon, pennywise, sewer, kids, stephen king
saw movie: jigsaw, trap, puppet, game, foot, tricycle
get out: sunken place, hypnotize, jordan peele, teacup, horror, tears
a quiet place: silent, sound, monsters, sign language, shh, emily
pulp fiction: tarantino, burger, samuel, travolta, briefcase, dance
kill bill: sword, uma, yellow suit, tarantino, revenge, bride
fight club: rules, brad, soap, first rule, tyler, edward
the big lebowski: dude, bowling, rug, white russian, bathrobe, jeff
top gun: maverick, goose, jets, tom, volleyball, danger zone
mission impossible: tom cruise, theme, ethan, masks, rope, stunts
die hard: bruce, tower, yippee, christmas, vents, barefoot
speed movie: bus, keanu, sandra, bomb, fifty, slow down
fast and furious: cars, vin diesel, family, race, tokyo, paul walker
men in black: suits, aliens, will smith, neuralyzer, sunglasses, tommy
independence day: aliens, will smith, july, white house, america, explode
transformers: robots, cars, optimus, bumblebee, megan fox, disguise
gremlins: midnight, water, gizmo, feed, christmas, green
the mask: green, jim carrey, smokin, yellow suit, cameron, dog
dumb and dumber: jim carrey, lloyd, harry, aspen, van, stupid
the truman show: jim carrey, tv, fake, good afternoon, dome, boat
mrs doubtfire: robin williams, nanny, dress, old lady, father, face
jumanji: board game, robin williams, rock, jungle, monkeys, dice
night at the museum: ben stiller, guard, dinosaur, alive, statues, tablet
school of rock: jack black, band, teacher, kids, guitar, substitute
the hangover: vegas, tiger, tooth, bachelor, baby, zach
superbad: mclovin, seth rogen, party, teenagers, fake id, jonah
step brothers: will ferrell, bunk beds, drums, catalina, john, boats
anchorman: ron burgundy, news, will ferrell, san diego, classy, dog
bridesmaids: wedding, dress, melissa, kristen, sick, plane
legally blonde: elle, pink, harvard, reese, lawyer, chihuahua
pretty woman: julia, richard gere, shopping, big mistake, red dress, hollywood
dirty dancing: baby, corner, lift, patrick, watermelon
the notebook: ryan gosling, love, rain, old, rachel, letters
love actually: christmas, hugh grant, london, cue cards, airport, couples
notting hill: hugh grant, julia, bookshop, london, just a girl, blue door
hunger games: katniss, arrow, tribute, peeta, district, jennifer
lord of the rings: frodo, gandalf, gollum, sauron, hobbit, precious
the hobbit: bilbo, dragon, smaug, dwarves, ring, martin freeman
chronicles of narnia: lion, wardrobe, witch, aslan, snow
matilda: miss honey, trunchbull, telekinesis, cake, books, roald
the parent trap: twins, lindsay, camp, handshake, london, divorce
high school musical: troy, gabriella, wildcats, zac, basketball, together
the greatest showman: circus, hugh, zac, zendaya, barnum, this is me
les miserables: french, musical, hugh, anne, prisoner, revolution
the sound of music: hills, maria, nuns, julie andrews, austria, do re mi
wizard of oz: dorothy, toto, yellow brick, tornado, slippers, tin man
singin in the rain: umbrella, lamppost, gene kelly, musical, wet, dance
chicago musical: jazz, jail, roxie, all that, murder, cell block
cats movie: jellicle, memory, james corden, taylor, fur, creepy
hamilton: musical, rap, broadway, alexander, president, shot
west side story: sharks, jets, maria, romeo, new york, musical
beauty and the beast: belle, rose, gaston, candle, teapot, library
the little mermaid: ariel, sea, ursula, sebastian, voice, prince
the jungle book: mowgli, baloo, tiger, wolves, snake, monkeys
lady and the tramp: spaghetti, dogs, kiss, italian, disney, meatballs
monsters inc: mike, sulley, boo, scare, doors, pixar
ratatouille: rat, cooking, paris, remy, chef, soup
coco: guitar, mexico, remember, dead, pixar, marigold
soul: jazz, piano, pixar, afterlife, joe, new york
encanto: bruno, madrigal, colombia, mirabel, house, disney
zootopia: rabbit, fox, police, sloth, animals, judy
big hero six: baymax, robot, hiro, balloon, disney, hug
wreck it ralph: video game, vanellope, arcade, felix, disney, sugar
despicable me: gru, minions, moon, girls, unicorn, villain
the lego movie: awesome, bricks, emmet, batman, everything, glue
chicken run: escape, farm, pie, clay, rooster, ginger
wallace and gromit: cheese, dog, clay, moon, trousers, inventor
polar express: train, christmas, tom hanks, hot chocolate, bell, santa
corpse bride: burton, dead, wedding, victor, blue, skeleton
coraline: button eyes, door, other mother, blue hair, doll, creepy
parasite: korea, basement, peach, rich, oscar, bong
joker movie: joaquin, stairs, dance, clown, gotham, laugh
cast away: tom hanks, island, wilson, volleyball, fedex, beard
life of pi: tiger, boat, ocean, india, richard parker, raft
gravity movie: sandra, space, george, astronaut, debris, float
the martian: potatoes, matt damon, mars, stranded, botanist, astronaut
apollo thirteen: houston, tom hanks, space, moon, problem, nasa
saving private ryan: tom hanks, war, normandy, beach, matt damon, soldier
schindlers list: war, factory, red coat, spielberg, names
braveheart: scotland, freedom, mel gibson, blue face, william, kilt
the revenant: bear, leonardo, snow, oscar, survive, fur
catch me if you can: leonardo, pilot, checks, tom hanks, con man, fbi
black swan: ballet, natalie, dance, feathers, lake, mirror
slumdog millionaire: india, quiz, dev, jai ho, mumbai, question
a star is born: lady gaga, bradley, shallow, singer, oscar, country
baywatch: beach, slow motion, red swimsuit, pamela, lifeguard, hasselhoff
the x files: mulder, scully, aliens, fbi, truth, believe
lost: island, plane crash, polar bear, numbers, hatch, jack
prison break: tattoo, michael, brothers, escape, blueprint, fox river
the big bang theory: sheldon, penny, bazinga, physics, nerds, leonard
two and a half men: charlie, jake, malibu, alan, ashton, piano
modern family: gloria, phil, mitchell, cam, jay, claire
brooklyn nine nine: jake peralta, captain holt, police, precinct, noice, amy
parks and recreation: leslie, ron swanson, pawnee, waffles, andy, treat yo self
seinfeld: jerry, kramer, george, elaine, new york, nothing
fresh prince: will smith, bel air, carlton, uncle phil, philadelphia, cab
full house: tanner, uncle jesse, olsen, san francisco, danny, dude
gossip girl: blair, serena, xoxo, chuck, new york, blog
the vampire diaries: elena, damon, stefan, mystic falls, fangs, brothers
greys anatomy: meredith, hospital, mcdreamy, doctors, surgery, shonda
house: hospital, cane, hugh laurie, lupus, doctor, home
desperate housewives: wisteria lane, susan, bree, suburbs, gabrielle
sex and the city: carrie, samantha, shoes, new york, cosmopolitan, big
downton abbey: servants, mansion, british, dowager, maggie, carson
the crown: queen, elizabeth, netflix, royal, diana, palace
peaky blinders: tommy shelby, birmingham, caps, cillian, gang, razor
money heist: red, dali, professor, bank, spanish, tokyo
bridgerton: duke, netflix, ball, simon, daphne
black mirror: technology, netflix, dark, screen, future, episodes
the witcher: geralt, sword, white hair, netflix, toss a coin, henry
the mandalorian: baby yoda, helmet, grogu, disney, bounty
wandavision: marvel, sitcom, witch, elizabeth, disney
succession: logan, roy, kendall, media, family, company
the last of us: joel, ellie, fungus, zombies, pedro, game
euphoria: zendaya, rue, glitter, high school, hbo, teenagers
riverdale: archie, jughead, betty, veronica, milkshake, cheryl
glee: singing, choir, slushie, school, rachel, club
hannah montana: miley, wig, best of both, disney, secret, blonde
icarly: spencer, sam, web show, nickelodeon, freddie, miranda
drake and josh: megan, brothers, hug me, nickelodeon, spherical, boob
phineas and ferb: perry, candace, summer, doofenshmirtz, invent, triangle head
adventure time: finn, jake, ice king, princess, bubblegum, sword
the flintstones: fred, stone age, yabba, wilma, bedrock, dinosaur
the jetsons: future, flying cars, george, robot, space, rosie
the smurfs: blue, papa, gargamel, small, mushroom, white hats
paw patrol: chase, marshall, ryder, puppies, rescue, kids
bluey: dog, bingo, bandit, australia, chilli, kids
blues clues: steve, dog, notebook, paw print, mail, chair
tetris: blocks, lines, falling, russia, game boy, shapes
masterchef: cooking, gordon, apron, kitchen, judges, contest
americas got talent: simon, golden buzzer, singing, judges, magic, show
american idol: singing, simon, kelly, judges, audition, ryan
the voice: chairs, turn, singing, blake, adam, red button
the bachelor: roses, dating, women, final, limo, reality
survivor: island, tribe, torch, immunity, jeff, vote
big brother: house, cameras, eviction, watching, diary room, reality
jeopardy: alex trebek, question, quiz, answer, wheel, categories
wheel of fortune: spin, vowel, letters, vanna, puzzle, pat
shark tank: business, investors, pitch, mark cuban, deal, mr wonderful
the apprentice: fired, business, boardroom, alan, trump, task
queer eye: makeover, fab five, jonathan, tan, netflix, cry
rupauls drag race: queens, lip sync, sashay, wigs, runway, shantay
ghost adventures: zak, haunted, camera, dark, spirits, bros
mythbusters: experiment, adam, jamie, explode, science, busted
top gear: cars, jeremy, stig, hammond, may, track
planet earth: david, animals, nature, documentary, bbc, attenborough
tiger king: joe exotic, carole, zoo, mullet, netflix, big cats`,
  'Famous People': `
albert einstein: scientist, relativity, genius, hair, physics, theory, german, tongue
michael jackson: thriller, moonwalk, glove, pop, king, neverland, billie, dance
elvis presley: king, rock, hips, memphis, graceland, hound, jumpsuit, blue
beyonce: jay z, halo, destiny, single, queen, bee, sing, lemonade
taylor swift: eras, singer, blonde, shake, travis, country, folklore, albums
rihanna: umbrella, fenty, barbados, diamonds, sing, makeup, rocky, work
drake: rapper, canada, toronto, hotline, kendrick, degrassi, plan, six
kanye west: rapper, kim, yeezy, graduation, chicago, ye, gold digger, taylor
eminem: rapper, detroit, slim, shady, white, eight mile, spaghetti, stan
snoop dogg: rapper, weed, california, dre, martha, drop, braids, west coast
justin bieber: baby, canada, singer, hailey, sorry, hair, youtube, selena
lady gaga: poker, meat dress, singer, bad romance, born, star, monsters, joanne
adele: hello, british, singer, someone like, rolling, deep, ballads, ages
ed sheeran: ginger, guitar, shape, singer, british, perfect, tattoos, castle
billie eilish: bad guy, green, hair, finneas, singer, young, ocean eyes, birds
freddie mercury: queen, bohemian, moustache, singer, wembley, champions, zanzibar, rami
david bowie: ziggy, space oddity, stars, singer, major tom, labyrinth, lightning, british
bob marley: reggae, jamaica, dreadlocks, one love, weed, rasta, birds, woman
the beatles: john, paul, liverpool, ringo, george, abbey, band, submarine
madonna: vogue, material, singer, eighties, like a virgin, pop, cone, holiday
oprah winfrey: talk show, you get a car, host, television, book club, rich, interview, couch
kim kardashian: reality, kanye, famous, selfie, skims, sisters, family, body
barack obama: president, america, michelle, yes we can, democrat, first black, hope, white house
donald trump: president, america, wall, orange, hair, fired, tower, republican
abraham lincoln: president, hat, tall, theater, penny, beard, shot, civil war
george washington: president, first, america, dollar, cherry, teeth, capital, wooden
nelson mandela: south africa, prison, apartheid, president, freedom, peace, leader, rugby
martin luther king: dream, speech, rights, civil, march, america, black, minister
mahatma gandhi: india, peace, bald, salt, fasting, british, glasses, nonviolent
queen elizabeth: england, crown, corgis, royal, palace, charles, second, monarch
princess diana: charles, royal, england, paris, crash, william, harry, wales
winston churchill: britain, war, cigar, prime minister, beaches, speech, bulldog, victory
cleopatra: egypt, queen, snake, caesar, antony, nile, eyeliner, pharaoh
julius caesar: rome, emperor, salad, stabbed, brutus, ides, march, dictator
napoleon: france, short, emperor, waterloo, hat, war, hand, josephine
leonardo da vinci: mona lisa, painter, italy, inventor, last supper, renaissance, helicopter, code
pablo picasso: painter, cubism, spain, art, blue, faces, guernica, abstract
vincent van gogh: ear, painter, starry, sunflowers, dutch, art, night, yellow
frida kahlo: mexico, eyebrows, painter, flowers, portraits, unibrow, art, diego
william shakespeare: romeo, hamlet, plays, writer, english, globe, to be, theater
charles darwin: evolution, species, finches, beard, galapagos, monkeys, survival, theory
isaac newton: gravity, apple, tree, physics, laws, motion, scientist, head
marie curie: radiation, scientist, nobel, radium, france, poland, chemistry, woman
thomas edison: light bulb, inventor, electricity, tesla, phonograph, idea, patent, lamp
nikola tesla: electricity, inventor, edison, car, coil, current, genius, serbian
stephen hawking: wheelchair, black holes, physics, time, scientist, universe, voice, computer
bill gates: microsoft, computers, rich, windows, billionaire, glasses, melinda, charity
steve jobs: apple, iphone, turtleneck, computers, founder, mac, pixar, black
elon musk: tesla, spacex, twitter, rich, rockets, cars, mars, billionaire
jeff bezos: amazon, rich, bald, packages, billionaire, rocket, owner, delivery
mark zuckerberg: facebook, social, robot, harvard, meta, lizard, billionaire, instagram
usain bolt: fast, running, jamaica, olympics, lightning, sprint, hundred, gold
muhammad ali: boxer, butterfly, bee, sting, fight, greatest, frazier, champion
mike tyson: boxer, ear, tattoo, face, tiger, punch, lisp, knockout
michael jordan: basketball, bulls, shoes, chicago, nike, space jam, dunk, jumpman
lebron james: basketball, lakers, cleveland, king, tall, dunk, miami, bronny
kobe bryant: basketball, lakers, mamba, helicopter, los angeles, shooting, gianna, 24
cristiano ronaldo: football, portugal, siu, seven, madrid, goals, united, saudi
lionel messi: football, argentina, barcelona, goat, small, ten, world cup, miami
david beckham: football, england, posh, free kick, tattoos, united, handsome, victoria
serena williams: tennis, venus, racket, sisters, america, wimbledon, champion, serve
roger federer: tennis, swiss, racket, wimbledon, nadal, rolex, elegant, retired
tiger woods: golf, green, club, masters, red shirt, hole, swing, augusta
michael phelps: swimming, gold, medals, olympics, pool, butterfly, america, fast
tom brady: quarterback, patriots, super bowl, football, gisele, tampa, rings, goat
leonardo dicaprio: titanic, oscar, bear, wolf, inception, jack, gatsby
brad pitt: angelina, fight club, actor, handsome, jennifer, troy, blonde, hollywood
johnny depp: pirate, jack sparrow, amber, scissorhands, actor, trial, hat, wonka
will smith: slap, fresh prince, genie, men in black, chris rock, actor, jaden, bel air
tom hanks: forrest, castaway, woody, volleyball, actor, wilson, run, bench
tom cruise: mission, top gun, scientology, actor, running, stunts, short, maverick
dwayne johnson: the rock, wrestler, bald, eyebrow, muscles, moana, big, jumanji
jackie chan: kung fu, karate, stunts, rush hour, hong kong, funny, fight, actor
bruce lee: kung fu, dragon, fight, nunchucks, water, yellow, fast, punch
morgan freeman: voice, god, narrator, shawshank, actor, penguins, old, deep
marilyn monroe: blonde, dress, white, happy birthday, diamonds, hollywood, wind, mole
audrey hepburn: breakfast, tiffany, black dress, actress, pearls, elegant, belgian, rome
charlie chaplin: silent, moustache, hat, cane, comedy, funny, walk
walt disney: mickey, cartoon, castle, park, movies, frozen, founder, magic
gordon ramsay: chef, swear, kitchen, angry, lamb sauce, raw, british, shout
jesus: bible, christmas, god, cross, bethlehem, church, wine, son
santa claus: christmas, presents, reindeer, red, beard, chimney, north pole, ho ho ho
mr beast: youtube, money, challenge, jimmy, chocolate, giveaway, subscribers, videos
pewdiepie: youtube, sweden, gaming, brofist, felix, japan, subscribers, videos
greta thunberg: climate, sweden, how dare you, environment, school, young, protest, activist
neil armstrong: moon, astronaut, first, small step, apollo, space, nasa, walk
amelia earhart: pilot, disappear, plane, woman, atlantic, flight, lost, first
christopher columbus: america, ships, discover, sail, 1492, explorer, spain, ocean
joan of arc: france, burned, saint, armor, teenager, war, stake, voices
katy perry: firework, roar, singer, teenage, blue hair, whipped cream
ariana grande: ponytail, thank u, singer, victorious, high notes, wicked
selena gomez: justin, singer, disney, wizards, cooking, rare
miley cyrus: hannah, wrecking ball, flowers, tongue, singer, billy ray
britney spears: baby one more, toxic, bald, singer, snake, circus
christina aguilera: genie, dirty, singer, burlesque, beautiful, voice
shakira: hips, colombia, waka waka, singer, lie, pique
jennifer lopez: block, booty, ben, singer, on the floor, green dress
bruno mars: uptown, hawaii, grenade, singer, planet, hat
justin timberlake: sexyback, nsync, singer, britney, trolls, cry me
harry styles: watermelon, one direction, singer, as it was, dress, british
shawn mendes: stitches, camila, canada, singer, senorita, guitar
olivia rodrigo: sour, singer, disney, vampire, purple
dua lipa: levitating, new rules, singer, london, albanian, barbie
post malone: tattoos, face, sunflower, rockstar, singer, bud light
travis scott: astroworld, kylie, rapper, sicko mode, burger, autotune
kendrick lamar: humble, compton, rapper, not like us, drake, super bowl
jay z: beyonce, rapper, empire state, 99 problems, roc, brooklyn
fifty cent: in da club, rapper, bullets, candy shop, birthday, nine times
ice t: rapper, law and order, coco, cold drink, detective, cop
nicki minaj: anaconda, super bass, pink, rapper, barbz, trinidad
cardi b: wap, rapper, bronx, offset, bodak, okurr
doja cat: say so, cow, rapper, shaved, kiss me more, red
pharrell williams: happy, hat, producer, minions, young, get lucky
stevie wonder: blind, piano, superstition, sunglasses, motown, singer
ray charles: blind, piano, georgia, jamie foxx, sunglasses, singer
john lennon: imagine, yoko, glasses, beatles, new york, peace
paul mccartney: beatles, bass, yesterday, wings, vegetarian, liverpool
ringo starr: beatles, drums, octopus, nose, liverpool, thomas
mick jagger: rolling stones, moves like, lips, singer, old, satisfaction
elton john: piano, glasses, rocket, tiny dancer, lion king, singer
george michael: careless, wham, last christmas, faith, singer, leather
prince singer: purple rain, minneapolis, symbol, guitar, small, 1999
whitney houston: bodyguard, singer, bobby, dance, voice
celine dion: titanic, canada, vegas, singer, chest
mariah carey: christmas, high notes, all i want, singer, january, diva
tina turner: proud mary, ike, legs, singer, wigs
cher: believe, sonny, auto tune, singer, turn back, moonstruck
dolly parton: jolene, country, wig, nine to five, tennessee, theme park
johnny cash: ring of fire, black, country, prison, june, hurt
frank sinatra: my way, new york, blue eyes, rat pack, singer, fly me
bob dylan: harmonica, folk, blowing, nobel, stone, mumble
jimi hendrix: guitar, purple haze, headband, woodstock, fire, left handed
kurt cobain: nirvana, grunge, courtney, seattle, blonde, guitar
amy winehouse: rehab, beehive, british, back to black, singer, eyeliner
lizzo: flute, truth hurts, good as hell, juice, singer
louis armstrong: trumpet, jazz, new orleans, cheeks, satchmo
andre rieu: violin, waltz, dutch, orchestra, hair, concert
angelina jolie: brad, tomb raider, lips, maleficent, adoption, actress
jennifer aniston: rachel, friends, brad, haircut, smart water, actress
jennifer lawrence: katniss, hunger, trip, mystique, oscar, actress
scarlett johansson: black widow, lucy, marvel, actress, voice, her
margot robbie: barbie, harley, australia, wolf, actress, tonya
emma watson: hermione, belle, harry, british, activist, actress
emma stone: la la land, cruella, ryan, red hair, actress, poor things
natalie portman: black swan, padme, thor, actress, harvard, leon
anne hathaway: catwoman, prada, princess, les mis, actress, interstellar
meryl streep: oscars, prada, mamma mia, iron lady, actress, legend
julia roberts: pretty woman, smile, erin, notting hill, actress, eat pray
sandra bullock: speed, gravity, bird box, blind side, actress, proposal
nicole kidman: australia, tom, keith urban, moulin rouge, tall, actress
zendaya: spiderman, euphoria, tom holland, dune, actress, disney
millie bobby brown: eleven, stranger, enola, british, netflix, bon jovi
robert downey junior: iron man, tony, sherlock, marvel, actor, oscar
chris hemsworth: thor, australia, hammer, extraction, actor, liam
chris evans: captain, shield, marvel, knives, sweater, actor
ryan reynolds: deadpool, blake, gin, canada, actor, wrexham
ryan gosling: ken, notebook, drive, la la, canada, actor
hugh jackman: wolverine, australia, showman, claws, singing, actor
keanu reeves: matrix, john wick, nice, neo, motorcycle, actor
matt damon: bourne, ben, mars, good will, boston, actor
ben affleck: batman, jennifer, dunkin, boston, argo, smoking
george clooney: nespresso, ocean, batman, amal, grey hair, actor
robert pattinson: twilight, batman, edward, cedric, british, actor
daniel radcliffe: harry, glasses, wizard, british, actor, weird
benedict cumberbatch: sherlock, strange, british, voice, penguin, actor
idris elba: luther, british, dj, bond, cats, actor
samuel l jackson: pulp fiction, snakes, fury, swear, purple, actor
denzel washington: training day, equalizer, malcolm, actor, king kong, oscar
eddie murphy: donkey, shrek, beverly hills, laugh, norbit, comedian
adam sandler: happy gilmore, click, waterboy, netflix, comedian
jim carrey: mask, grinch, ace, truman, funny, canada
ben stiller: zoolander, museum, focker, dodgeball, funny, actor
jack black: panda, rock, tenacious, bowser, minecraft, funny
will ferrell: elf, anchorman, step, tall, funny, buddy
steve carell: office, michael scott, gru, forty, virgin, funny
kevin hart: small, comedian, rock, jumanji, short, funny
robin williams: genie, jumanji, doubtfire, good morning, funny, mork
rowan atkinson: mr bean, british, johnny english, blackadder, funny, teddy
sylvester stallone: rocky, rambo, boxing, expendables, italian, actor
vin diesel: fast, family, bald, groot, cars, actor
jason statham: bald, transporter, british, fight, crank, shark
bruce willis: die hard, bald, sixth sense, armageddon, actor, demi
liam neeson: taken, find you, skills, wolves, irish, daughter
sean connery: bond, scottish, beard, accent, indiana, actor
harrison ford: han, indiana, whip, fugitive, old, actor
al pacino: scarface, godfather, little friend, heat, italian, actor
robert de niro: taxi driver, you talking, goodfellas, italian, focker, actor
clint eastwood: western, make my day, cowboy, squint, director, gran torino
steven spielberg: jaws, et, director, jurassic, indiana, movies
quentin tarantino: pulp, kill bill, feet, director, blood, movies
alfred hitchcock: birds, director, suspense, profile, vertigo, shower
stephen king: horror, books, it, shining, maine, clown
j k rowling: harry, author, books, wizard, british, train
agatha christie: murder, mystery, poirot, author, orient, british
charles dickens: oliver, scrooge, author, christmas, london, expectations
jane austen: pride, prejudice, author, darcy, emma, british
mark twain: tom sawyer, huckleberry, author, river, moustache, america
dr seuss: cat, hat, rhymes, green eggs, grinch, books
bill clinton: monica, president, saxophone, hillary, impeached, arkansas
hillary clinton: bill, emails, president, lost, pantsuit, democrat
george bush: president, texas, iraq, father, shoe, republican
joe biden: president, old, ice cream, delaware, democrat, sunglasses
john f kennedy: president, shot, dallas, jackie, airport, marilyn
theodore roosevelt: president, teddy, bear, glasses, rough, moustache
benjamin franklin: kite, lightning, hundred, glasses, founding, inventor
vladimir putin: russia, horse, shirtless, president, judo, bear
angela merkel: germany, chancellor, hands, woman, pantsuit, berlin
margaret thatcher: iron, britain, milk, woman, prime minister, handbag
boris johnson: hair, london, britain, brexit, blonde, prime minister
king charles: ears, england, diana, camilla, crown, prince
prince harry: ginger, meghan, spare, royal, america, william
kate middleton: william, princess, royal, dress, wales, british
meghan markle: harry, suits, royal, actress, america, oprah
mother teresa: india, nun, poor, calcutta, saint, kind
dalai lama: tibet, monk, buddhist, robe, peace, bald
aristotle: greek, philosopher, plato, thinker, ancient, beard
socrates: greek, philosopher, poison, plato, questions, ancient
confucius: china, says, wise, philosopher, beard, quotes
alexander the great: macedonia, conqueror, greek, horse, empire, egypt
king tut: egypt, mask, gold, boy, tomb, mummy
galileo: telescope, italy, planets, astronomer, bohemian, earth moves
copernicus: sun, center, astronomer, poland, planets, orbit
wright brothers: airplane, first, flight, inventors, kitty hawk, two
henry ford: cars, assembly, model t, black, factory, michigan
coco chanel: perfume, fashion, french, black dress, pearls, number five
salvador dali: clocks, moustache, melting, surreal, painter, spain
claude monet: water lilies, painter, garden, french, impressionist, bridge
andy warhol: soup, pop art, marilyn, wig, new york, cans
banksy: graffiti, balloon, street, secret, shredder, art
michelangelo: david, ceiling, sistine, sculptor, turtle, italy
bob ross: happy little, trees, afro, painting, accidents, clouds
steve irwin: crocodile, crikey, australia, khaki, stingray, animals
david attenborough: nature, voice, planet, animals, british, documentary
bear grylls: survival, drink pee, wild, scout, british, adventure
ellen degeneres: talk show, dance, dory, comedian, selfie, short hair
jimmy fallon: tonight, talk show, laugh, new york, host, roots
simon cowell: judge, mean, x factor, high trousers, british, talent
ryan seacrest: host, idol, radio, new year, short, american
paris hilton: that's hot, hotel, rich, dog, blonde, simple life
kylie jenner: lips, makeup, kardashian, rich, stormi, young
gigi hadid: model, bella, zayn, vogue, blonde, runway
naomi campbell: model, british, phone, runway, supermodel, fall
tyra banks: model, top, smize, host, forehead, america
logan paul: youtube, boxing, japan, prime, brother, wwe
joe rogan: podcast, ufc, bald, experience, comedian, elk
neymar: brazil, football, dive, psg, santos, roll
kylian mbappe: france, football, fast, turtle, madrid, psg
zinedine zidane: headbutt, france, football, bald, madrid, materazzi
pele: brazil, football, world cups, ten, santos, legend
diego maradona: hand of god, argentina, football, napoli, ten, short
mohamed salah: egypt, liverpool, football, king, curly, wing
virat kohli: india, cricket, batsman, beard, captain, bangalore
sachin tendulkar: india, cricket, little master, batsman, hundred, mumbai
rafael nadal: tennis, spain, clay, left handed, french open, shorts
novak djokovic: tennis, serbia, australia, vaccine, wimbledon, racket
steph curry: basketball, three, warriors, mouthguard, golden state, shoot
shaquille oneal: basketball, big, shoes, lakers, kazaam, tall
simone biles: gymnast, small, gold, flips, olympics, america
lewis hamilton: formula one, mercedes, british, race, ferrari, champion
max verstappen: formula one, red bull, dutch, race, champion, fast
conor mcgregor: ufc, irish, fight, whiskey, suit, mayweather
floyd mayweather: boxing, money, undefeated, rich, fifty, fight
john cena: wwe, can't see me, invisible, wrestler, trumpets, cap
hulk hogan: wwe, wrestler, moustache, bandana, shirt, blonde
the undertaker: wwe, wrestler, coffin, dead man, hat, tombstone
tony hawk: skateboard, 900, birdhouse, pro skater, recognize, halfpipe
lance armstrong: cycling, yellow, steroids, tour, bracelet, one`,
  Sports: `
football: goal, kick, team, field, messi, touchdown, soccer
basketball: hoop, dunk, bounce, jordan, court, tall, orange, nba
baseball: bat, pitcher, home run, glove, diamond, innings, yankees
tennis: racket, ball, net, wimbledon, serve, love, court, federer
golf: hole, club, tiger, green, ball, swing, tee, caddy
cricket: bat, wicket, bowler, india, england, insect, ball, innings
rugby: tackle, scrum, ball, try, new zealand, haka, oval, england
hockey: ice, puck, stick, canada, goal, skates, rink, team
volleyball: net, beach, spike, serve, hands, wilson, team
badminton: shuttlecock, racket, net, birdie, feather, serve, court, hit
table tennis: ping pong, paddle, china, small, ball, net, bounce, forrest
boxing: gloves, punch, ring, ali, knockout, rounds, tyson, fight
wrestling: wwe, mat, ring, pin, sumo, cena, fight, singlet
gymnastics: flips, beam, simone, flexible, floor, rings, leotard, cartwheel
marathon: run, 26, miles, long, race, boston, distance, greece
sprint: run, fast, bolt, short, race, hundred, track, speed
high jump: bar, over, mat, leap, legs, athlete, back, up
pole vault: stick, over, bar, long, jump, mat, high, athlete
javelin: spear, throw, far, olympics, stick, distance, athlete, field
hurdles: jump, over, run, race, track, barriers, legs, obstacles
relay: baton, team, pass, race, run, four, track, handoff
archery: bow, arrow, target, robin hood, shoot, bullseye, aim, string
darts: board, bullseye, throw, pub, arrows, triple, 180, target
snooker: balls, cue, table, green, pot, black, ronnie, chalk
pool table: balls, cue, pocket, eight, break, green, stick, bar
skiing: snow, slope, mountain, poles, winter, alps, lift, downhill
snowboarding: slope, winter, tricks, mountain, one, feet, half pipe, stand
ice skating: rink, blades, spin, winter, figure, glide, cold, slip
figure skating: ice, spin, dance, costume, rink, tonya, jumps, olympics
bobsled: ice, jamaica, team, track, fast, cool runnings, helmet, slide
curling: stone, broom, ice, sweep, slide, hair, olympics, canada
surfing: wave, board, ocean, hawaii, beach, shark, stand, california
windsurfing: sail, board, wave, sea, stand, breeze, water, balance
sailing: boat, wind, sea, captain, knots, yacht, mast, ocean
rowing: boat, oars, river, team, water, oxford, arms, pull
kayak: paddle, boat, river, water, rapids, canoe, roll
scuba diving: underwater, tank, oxygen, fish, mask, wetsuit, breathe, coral
snorkel: breathe, underwater, tube, mask, fish, swim, reef, mouth
diving board: pool, jump, water, bounce, high, splash, swimming, flip
water polo: pool, ball, swim, goal, team, cap, horses, throw
horse racing: jockey, bet, track, derby, gallop, fast, win, saddle
polo: horse, mallet, ball, rich, shirt, ride, ralph, mint
rodeo: bull, cowboy, ride, lasso, eight, seconds, texas, horse
formula one: cars, race, lewis, ferrari, monaco, fast, track, tires
nascar: cars, race, left, track, oval, america, laps, drivers
drag race: cars, fast, straight, ru paul, speed, short, queens, street
motocross: dirt, bike, jump, mud, helmet, motorcycle, ramp, race
karting: small, race, mario, drive, track, kids, helmet, engine
rock climbing: rope, mountain, wall, chalk, harness, high, grip, belay
bungee jumping: rope, bridge, fall, elastic, scary, fly, ankle, bounce
skydiving: parachute, plane, fall, instructor, clouds, high, scary, jump
paragliding: fly, parachute, mountain, wind, air, wing, float, jump
parkour: jump, roofs, buildings, run, flip, city, walls, hardcore
crossfit: workout, exercise, gym, weights, burpees, rope, tires, intense
weightlifting: bar, heavy, gym, muscles, strong, kilos, dumbbells, up
push up: arms, floor, exercise, chest, down, army, drop, twenty
sit up: abs, floor, exercise, stomach, crunch, core, bend, down
squat: legs, exercise, knees, down, weights, bend, gym, glutes
plank: core, wood, abs, hold, straight, elbows, pirate, walk
jumping jacks: arms, legs, exercise, warm up, star, school, up, clap
treadmill: run, gym, belt, machine, walk, exercise, speed, indoors
dumbbell: weight, gym, arms, lift, heavy, curl, muscles, hand
protein shake: gym, powder, muscles, drink, bottle, whey, workout, milk
personal trainer: gym, workout, exercise, coach, fitness, client, muscles, pay
coach: team, train, bus, leader, bag, whistle, sports, lasso
goalkeeper: gloves, save, net, football, catch, dive, posts, penalty
striker: goals, football, score, forward, kick, shoot, front, kane
quarterback: throw, american, brady, football, team, super bowl, pass, helmet
cheerleader: pom poms, team, girls, pyramid, spirit, football, skirt, school
mascot: costume, team, animal, dress up, sports, crowd, suit, funny
trophy: win, gold, cup, prize, champion, shelf, award, wife
medal: gold, silver, neck, olympics, bronze, win, ribbon, award
podium: first, second, third, stand, winner, three, olympics, steps
olympics: rings, medals, torch, gold, four years, greece, sports, countries
world cup: football, countries, four years, trophy, fifa, messi, qatar, final
super bowl: football, halftime, commercials, nfl, wings, february, brady, america
champions league: football, europe, anthem, madrid, tuesday, final, trophy, clubs
wimbledon: tennis, grass, strawberries, london, white, england, tournament, centre
tour de france: cycling, bikes, yellow, jersey, lance, mountains, race, paris
red card: football, send off, foul, referee, yellow, tackle, leave, player
penalty kick: football, goal, spot, keeper, shootout, foul, eleven, miss
corner kick: football, flag, cross, header, goal, box, ball, take
free kick: football, wall, foul, beckham, curve, ball, goal, referee
offside: football, line, flag, linesman, var, rule, attacker, goal
hat trick: three, goals, football, magician, score, match ball, player, rabbit
own goal: wrong, football, accident, net, mistake, defender, team, embarrassing
overtime: extra, work, late, minutes, game, tied, longer, pay
half time: break, middle, football, fifteen, oranges, show, talk, minutes
home run: baseball, bat, hit, base, crowd, park, far, over
slam dunk: basketball, hoop, jump, jordan, ball, air, contest, hang
three pointer: basketball, curry, far, line, shoot, long, score, hoop
free throw: basketball, line, foul, shoot, hoop, one point, two, bounce
hole in one: golf, tee, lucky, shot, ball, first, club, perfect
strike: bowling, pins, baseball, ten, protest, x, workers, hit
bullseye: darts, target, center, arrow, middle, aim, red, toy story
backflip: air, jump, gymnast, upside down, land, backwards, trampoline, turn
cartwheel: hands, legs, sideways, gymnastics, floor, spin, grass, kids
handstand: upside down, balance, wall, arms, feet, palms, gymnast, flip
trampoline: jump, bounce, garden, springs, flip, net, high, kids
skateboard park: ramp, tricks, teenagers, wheels, concrete, bowl, graffiti, tony
frisbee: throw, disc, dog, catch, beach, plastic, ultimate, fly
yo-yo: string, up, down, toy, trick, finger, spin, wood
hula hoop: hips, spin, round, waist, plastic, circle, kids, twist
jump rope: skip, double dutch, boxers, playground, feet, swing, handles, cardio
dodgeball: throw, hit, duck, dip, dive, wrenches, gym, out
tug of war: rope, pull, teams, strong, mud, line, hands, sports day
hide and seek: count, find, game, kids, ready, behind, secret, ten
capture the flag: teams, steal, base, game, camp, territory, enemy, run
paintball: gun, shoot, colors, mask, teams, hurts, splat, field
laser tag: gun, vest, lights, dark, shoot, birthday, teams, barney
chess: king, queen, board, pawn, checkmate, knight, bishop, magnus
judo: throw, belt, japan, martial, mat, grab, white, robe
taekwondo: kick, korea, martial, belt, legs, high, fight, olympics
fencing: sword, mask, white, poke, touch, duel, suit, garden
sumo: japan, fat, wrestling, big, diaper, ring, push, thunder
mma: ufc, fight, cage, conor, kick, octagon, martial, khabib
referee whistle: blow, foul, match, loud, stop, start, mouth, pfa
scoreboard: points, numbers, game, stadium, lights, screen, team, winning
benchwarmer: substitute, sit, team, sideline, never plays, spare, sports, coach`,
  Music: `
guitar: strings, strum, rock, chords, acoustic, electric, hero, instrument
piano: keys, black, white, instrument, play, mozart, grand, pedals
drums: sticks, beat, hit, loud, band, ringo, bang, instrument
violin: bow, strings, orchestra, chin, small, instrument, classical, fiddle
cello: strings, bow, big, sit, orchestra, yo-yo ma, violin, legs
double bass: big, strings, jazz, stand, low, pluck, orchestra, bow
flute: blow, silver, holes, instrument, sideways, wind, mouth, lizzo
trumpet: blow, brass, jazz, louis, loud, valves, horn, military
trombone: slide, brass, blow, long, instrument, sad, jazz, arm
saxophone: careless, jazz, blow, lisa, brass, sexy, instrument, reed
clarinet: squidward, blow, reed, black, instrument, wood, orchestra, mouth
harp: strings, angel, big, pluck, instrument, heaven, fingers, gold
harmonica: mouth, blow, small, blues, prison, bob dylan, pocket, instrument
accordion: squeeze, keys, polka, french, folds, instrument, chest, paris
bagpipes: scotland, blow, kilt, loud, instrument, bag, funeral, annoying
banjo: strings, country, pluck, kermit, instrument, bluegrass, round, southern
ukulele: small, guitar, hawaii, strings, four, instrument, strum, rainbow
tambourine: shake, jingle, hit, hand, instrument, round, hippie, bells
triangle: three, sides, instrument, shape, metal, ding, bermuda, corners
xylophone: bars, hit, mallets, colorful, x, instrument, bones, notes
maracas: shake, mexico, beans, two, latin, rattle, instrument, hands
cymbals: crash, metal, two, bang, drums, round, loud, monkey
gong: hit, china, loud, metal, round, big, show, mallet
keyboard: type, computer, keys, piano, letters, electric, space, fingers
microphone: sing, voice, stage, karaoke, loud, hold, drop, record
speaker: loud, sound, music, bluetooth, bass, volume, talk, bose
concert: band, live, tickets, stage, crowd, music, tour, stadium
karaoke: sing, lyrics, screen, drunk, microphone, bar, japan, songs
orchestra: conductor, violins, classical, instruments, symphony, pit, theater, baton
conductor: orchestra, train, baton, tickets, wave, stick, music, leads
choir: sing, church, group, voices, harmony, robes, together, school
opera: sing, fat lady, italian, phantom, loud, high, dramatic, theater
ballet: tutu, dance, swan, toes, pointe, russia, nutcracker, classical
disco: ball, seventies, dance, lights, bee gees, fever, panic, floor
hip hop: rap, dance, beats, music, new york, urban, bunny, dj
rap: rhyme, fast, words, eminem, music, beat, mic, flow
rock music: guitar, loud, band, drums, roll, stone, hard, heavy
heavy metal: loud, guitar, hair, scream, metallica, headbang, black, band
jazz: saxophone, new orleans, trumpet, improvise, louis, hands, bee, piano
country music: dolly, cowboy, nashville, truck, guitar, johnny, beer, southern
classical music: mozart, orchestra, piano, old, beethoven, violin, relax, study
reggae: jamaica, bob, marley, dreadlocks, island, weed, relaxed, bass
k-pop: korea, bts, blackpink, dance, boys, psy, fans, group
techno: electronic, club, berlin, beats, dance, rave, loud, dj
lullaby: baby, sleep, sing, night, soft, mother, calm, cradle
national anthem: country, stand, flag, sing, sports, hand, heart, proud
playlist: songs, spotify, music, party, mix, shuffle, make
album: songs, photos, music, record, cover, release, twelve, artist
vinyl: record, music, old, black, player, spin, needle, round
cassette tape: old, eighties, music, rewind, pencil, walkman, sides, record
cd player: disc, music, old, nineties, shiny, scratch, skip, round
jukebox: music, bar, coins, old, diner, songs, fifties, machine
earphones: music, listen, wire, apple, small, sound, tangled, pods
boy band: one direction, backstreet, girls, dance, harry, nsync, five, singers
rock star: guitar, famous, drugs, hotel, stage, nickelback, energy, tour
dj: party, music, mix, turntables, khaled, club, scratch, headphones
backup singer: behind, voice, ooh, chorus, stage, support, harmony, lead
encore: again, concert, end, more, one more, song, crowd, stage
mosh pit: concert, push, crowd, rock, metal, dangerous, jump, sweaty
music festival: coachella, tents, mud, bands, summer, glastonbury, wristband, stages
lyrics: words, song, sing, write, read, genius, verse, rhyme
chorus: song, repeat, sing, catchy, verse, part, greek, together
remix: song, change, dj, version, ignition, new, beat, club
autotune: voice, computer, t-pain, fix, sing, robot, cher, pitch
air guitar: pretend, invisible, rock, play, strum, fake, hands, championship
beatbox: mouth, sounds, drums, rap, boots, cats, mic, spit
humming: mouth, closed, tune, song, bird, sound, lips, quiet
whistle: lips, blow, referee, tune, dog, sound, fingers, train
yodel: mountains, switzerland, sing, walmart, goat, voice, ricola, hills
bohemian rhapsody: queen, mama, freddie, galileo, wayne, long, real life
thriller: michael, jackson, zombies, dance, halloween, red, jacket, album
billie jean: michael, jackson, lover, kid, son, moonwalk, tennis, king
hey jude: beatles, na na na, sad song, paul, better, long, piano, julian
imagine: john, lennon, people, heaven, piano, dream, picture, dragons
stairway to heaven: led zeppelin, guitar, lady, gold, glitters, steps, long, solo
hotel california: eagles, leave, check out, desert, guitar, highway, never, song
dancing queen: abba, young, sweet, seventeen, mamma, sweden, song, party
gangnam style: psy, korea, horse, dance, youtube, billion, oppa, sexy
macarena: dance, hands, hips, nineties, spanish, hey, song, wedding
despacito: spanish, bieber, luis, slow, puerto rico, youtube, summer, 2017
baby shark: doo doo, kids, song, mommy, grandpa, youtube, annoying, fish
jingle bells: christmas, sleigh, horse, song, batman, snow, way, carol
happy birthday: cake, song, candles, sing, age, party, marilyn, year
twinkle twinkle: little, star, wonder, sky, diamond, nursery, kids, song
old macdonald: farm, animals, song, e-i-e-i-o, kids, cow, moo, nursery
row your boat: gently, stream, dream, merrily, song, kids, nursery, life
let it go: frozen, elsa, disney, cold, bothered, sing, storm, idina
eye of the tiger: rocky, boxing, survivor, fight, katy, workout, thrill, song
we will rock you: queen, stomp, clap, stadium, freddie, buddy, song, mud
dont stop believin: journey, girl, midnight train, small town, glee, feeling, lonely, song
sweet caroline: neil diamond, bah bah bah, good, times never, football, crowd, song, sing
uptown funk: bruno, mars, mark, ronson, song, gold, michelle, watch
single ladies: beyonce, ring, hand, put, dance, leotard, song, liked it
mozart: composer, piano, classical, austria, genius, child, symphony, amadeus
beethoven: deaf, composer, fifth, symphony, dog, piano, german, elise`,
  Science: `
robot: machine, metal, beep, android, wall-e, humanoid, artificial, dance
computer: laptop, screen, keyboard, mouse, type, windows, internet, pc
laptop: portable, computer, screen, fold, type, macbook, work, lid
smartphone: apple, call, screen, touch, app, text, samsung, mobile
tablet: ipad, pill, screen, touch, apple, bigger, draw, swipe
internet: online, wifi, web, google, connect, world, browse, computer
wifi: password, internet, router, connection, signal, wireless, home, slow
bluetooth: connect, wireless, pair, speaker, headphones, phone, viking, signal
email: inbox, send, gmail, spam, computer, message, address, attachment
website: internet, page, online, domain, dot com, visit, browser, link
google: search, internet, engine, question, answer, chrome, look up, maps
youtube: videos, watch, subscribe, channel, ads, red, comments, vlog
instagram: photos, stories, likes, followers, filter, post, influencer, reels
facebook: friends, zuckerberg, old people, blue, social, like, poke, status
twitter: tweet, bird, elon, x, blue, hashtag, characters, post
tiktok: dance, videos, short, china, viral, scroll, app, clock
whatsapp: message, green, chat, group, ticks, voice, facebook, call
snapchat: ghost, disappear, streaks, filter, yellow, dog, photo, story
netflix: chill, series, stream, movies, binge, red, watch, subscription
spotify: music, green, songs, playlist, stream, premium, podcast, wrapped
amazon: package, jungle, bezos, delivery, buy, prime, river, online
uber: taxi, app, driver, ride, car, eats, order, rating
airbnb: stay, house, rent, vacation, host, hotel, book, app
tinder: swipe, dating, right, match, app, fire, left, hook up
zoom: meeting, video, call, mute, pandemic, fast, camera, work
minecraft: blocks, creeper, dig, steve, build, diamonds, game, pickaxe
fortnite: battle, building, dance, kids, game, skins, victory, bus
playstation: sony, controller, console, game, five, triangle, xbox, fifa
xbox: microsoft, console, halo, controller, green, game, playstation, live
nintendo: mario, switch, japan, wii, zelda, console, game, ds
video game: console, play, controller, mario, level, xbox, screen, player
controller: buttons, game, playstation, thumbs, joystick, hold, vibrate, hand
virtual reality: headset, goggles, fake, world, 3d, oculus, game, immersive
chatbot: ai, talk, computer, answer, website, help, type, automatic
siri: apple, voice, ask, assistant, iphone, alexa, hey, answer
drone: fly, camera, remote, propellers, video, army, aerial, buzz
satellite: space, orbit, dish, signal, tv, earth, moon, gps
gps: directions, location, map, car, lost, satellite, navigate, route
rocket: space, launch, nasa, countdown, moon, fuel, blast, elon
telescope: stars, look, space, galileo, lens, far, moon, planets
microscope: small, lens, cells, science, lab, zoom, bacteria, slide
magnet: attract, metal, poles, fridge, iron, stick, north, repel
gravity: fall, newton, apple, down, earth, sandra, pull, float
electricity: power, shock, light, plug, current, edison, lightning, energy
solar panel: sun, energy, roof, electricity, renewable, power, black, green
wind turbine: spin, energy, blades, renewable, tall, power, white, air
nuclear power: atom, bomb, chernobyl, radiation, energy, homer, plant, waste
atom: small, proton, electron, bomb, nucleus, particle, molecule, ant
dna: genes, double helix, blood, test, family, crime, cells, strand
bacteria: germs, small, sick, infection, soap, yogurt, antibiotic, cells
virus: sick, corona, computer, spread, flu, infection, mask, germs
vaccine: needle, shot, covid, arm, immunity, doctor, sick, disease
skeleton: bones, halloween, skull, body, xray, key, closet, human
brain: think, head, smart, pinky, organ, zombie, mind, freeze
heart: love, beat, blood, organ, red, chest, valentine, attack
lungs: breathe, air, two, smoking, chest, organ, oxygen, iron
stomach: food, belly, digest, hungry, ache, butterflies, organ, growl
kidney: organ, two, donate, bean, stones, transplant, urine, body
muscle: strong, gym, flex, arm, lift, bicep, body, sore
blood: red, vampire, cut, bleed, donate, veins, type, body
bone: skeleton, dog, break, calcium, body, hard, white, marrow
planet: earth, mars, space, solar, orbit, round, eight, world
sun: hot, yellow, star, sky, day, burn, light, solar
earth: planet, world, globe, round, live, blue, third, flat
saturn: rings, planet, space, sixth, gas, jupiter, yellow, big
jupiter: biggest, planet, red spot, gas, space, zeus, moons, fifth
pluto: planet, dwarf, dog, disney, small, not anymore, far, cold
black hole: space, gravity, suck, dark, light, hawking, star, collapse
galaxy: milky way, stars, space, guardians, samsung, universe, spiral, chocolate
shooting star: wish, sky, meteor, night, fast, falling, space, streak
eclipse: sun, moon, block, dark, glasses, solar, twilight, shadow
alien: space, green, ufo, area 51, abduct, et, planet, head
ufo: alien, flying saucer, space, sky, lights, abduct, unidentified, round
time machine: past, future, travel, delorean, history, doctor, invent, button
invisible ink: write, secret, spy, message, lemon, light, pen, reveal
laser: beam, light, red, cat, pointer, eyes, hair removal, pew
xray: bones, hospital, doctor, see through, superman, broken, scan, radiation
thermometer: temperature, fever, hot, mouth, degrees, mercury, sick, measure
calculator: math, numbers, add, buttons, plus, phone, casio, count
battery charger: plug, phone, cable, power, electricity, wall, low, percent
remote control: tv, buttons, sofa, channel, lost, batteries, change, volume
light bulb: lamp, idea, edison, electricity, change, bright, glass, switch
flashlight: dark, batteries, phone, camping, beam, torch, see, power cut
microwave: food, heat, kitchen, beep, minutes, popcorn, reheat, spin
washing machine: clothes, laundry, spin, detergent, wet, clean, dryer, socks
dishwasher: plates, clean, kitchen, machine, load, soap, forks, cups
air conditioner: cold, summer, room, cool, remote, fan, hot, blow
television: watch, screen, remote, show, channel, netflix, living room, couch
radio: listen, music, car, station, fm, talk, waves, host
camera: photo, picture, lens, flash, click, smile, film, zoom
printer: paper, ink, office, copy, jam, computer, broken, document
usb stick: computer, small, files, plug, flip, memory, data, wrong way
hard drive: computer, storage, memory, files, data, disk, save, backup
screenshot: phone, picture, save, capture, buttons, image, proof, print
emoji: smiley, face, text, poop, yellow, phone, message, cry
hashtag: symbol, pound, trending, instagram, twitter, number, post, label
qr code: scan, square, menu, phone, camera, black, white, link
barcode: scan, lines, product, supermarket, beep, black, price, zebra
credit card: money, plastic, pay, bank, swipe, debt, visa, limit
bitcoin: crypto, money, digital, mining, online, blockchain, currency, invest
hacker: computer, password, code, steal, anonymous, hoodie, illegal, security
computer mouse: click, hand, scroll, desk, wireless, pointer, buttons, pad
ctrl alt delete: keyboard, frozen, computer, task manager, restart, buttons, windows, three
blue screen: computer, crash, windows, error, death, broken, restart, microsoft
loading bar: wait, slow, computer, progress, percent, internet, green, download
airplane mode: phone, flight, signal, off, turn, setting, fly, wifi
autocorrect: phone, text, wrong, word, typing, change, ducking, spelling
podcast: listen, talk, joe rogan, episode, microphone, headphones, host, radio
test tube: science, glass, lab, baby, liquid, chemistry, experiment, long
periodic table: elements, chemistry, hydrogen, science, squares, chart, school, symbols
oxygen: breathe, air, gas, water, o, mask, tank, lungs
helium: balloon, voice, high, gas, squeaky, light, float, party
acid: burn, chemical, lemon, rain, dangerous, base, liquid, corrosive
diamond: ring, gem, hard, expensive, rihanna, carat, shine, coal
fossil: dinosaur, old, bones, dig, rock, extinct, museum, fuel
evolution: darwin, monkey, change, species, ape, survival, pokemon, theory
volcano eruption: lava, explode, mountain, ash, pompeii, hot, magma, disaster
earthquake: shake, ground, richter, california, disaster, buildings, crack, tremor
tornado: wind, spin, twister, dorothy, funnel, kansas, storm, destroy
hurricane: storm, wind, katrina, florida, names, rain, eye, disaster
tsunami: wave, big, ocean, flood, japan, disaster, earthquake, water
avalanche: snow, mountain, falling, ski, dangerous, bury, loud, white
global warming: climate, hot, ice, melting, planet, carbon, greta, temperature
recycling: plastic, paper, bin, green, reuse, bottles, environment, trash`,
  Legends: `
dragon: fire, wings, fly, breathe, lizard, scales, knight, donkey
wizard: magic, wand, hat, beard, gandalf, potter, spell, staff
witch: broom, hat, spell, halloween, black cat, salem, cauldron, green
vampire: blood, bite, fangs, dracula, garlic, twilight, night, coffin
werewolf: moon, howl, hairy, full, jacob, transform, silver, bite
zombie: brains, dead, walk, apocalypse, bite, undead, slow, infected
ghost: boo, white, haunted, spirit, sheet, dead, casper, scary
mummy: egypt, bandages, tomb, wrap, pharaoh, pyramid, dead, curse
frankenstein: monster, green, bolts, doctor, lightning, alive, stitches, shelley
dracula: vampire, blood, count, transylvania, fangs, cape, castle, bite
mermaid: ariel, tail, sea, fish, half, woman, swim, siren
fairy: wings, tooth, small, tinker bell, magic, dust, wand, godmother
elves: santa, ears, small, workshop, legolas, pointy, helpers, toys
giant: big, tall, beanstalk, huge, bfg, jack, fee fi fo, enormous
troll: bridge, internet, ugly, hair, poppy, goat, under, comments
goblin: green, small, gold, gringotts, ugly, greedy, spiderman, cave
genie: lamp, wishes, three, bottle, aladdin, blue, rub, magic
leprechaun: ireland, gold, rainbow, green, small, pot, lucky, hat
bigfoot: hairy, forest, big, footprint, sasquatch, blurry, ape, tall
loch ness monster: scotland, lake, nessie, water, long neck, myth, blurry, dinosaur
phoenix: bird, fire, ashes, rise, dumbledore, reborn, arizona, wright
medusa: snakes, hair, stone, look, greek, perseus, head, gorgon
zeus: greek, lightning, god, olympus, thunder, king, beard, hercules
hercules: strong, greek, zeus, disney, hero, son, muscles, lion
cupid: arrow, love, valentine, wings, baby, bow, angel, shoot
poseidon: sea, trident, greek, god, ocean, zeus, percy, horses
trojan horse: wood, troy, greek, inside, gift, virus, soldiers, hide
king arthur: sword, stone, round table, merlin, camelot, knights, excalibur, britain
robin hood: arrow, bow, steal, rich, poor, tights, sherwood, marian
peter pan: fly, neverland, hook, never grows, tinker bell, green, lost boys, shadow
captain hook: pirate, crocodile, hand, clock, peter, neverland, ship, villain
pinocchio: nose, lie, wood, puppet, geppetto, whale, real boy, cricket
sleeping beauty: kiss, prince, spindle, aurora, hundred years, princess, curse, finger
three little pigs: wolf, straw, bricks, house, blow, huff, sticks, puff
goldilocks: bears, three, porridge, chair, bed, blonde, just right, hot
humpty dumpty: egg, wall, fall, king, horses, together, broken, sat
hansel and gretel: candy, house, witch, bread, crumbs, oven, forest, children
alice in wonderland: rabbit, hatter, queen, hearts, tea, hole, cat, small
humpback: whale, notre dame, bell, curved, camel, spine, sea, big
time travel: past, future, machine, history, back, marty, clock, century
magic wand: harry, spell, wizard, stick, fairy, wave, abracadabra, bunny
crystal ball: future, fortune, see, glass, predict, round, psychic
flying carpet: aladdin, magic, rug, jasmine, fly, sky, ride, persian
treasure chest: gold, pirate, map, buried, coins, x marks, box, jewels
invisibility cloak: harry, hide, see, wear, wizard, ron, disappear, magic
lightsaber: jedi, star, sword, luke, vader, glow, sith, hum
knight: armor, sword, horse, round, chess, medieval, shining, sir
castle siege: war, walls, attack, medieval, army, catapult, tower, surround
gladiator arena: rome, fight, lions, crowd, colosseum, sword, thumb, sand
viking: horns, ship, helmet, norway, ragnar, beard, thor, raid
samurai: sword, japan, warrior, armor, katana, honor, jack, bushido
ninja: black, japan, stealth, star, turtle, throw, sneak, warrior
cowboy: hat, horse, lasso, boots, west, texas, woody, gun
pharaoh: egypt, king, pyramid, tut, gold, ruler, tomb, moses
caveman: fire, stone, club, prehistoric, grunt, flintstone, spear
emperor: ruler, rome, new clothes, china, napoleon, groove, penguin, king
queen: king, crown, royal, england, chess, female, ruler, freddie
princess: castle, crown, disney, diana, royal, dress, pink
prince: king, charming, royal, purple, son, william, frog, crown
cold war: russia, america, soviet, nuclear, spies, berlin, communism, tension
french revolution: guillotine, bread, king, bastille, heads, napoleon, cake, peasants
civil war: north, south, lincoln, battle, country, gettysburg, confederate
ice bucket challenge: water, cold, charity, dump, head, als, nominate, viral
stone age: caveman, tools, prehistoric, flintstones, fire, rock, ancient, hunting
great wall of china: long, space, bricks, build, mongols, asia, tourist, mulan
roman empire: caesar, italy, ancient, toga, fall, gladiator, legion, think about
moon landing: neil, 1969, apollo, fake, flag, step, astronaut, nasa
berlin wall: germany, fall, east, west, graffiti, 1989, hasselhoff, divided
pearl harbor: hawaii, japan, attack, war, ships, 1941, america, navy
guillotine: head, chop, french, blade, revolution, execution, neck, antoinette
catapult: throw, medieval, castle, launch, stones, siege, weapon, sling
cannon: ball, fire, pirate, ship, war, boom, black, gunpowder
sword: sharp, fight, knight, blade, samurai, metal, stab, stone
shield: protect, captain, knight, block, sword, round, defend, arm
armor: knight, metal, protect, iron, suit, medieval, heavy, shining
crown: king, queen, gold, head, royal, jewels, netflix, burger
throne: king, sit, chair, iron, royal, toilet, game, queen
dungeon: castle, dark, prison, underground, dragons, chains, medieval, cell
moat: castle, water, around, crocodiles, drawbridge, protect, medieval, dig
scroll: paper, phone, old, read, down, ancient, social
hieroglyphics: egypt, symbols, writing, ancient, pictures, pharaoh, rosetta, wall
pyramid: egypt, triangle, pharaoh, desert, scheme, tomb, mummy, giza
colosseum: rome, gladiator, arena, italy, ancient, lions, ruins, round
stonehenge: england, circle, rocks, druids, mystery, ancient, salisbury, solstice
time capsule: bury, future, box, dig, open, years, letters, school`,
  Characters: `
mickey mouse: disney, ears, minnie, gloves, cartoon, clubhouse
donald duck: disney, sailor, angry, no pants, quack, daisy
goofy: disney, dog, silly, tall, pluto, clumsy
winnie the pooh: honey, bear, piglet, tigger, red shirt, eeyore
bugs bunny: carrot, what's up doc, looney, elmer, rabbit, cartoon
daffy duck: looney tunes, black, bugs, lisp, despicable, cartoon
tweety: yellow, bird, sylvester, cat, puddy, cage
road runner: beep beep, coyote, fast, bird, desert, acme
popeye: spinach, sailor, olive oyl, pipe, muscles, bluto
garfield: lasagna, cat, orange, mondays, jon, odie
snoopy: dog, charlie brown, peanuts, woodstock, doghouse, beagle
charlie brown: snoopy, bald, football, lucy, peanuts, kite
hello kitty: japan, bow, cat, sanrio, pink, no mouth
super mario: plumber, luigi, mushroom, nintendo, peach, red
luigi: green, brother, mansion, nintendo, tall, plumber
princess peach: nintendo, pink, castle, bowser, toadstool, rescue
bowser: turtle, spikes, nintendo, villain, koopa, fire
yoshi: green, dinosaur, tongue, eggs, nintendo, ride
donkey kong: ape, barrels, tie, nintendo, banana, arcade
sonic: fast, blue, rings, hedgehog, tails, sega
pac man: yellow, ghosts, dots, eat, arcade, maze
pikachu: yellow, electric, ash, nintendo, mouse, ears
link: zelda, sword, green, hyrule, nintendo, elf
kirby: pink, round, inhale, nintendo, puffball, copy
lara croft: tomb raider, guns, angelina, shorts, treasure, braid
master chief: halo, green, xbox, helmet, cortana, armor
kermit: frog, green, piggy, puppet, muppet, tea
miss piggy: kermit, muppet, pink, diva, pig, blonde
elmo: red, sesame, tickle, puppet, monster, giggle
cookie monster: blue, sesame, eat, chocolate chip, puppet, crumbs
barney: purple, dinosaur, i love you, kids, stinson, song
big bird: yellow, sesame, tall, puppet, feathers, street
dora the explorer: backpack, map, boots, swiper, spanish, monkey
bob the builder: fix, tools, can we, hard hat, yes, truck
thomas the tank: train, blue, face, engine, percy, tracks
teletubbies: tinky winky, sun baby, antenna, belly, colorful, dipsy
powerpuff girls: blossom, bubbles, buttercup, sugar, spice, professor
ninja turtles: pizza, leonardo, sewer, splinter, green, donatello
scrooge: christmas, humbug, money, ghosts, mcduck, dickens
oliver twist: please, more, orphan, dickens, london, porridge
sherlock holmes: detective, watson, baker street, pipe, elementary, hat
dr watson: sherlock, partner, assistant, detective, elementary, medical
hermione granger: harry, smart, books, emma, ron, witch
ron weasley: ginger, harry, rat, chess, spiders, rupert
dumbledore: headmaster, beard, hogwarts, wizard, harry, phoenix
voldemort: no nose, harry, bald, snake, name, horcrux
hagrid: giant, harry, beard, keys, dragon
severus snape: potions, always, harry, black, alan rickman, half blood
draco malfoy: slytherin, blonde, harry, father, ferret, enemy
gandalf: pass, wizard, grey, hobbit, staff, beard
frodo: ring, sam, hobbit, mordor, bilbo, elijah
gollum: precious, ring, bald, hobbit, smeagol, fish
legolas: elf, bow, blonde, arrows, orlando, gimli
katniss everdeen: hunger, bow, peeta, jennifer, tribute, braid
bella swan: twilight, vampire, edward, jacob, kristen, love triangle
edward cullen: vampire, sparkle, twilight, bella, robert, pale
darth vader: father, star, black, helmet, luke, breathe
yoda: green, small, star, jedi, backwards, master
chewbacca: hairy, star, growl, han, wookiee, tall
r2-d2: robot, beep, star, blue, c-3po, droid
princess leia: buns, star, carrie, luke, help me, han
luke skywalker: father, star, hand, jedi, mark, twin
han solo: star, falcon, harrison, chewie, shot first, frozen
jabba the hutt: slug, star, fat, leia, chain, tatooine
captain kirk: star trek, enterprise, spock, shatner, space, beam
spock: star trek, ears, logical, hand, vulcan, live long
e.t.: phone home, alien, bike, finger, moon, spielberg
chucky: doll, knife, horror, red hair, tiffany, scars
freddy krueger: dream, claws, elm street, striped, horror, burned
jason voorhees: hockey, mask, friday, machete, camp, horror
pennywise: clown, balloon, sewer, georgie, stephen king, float
hannibal lecter: cannibal, liver, clarice, silence, mask, wine
ghostface: scream, phone, knife, mask, horror, scary movie
michael myers: halloween, mask, knife, austin powers, horror, austin
beetlejuice: three times, striped, michael keaton, burton, dead, green hair
edward scissorhands: johnny, burton, haircut, blades, hedges, pale
jack skellington: nightmare, christmas, halloween, pumpkin king, burton, sally
wednesday addams: family, pigtails, dance, goth, netflix, thing
mary poppins: umbrella, nanny, spoonful, sugar, fly, bag
willy wonka: chocolate, factory, golden ticket, oompa, charlie, hat
oompa loompa: orange, wonka, small, song, green hair, factory
the mad hatter: tea, alice, crazy, wonderland, johnny, party
cheshire cat: smile, alice, purple, wonderland, disappear, stripes
dorothy: oz, toto, red shoes, kansas, yellow brick, tornado
the tin man: oz, heart, oil, metal, dorothy, axe
scarecrow: oz, brain, field, birds, straw, batman
quasimodo: bells, notre dame, hunchback, esmeralda, disney, paris
tarzan: jungle, jane, vines, swing, apes, loincloth
mowgli: jungle book, baloo, wolves, bagheera, disney, boy
baloo: bear, jungle, mowgli, disney, dance
simba: lion, mufasa, nala, disney, scar, circle
bambi: deer, mother, thumper, disney, hunter, forest
dumbo: elephant, ears, fly, circus, disney, feather
ariel: mermaid, red hair, fork, disney, ursula, prince eric
ursula: octopus, sea witch, voice, ariel, disney, purple
belle: beast, books, yellow dress, disney, rose, french
gaston: beast, belle, eggs, disney, muscles, hunter
maleficent: horns, sleeping, dragon, angelina, disney, curse
cruella de vil: coat, puppies, dalmatians, black, white, fur
tinker bell: fairy, peter, dust, green, wings, disney
elsa: ice, let it go, sister, disney, braid, magic
olaf: snowman, summer, carrot, hugs, anna, disney
rapunzel: long hair, tower, prince, let down, disney, blonde
pocahontas: john smith, colors of the, wind, disney, raccoon, native
lilo and stitch: blue, hawaii, ohana, disney, alien, family
mike wazowski: one eye, green, sulley, pixar, monsters, round
sulley: blue, fur, monsters, pixar, mike, boo
lightning mcqueen: car, red, kachow, pixar, race, 95
buzz lightyear: infinity, beyond, woody, wings, space, pixar
woody: cowboy, buzz, andy, snake, pixar, hat
nemo: clownfish, orange, father, lost, pixar, fin
dory: blue, forget, fish, swimming, ellen, pixar
remy: rat, ratatouille, chef, pixar, paris, cook
edna mode: capes, incredibles, glasses, designer, small, darling
gru: minions, despicable, moon, villain, bald, scarf
puss in boots: cat, sword, shrek, eyes, hat, antonio
princess fiona: ogre, shrek, green, tower, cameron, donkey
homer simpson: donut, doh, bald, yellow, beer, marge
bart simpson: skateboard, homer, spiky, prank, lisa, yellow
marge simpson: blue hair, homer, tall, yellow, wife, voice
peter griffin: family guy, fat, glasses, lois, laugh, chicken
eric cartman: south park, fat, authority, kenny, hat, colorado
rick and morty: portal, pickle, scientist, grandson, adult swim, burp
patrick star: pink, rock, spongebob, dumb, bikini bottom, sea
squidward: clarinet, grumpy, spongebob, neighbor, nose, sea
mr krabs: money, red, spongebob, boss, claws, burger
plankton: small, one eye, formula, spongebob, green, evil
mr bean: teddy, british, silent, rowan, mini, funny
borat: my wife, very nice, kazakhstan, mankini, moustache, sacha
austin powers: baby, groovy, spy, dr evil, teeth, mike
dr evil: million, pinky, bald, mini me, cat, austin
napoleon dynamite: vote, pedro, tots, dance, llama, moon boots
ace ventura: pet detective, jim carrey, hair, animals, alrighty, finkle
inspector gadget: go go, arm, hat, penny, detective, cartoon
zorro: z, mask, sword, black, antonio, spanish
john wick: dog, keanu, pencil, guns, continental, hitman
jack sparrow: pirate, rum, captain, johnny, caribbean, black pearl
harley quinn: joker, bat, margot, pigtails, crazy, puddin
catwoman: batman, leather, whip, halle, anne, claws
robin sidekick: batman, boy wonder, nightwing, cape, holy, dick grayson
aquaman: trident, water, atlantis, jason momoa, fish, swim
the flash: fast, red, lightning, barry, run, dc
green lantern: ring, ryan reynolds, dc, light, superhero, oath
wolverine: claws, x-men, hugh, metal, logan, angry
professor x: bald, wheelchair, mutants, mind, patrick, charles
magneto: metal, x-men, helmet, ian, mutant, villain
storm: weather, x-men, halle, lightning, rain, white hair
groot: tree, i am, guardians, rocket, vin diesel, baby
rocket raccoon: guardians, groot, guns, marvel, bradley, trash panda
thanos: snap, purple, glove, stones, inevitable, avengers
loki: thor, horns, mischief, tom, brother, marvel
doctor strange: magic, cape, portal, benedict, marvel, surgeon
ant man: small, paul, marvel, shrink, helmet, insect
black widow spy: natasha, scarlett, marvel, avengers, red hair, russian
hawkeye: bow, arrow, marvel, jeremy, avengers, purple
nick fury: eye patch, samuel, avengers, marvel, shield, bald
venom: black, tongue, spiderman, tom hardy, symbiote, eddie
green goblin: spiderman, glider, willem, pumpkin bomb, osborn, villain
goku: dragon ball, saiyan, kamehameha, spiky, anime, orange
naruto: ninja, run, anime, orange, sasuke, believe it
sailor moon: anime, tiara, blonde, buns, usagi, transform
godzilla: tokyo, lizard, big, king kong, destroy, japan
king kong: gorilla, empire state, big, climb, ann, island`,
  Brands: `
apple brand: iphone, mac, steve jobs, bite, ipad, logo
samsung: phone, galaxy, korea, television, android, fridge
nokia: old, phone, indestructible, snake, finland, brick
sony: playstation, japan, tv, camera, spiderman, headphones
microsoft: windows, bill gates, xbox, office, word, excel
nike: swoosh, just do it, shoes, jordan, tick, sports
adidas: three stripes, shoes, tracksuit, german, sports, yeezy
puma: cat, shoes, sports, jump, rihanna, sneakers
converse: all star, shoes, chuck, canvas, talk, high tops
gucci: italian, expensive, belt, bag, fashion, gang
louis vuitton: bag, brown, expensive, lv, french, luxury
chanel: perfume, coco, number five, french, black dress, fashion
prada: devil, italian, bag, wears, fashion, expensive
rolex: watch, expensive, gold, crown, swiss, submariner
ray ban: sunglasses, aviator, black, eyes, cool, wayfarer
ikea: sweden, furniture, meatballs, flat pack, blue, assemble
walmart: supermarket, cheap, america, big, yodel, blue
target store: red, bullseye, shopping, dog, america, aim
costco: bulk, hot dog, membership, big, samples, kirkland
starbucks: coffee, mermaid, green, name, frappuccino, cup
mcdonalds: golden arches, big mac, clown, fries, burger, i'm lovin
burger king: whopper, crown, flame, fries, fast food, mcdonalds
kfc: chicken, colonel, bucket, fried, kentucky, finger licking
subway sandwich: footlong, eat fresh, bread, artist, tuna, cookies
pizza hut: red roof, dominos, crust, delivery, pan, restaurant
dominos: pizza, dots, delivery, thirty minutes, game, falling
taco bell: mexican, burrito, live mas, doritos, fast food, chihuahua
dunkin donuts: coffee, ben affleck, america, boston, pink, orange
nandos: chicken, peri peri, cheeky, portuguese, spicy, south africa
pepsi: coke, cola, blue, drink, kendall, soda
fanta: orange, fizzy, drink, soda, germany, fruity
sprite: lemon, lime, clear, soda, green, fizzy
red bull: wings, energy, drink, racing, can, caffeine
oreo: cookie, milk, dunk, black, white, cream
kit kat: break, chocolate, four, fingers, red, japan
snickers: hungry, chocolate, peanuts, bar, caramel, not you
twix: left, right, chocolate, two, caramel, biscuit
m&ms: melt, chocolate, colorful, eminem, small, green
skittles: rainbow, taste, fruity, colorful, candy, small
pringles: tube, chips, moustache, stack, can, once you pop
doritos: chips, orange, cheesy, triangle, super bowl, cool ranch
cheetos: orange, fingers, chester, puffs, hot, cheetah
haribo: gummy bears, gold, germany, candy, kids, happy
heinz: ketchup, beans, 57, red, bottle, tomato
kelloggs: cereal, corn flakes, tony, rooster, breakfast, rice
nestle: chocolate, water, swiss, kit kat, coffee, bird
ben and jerrys: ice cream, vermont, cow, cookie dough, tub, flavors
haagen dazs: ice cream, fancy, small tub, european, vanilla, luxury
coca cola truck: christmas, holidays, red, santa, coming, lights
toyota: car, japan, prius, corolla, reliable, supra
honda: car, japan, civic, motorcycle, accord, lawnmower
bmw: german, car, blue, white, luxury, bavarian
mercedes: german, car, star, luxury, benz, janis
audi: four rings, german, car, luxury, iron man, r8
volkswagen: beetle, golf, german, car, bus, hippie
ferrari: red, italian, horse, fast, car, formula one
lamborghini: bull, italian, fast, car, doors, yellow
porsche: german, sports, car, 911, fast, stuttgart
tesla car: electric, elon, autopilot, battery, silent, touchscreen
ford: mustang, car, america, henry, blue, truck
jeep: off road, car, beep, mountain, wrangler, army
rolls royce: luxury, british, car, expensive, ghost, silver lady
harley davidson: motorcycle, loud, leather, biker, america, eagle
lego brand: bricks, denmark, batman, build, colorful, foot
hot wheels: cars, toy, track, small, loop, orange
nerf: guns, foam, toy, darts, shoot, orange
crayola: crayons, colors, kids, box, wax, draw
sharpie: marker, permanent, black, autograph, pen, write
post-it: sticky, note, yellow, reminder, office, square
kleenex: tissue, nose, box, cry, blow, sneeze
google maps: directions, route, navigate, street view, traffic, location
wikipedia: encyclopedia, information, edit, donate, online, article
ebay: auction, bid, sell, buy, online, used
paypal: money, online, pay, elon, transfer, blue
visa card: credit, pay, bank, swipe, mastercard, plastic
fedex: package, delivery, arrow, wilson, truck, castaway
dhl: yellow, delivery, red, package, express, germany
national geographic: yellow, nature, animals, magazine, photos, documentary
cnn: news, america, anderson, channel, breaking, red
bbc: british, news, channel, doctor who, london, corporation
mtv: music, videos, cribs, eighties, reality, channel
disney channel: hannah montana, kids, wand, tv, suite life, shows
nickelodeon: slime, orange, spongebob, kids, channel, rugrats
cartoon network: ben ten, kids, channel, animated, johnny bravo, checkered
victorias secret: underwear, angels, wings, models, pink, women
bath and body works: candles, soap, smell, lotion, mall, shower
sephora: makeup, beauty, black, store, kids, lipstick
zara: clothes, spanish, fashion, store, fast, trendy
h&m: clothes, swedish, fashion, store, cheap, letters
levis: jeans, denim, 501, blue, pants, red tab
crocs shoes: holes, rubber, ugly, comfy, alligator, clogs
heineken: beer, green, dutch, bottle, star, amsterdam
guinness: beer, ireland, black, records, foam, stout
jack daniels: whiskey, tennessee, black label, coke, bottle, number seven
marlboro: cigarettes, red, cowboy, smoke, man, tobacco
gillette: razor, best a man, shave, blades, beard, fusion
colgate: toothpaste, red, teeth, white, brush, mint
old spice: deodorant, man, horse, terry crews, smell, red
listerine: mouthwash, burn, rinse, breath, mint, germs
durex: protection, rubber, box, pharmacy, safe, couples
boeing: plane, 747, america, airbus, jet, max
emirates: airline, dubai, football, stadium, luxury, red hats
ryanair: cheap, airline, irish, flight, bags, landing
marriott: hotel, bed, bonvoy, lobby, chain, stay
hilton: hotel, paris, chain, luxury, stay, honors
nasa: space, rocket, moon, astronaut, houston, america
fifa: football, game, world cup, ea, corrupt, ultimate team
guinness records: longest, biggest, book, tallest, first, fingernails`,
  Sayings: `
break a leg: good luck, theater, actor, stage, bone, perform
piece of cake: easy, slice, simple, dessert, no problem, bit
spill the beans: secret, tell, reveal, coffee, can, gossip
let the cat out: bag, secret, reveal, tell, surprise, animal
elephant in the room: obvious, ignore, big, awkward, animal, talk
cold feet: nervous, wedding, socks, back out, toes, scared
under the weather: sick, ill, cold, feeling, rain, below
once in a blue moon: rarely, never, sky, color, night, often
hit the sack: sleep, bed, tired, potato, punch, night
hit the road: leave, go, jack, travel, car, street
the last straw: enough, final, camel, back, patience, drink
kill two birds: stone, one, same time, efficient, both, animals
early bird: worm, morning, catches, wake, special, dinner
time flies: fun, fast, clock, wings, quickly, passes
time is money: clock, rich, busy, waste, business, hurry
better late: than never, delay, sorry, time, tardy, eventually
actions speak louder: words, than, do, talk, prove, noise
no pain no gain: gym, workout, hurt, muscles, effort, exercise
money talks: rich, cash, speak, power, buy, bribe
dont cry over: spilled, milk, upset, sad, accident, tears
curiosity killed: cat, nosy, wonder, dead, question, investigate
when pigs fly: never, impossible, wings, animals, happen, unlikely
bite the bullet: brave, teeth, gun, difficult, do it, tough
cost an arm: leg, expensive, price, body, pay, too much
cry wolf: boy, sheep, lie, false alarm, help, believe
devils advocate: argue, opposite, keanu, other side, debate
dont judge a book: cover, appearance, looks, inside, read, people
every cloud: silver lining, positive, sky, bright side, good, rain
face the music: consequences, dance, accept, listen, trouble, punishment
get a life: loser, boring, hobby, advice, rude, nothing to do
get over it: move on, forget, ex, stop, past, recover
give me a break: kit kat, stop, enough, rest, annoyed, please
go with the flow: relax, river, easy, chill, follow, water
head over heels: love, crazy, falling, shoes, upside down, body
hold your horses: wait, stop, patient, slow, cowboy, reins
in hot water: trouble, bath, boiling, kettle, problem, burn
its not rocket: science, easy, simple, space, difficult, smart
keep calm: carry on, relax, british, poster, panic, don't worry
kick the bucket: die, dead, foot, water, list, pass away
let sleeping dogs: lie, leave alone, trouble, bed, wake, pet
like father: son, same, similar, dad, parents, boy
long story short: brief, quick, summary, tall, taylor, book
love at first: sight, eyes, romantic, instantly, meet, cupid
make a long story: short, brief, summary, quick, tell, boring
miss the boat: late, opportunity, chance, sail, dock, gone
needle in a haystack: hard, find, tiny, farm, search, sew
nobodys perfect: mistakes, hannah montana, flaw, human, excuse, everyone
on cloud nine: happy, sky, high, number, joy, float
on thin ice: careful, trouble, skate, warning, crack, risk
out of the blue: suddenly, unexpected, color, random, surprise, nowhere
over the moon: happy, cow, jump, sky, excited, joy
piece of my mind: angry, tell off, brain, give, shout, opinion
put a sock in it: quiet, shut up, mouth, foot, noise, rude
rome wasnt built: day, one, italy, patience, time, city
see you later: alligator, bye, crocodile, goodbye, leave, soon
sleep on it: decide, tomorrow, bed, think, pillow, wait
slow and steady: race, wins, tortoise, hare, patient, turtle
speak of the devil: appears, talking about, arrive, hell, just then, coincidence
steal my thunder: attention, credit, lightning, spotlight, rob, storm
the early hours: morning, night, clock, awake, dark, two am
the more the merrier: people, party, join, everyone, invite, christmas
third wheel: couple, awkward, date, three, tricycle, extra
to be or not: hamlet, question, shakespeare, skull, play, be
tip of the iceberg: small part, titanic, more, ice, top, hidden
two peas in a pod: similar, same, friends, green, vegetable, alike
under the table: drunk, secret, bribe, floor, below, dog
up in the air: undecided, unsure, balloon, sky, plane, clooney
walk on eggshells: careful, crack, tiptoe, gentle, angry, chicken
whats up: hello, doc, how are you, greeting, ceiling, bro
wild goose chase: pointless, search, bird, hopeless, run, waste
yolo: live once, drake, motto, risk, life, carpe diem
you only live twice: james bond, 007, once, japan, die, movie
winner winner: chicken dinner, victory, pubg, casino, prize, food
why did the chicken: cross, road, joke, other side, farm, funny
knock knock: joke, who's there, door, funny, penny, answer
abracadabra: magic, wizard, rabbit, spell, trick, wand
are we there yet: car, kids, donkey, long, trip, annoying
bless you: sneeze, achoo, polite, sick, god, tissue
cheese smile: photo, camera, say, teeth, picture, grin
finders keepers: losers weepers, mine, lost, kids, money, pick up
good morning: sun, breakfast, hello, wake up, coffee, vietnam
good night: sleep, bed, moon, bye, dream, story
happily ever after: fairy tale, ending, prince, wedding, princess, story
happy new year: january, fireworks, midnight, countdown, resolution, party
i love you: heart, valentine, three words, too, romantic, couple
im bored: nothing, tired, dull, kids, activity, yawn
im hungry: food, eat, stomach, dinner, starving, hi dad
its raining men: hallelujah, weather, song, wet, girls, umbrella
ladies and gentlemen: announce, welcome, audience, speech, men, start
mind the gap: london, train, underground, platform, step, careful
no problem: easy, welcome, fine, sure, issue, hakuna
oh my god: shocked, surprised, omg, janice, wow, jesus
once upon a time: story, fairy tale, begin, princess, hollywood, long ago
please and thank you: polite, manners, magic word, kids, ask, grateful
ready set go: race, start, run, steady, marks, gun
rock paper scissors: game, hands, lizard, spock, best of three, fist
shut up: quiet, silence, rude, mouth, stop talking, noise
simon says: game, copy, touch, kids, command, cowell
sweet dreams: sleep, night, eurythmics, bed, sugar, tight
the end: finish, movie, story, over, credits, final
trick or treat: halloween, candy, costume, kids, october, door
truth or dare: game, party, bottle, secret, teenagers, kiss
would you rather: game, choose, two, prefer, question, option`,
  'Body and Mind': `
nose: smell, face, pinocchio, sneeze, breathe, picking
mouth: eat, teeth, lips, speak, tongue, face
ear: hear, listen, van gogh, wax, head, two
eye: see, blue, patch, blink, look, two
eyebrow: face, hair, frida, pluck, raise, forehead
eyelash: mascara, wish, blink, curl, fake, hair
tongue: lick, taste, mouth, gene simmons, twister, cheek
tooth: fairy, dentist, white, mouth, wisdom, brush
wisdom teeth: remove, dentist, pain, mouth, back, surgery
lips: kiss, mouth, red, botox, chapped, read
cheek: face, blush, kiss, chubby, slap, squirrel
chin: face, double, beard, below, jay leno, up
forehead: face, rihanna, wrinkles, fringe, big, kiss
neck: giraffe, scarf, head, vampire, tie, throat
throat: swallow, sore, neck, cough, singing, deep
shoulder: shrug, arm, cold, parrot, bag, pads
elbow: arm, bend, funny bone, middle, macaroni, tennis
arm: hand, tattoo, muscle, elbow, wrestling, leg
wrist: watch, hand, bracelet, twist, slap, carpal
hand: fingers, glove, wave, clap, five, high
finger: ring, point, hand, nail, ten, middle
thumb: up, finger, hitchhike, suck, drive, wrestle
fist: punch, hand, bump, fight, closed, black power
palm: hand, tree, read, face, sweaty, itchy
fingernail: bite, polish, cut, scratch, chalkboard, long
chest: breast, heart, treasure, hair, drawers, body
back: spine, front, behind, scratch, pain, future
spine: back, bones, book, straight, posture, column
belly: stomach, fat, button, santa, dance, beer
belly button: innie, outie, lint, piercing, stomach, umbilical
waist: belt, hips, middle, trousers, hula, slim
hip: shakira, bone, hop, replacement, waist, lie
leg: walk, foot, knee, chair, day, shave
thigh: leg, gap, chicken, top, muscle, above knee
knee: leg, bend, propose, pads, joint, scrape
ankle: foot, sprain, bracelet, leg, twist, socks
foot: toes, shoe, walk, big, sole, twelve
toe: foot, stub, nail, big, camel, ballet
heel: foot, achilles, high, shoe, back, kick
skin: burn, soft, tan, cover, moisturize, pores
hair: head, brush, cut, blonde, shampoo, long
beard: face, hipster, shave, santa, wizard, grow
goatee: beard, chin, evil twin, face, small, devil
sideburns: elvis, wolverine, hair, face, ears, seventies
ponytail: hair, tie, ariana, high, girl, swing
braid: hair, elsa, three, twist, plait, french
mohawk: punk, hair, mr t, middle, spiky, shaved
mullet: business, party, back, eighties, hair, joe dirt
afro: hair, big, seventies, jackson, curly, comb
dreadlocks: hair, bob, jamaica, rasta, long, twisted
bald: head, no hair, shiny, vin diesel, wig, old
blonde: hair, yellow, marilyn, barbie, legally, dumb
redhead: ginger, hair, ariel, freckles, ed sheeran, soul
freckles: face, spots, ginger, sun, skin, dots
dimples: cheeks, smile, cute, harry styles, face, chin
wrinkles: old, face, skin, iron, grandma, botox
pimple: teenager, face, pop, spot, acne, squeeze
scar: harry, simba, skin, cut, face, wound
bruise: black, blue, hurt, skin, bump, purple
blister: foot, shoes, bubble, burn, skin, pop
sunburn: red, beach, skin, aloe, hot, peel
rash: itchy, red, skin, cream, allergy, diaper
wart: toad, witch, skin, bump, finger, freeze
broken leg: cast, crutches, ski, hospital, plaster, sign
black eye: punch, fight, bruise, peas, purple, face
headache: pain, aspirin, forehead, migraine, noise, wine
stomach ache: pain, food, sick, belly, toilet, hurts
toothache: dentist, pain, cavity, sweets, mouth, molar
sore throat: tea, honey, cough, swallow, pain, lozenge
runny nose: tissue, cold, snot, sniff, drip, sick
flu: sick, fever, winter, shot, cold, bed
fever: hot, sick, temperature, bieber, saturday, thermometer
allergy: sneeze, peanuts, pollen, reaction, cat, epipen
asthma: inhaler, breathe, lungs, wheeze, attack, puff
diabetes: sugar, insulin, needle, blood, type, sweet
insomnia: sleep, awake, night, sheep, tired, fight club
amnesia: forget, memory, head, bump, bourne, lost
hangover: drunk, headache, vegas, alcohol, morning, water
drunk: alcohol, beer, stumble, party, text, driving
dizzy: spin, head, faint, balance, rides, room
seasick: boat, vomit, waves, green, cruise, nausea
jet lag: plane, tired, time zone, travel, sleep, flight
stress: work, pressure, anxious, ball, exam, relax
anxiety: worry, nervous, panic, stress, fear, breathe
panic: attack, disco, calm, fear, scared, button
phobia: fear, spiders, heights, scared, clowns, irrational
claustrophobia: small, spaces, fear, elevator, tight, trapped
arachnophobia: spiders, fear, legs, web, scared, eight
fear of heights: scared, tall, cliff, ladder, dizzy, down
happy: sad, smile, pharrell, joy, birthday, feet
sad: cry, happy, tears, unhappy, blue, inside out
angry: mad, birds, shout, red, hulk, furious
jealous: envy, green, girlfriend, nick jonas, want, ex
embarrassed: red, blush, shy, trousers, awkward, face
scared: fear, afraid, horror, ghost, dark, scream
excited: happy, jump, christmas, can't wait, thrilled
nervous: butterflies, sweat, exam, shaky, worried, anxious
bored: nothing, tired, dull, class, yawn, rick
tired: sleep, yawn, exhausted, bed, wheels, coffee
hungry: food, eat, stomach, hippo, starving, hungarian
thirsty: water, drink, dry, desert, quench, throat
lonely: alone, akon, nobody, sad, single, solo
confused: lost, puzzled, math lady, huh, head, scratch
surprised: shock, party, wow, eyebrows, unexpected, pikachu
proud: peacock, parents, mary, lion, achievement, pride
grumpy: cat, dwarf, angry, old man, mood, morning
shy: quiet, blush, timid, strangers, introvert, dwarf
lazy: sofa, sloth, work, bruno mars, sleep, sunday
brave: courage, scared, scotland, merida, lion, hero
smart: clever, intelligent, phone, brain, genius, car
stupid: dumb, idiot, forrest, cupid, silly, intelligent
crazy: insane, britney, gnarls, mad, mental, beyonce
funny: joke, laugh, comedian, bone, hilarious, clown
ugly: beautiful, duckling, betty, face, sweater, coyote
beautiful: pretty, ugly, beast, james blunt, gorgeous, looks
rich: money, poor, billionaire, yacht, gold, mansion
poor: money, rich, homeless, broke, robin hood, begging
famous: celebrity, paparazzi, fans, star, autograph, hollywood
old: young, age, grandpa, wrinkles, ancient, town road
young: old, forever, child, youth, age, wild
tall: short, giraffe, height, basketball, high, venti
strong: weak, muscles, kelly, lift, hulk, coffee
fat: thin, belly, big, obese, bastard, greek wedding
thin: fat, slim, lizzy, skinny, narrow, crust
left handed: right, write, flanders, minority, scissors, ink
colorblind: red, green, see, glasses, test, dots
pregnant: baby, belly, nine months, birth, craving, test
twins: identical, two, same, olsen, siblings, birth
triplets: three, babies, siblings, identical, birth, same
birthmark: skin, born, spot, permanent, gorbachev, brown
fingerprint: police, unique, crime, unlock, thumb, ink
heartbeat: pulse, love, thump, chest, fast, monitor
memory: remember, brain, cats, elephant, forget, card
common sense: obvious, not everyone, smart, basic, logic, brain
sixth sense: dead people, bruce willis, five, feeling, movie, ghosts
sense of humor: funny, laugh, jokes, comedy, dry, personality
bad breath: garlic, mint, smell, morning, onion, mouth
good posture: back, straight, sit, stand, shoulders, slouch
six pack: abs, beer, muscles, stomach, gym, cans
double chin: face, fat, selfie, two, neck, angle
dark circles: eyes, tired, panda, sleep, concealer, bags
goosebumps: cold, scary, r l stine, skin, chills, hair
adrenaline: rush, epi, rollercoaster, excited, scared, pump
puberty: teenager, voice, hormones, hair, body, awkward
growing pains: legs, children, teenager, tall, ache, night
imagination: spongebob, creative, mind, pretend, rainbow, kids
dream: sleep, night, martin luther, catcher, wish, big`,
};

export const parse = (text) => text.trim().split('\n').map((line) => {
  const [word, bans] = line.split(':');
  return [word.trim(), ...bans.split(',').map((b) => b.trim())];
});

export const DECKS = Object.fromEntries(Object.entries(TEXT).map(([name, text]) => [name, parse(text)]));
