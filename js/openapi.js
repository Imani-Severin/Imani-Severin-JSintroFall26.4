
//cat images
const imageButton = document.createElement('button');
imageButton.innerText = 'Get Cat Image';
imageButton.type = 'button';
imageButton.className = 'image-button';

const catImg = document.querySelector('#cat-img');
catImg.after(imageButton);
const loadingText = 'Loading...';
const displayLoadingText1 = document.createElement('p')
catImg.after(displayLoadingText1);

//image button and fetch call
imageButton.addEventListener('click' , () => {

    displayLoadingText1.textContent = loadingText;
    imageButton.disabled = true;

fetch('https://api.thecatapi.com/v1/images/search' , 
    {
        headers: {  "x-api-key": "DEMO-API-KEY"}
    }
)
.then(response => {if (!response.ok)
    throw new Error('Oops, please try again!') 
    return response.json()})
.then((data) => {
    const randomCat =  Math.floor(Math.random() * data.length);
    catImg.src = data[randomCat].url;})
.catch(error => console.error(error))
.finally(() => {
    imageButton.disabled = false;
    displayLoadingText1.textContent = '';})

});

//cat breeds
const searchButton = document.createElement('button');
searchButton.innerText = 'Search';
searchButton.type = 'button';
searchButton.className = 'search-button';

document.body.appendChild(searchButton);


const catBreed = document.querySelector('#cat-breed');

const resultsContainer = document.createElement('div');

searchButton.before(resultsContainer);
const displayLoadingText2 = document.createElement('p');
searchButton.before(displayLoadingText2);

//search button and fetch call
searchButton.addEventListener('click' , () => {

    resultsContainer.textContent = '';
    displayLoadingText2.textContent = loadingText;
    searchButton.disabled = true;


fetch('https://api.thecatapi.com/v1/breeds/' , 
    {
        headers: { 'x-api-key' : 'DEMO-API-KEY'}
    }
)
    .then(response => {if (!response.ok) 
        throw new Error('Oops, please try again!')
        return response.json()})
    .then(data => {
        //search engine
        const searchInput = document.querySelector('#search-input').value;
        const match = data.filter(breed => breed.name.replaceAll(' ' , '').toLowerCase() === (searchInput.replaceAll(' ' , '').toLowerCase()))

        if (match.length > 0) { 

            match.forEach(breed => {
                const breedInfo = document.createElement('p');
        
                breedInfo.textContent = `Breed Name: ${breed.name}. Life Span: ${breed.life_span}. What makes them great friends? They are ${breed.temperament}!`; 
                resultsContainer.appendChild(breedInfo);
            })
        }
        else {
            throw new Error('No matching breed found.')
        }
    })
    .catch(error => {console.error(error)
        resultsContainer.textContent = 'No matching breed found.';})
    .finally(() => {
    displayLoadingText2.textContent = ''; 
    searchButton.disabled = false; })
    });
