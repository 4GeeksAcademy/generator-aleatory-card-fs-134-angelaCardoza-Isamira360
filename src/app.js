import "bootstrap";
import "./style.css";

import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";


function generateCard() {
 //valores de las cartas
  const suitSymbols = ["♠", "♣", "♥", "♦"];
  const suitClasses = ["spade", "club", "heart", "diamond"];
  const values = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"]

//funcion para escoger los valores y palos de forma aleatorias
  const randomSuitIndex = Math.floor(Math.random() * suitSymbols.length);
  const randomValueIndex = Math.floor(Math.random() * values.length);

  const symbol = suitSymbols[randomSuitIndex];
  const suitClass = suitClasses[randomSuitIndex];
  const value = values[randomValueIndex];

  //elementos del dom
  const card = document.getElementById("card");
  const topSuit = document.querySelector(".top-suit");
  const bottomSuit = document.querySelector(".bottom-suit");
  const number = document.querySelector(".number");


  topSuit.innerHTML = symbol;
  bottomSuit.innerHTML = symbol;
  number.innerHTML = value;

  
  card.classList.remove("spade", "club", "heart", "diamond");

  
  card.classList.add(suitClass);
}

window.onload = generateCard;