'use strict';

function sizeCard()
{
   const allParentCard = Array.from(document.querySelectorAll('.mini-games__full-card'));
   const allContent = Array.from(document.querySelectorAll('.card-mini__container'));  
   const allImg = Array.from(document.querySelectorAll('.card-mini__cover-card'));  
   const arrSize = new Array; 
   

      console.log("Inner: ",Number(parseInt(window.screen.width * 0.762)));

    allContent.forEach(element =>{
            arrSize.push(element.scrollHeight);
     });

     allParentCard.forEach((element,index) =>{
          element.style.height = arrSize[index] + Number(parseInt(window.screen.width * 0.762)) + "px";
      //  element.style.height = (arrSize[index] * 2) + "px";
     });

    
}
export{sizeCard};