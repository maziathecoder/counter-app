
window.onload = function() {
  let itemInput = document.getElementById("itemInput");
  let addBtn = document.getElementById("addBtn");
  let shoppingList = document.getElementById("shoppingList");

  addBtn.onclick = function() {
    let item = itemInput.value;
    if(item !== "") {
      let li = document.createElement("li");
      li.textContent = item;
      shoppingList.appendChild(li);
      itemInput.value = "";
    }
  }

  let number = 0;
  let numberDisplay = document.getElementById("numberDisplay");
  let increaseBtn = document.getElementById("increaseBtn");
  let decreaseBtn = document.getElementById("decreaseBtn");
  let resetBtn = document.getElementById("resetBtn");

  increaseBtn.onclick = function() {
    number = number + 1;
    numberDisplay.textContent = number;
  }

  decreaseBtn.onclick = function() {
    number = number - 1;
    numberDisplay.textContent = number;
  }

  resetBtn.onclick = function() {
    number = 0;
    numberDisplay.textContent = number;
  }
}
