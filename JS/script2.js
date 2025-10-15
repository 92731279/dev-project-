/*Ces lignes de code JavaScript sélectionnent un élément HTML avec la classe CSS "select-btn" en utilisant 
la méthode querySelector. Ils sélectionnent également tous les éléments HTML avec la classe CSS "item" en 
utilisant la méthode querySelectorAll.
.*/
const selectBtn = document.querySelector(".select-btn"),
      items = document.querySelectorAll(".item");

/*la ligne selectBtn.classList.toggle("open") ajoute ou supprime la classe CSS "open" de l'élément 
"selectBtn". Si l'élément a déjà la classe "open", elle est supprimée. Si l'élément ne l'a pas, elle est 
ajoutée. Cela permet de basculer l'état visuel d'un élément lorsqu'il est cliqué, par exemple pour ouvrir
 ou fermer un menu déroulant*/
    selectBtn.classList.toggle("open");


 /*Ces lignes de code JavaScript ajoutent un écouteur d'événements "click" à chaque élément avec la classe CSS "item".
  Lorsqu'un élément est cliqué, la fonction de rappel est appelée.

Dans la fonction de rappel, la ligne item.classList.toggle("checked") ajoute ou supprime la classe CSS "checked" de 
l'élément "item". Cela permet de changer l'apparence visuelle de l'élément sélectionné.

Ensuite, la fonction de rappel sélectionne tous les éléments HTML avec la classe CSS "checked" en utilisant la méthode
 querySelectorAll. Si un ou plusieurs éléments avec la classe "checked" existent, le texte du bouton avec la classe 
 CSS "btn-text" est remplacé par ${checked.length} Selected, où checked.length est le nombre d'éléments avec la 
 classe CSS "checked". Sinon, le texte du bouton est simplement réinitialisé à "Select Language".
*/ 
  
items.forEach(item => {
    item.addEventListener("click", () => {
        item.classList.toggle("checked");

        let checked = document.querySelectorAll(".checked"),
            btnText = document.querySelector(".btn-text");

            if(checked && checked.length > 0){
                btnText.innerText = `${checked.length} Selected`;
            }else{
                btnText.innerText = "Select Language";
            }
    });
})
