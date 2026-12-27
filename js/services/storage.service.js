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

const getDataBase = () => {
  return JSON.parse(localStorage.database);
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

if (!isValidJSON(localStorage.database) || !localStorage.database) {
  updateDataBase(databaseObject);
  console.log("database created");
} else if (!haveSameKeys(JSON.parse(localStorage.database), databaseObject)) {
  updateDataBase(syncObject(JSON.parse(localStorage.database), databaseObject));
  console.log("database updated");
}

const database = new Proxy(databaseObject, {
  get database() {
    return getDataBase();
  },
  get users() {
    return getDataBase().users;
  },
  get sessions() {
    return getDataBase().sessions;
  },
  get carts() {
    return getDataBase().carts;
  },
  get orders() {
    return getDataBase().orders;
  },
  get addedReviews() {
    return getDataBase().addedReviews;
  },
  get promoCodes() {
    return getDataBase().promoCodes;
  },
  get stockChanges() {
    return getDataBase().stockChanges;
  },
  get userPreferences() {
    return getDataBase().userPreferences;
  },
  addUser: function (user) {
    let newdatabase = getDataBase();
    newdatabase.users.push(user);
    localStorage.database = JSON.stringify(newdatabase);
  },
  addSession: function (session) {
    let newdatabase = getDataBase();
    newdatabase.sessions.push(session);
    localStorage.database = JSON.stringify(newdatabase);
  },
  addCart: function (cart) {
    let newdatabase = getDataBase();
    newdatabase.carts.push(cart);
    localStorage.database = JSON.stringify(newdatabase);
  },
  addOrder: function (order) {
    let newdatabase = getDataBase();
    newdatabase.orders.push(order);
    localStorage.database = JSON.stringify(newdatabase);
  },
  addPromoCode: function (promoCode) {
    let newdatabase = getDataBase();
    newdatabase.promoCodes.push(promoCode);
    localStorage.database = JSON.stringify(newdatabase);
  },
  addStockChange: function (stockChange) {
    let newdatabase = getDataBase();
    newdatabase.stockChanges.push(stockChange);
    localStorage.database = JSON.stringify(newdatabase);
  },
  addUserPreferences: function (userPreferences) {
    let newdatabase = getDataBase();
    newdatabase.userPreferences.push(userPreferences);
    localStorage.database = JSON.stringify(newdatabase);
  },
});

export default database;
