//1
/**
 * Класс Item представляет предмет в инвентаре.
 * Содержит основные свойства предмета: название, вес и редкость.
 * 
 * @class
 * @param {string} name - название предмета
 * @param {number} weight - вес предмета
 * @param {string} rarity - редкость предмета (common, uncommon, rare, legendary)
 * 
 * @method getInfo - возвращает строку с информацией о предмете
 * @method setWeight - изменяет вес предмета
 */

class Item {
  constructor(name, weight, rarity) { //вызов при new item
    this.name = name; //ссылка на текущий объект
    this.weight = weight;
    this.rarity = rarity;
  }

  getInfo() {
    return `Item: ${this.name}, Weight: ${this.weight}, Rarity: ${this.rarity}`;
  }

  setWeight(newWeight) {
    this.weight = newWeight;
  }
}

//2
/**
 * Класс Weapon представляет оружие в инвентаре и наследуется от Item.
 * Добавляет дополнительные характеристики оружия: урон и прочность.
 * 
 * @class
 * @extends Item
 * 
 * @param {string} name - название оружия
 * @param {number} weight - вес оружия
 * @param {string} rarity - редкость оружия (common, uncommon, rare, legendary)
 * @param {number} damage - урон оружия
 * @param {number} durability - прочность оружия (0–100)
 * 
 * @method use - уменьшает прочность на 10, если она больше 0
 * @method repair - восстанавливает прочность до 100
 */

class Weapon extends Item {
  constructor(name, weight, rarity, damage, durability) {
    Item.call(this, name, weight, rarity); // вызов конструктора Item для инициализации текущих полей

    this.damage = damage;
    this.durability = durability;
  }

  use() {
    if (this.durability > 0) {
      this.durability -= 10;
    }
  }

  repair() {
    this.durability = 100;
  }
}

//3
/**
 * Тестирование классов Item и Weapon.
 * Создаются объекты предметов и оружия, после чего проверяется работа их методов.
 * 
 * Используются:
 * - Item: создание предметов, получение информации и изменение веса
 * - Weapon: создание оружия, использование (use), ремонт (repair)
 * 
 * Проверяется:
 * - корректность работы методов getInfo() и setWeight()
 * - уменьшение durability при использовании оружия
 * - восстановление durability методом repair()
 */

const potion = new Item("Health Potion", 0.5, "common");
const shield = new Item("Iron Shield", 5.0, "uncommon");

console.log(potion.getInfo());
potion.setWeight(0.7);
console.log(potion.getInfo());
console.log(shield.getInfo());

const sword = new Weapon("Steel Sword", 3.5, "rare", 25, 100);
const axe = new Weapon("Battle Axe", 6.0, "rare", 35, 80);

console.log(sword.getInfo());
sword.use();
console.log(sword.durability); // 90
sword.use();
console.log(sword.durability); // 80
sword.repair();
console.log(sword.durability); // 100
console.log(axe.getInfo());
axe.use();
console.log(axe.durability); // 70

//4
/**
 * Реализация системы инвентаря с использованием функций-конструкторов и прототипного наследования.
 * 
 * Функция-конструктор Item представляет базовый предмет инвентаря.
 * Содержит свойства: name (название), weight (вес), rarity (редкость).
 * Методы getInfo и setWeight добавляются в прототип, чтобы не копировались в каждый объект.
 * 
 * Функция-конструктор Weapon наследуется от Item через Object.create(Item.prototype).
 * Добавляет дополнительные свойства: damage (урон) и durability (прочность).
 * Также содержит методы use (уменьшает прочность) и repair (восстанавливает прочность до 100).
 * 
 * В коде используется optional chaining (?.) для безопасного доступа к методам и свойствам объектов,
 * предотвращая ошибки при обращении к null или undefined.
 */

function Item(name, weight, rarity) {
  this.name = name;
  this.weight = weight;
  this.rarity = rarity;
}

Item.prototype.getInfo = function () { //добавляем метод в прототип(обьект), чтобы он не копировался в каждый экземпляр
  return `Item: ${this.name}, Weight: ${this.weight}, Rarity: ${this.rarity}`;
};

Item.prototype.setWeight = function (newWeight) {
  this.weight = newWeight;
};

function Weapon(name, weight, rarity, damage, durability) {
  this.name = name;
  this.weight = weight;
  this.rarity = rarity;

  this.damage = damage;
  this.durability = durability;
}
Weapon.prototype = Object.create(Item.prototype); //новый обьект __proto__ = Item.prototype, призваивается weapon.prototype, чтобы он наследовал методы Item
Weapon.prototype.constructor = Weapon; //переписываем конструктор, чтоб он был перезаписан при наследовании

Weapon.prototype.use = function () {
  if (this.durability > 0) {
    this.durability -= 10;
  }
};

Weapon.prototype.repair = function () {
  this.durability = 100;
};

console.log(potion?.getInfo());//безопасный вызов метода
potion?.setWeight(0.7);
console.log(potion?.getInfo());
console.log(shield?.getInfo());

console.log(sword?.getInfo());
sword?.use();
console.log(sword?.durability);
sword?.use();
console.log(sword?.durability);
sword?.repair();
console.log(sword?.durability);
console.log(axe?.getInfo());
axe?.use();
console.log(axe?.durability);

const unknown = null;
console.log(unknown?.getInfo()); // undefined, без ошибки