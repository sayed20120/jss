let div =document.createElement("div")
document.body.appendChild(div)
div.style.textAlign="centre"
function hi(){
    let name=document.createElement("h1")
    let age= document.createElement("h2")
    let img= document.createElement("img")
    let card=document.createElement("div")


    card.stylewidth="200px";
    img.style.width="100%"
    card.style.background="black"
    card.style.color="white"
    card.style.padding="10px"
    card.style.display="inline-block"
    card.style.marginLeft="50px"

    let name1=document.createTextNode("alex")
    img.src="img/sayed3.png"
    let agee=document.createTextNode("21")

    name.appendChild(name1)
    age.appendChild(agee)
    card.appendChild(name)
    card.appendChild(age)
    card.appendChild(img)

    div.appendChild(card)

    
}
for (let i = 0; i < 10; i++) {
    hi()

}
