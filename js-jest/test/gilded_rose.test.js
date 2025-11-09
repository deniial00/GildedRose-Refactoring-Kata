// Use the refactored implementation for tests
const {Shop, Item} = require("../src/gilded_rose_refactored");

describe("Gilded Rose", function() {
  it("preserves item name", function() {
    const gildedRose = new Shop([new Item("foo", 0, 0)]);
    const items = gildedRose.updateQuality();
    expect(items[0].name).toBe("foo");
  });

  it("does not decrease quality below 0 for normal items", function() {
    const gildedRose = new Shop([new Item("normal", 0, 0)]);
    const items = gildedRose.updateQuality();
    expect(items[0].quality).toBeGreaterThanOrEqual(0);
    expect(items[0].quality).toBe(0);
  });

  it("Aged Brie increases in quality and increases faster after sellIn < 0", function() {
    const gildedRose = new Shop([new Item("Aged Brie", 1, 0)]);
    let items = gildedRose.updateQuality();
    expect(items[0].quality).toBe(1); // day 1
    items = gildedRose.updateQuality();
    expect(items[0].quality).toBe(3); // increases by 2 after expiration
  });

  it("Backstage passes increase by 1 normally, by 2 when 10 days or less, by 3 when 5 days or less, and drop to 0 after the concert", function() {
    const b1 = new Item("Backstage passes to a TAFKAL80ETC concert", 15, 20);
    const b2 = new Item("Backstage passes to a TAFKAL80ETC concert", 10, 20);
    const b3 = new Item("Backstage passes to a TAFKAL80ETC concert", 5, 20);
    const b4 = new Item("Backstage passes to a TAFKAL80ETC concert", 0, 20);
    const gildedRose = new Shop([b1, b2, b3, b4]);
    const items = gildedRose.updateQuality();

    expect(items[0].quality).toBe(21); // +1
    expect(items[1].quality).toBe(22); // +2
    expect(items[2].quality).toBe(23); // +3
    expect(items[3].quality).toBe(0);  // after concert
  });

  it("Sulfuras never changes in quality or sellIn", function() {
    const sulf = new Item("Sulfuras, Hand of Ragnaros", 0, 80);
    const gildedRose = new Shop([sulf]);
    const items = gildedRose.updateQuality();
    expect(items[0].quality).toBe(80);
    expect(items[0].sellIn).toBe(0);
  });

  it("normal items degrade twice as fast after the sell date", function() {
    const normal = new Item("foo", 0, 4);
    const gildedRose = new Shop([normal]);
    const items = gildedRose.updateQuality();
    // quality should drop by 2 when sellIn goes below 0
    expect(items[0].quality).toBe(2);
  });

  it("Aged Brie quality never exceeds 50", function() {
    const brie = new Item("Aged Brie", 2, 49);
    const gildedRose = new Shop([brie]);
    gildedRose.updateQuality(); // day 1 -> 50
    const items = gildedRose.updateQuality(); // day 2 -> should stay at 50
    expect(items[0].quality).toBeLessThanOrEqual(50);
    expect(items[0].quality).toBe(50);
  });

  it("Backstage passes quality caps at 50", function() {
    const backstage = new Item("Backstage passes to a TAFKAL80ETC concert", 5, 49);
    const gildedRose = new Shop([backstage]);
    const items = gildedRose.updateQuality();
    // would increase by 3 but must be capped at 50
    expect(items[0].quality).toBe(50);
  });

  it("sellIn decreases for normal items but not for Sulfuras", function() {
    const normal = new Item("normal", 5, 10);
    const sulf = new Item("Sulfuras, Hand of Ragnaros", 0, 80);
    const gildedRose = new Shop([normal, sulf]);
    const items = gildedRose.updateQuality();
    expect(items[0].sellIn).toBe(4);
    expect(items[1].sellIn).toBe(0);
  });

  it("quality never goes negative after many days", function() {
    const normal = new Item("normal", 1, 1);
    const gildedRose = new Shop([normal]);
    for (let i = 0; i < 10; i++) {
      gildedRose.updateQuality();
    }
    const items = gildedRose.items;
    expect(items[0].quality).toBeGreaterThanOrEqual(0);
    expect(items[0].quality).toBe(0);
  });
});
