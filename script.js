var a=document.getElementById("two")
var color=["red","blue","white"]
var index=0


function change(){
    a.style.backgroundColor=color[index]
    index++
    if (index==color.length)
    {
        index=0
    }


}