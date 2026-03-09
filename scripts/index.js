const loadLesson =()=>{
fetch("https://openapi.programming-hero.com/api/levels/all")
.then(response=> response.json())
.then(data=> displayLesson(data.data));
};

const displayLesson = (lessons ) => {
   const LessonsDiv = document.getElementById("Lessons-div");
   LessonsDiv.innerHTML="";

   for(let lesson of lessons){
    // console.log(lesson);
    
    const buttonDiv = document.createElement("div");
    buttonDiv.innerHTML= `
    <button class="btn btn-outline btn-primary"><i class="fa-solid fa-book-open"></i> Lesson- ${lesson.level_no} 
    </button>
    
    `;
    LessonsDiv.append(buttonDiv);
    

   }

    

};

loadLesson();