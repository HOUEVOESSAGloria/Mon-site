let enfants =[];
   document.getElementById("Enregistrer")
document.getElementById("En").addEventListener("click", function(){
    event.preventDefault()
    document.getElementById("gs").innerHTML='<input type="text" id="nom" placeholder="Nom"><br>'+
        '<input type="text" id="prenom" placeholder="Prénom"><br>'+
        '<input type="text" id="sexe" placeholder="Sexe"><br>'+
        '<input type="text" id="age" placeholder="Age"><br>'+
        '<input type="text" id="nationalité" placeholder="Nationalité"><br>'+
        '<input type="text" id="née" placeholder="Née"><br>'+
        '<input type="text" id="lieux" placeholder="Lieux">'+
        '<br><button id="ok" type="submit">Ajouter</button><br> '+
        '<br><button id="An">Annuler</button>'
        afficherEnfants();
document.getElementById("formEnfants")
document.getElementById("An").addEventListener("click", function() {
     document.getElementById("gs").innerHTML=""
})
document.getElementById("ok")
document.getElementById("ok").addEventListener("click", function() {
    event.preventDefault();

    let nom = document.getElementById("nom").value;
    let prenom = document.getElementById("prenom").value;
    let sexe = document.getElementById("sexe").value;
    let age = document.getElementById("age").value;
    let nationalité = document.getElementById("nationalité").value;
    let née = document.getElementById("née").value;
    let lieux = document.getElementById("lieux").value;

    if (nom === "" || prenom === "" || sexe === "" || age === "" || nationalité === "" || née === "" || lieux === "") {
     alert("Veuillez remplir tous les champs. ");
        return;
    }

    let nouveauEnfant = {
        nom: nom,
        prenom: prenom,
        sexe: sexe,
        age: age,
        nationalité: nationalité,
        née: née,
        lieux: lieux
        
    };
enfants.push(nouveauEnfant);
    afficherEnfants();
   document.getElementById("nom").value=""
    document.getElementById("prenom").value=""
     document.getElementById("sexe").value=""
     document.getElementById("age").value=""
     document.getElementById("nationalité").value=""
     document.getElementById("née").value=""
      document.getElementById("lieux").value=""
    document.getElementById("formEnfant").reset();
});
})
function afficherEnfants() {
    let liste = document.getElementById("listeEnfants");
    liste.innerHTML = ""

    enfants.forEach(function (enfant, index) {
        liste.innerHTML += `
        <tr class="enfant">
        <td>${index+1}</td>
         <td> ${enfant.nom}</td>
        <td> ${enfant.prenom}</td>
         <td> ${enfant.sexe}</td>
         <td> ${enfant.age}</td>
        <td> ${enfant.nationalité}</td>
        <td> ${enfant.née}</td>
        <td> ${enfant.lieux}</td>
        <td>
        <button id="Mo" onclick="modifierEnfant(${index})">Modifier</button><br>
         <button id="Su" onclick="supprimerEnfant(${index})">Supprimer</button><br>
        </td>
        </tr>
        `;
    })
}

function modifierEnfant(index) {
    let nouveauNom = prompt("Entrez le nouveau nom : ");
    if (nouveauNom !== null && nouveauNom.trim() !== ""); {
     enfants[index].nom = nouveauNom;
     afficherEnfants();   
    }
}function supprimerEnfant(index) {
    let confirmation = confirm("Voulez-vous supprimer cet enfant ?");
    if (confirmation) {
        enfants.splice(index, 1);
    afficherEnfants();  
    }
    
  
}

