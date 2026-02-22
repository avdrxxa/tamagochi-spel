let adoptBtn= document.querySelector('.adopt')
let choosePet= document.querySelector('.choosePet')
let pickName= document.querySelector('.pickName')
let rund= document.querySelector('.rund')
let sidebar=document.querySelector('.sidebar')
let main= document.querySelector('div#main')
console.log(adoptBtn);


let pets= {
    giraffe:{
        default:'images/girafee-default.png',
        eating:'images/girafee-eating.png',
        hungry:'images/girafee-hungry.png',
        petting:'images/girafee-petting.png',
        sleeping:'images/girafee-sleeping.png',
        tired:'images/girafee-tired.png',
        running:'images/girafee-running.png'
    },
    fox:{
        default:'images/fox-default.png',
        eating:'images/fox-eating.png',
        hungry:'images/fox-hungry.png',
        petting:'images/fox-petting.png',
        sleeping:'images/fox-sleeping.png',
        tired:'images/fox-tired.png',
        running:'images/fox-running.png'
    },
    lynx:{
        default:'images/lynx-default.png',
        eating:'images/lynx-eating.png',
        hungry:'images/lynx-hungry.png',
        petting:'images/lynx-petting.png',
        sleeping:'images/lynx-sleeping.png',
        tired:'images/lynx-tired.png',
        running:'images/lynx-running.png'
    },
    raccoon:{
        default:'images/racoon-default.png',
        eating:'images/racoon-eating.png',
        hungry:'images/racoon-hungry.png',
        petting:'images/racoon-petting.png',
        sleeping:'images/racoon-sleeping.png',
        tired:'images/racoon-tired.png',
        running:'images/racoon-running.png'
    }
}

let currentPet= 0

class Pet{
    constructor(petType, petName, energy, fullness, happiness){
        this.pet = petType
        this.name= petName
        this.energy=energy
        this.fullness=fullness
        this.happiness= happiness
        this.state= 'default'
        this.seconds=0
    }
    startTimer() {
        this.timer = setInterval(() => {
            this.seconds++
            this.timerEl.innerText = this.seconds + ' sec'
        }, 1000)
    }
    showPet(){
        let div= document.createElement('div')
        div.classList.add('rund')
        this.parentDiv=div
        this.timerEl = document.createElement('h3')
        this.timerEl.innerText = this.seconds + " sec"
        div.append(this.timerEl)
        this.img= document.createElement('img')
        this.img.src=pets[this.pet][this.state]
        div.append(this.img)
        let namn= document.createElement('h3')
        namn.innerHTML= this.name
        div.append(namn)
        let text= document.createElement('div')
        text.classList.add('tabell')
        text.innerHTML=`<progress class='energy' max="100" value="50"></progress>
        <br>
        Energy
        <br>
        <br>
        <progress class='fullness' max="100" value="50"></progress>
        <br>
        Fullness
        <br>
        <br>
        <progress class='happiness' max="100" value="50"></progress>
        <br>
        Happiness`
        div.append(text)
        this.energyBar = text.querySelector('.energy')
        this.fullnessBar = text.querySelector('.fullness')
        this.happinessBar = text.querySelector('.happiness')
        let knappar=document.createElement('div')
        knappar.classList.add('knappar')
        let knappNap=document.createElement('button')
        knappNap.innerText='Nap'
        knappNap.classList.add('nap')
        knappNap.addEventListener('click',()=> {
            this.energy+=40
            this.happiness-=10
            this.fullness-=10
            this.updateraBars()
            this.showSleeping()
            setTimeout(() => {
                this.showDefault()
            }, 5000)
        })
        knappar.append(knappNap)
        let knappEat=document.createElement('button')
        knappEat.innerText='Eat'
        knappEat.classList.add('eat')
        knappEat.addEventListener('click',()=>  {
            this.energy-=15
            this.happiness+=5
            this.fullness+=30
            this.updateraBars()
            this.showEating()
            setTimeout(() => {
                this.showDefault()
            }, 3000)
        })
        knappar.append(knappEat)
        let knappPet=document.createElement('button')
        knappPet.innerText='Pet'
        knappPet.classList.add('pet')
        knappPet.addEventListener('click',()=>  {
            this.energy-=10
            this.happiness+=30
            this.fullness-=10
            this.updateraBars()
            this.showPetting()
            setTimeout(() => {
                this.showDefault()
            }, 3000)
        })
        knappar.append(knappPet)
        div.append(knappar)
        this.decayTimer= setInterval(() => {
            this.energy = Math.max(0, this.energy - 10)
            this.fullness = Math.max(0, this.fullness - 10)
            this.happiness = Math.max(0, this.happiness - 10)
            this.updateraBars()
            if (this.energy <= 0 || this.fullness <= 0 || this.happiness <= 0) {
                this.showRunning()
            }
            if (this.energy < 45) this.showTired()
            if (this.fullness < 45) this.showHungry()
        }, 10000)
        main.append(div)
        this.startTimer()
    }
    updateraBars() {
    this.energyBar.value = this.energy
    this.fullnessBar.value = this.fullness
    this.happinessBar.value = this.happiness
    }
    showDefault(){
        this.state='default'
        this.img.src=pets[this.pet][this.state]
    }
    showTired(){
        this.state='tired'
        this.img.src=pets[this.pet][this.state]
        sidebar.innerHTML+= `<p>${this.name} is really tired and wants to take a nap.</p>` 
    }
    showSleeping(){
        this.state='sleeping'
        this.img.src=pets[this.pet][this.state]
        sidebar.innerHTML+= `<p>You put ${this.name} to sleep.</p>` 
    }
    showHungry(){
        this.state='hungry'
        this.img.src=pets[this.pet][this.state]
        sidebar.innerHTML+= `<p>${this.name} is hungry and wants you to fed them.</p>` 
    }
    showEating(){
        this.state='eating'
        this.img.src=pets[this.pet][this.state]
        sidebar.innerHTML+= `<p>You fed ${this.name}.</p>` 
    }
    showPetting(){
        this.state='petting'
        this.img.src=pets[this.pet][this.state]
        sidebar.innerHTML+= `<p>You played with ${this.name}.</p>` 
    }
    showRunning(){
        this.state='running'
        this.img.src=pets[this.pet][this.state]
        clearInterval(this.decayTimer)
        clearInterval(this.timer)
        setTimeout(()=>{
            this.parentDiv.remove()
        },3000)
        sidebar.innerHTML+= `<p>${this.name} ran away beacuse you abandoned them!</p>` 
    }
}


async function getRandomName() {
    try{
        let res = await fetch("https://randomuser.me/api/0.8/")
        if(!res.ok){
            throw new Error('Couldnt find the name from api')
        }
        let data = await res.json()
        let petnamn= data.results[0].user.name.first
        return petnamn
    }catch(error){
        console.log('Error: ',error)
        return 'Nameless pet'
}}

adoptBtn.addEventListener('click', async ()=> {
    let petType = choosePet.value;
    let petName = pickName.value;
    if (!petType) {
    alert("Choose a pet");
    return;
    }
    if (!petName) {
    petName = await getRandomName();
    }
    let newPet = new Pet(petType, petName, 50, 50, 50);
    currentPet++
    sidebar.innerHTML+= `<p>You have adopted a new pet and you called it ${petName}.</p>` 
    newPet.showPet();
    if (currentPet>4){
        alert('You can own 4 pets at one time, dont get too greedy!')
        document.querySelector('.rund:last-of-type').remove()
        document.querySelector('div.rund:first-of-type').remove()
    }
})

function openNav() {
    sidebar.style.width = "300px";
    main.style.marginLeft = "300px";
}
function closeNav() {
    sidebar.style.width = "0";
    main.style.marginLeft = "0";
}