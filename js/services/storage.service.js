const isValidJSON = (jsonString) => {
  try {
    JSON.parse(jsonString);
    return true;
  } catch (error) {
    return false;
  }
};

const syncObject = (original, target) => {
  Object.keys(original).forEach((key) => {
    if (!(key in target)) {
      delete original[key];
    }
  });

  Object.keys(target).forEach((key) => {
    if (!(key in original)) {
      original[key] = target[key];
    }
  });

  return original;
};

const haveSameKeys = (a, b) => {
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);

  return keysA.length === keysB.length && keysA.every((key) => key in b);
};

const updateDataBase = (newDataBase) => {
  localStorage.database = JSON.stringify(newDataBase);
};

const databaseObject = {
  users: [],
  sessions: [],
  carts: [],
  orders: [],
  addedReviews: [],
  promoCodes: [],
  stockChanges: [],
  userPreferences: [],
};

if (!localStorage.database || !isValidJSON(localStorage.database)) {
  updateDataBase(databaseObject);
  console.log("database created");
} else if (!haveSameKeys(JSON.parse(localStorage.database), databaseObject)) {
  updateDataBase(
    JSON.stringify(
      syncObject(JSON.parse(localStorage.database), databaseObject),
    ),
  );
  console.log("database updated");
}

const database = {
  get database() {
    return JSON.parse(localStorage.database);
  },
  get users() {
    return this.database.users;
  },
  get sessions() {
    return this.database.sessions;
  },
  get carts() {
    return this.database.carts;
  },
  get orders() {
    return this.database.orders;
  },
  get addedReviews() {
    return this.database.addedReviews;
  },
  get promoCodes() {
    return this.database.promoCodes;
  },
  get stockChanges() {
    return this.database.stockChanges;
  },
  get userPreferences() {
    return this.database.userPreferences;
  },
  addUser: function (user) {
    let newdatabase = this.database;
    newdatabase.users.push(user);
    localStorage.database = JSON.stringify(newdatabase);
  },
  addSession: function (session) {
    let newdatabase = this.database;
    newdatabase.sessions.push(session);
    localStorage.database = JSON.stringify(newdatabase);
  },
  addCart: function (cart) {
    let newdatabase = this.database;
    newdatabase.carts.push(cart);
    localStorage.database = JSON.stringify(newdatabase);
  },
  addOrder: function (order) {
    let newdatabase = this.database;
    newdatabase.orders.push(order);
    localStorage.database = JSON.stringify(newdatabase);
  },
  addPromoCode: function (promoCode) {
    let newdatabase = this.database;
    newdatabase.promoCodes.push(promoCode);
    localStorage.database = JSON.stringify(newdatabase);
  },
  addStockChange: function (stockChange) {
    let newdatabase = this.database;
    newdatabase.stockChanges.push(stockChange);
    localStorage.database = JSON.stringify(newdatabase);
  },
  addUserPreferences: function (userPreferences) {
    let newdatabase = this.database;
    newdatabase.userPreferences.push(userPreferences);
    localStorage.database = JSON.stringify(newdatabase);
  },
};

export default database;
