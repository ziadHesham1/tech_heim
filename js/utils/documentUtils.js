const getElementsByClassName = (doc, className) => {
  return doc.getElementsByClassName(className);
};

const getFirstElementByClassName = (doc, className) => {
  return getElementsByClassName(doc, className)[0];
};
const getElementsByTagName = (doc, tagName) => {
  return doc.getElementsByTagName(tagName);
};
const getFirstElementByTagName = (doc, tagName) => {
  return getElementsByTagName(doc, tagName)[0];
};
const getElementById = (id) => {
  return document.getElementById(id);
};

export {
  getElementsByClassName,
  getFirstElementByClassName,
  getElementsByTagName,
  getFirstElementByTagName,
  getElementById,
};
