const MAX_QUALITY = 50;
const MIN_QUALITY = 0;
const AGED_BRIE = 'Aged Brie';
const BACKSTAGE = 'Backstage passes to a TAFKAL80ETC concert';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';

class Item {
  constructor(name, sellIn, quality){
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

class Shop {
  constructor(items = []){
    this.items = items;
  }

  // Update all items in the shop and return the items array
  updateQuality() {
    for (const item of this.items) {
      this.updateItem(item);
    }

    return this.items;
  }

  // Update a single item using small, focused helpers
  updateItem(item) {
    // Sulfuras never changes
    if (item.name === SULFURAS) return;

    // Regular update before the day passes
    if (item.name === AGED_BRIE) {
      this.increaseQuality(item, 1);
    } else if (item.name === BACKSTAGE) {
      this.updateBackstageQuality(item);
    } else {
      this.decreaseQuality(item, 1);
    }

    // Decrease sellIn for everything except Sulfuras (handled above)
    item.sellIn -= 1;

    // Post-expiration rules (sellIn < 0)
    if (item.sellIn < 0) {
      if (item.name === AGED_BRIE) {
        // Brie increases faster after expiration
        this.increaseQuality(item, 1);
      } else if (item.name === BACKSTAGE) {
        // After the concert quality drops to 0
        item.quality = 0;
      } else {
        // Normal items degrade twice as fast after expiration
        this.decreaseQuality(item, 1);
      }
    }

    // Ensure quality bounds
    item.quality = Math.max(MIN_QUALITY, Math.min(MAX_QUALITY, item.quality));
  }

  increaseQuality(item, amount) {
    item.quality = Math.min(MAX_QUALITY, item.quality + amount);
  }

  decreaseQuality(item, amount) {
    item.quality = Math.max(MIN_QUALITY, item.quality - amount);
  }

  updateBackstageQuality(item) {
    // Always increases by 1
    this.increaseQuality(item, 1);
    // If 10 days or less left, increases by an extra 1
    if (item.sellIn < 11) {
      this.increaseQuality(item, 1);
    }
    // If 5 days or less left, increases by another extra 1
    if (item.sellIn < 6) {
      this.increaseQuality(item, 1);
    }
  }
}

module.exports = {
  Item,
  Shop
}
