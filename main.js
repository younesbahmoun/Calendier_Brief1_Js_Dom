// // let myP = document.querySelector("p");

// // myP.onclick = function () {
// //   let divParent = document.getElementsByClassName("my-div")[0];
// //   console.log(divParent);
// //   let div = document.createElement("div");
// //   let text = document.createTextNode("div");
// //   div.appendChild(text);
// //   divParent.appendChild(div);
// //   // document.body.appendChild(div);
// //   console.log("younes");
// // };

// function getElementId (id) {
//   return document.getElementById(id);
// }

// function getElementId (id) {
//   return document.getElementById(id);
// }

// for (let i = 0; i < 5; i++) {

// }

// const lundi = document.getElementById("lundi");
// const mardi = document.getElementById("mardi");
// const mercreudi = document.getElementById("mercreudi");
// const jeudi = document.getElementById("jeudi");
// const vendredi = document.getElementById("vendredi");

// const container = document.querySelector(".containers");

// const input = document.getElementById("event-title");
// const button = document.getElementById("button");

// lundi.addEventListener("click", () => {
//   container.style.display = "grid";
// });

// button.addEventListener("click", function () {
//   const name = input.value;
//   const txt = document.createElement("p");
//   txt.innerHTML = `${name}`;
//   childOne.appendChild(txt);
//   container.style.display = "none";
// });
// // container.addEventListener("click", () => {
// //   container.style.display = "none";
// // });

const jours = document.querySelectorAll(".reservations div");
const container = document.querySelector(".containers");

const input = document.getElementById("event-title");
const button = document.getElementById("button");

let jourSelectionne = null;

for (let i = 0; i < jours.length; i++) {
  jours[i].addEventListener("click", () => {
    jourSelectionne = jours[i];
    container.style.display = "grid";
  });
}

button.addEventListener("click", function () {
  const name = input.value.trim();

  if (name !== "") {
    const eventDiv = document.createElement("div");
    eventDiv.textContent = name;

    eventDiv.style.backgroundColor = "red";
    eventDiv.style.color = "white";
    eventDiv.style.padding = "5px";
    // eventDiv.style.borderRadius = "5px";
    eventDiv.style.marginTop = "5px";
    eventDiv.style.fontSize = "14px";
    eventDiv.style.textAlign = "center";

    jourSelectionne.appendChild(eventDiv);
    container.style.display = "none";
    input.value = "";
  } else {
    console.log("false input");
  }
});
