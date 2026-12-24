 function readysrc(options){
      var l = options.data.length;
      var c= 0;
      Promise.all(options.data.map(function(v,i){
       
        (function(n){
            v.then(function(){ 
              // c += ((n/l)*100);
              if(options.progress){
                  options.progress(((++c/l)*100),n,l);
              }
              
          });
        })(i+1);
        return v;
      })).then(function(){
          if(options.progress){
              options.progress(c,l,l);
          }
         options.callback();
      });
    }
  /*
  var all =[];
all.push(LoadCSS("https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css"));
readysrc({
  data:all,
  progress : function(per,i,total){
      console.log(per,i,total);
  },
  callback : function(){

     
  }
});
   */