export function loadHome() {
    const content = document.querySelector('#content');
    
    const homeContainer = document.createElement('div');
    homeContainer.classList.add('home-container');

    const headline = document.createElement('h1');
    headline.classList.add('headline');
    headline.textContent = 'The Odin Todo-List';


    description.appendChild(p1);
    description.appendChild(p2);

    homeContainer.appendChild(headline);
    homeContainer.appendChild(image);
    homeContainer.appendChild(description);

    content.appendChild(homeContainer);
}
