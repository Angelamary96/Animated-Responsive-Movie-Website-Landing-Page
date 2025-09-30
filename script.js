
function toggleVideo(e) {
    if (e) e.preventDefault(); // stops <a> from reloading the page

    let trailer = document.getElementById("trailer");
    let video = document.getElementById("video");

    if (trailer.style.display === "none" || trailer.style.display === "") {
      trailer.style.display = "block";
      video.play();
    } else {
      trailer.style.display = "none";
      video.pause();
      video.currentTime = 0; // reset video
    }
  }

//   function changeBg(bg,title){
//     const banner=document.querySelector('banner')
//     const contents=Document.querySelector('content')
//     banner.style.background=url("images/$(bg)");
//     banner.style.background='cover'
//     banner.style.backgroundPosition='center'
//     contents.con.forEach(element => {
//         content.classList.remove('active')
//         if(content.classList.contains(title)){
//             content.classList.add('active')
//         }
//     });

//   }
function changeBg(bg, title) {
  const banner = document.querySelector('.banner');   // use .banner class
  const contents = document.querySelectorAll('.content'); // all content sections

  // ✅ change background
  banner.style.backgroundImage = `url("images/${bg}")`;
  banner.style.backgroundSize = 'cover';
  banner.style.backgroundPosition = 'center';

  // ✅ toggle active content
  contents.forEach(content => {
    content.classList.remove('active');
    if (content.classList.contains(title)) {
      content.classList.add('active');
    }
  });
}
