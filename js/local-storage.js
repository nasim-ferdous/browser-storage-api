const addNumberToLs = () => {
  const num = Math.ceil(Math.random() * 100);
  console.log(num);
  localStorage.setItem("Number", num);
};

const setObjectToLs = () => {
  const customer = { name: "rohim", product: 5, price: 80 };
  const customerString = JSON.stringify(customer);
  localStorage.setItem("customer", customerString);
  console.log(customerString);
};

const getObjectFromLs = () => {
  const customerString = localStorage.getItem("customer");
  const customer = JSON.parse(customerString);
  console.log(customer.name);
};

const getNumberToLs = () => {
  const num = localStorage.getItem("Number");
  console.log("get number from local dtorage", num);
};
