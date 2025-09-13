import './style.css'
import data from './data.json'

const lightDarkBtn = document.querySelector('.toggle-button')
const body = document.querySelector('body');
const header = document.querySelector('.primary-header');
const extensionList = document.querySelector('.extension-list');
const btnAll = document.querySelector('.button-all');
const btnActive = document.querySelector('.button-active');
const btnInactive = document.querySelector('.button-inactive');


// console.log(cardBtn)
btnAll.addEventListener('click', () => setActiveInactive("all"));
btnActive.addEventListener('click', () => setActiveInactive("active"));
btnInactive.addEventListener('click', () => setActiveInactive("inactive"));

lightDarkBtn.addEventListener('click', () => {
  body.toggleAttribute("data-light");
  lightDarkBtn.toggleAttribute("data-light");
  header.toggleAttribute("data-light");
})

localStorage.setItem("data", JSON.stringify(data));

function getItems() {
  return JSON.parse(localStorage.getItem("data"))
}


function modifyElement(element) {
  element.isActive = !element.isActive
  return element;
}


function handleClick(item, e, remove) {
  let updatedData;
  if (remove === "remove") {
    updatedData = JSON.parse(localStorage.getItem("data")).filter(ele => !(ele.name.split(" ")[0] === item))
  } else {
    updatedData = JSON.parse(localStorage.getItem("data")).map(ele => ele.name.split(" ")[0] === item ? modifyElement(ele) : ele);
    console.log(updatedData)
  }
  localStorage.setItem("data", JSON.stringify(updatedData));
  setExtensions();
}

function setActiveInactive(status) {
  if (status === "active") {
    setExtensions(true, false);
  } else if (status === "inactive") {
    setExtensions(false, true);
  } else {
    setExtensions(false, false);
  }
}


function setExtensions(active, inactive) {
  // console.log(result);
  let result = getItems();
  if (active) {
    result = result.filter(item => item.isActive);
  }
  if (inactive) {
    result = result.filter(item => !item.isActive);
  }
  const listItems = result.map(item => `<li role="list" class="card">
  <div>
    <img src=${item.logo} alt=${item.name}/>
    <div>
      <h2 class="text-secondary-heading">${item.name}</h2>
      <p>${item.description}</p>
    </div>
  </div>
  <div>
  
  <button class="card-remove" data-name=${item.name}>Remove</button>
  <div class="toggle-wrapper">
      <input  type="checkbox" id=${item.name} class="toggle-input" ${item.isActive? "checked": ""}/>
      <label for=${item.name} class="toggle-label"></label>
  </div>

  </div>
  </li>`).join(" ");

  extensionList.innerHTML = listItems;

  Array.from(document.querySelectorAll('.toggle-input')).forEach(btn => btn.addEventListener("click", (e) => handleClick(e.target.id, e)))
  Array.from(document.querySelectorAll('.card-remove')).forEach(btn => btn.addEventListener('click', (e) => handleClick(e.target.dataset.name, e, "remove")))

}

setExtensions();
{/* <button class="card-button" data-name=${item.name}>${item.isActive}</button> */ }


