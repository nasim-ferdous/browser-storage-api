const handleLocalStorage = () => {
  const name = document.getElementById("name").value;
  const id = document.getElementById("id").value;

  const data = { name, id };
  localStorage.setItem(id, JSON.stringify(data));

  document.getElementById("name").value = "";
  document.getElementById("id").value = "";
};

const handleClear = () => {
  localStorage.clear();
};
