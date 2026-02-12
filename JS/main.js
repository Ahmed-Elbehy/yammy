
// * start select Elements
const btnsNavebare =document.querySelectorAll('.nav-link');
const btnsSaidbare = document.querySelectorAll(".list-group-item");
const contentData = document.getElementById("content-data");
// console.log(btnsSaidbare);
// * end select Elements

//! start get data by fetch
async function getData(params = "pizza") {
    let response = await fetch(`https://forkify-api.jonas.io/api/v2/recipes?search=${params}`);
    let changeDataType = await response.json();
    // console.log(changeDataType.data.recipes[1].image_url);
    let request = changeDataType.data.recipes;
    showData(request);
};
//! start get data by fetch
//^ start creat card 
function showData(data){
    // console.log(data);
    let content = "";
    for(let i = 0 ; i< data.length ; i++){
        let imageURL = data[i].image_url;
        content += `    
        <!-- From Uiverse.io by ElSombrero2 --> 
                <div class="cards  col-sm-6 col-md-4" >
                    <div class="content">
                        <div class="back">
                            <div class="back-content">
                                <img src="${imageURL}" class=" image-food"alt="">
                                
                                <!-- <svg stroke="#ffffff" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50" height="50px" width="50px" fill="#ffffff">         -->
                            </div>
                        </div>
                        <div class="front">
                            <div class="img">
                                <div class="circle">
                                </div>
                                <div class="circle" id="right">
                                </div>
                                <div class="circle" id="bottom">
                                </div>
                            </div>
                            <div class="front-content">
                                <small class="badge">${data[i].publisher}</small>
                                <div class="description">
                                    <div class="title">
                                        <p class="title">
                                            <strong>${data[i].title}</strong>
                                        </p>
                                        <svg fill-rule="nonzero" height="15px" width="15px" viewBox="0,0,256,256" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns="http://www.w3.org/2000/svg"><g style="mix-blend-mode: normal" text-anchor="none" font-size="none" font-weight="none" font-family="none" stroke-dashoffset="0" stroke-dasharray="" stroke-miterlimit="10" stroke-linejoin="miter" stroke-linecap="butt" stroke-width="1" stroke="none" fill-rule="nonzero" fill="#20c997"><g transform="scale(8,8)"><path d="M25,27l-9,-6.75l-9,6.75v-23h18z"></path></g></g></svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
        `
    };
    contentData.innerHTML = content;
}
//^ end creat card 

//* stert change data by navBTNS
btnsNavebare.forEach(ebtn=>{
    ebtn.addEventListener("click",function(e){
        getData(e.target.innerHTML);
    });
});
//* end change data by navBTNS


//~ start chang data by saidbar
btnsSaidbare.forEach(btn => {
    btn.addEventListener("click",function(e){
        getData(e.target.innerHTML)
    });
});

//~ end chang data by saidbar

getData();





