onmessage = function(e){
var res =1;
for(var i = 1;i<=1000000064; i++){
    res +=i;
}
this.postMessage(res);

}