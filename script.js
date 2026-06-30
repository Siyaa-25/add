let habits =
JSON.parse(
localStorage.getItem(
"habits"
)
)||[];

const input=
document.getElementById(
"habitInput"
);

const category=
document.getElementById(
"habitCategory"
);

const days=
document.getElementById(
"habitDays"
);

const notes=
document.getElementById(
"habitNotes"
);

const list=
document.getElementById(
"habitList"
);

const calendar=
document.getElementById(
"calendarInput"
);

calendar.value=
new Date()
.toISOString()
.split("T")[0];

showDate();

calendar.addEventListener(
"change",
showDate
);

function showDate(){

document
.getElementById(
"todayDate"
)
.innerHTML=

"Selected: "
+
calendar.value;

}

function save(){

localStorage.setItem(

"habits",

JSON.stringify(
habits
)

);

}

function addHabit(){

if(
input.value.trim()
===""
)
return;

habits.push({

name:
input.value,

category:
category.value,

days:
days.value,

notes:
notes.value,

date:
calendar.value,

done:false

});

input.value="";

category.value="";

days.value="";

notes.value="";

render();

}

function toggleHabit(i){

habits[i].done=
!habits[i].done;

render();

}

function editHabit(i){

let newName=
prompt(
"Edit Habit",
habits[i].name
);

if(
newName
){

habits[i].name=
newName;

render();

}

}

function deleteHabit(i){

habits.splice(
i,
1
);

render();

}

function updateProgress(){

let done=

habits.filter(
h=>h.done
).length;

let percent=

habits.length

?

(done/
habits.length)
*100

:

0;

document
.getElementById(
"progressBar"
)
.style.width=
percent+"%";

}

function updateChart(){

let done=

habits.filter(
h=>h.done
).length;

let percent=

habits.length

?

Math.round(
done
/
habits.length
*
100
)

:

0;

document
.getElementById(
"chartFill"
)
.style.width=
percent+"%";

document
.getElementById(
"chartText"
)
.innerHTML=
percent+
"% Completed";

}

function render(){

list.innerHTML="";

habits.forEach(
(habit,index)=>{

const li=
document.createElement(
"li"
);

if(
habit.done
)
li.classList.add(
"done"
);

li.innerHTML=

`

<div>

<h3>

${habit.name}

</h3>

<p>

📌
${habit.category}

</p>

<p>

🎯
${habit.days}
days

</p>

<p>

📝
${habit.notes}

</p>

<p>

📅
${habit.date}

</p>

</div>

<div class="actions">

<button
class="complete"
onclick=
"toggleHabit(${index})">

✔

</button>

<button
class="edit"
onclick=
"editHabit(${index})">

✏

</button>

<button
class="delete"
onclick=
"deleteHabit(${index})">

✖

</button>

</div>

`;

list.appendChild(
li
);

});

updateProgress();

updateChart();

save();

}

document
.getElementById(
"modeBtn"
)
.addEventListener(
"click",
()=>{

document.body
.classList.toggle(
"dark"
);

}
);

render();