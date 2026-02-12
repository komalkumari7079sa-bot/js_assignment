const eventForm=document.getElementById
("eventForm")
const eventTitle=document.getElementById
("eventTitle")
const eventForm=document.getElementById
("eventForm")
const eventForm=document.getElementById
("eventForm")
const even=document.getElementById
("eventForm")
const eventForm=document.getElementById
("eventForm")
const eventForm=document.getElementById
("eventForm")
const eventForm=document.getElementById
("eventForm")
const eventForm=document.getElementById
("eventForm")

const sampleEvents=
[
{
    title:"web dev",
    date:"4-5-2026",
    category:"Workshop",
    description:"used ius sinjjnsf j snen s"
},

{
    title:"Web dev2",
    date:"4-6-2026",
    category:"conference",
    description:"bds iudsfnjn s sijjnsf j snen s"

}
]

function createEventCard(evenData){
    <span>${evenData.category}</span>
    <p>${evenData.description}</p>

    return Card;


}

function addEvent(evenData){
    const emptyState=document.querySelector(".empty-state");
    emptyState.remove();

    evenContainer.appendChild(createEventCard(evenData));
}

eventForm.addEventListener("submit",(event)==>{
    event.preventDefault();

    const evendata={
        title:eventTitle.ariaValueMax,
        data:eventData.value,
        category:eventCategory.value,
        description:evenDescription.value
    }

    addEvent(evenData)
}
