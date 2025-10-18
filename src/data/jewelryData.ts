import { Jewelry } from '../models/jewelry';

// jewelry list for crud demostration (connection to a real database can be added later pref. mongodb)

export let jewelryList: Jewelry[] = [
  new Jewelry(
    1,
    "Moonstone Necklace",
    "Elegant moonstone necklace for everyday wear.",
    "Silver",
    45,
    true
  ),
  new Jewelry(
    2,
    "Rose Quartz Ring",
    "Delicate rose quartz ring with gold band.",
    "Gold",
    60,
    true
  ),
  new Jewelry(
    3,
    "Amethyst Earrings",
    "Beautiful amethyst earrings in rose gold.",
    "Rose Gold",
    75,
    false
  ),
  new Jewelry(
    4,
    "Turquoise Bracelet",
    "Handcrafted silver bracelet with turquoise stones.",
    "Silver",
    50,
    true
  ),
  new Jewelry(
    5,
    "Citrine Pendant",
    "Golden pendant featuring a vibrant citrine gem.",
    "Gold",
    85,
    false
  ),
  new Jewelry(
    6,
    "Garnet Anklet",
    "Rose gold anklet adorned with tiny garnets.",
    "Rose Gold",
    40,
    true
  ),
  new Jewelry(
    7,
    "Crush On You Ring",
    "Statement ring with ruby and garnet stones.",
    "Ruby & Garnet",
    105,
    true
  ),
  new Jewelry(
    8,
    "Harlow Ring",
    "Unique Harlow ring with obsidian and sapphire.",
    "Raw Black Obsidian & White Sapphire",
    126,
    true
  ),
  new Jewelry(
    9,
    "Crush On You Ring",
    "Romantic rose quartz and garnet ring.",
    "Rose Quartz & Garnet",
    105,
    true
  ),
  new Jewelry(
    10,
    "Rose Quartz Ring & Stardust Band",
    "Elegant layered ring with rose quartz and stardust band.",
    "Raw Rose Quartz & White Sapphire",
    220.65,
    true
  ),
  new Jewelry(
    11,
    "Wild Child Necklace",
    "Bold necklace with moonstone and white topaz.",
    "Moonstone & White Topaz",
    178.75,
    true
  ),
  new Jewelry(
    12,
    "Moonstone Bracelet Stack",
    "Stackable moonstone bracelets for a layered look.",
    "Raw Moonstone",
    61.95,
    true
  ),
];
