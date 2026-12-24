(function(win){
  var loaded = 0;
  function init(){
    if(loaded)return;
    loaded =1; 
    var str = `.dataloader{}`;
      var aa = $("#csscompile");
      if(aa.length==0){
       
         $("body").append(`<style>${str}</style>`);
      }else{
         aa.append(str);
      }
    
  } 
  /*
  
  Box loader ajax reload

  $("div").dataloader({
    url:""
  });

  $("div").dataloader({ 
    onData:function(render){
       post("url",{},function(rs){
            render("html text");
       }); 
    }
  });
   */

  $.fn.dataloader = function(options){

    return this.each(function(){
      function post(data,f){
         $.ajax({
          url: url,
          async: true,  
          data: data||{},
          type:"POST",
          success: function (json) {
            try{
                json= JSON.parse(json);
            }catch(e){
                
            } 
            if(f)f(json);
          },
          error: function(a,b,c){
              this.success(a.responseText);
          }
        }); 
      }
       var settings  = $.extend({
         onData : function(f){
            post({},f);
         }
       },options,true);
       var ele = $(this);
       var timer = ele.attr("data-timer");
       var url =settings.url|| ele.attr("data-loader");


       function onResult(html){
        ele.html(html);
        ele.removeClass("loaddata");
       }

       var methods = {};
       methods.reload = function(){
          
          if(timer){
             setTimeout(function(){
                ele.addClass("loaddata");
                settings.onData(onResult);
             },timer*1);
          }else{ 
            ele.addClass("loaddata");
            settings.onData(onResult);
          }
          
       };


       methods.reload();
       ele.data("dataloader",methods);
    });
  };
})(window);
(function(win){
  

var loaded = 0;
function init(){
  if(loaded)return;
  loaded =1; 
  var str = ` 
.loaddata,[data-loader],[data-setbg],[data-lazy]{
  
  position: relative;
  top: 0;
  width: 100%;
      overflow: hidden;
      pointer-events: none;
}
button.loaddata,.btn.loaddata,input[type="submit"]{
      min-height: initial!important;
   
        padding-right: 45px;
}
.loaddata:before,[data-loader]:before,[data-setbg]:before,[data-lazy]:before{
  content: " ";
    position: absolute;
    background: url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiBzdHlsZT0ibWFyZ2luOiBhdXRvOy8qIGJhY2tncm91bmQ6IHJnYigyNDEsIDI0MiwgMjQzKTsgKi9kaXNwbGF5OiBibG9jazsiIHdpZHRoPSI0MHB4IiBoZWlnaHQ9IjQwcHgiIHZpZXdCb3g9IjAgMCAxMDAgMTAwIiBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJ4TWlkWU1pZCI+CjxwYXRoIGQ9Ik0xMCA1MEE0MCA0MCAwIDAgMCA5MCA1MEE0MCA0MiAwIDAgMSAxMCA1MCIgZmlsbD0iI2M0NDEyOSIgc3Ryb2tlPSJub25lIj4KICA8YW5pbWF0ZVRyYW5zZm9ybSBhdHRyaWJ1dGVOYW1lPSJ0cmFuc2Zvcm0iIHR5cGU9InJvdGF0ZSIgZHVyPSIxcyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGtleVRpbWVzPSIwOzEiIHZhbHVlcz0iMCA1MCA1MTszNjAgNTAgNTEiPjwvYW5pbWF0ZVRyYW5zZm9ybT4KPC9wYXRoPgo8L3N2Zz4=) no-repeat;
    z-index: 1000000000;
    background-position: center;
    background-size: contain;
    height: 30px;
    width: 30px;
    display: block;
    left: 60%;
    top: 0;
}
.loaddata:after,[data-loader]:after{    
 content: " ";
    position: absolute;
     z-index: 100000000; 
    height: 100%;
    width: 100%;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    display: block;
    background-color: rgb(51 51 51 / 39%); 
}
.btnloader{
  position:relative;
  display:block;
  -webkit-animation: 0.1s all;
          animation: 0.1s all;
}
button.btnloader,span.btnloader{
  display:inline-block!important
}
.loaddata.btnloader{
  padding-right: 50px;
}
`;
    var aa = $("#csscompile");
    if(aa.length==0){
        
       $("body").append(`<style>${str}</style>`);
    }else{
       aa.append(str);
    }
   win.eleloader  =function(ele,timer){
    ele.addClass("loaddata");
    setTimeout(function(){
        ele.removeClass("loaddata");
    },(timer||1)*1000);
  };


  $(document).on('click','[btnloader]',function(e) {
    e.preventDefault(); 
     var ele = $(this);
    var data = ele.data();
    win.eleloader(ele,data.timer||3);
  });

  $.fn.eleloader = function(options){

    return this.each(function(){
        var ele = $(this);
        var data = ele.data();
        win.eleloader(ele,data.timer||3);
    });
  };
} 

	
  

  $(document).on("click",'form button,form input[type="submit"],.btnloader',function(){
    init();
      win.eleloader($(this));
  });

})(window);
/*

 */