let database = [];

// Create
function creatList() {
  var list ={
    id:database.lenght +1,
    fullName : document.getElementById('fullName').value,
    email : document.getElementById('email').value,
    score : document.getElementById('score').value,
}
  if (list.fullName === "" || list.email === "" || list.score === "") {
      alert("Please fill all fields");
      return;
  }
  if (list.score < 0 || list.score > 100) {
    alert("Score must be 100 or less" );
    return;
}
    database[database.length] = list; 
  Read();
}
// Read
function Read() {
    document.getElementById('tableBody').innerHTML=''
    for(var index = 0; index <database.length; index++){
    document.getElementById('tableBody').innerHTML +=`
     <tr>
        <td>${database[index].id }</td>
        <td>${database[index].fullName}</td>
        <td>${database[index].email}</td>
        <td>${database[index].score}</td>
        <td><button onclick='Update(${index})'>update</button></td>
        <td><button onclick='Delete(${index})'>delete</button></td>
     </tr>
     `;
    document.getElementById('fullName').value =''
    document.getElementById('email').value =''
    document.getElementById('score').value =''
}
  Read()
    }
// Update
function Update(index){
    document.getElementById('fullName').value = database[index].fullName;
    document.getElementById('email').value = database[index].email;
    document.getElementById('score').value = database[index].score;
    document.getElementById('btn').innerHTML = 'Update'
    document.getElementById('btn').onclick = function(){
        handelUpdate(index);
    }  
     }
function handelUpdate(index){
    database[index].fullName = document.getElementById('fullName').value
    database[index].email = document.getElementById('email').value
    database[index].score = document.getElementById('score').value

    document.getElementById('fullName').value =''
    document.getElementById('email').value =''
    document.getElementById('score').value =''

    document.getElementById('btn').innerHTML= 'Add'
    document.getElementById('btn').onclick = function(){
        creatList();
    }
  Read()
     }
// Delete
function Delete (index) {
     database.splice(index, 1); 
  Read();
     }