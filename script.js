var btn_num = document.getElementById("num");
btn_num.addEventListener('click',function(){
    var workerobf = new Worker("worker.js");
    workerobf.postMessage("start Worker");
    workerobf.onmessage = function(e){
        document.querySelector("#output").innerText= e.data;
    }
});
var add_text = document.getElementById("text_add");
add_text.addEventListener('click',function(){
document.getElementById("demo").innerText +="JEO APTECH!"
})
