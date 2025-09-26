document.addEventListener("DOMContentLoaded", function () {
    const list = document.querySelector("#movie-list ul")
    const forms = document.forms

    // delete movies
    list.addEventListener("click", function (e) {
        if (e.target.className == 'delete') {
            const li = e.target.parentElement.parentNode
            li.parentNode.removeChild(li);
        }
    })

    //add movie
    const addMovieForm = forms['add-movie']
    addMovieForm.addEventListener("submit", function (e) {
        e.preventDefault();

        // create elements
        const value = addMovieForm.querySelector('input[type="text"]').value;

        // check if the input is empty
        if (!value) {
            alert("Please enter a movie name!");
            return;
        }


        const li = document.createElement('li');
        const movieName = document.createElement('span')
        const deleteBtn = document.createElement('span')
        const editBtn = document.createElement('span')
        const divElement = document.createElement('div')


        // adding content
        movieName.textContent = value;
        editBtn.textContent = 'Edit';
        deleteBtn.textContent = 'Delete';

        // adding classes
        movieName.classList.add('name');
        editBtn.classList.add('edit');
        deleteBtn.classList.add('delete');

        // append to DOM
        li.appendChild(movieName);
        // li.appendChild(editBtn);
        // li.appendChild(deleteBtn);
        divElement.appendChild(editBtn);
        divElement.appendChild(deleteBtn);
        
        list.appendChild(li);
        li.appendChild(divElement);
        // reset the form
        addMovieForm.reset();
    })

})