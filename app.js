let bookInfo = {
  "/cover/cronin-the-passage.jpg": { publisher: "Ballantine", artDirector: "Unknown" },
  "/cover/field-in-pieces.jpg": { publisher: "Unknown", artDirector: "Unknown" },
  "/cover/gaynor-the-last-life-boat.jpg": { publisher: "HarperCollins", artDirector: "Unknown" },
  "/cover/harris-the-silence-of-the-lambs.jpg": { publisher: "St. Martin's Press", artDirector: "Unknown" },
  "/cover/hillenbrand-unbroken.jpg": { publisher: "Random House", artDirector: "Unknown" },
  "/cover/king-hearts-in-atlantis.jpg": { publisher: "Scribner", artDirector: "Unknown" },
  "/cover/koontz-the-face.jpg": { publisher: "Bantam", artDirector: "Unknown" },
  "/cover/lange-we-are-the-brennans.jpg": { publisher: "Celadon Books", artDirector: "Unknown" },
  "/cover/lee-pachinko.jpg": { publisher: "Grand Central", artDirector: "Unknown" },
  "/cover/martin-a-game-of-thrones.jpg": { publisher: "Bantam", artDirector: "Unknown" },
  "/cover/sparks-the-return.jpg": { publisher: "Grand Central", artDirector: "Unknown" },
  "/cover/spence-ash-beyond-that-the-sea.jpg": { publisher: "Celadon Books", artDirector: "Unknown" }
};


let bookList=Object.keys(bookInfo);


const shelfContainer=document.getElementById('bookshelf');


function addBook(){
    shelfContainer.innerHTML = "";
    bookList.forEach(books=>{
        const image=document.createElement('img');
        image.classList.add('bookCover-image');
        image.setAttribute('src', books);
        shelfContainer.appendChild(image);

    });
 
    
}


function createShelves(){
    const books = Array.from(shelfContainer.querySelectorAll('.bookCover-image'));

    document.querySelectorAll('.shelf').forEach(shelf => {
        shelf.remove();  
    });

    let rows={};
    books.forEach(book=>{
        const top=book.offsetTop;

        if(!rows[top]){
            rows[top]=[];
        }
        rows[top].push(book);
    })

    Object.values(rows).forEach(rowBooks=>{

        const lastBook=rowBooks[rowBooks.length-1];
        const shelf=document.createElement('div');
        shelf.classList.add('shelf');
        lastBook.after(shelf);
    })

}
addBook();
window.addEventListener('load', () => {
    createShelves();
});

window.addEventListener('resize', createShelves);