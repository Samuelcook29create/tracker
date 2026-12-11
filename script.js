let TextBtn = document.getElementById('text-feild');
let SubmitBtn = document.getElementById('Submitbtn');
let GalleryBtn = document.getElementById('Gallerybtn');
let BackBtn = document.getElementById('backbtn');
let toggleBtn = document.getElementById('datatoggle')
let Gallery = document.getElementById('gallery');
let List = document.getElementById('list');
let Date_list = document.getElementById('date');
let Current_date = new Date;
let Date_options = {year: 'numeric',month: 'numeric',day: 'numeric'};
function addtolist() {
    TextBtn.style.backgroundColor = 'green';
    setTimeout(() => {
        TextBtn.style.backgroundColor = 'white';
    }, 200);
    let galleryitem = document.createElement('li');
    galleryitem.textContent=TextBtn.value;
    if (TextBtn.value != '')
        List.appendChild(galleryitem);
    TextBtn.value = '';
    let gallerydate = document.createElement('li');
    gallerydate.textContent=Current_date.toLocaleString(undefined,Date_options);
    Date_list.appendChild(gallerydate);
}
function viewlist() {
    GalleryBtn.hidden = true;
    BackBtn.hidden = false;
    Gallery.hidden = false;
}
function closelist() {
    GalleryBtn.hidden = false;
    BackBtn.hidden = true;
    Gallery.hidden = true;
}
function toggletracking(){

}
toggleBtn.addEventListener('click', toggletracking)
BackBtn.addEventListener('click', closelist);
GalleryBtn.addEventListener('click', viewlist);
SubmitBtn.addEventListener('click', addtolist);