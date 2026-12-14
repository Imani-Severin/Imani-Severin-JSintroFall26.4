//copyright 
const footer = document.createElement('footer');
document.body.appendChild(footer);

const today = new Date();
const thisYear = today.getFullYear();

const copyright = document.createElement('p');
copyright.innerHTML = ` &copy; ${thisYear} Imani Severin-Jarosz`;
footer.appendChild(copyright);

footer.style.textAlign = 'center';
copyright.style.fontSize = '15px';

//Skills array
const skills = ["Javascript", "CSS", "HTML","Github", "VS Code","FMOD", "Reaper", "Davinci Resolve 19"];
const skillsSection = document.querySelector('#skills');
const skillsList = skillsSection.querySelector('ul');

for (let i = 0; i < skills.length; i++){
    const skill = document.createElement('li');

    skill.innerText = skills[i];
    skillsList.appendChild(skill);
}

//fetch call to display github projects
const response = fetch('https://api.github.com/users/Imani-Severin/repos')
    .then(response => response.json())
    .then((repositories) => {
        
        console.log(repositories);
        const projectSection = document.body.querySelector('#projects');
        const projectList = projectSection.querySelector('ul');
            for (let i = 0; i < repositories.length; i++) 
            {
                const project = document.createElement('li');
                project.innerText = repositories[i].name;
                projectList.appendChild(project);
            }
    })
    .catch((error) => {
        console.log('Oops, please try again!');
        console.error(error);
    });

//event listener for message form
const messageForm = document.body.querySelector('form[name="leave_message"]');

messageForm.addEventListener('submit' , (event) => {

    event.preventDefault();

    const userName = event.target.usersName.value;
    const userEmail = event.target.usersEmail.value;
    const userMessage = event.target.usersMessage.value;

    console.log(userName, userEmail, userMessage);
    
    const messageSection = document.querySelector('#messages');
    const messageList = messageSection.querySelector('ul');
    const newMessage = document.createElement('li');
    newMessage.innerHTML = (`<a href="mailto:${userEmail}">${userName}</a> <span>${userMessage}</span>`)

    const removeButton = document.createElement('button');
    removeButton.innerText = 'remove'
    removeButton.setAttribute('type' , 'button');

    removeButton.addEventListener('click' , () => {
    const entry = removeButton.parentNode;
    entry.remove();

    });

    newMessage.appendChild(removeButton);
    messageList.appendChild(newMessage);

    messageForm.reset(); 
});
