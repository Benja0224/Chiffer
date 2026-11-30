$(document).ready( function () {
   setActiveTab();
});

function setActiveTab(){
    for(item of $("#navbar").children("li")){
        link = $(item).children("a")[0];
        if(link.href == window.location.href){
            $(link).addClass("active");
        }
        /*
        if(link.href == "#"){
            for(dropItem of $(item).find(".dropdown-item a")){
                if(dropItem.href == window.location.href){
                    $(link).addClass("active");
                }
            }
        }
            */
    }
}