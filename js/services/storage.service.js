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
  productReviews: [],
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
