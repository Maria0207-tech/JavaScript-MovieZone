const movies = [
    {
        id: 533535,
        title: "Deadpool & Wolverine",
        release_date: "2024-07-24",
        backdrop_path:
            "https://image.tmdb.org/t/p/original/yDHYTfA3R0jFYba16jBB1ef8oIt.jpg",
        poster_path:
            "https://image.tmdb.org/t/p/original/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg",
        category: "Action",
    },
    {
        id: 718821,
        title: "Twisters",
        release_date: "2024-07-10",
        backdrop_path:
            "https://image.tmdb.org/t/p/original/58D6ZAvOKxlHjyX9S8qNKSBE9Y.jpg",
        poster_path:
            "https://image.tmdb.org/t/p/original/pjnD08FlMAIXsfOLKQbvmO0f0MD.jpg",
        category: "Thriller",
    },
    {
        id: 1022789,
        title: "Inside Out 2",
        release_date: "2024-06-11",
        backdrop_path:
            "https://image.tmdb.org/t/p/original/stKGOm8UyhuLPR9sZLjs5AkmncA.jpg",
        poster_path:
            "https://image.tmdb.org/t/p/original/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg",
        category: "Animation",
    },
    {
        id: 519182,
        title: "Despicable Me 4",
        release_date: "2024-06-20",
        backdrop_path:
            "https://image.tmdb.org/t/p/original/lgkPzcOSnTvjeMnuFzozRO5HHw1.jpg",
        poster_path:
            "https://image.tmdb.org/t/p/original/wWba3TaojhK7NdycRhoQpsG0FaH.jpg",
        category: "Animation",
    },
    {
        id: 573435,
        title: "Bad Boys: Ride or Die",
        release_date: "2024-06-05",
        backdrop_path:
            "https://image.tmdb.org/t/p/original/3q01ACG0MWm0DekhvkPFCXyPZSu.jpg",
        poster_path:
            "https://image.tmdb.org/t/p/original/oGythE98MYleE6mZlGs5oBGkux1.jpg",
        category: "Action",
    },
    {
        id: 1160018,
        title: "Kill",
        release_date: "2024-07-03",
        backdrop_path:
            "https://image.tmdb.org/t/p/original/okVLmXL5y18dfN2R4ufMZEGaeCd.jpg",
        poster_path:
            "https://image.tmdb.org/t/p/original/m2zXTuNPkywdYLyWlVyJZW2QOJH.jpg",
        category: "Thriller",
    },
    {
        id: 762441,
        title: "A Quiet Place: Day One",
        release_date: "2024-06-26",
        backdrop_path:
            "https://image.tmdb.org/t/p/original/2RVcJbWFmICRDsVxRI8F5xRmRsK.jpg",
        poster_path:
            "https://image.tmdb.org/t/p/original/hU42CRk14JuPEdqZG3AWmagiPAP.jpg",
        category: "Horror",
    },
    {
        id: 831815,
        title: "Saving Bikini Bottom: The Sandy Cheeks Movie",
        release_date: "2024-08-01",
        backdrop_path:
            "https://image.tmdb.org/t/p/original/hdFIdXwS8FSN2wIsuotjW1mshI0.jpg",
        poster_path:
            "https://image.tmdb.org/t/p/original/30YnfZdMNIV7noWLdvmcJS0cbnQ.jpg",
        category: "Animation",
    },
    {
        id: 1079091,
        title: "It Ends with Us",
        release_date: "2024-08-07",
        backdrop_path:
            "https://image.tmdb.org/t/p/original/8yPSYhooj8nyBbmV3GVdLDwuE7e.jpg",
        poster_path:
            "https://image.tmdb.org/t/p/original/AjV6jFJ2YFIluYo4GQf13AA1tqu.jpg",
        category: "Drama",
    },
    {
        id: 945961,
        title: "Alien: Romulus",
        release_date: "2024-08-13",
        backdrop_path:
            "https://image.tmdb.org/t/p/original/9SSEUrSqhljBMzRe4aBTh17rUaC.jpg",
        poster_path:
            "https://image.tmdb.org/t/p/original/b33nnKl1GSFbao4l3fZDDqsMx0F.jpg",
        category: "Sci-Fi",
    },
];


let dom_con = document.querySelector('.dom_container');


let allbtn = document.querySelector('#all');
let actionbtn = document.querySelector('#action');
let animationbtn = document.querySelector('#animation');
let thrillerbtn = document.querySelector('#triller');
let horrorbtn = document.querySelector('#horror');
let dramabtn = document.querySelector('#drama');
let scifibtn = document.querySelector('#sci-fi');

let showData = (movies) => {
    dom_con.innerHTML = movies.map(movie => `
    <div classs= "outerDiv" style="text-align:center;">
        <div class="innerDiv"  style="padding:10px;"> 
        <img src="${movie.poster_path}" class="image" >
        
        </div>
        <h6 style:"font-weight: bold;">${movie.title}</h6>
        <p>${movie.release_date}</p>
        <p>${movie.category}<p>
        <br>

    </div>

    
    
    
    `).join('');


}
showData(movies);
allbtn.addEventListener('click', () => {
    showData(movies);
});

actionbtn.addEventListener('click', () => {
    let actionMovies = movies.filter(movie => movie.category === "Action");
    showData(actionMovies);
});
animationbtn.addEventListener('click', () => {
    let animationMovies = movies.filter(movie => movie.category === "Animation");
    showData(animationMovies);
});
thrillerbtn.addEventListener('click', () => {
    let thrillerMovies = movies.filter(movie => movie.category === "Thriller");
    showData(thrillerMovies);
});

horrorbtn.addEventListener('click', () => {
    let horrorMovies = movies.filter(movie => movie.category === "Horror");
    showData(horrorMovies);
});
dramabtn.addEventListener('click', () => {
    let dramaMovies = movies.filter(movie => movie.category === "Drama");
    showData(dramaMovies);
});

scifibtn.addEventListener('click', () => {
    let scifiMovies = movies.filter(movie => movie.category === "Sci-Fi");
    showData(scifiMovies);
});

