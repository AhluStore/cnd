(function(win){

	function fallbackCopyTextToClipboard(text,f) {

	  var textArea = document.createElement("textarea");

	  textArea.value = text;

	  

	  // Avoid scrolling to bottom

	  textArea.style.top = "0";

	  textArea.style.left = "0";

	  textArea.style.position = "fixed";



	  document.body.appendChild(textArea);

	  textArea.focus();

	  textArea.select();



	  try {

	    var successful = document.execCommand('copy');

	    var msg = successful ? 'successful' : 'unsuccessful';

	    if(f)f(1);

	  } catch (err) {

	    if(f)f(0);
	  }



	  document.body.removeChild(textArea);

	}

	if(!win.copyText){

		win.copyText = function (text,f) {

		  if (!navigator.clipboard) {

		    fallbackCopyTextToClipboard(text,f);

		    return;

		  }

		  navigator.clipboard.writeText(text).then(function() {

		    if(f)f(1);

		  }, function(err) {

		    if(f)f(0);

		  });

		};

	}





  function gocopy(txt,s,f){
  		 win.copyText(txt,function(){
          if(f){
            f();
          }else{
            alert_(s);
          }
       }); 
      
  }


  function alert_(s){
	  if(win.toastr){
      	toastr.info(s);
      }else{
      	alert(s);
      }
  }


  function gopaste(parent,txt,s,f){
    var node =parent[0].nodeName;
    if(["INPUT","TEXTAREA"].includes(node)){
        parent.val(txt);
    }else{
      parent.find("input,textarea").val(txt);
    }
  	
    if(f){
      f();
    }else{
      alert_(s);
    }
  }
	

    $(document).on("click","[data-copy],.datacopy",function(){

      var txt = $(this).attr("data-copy");

      var message = $(this).attr("data-copy-message");

      switch(this.nodeName){
      	 case "INPUT":
      	 case "TEXTAREA":
      	 		txt = $(this).val();
      	 break; 
      }

     
      if(txt){
      	gocopy(txt,message?message:'Copied');
      }   

     }).on("click","[data-copy-target]",function(){ 
        var message = $(this).attr("data-copy-message"); 
      	var target = $(this).attr("data-copy-target");
      	var txt = $(this).text();
      	var a = $(this).closest("div").find(target);
      	if(a.length){
      		 switch(a[0].nodeName){
		      	 case "INPUT":
		      	 case "TEXTAREA":
		      	 		txt = a.val();
		      	 break; 
		      	default:
		      		 txt = a.text();
		      	 break; 
		      }
      	}
       

      if(txt){
      	gocopy(txt,message?message:'Copied');
      }   

     }).on("click","[data-paste],.datapaste",function(){

      var parent = $(this).parent();

      var message = $(this).attr("data-paste-message")||"Sao chép thành công";

      var txt = $(this).attr("data-paste");


      switch(this.nodeName){
      	 case "INPUT":
      	 case "TEXTAREA":
      	 		document.execCommand('paste');
      	 break; 
      	default:
      			if(!txt){
		      	navigator.clipboard.readText().then(function(s){
		      		gopaste(parent,s,message);
		      	});
		      }else{
		      	gopaste(parent,txt,message);
		      }

      	 break; 
      } 

     }).on("click","[data-paste-target]",function(){

      
      var target = $(this).attr("data-copy-target");

      var message = $(this).attr("data-paste-message")||"Sao chép thành công";

      var txt = "";

      var a = $(this).closest("div").find(target);

      switch(a[0].nodeName){
      	 case "INPUT":
      	 case "TEXTAREA":
      	 		document.execCommand('paste');
      	 		
      	 break; 
      	default:
      		  navigator.clipboard.readText().then(function(s){
		      		a.text(s);
		      		alert_(s);
		      	});
      	 break; 
      } 

     }).on("click","[data-copyicon]",function(){
       
      
        var me = $(this);
        var txt = me.attr("data-copyicon");
        if(txt){
          me.addClass("copied");
          copyText(txt,function(){
              setTimeout(function(){
                 me.removeClass("copied");
              },1000);
          });
        }
       
     }).ready(function(){
         _load();
     });
  var __loaded =0;
  function _load(){
    if(__loaded==0){
      __loaded=1;
      var str=`
[data-copyicon]{
      width: 24px;
    height: 24px;
    display: inline-block;
    background-image: url(data:image/svg+xml;base64,PHN2ZyBjbGFzcz0ic3ZnLWlubGluZS0tZmEgZmEtY29weSBmYS13LTE0IiBhcmlhLWhpZGRlbj0idHJ1ZSIgZGF0YS1wcmVmaXg9ImZhIiBkYXRhLWljb249ImNvcHkiIHJvbGU9ImltZyIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB2aWV3Qm94PSIwIDAgNDQ4IDUxMiIgZGF0YS1mYS1pMnN2Zz0iIj48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0zMjAgNDQ4djQwYzAgMTMuMjU1LTEwLjc0NSAyNC0yNCAyNEgyNGMtMTMuMjU1IDAtMjQtMTAuNzQ1LTI0LTI0VjEyMGMwLTEzLjI1NSAxMC43NDUtMjQgMjQtMjRoNzJ2Mjk2YzAgMzAuODc5IDI1LjEyMSA1NiA1NiA1NmgxNjh6bTAtMzQ0VjBIMTUyYy0xMy4yNTUgMC0yNCAxMC43NDUtMjQgMjR2MzY4YzAgMTMuMjU1IDEwLjc0NSAyNCAyNCAyNGgyNzJjMTMuMjU1IDAgMjQtMTAuNzQ1IDI0LTI0VjEyOEgzNDRjLTEzLjIgMC0yNC0xMC44LTI0LTI0em0xMjAuOTcxLTMxLjAyOUwzNzUuMDI5IDcuMDI5QTI0IDI0IDAgMCAwIDM1OC4wNTkgMEgzNTJ2OTZoOTZ2LTYuMDU5YTI0IDI0IDAgMCAwLTcuMDI5LTE2Ljk3eiI+PC9wYXRoPjwvc3ZnPg0KIA==);
    background-repeat: no-repeat;
    position: relative;
  
} 
[data-copyicon].copied{
background-image: url(data:image/svg+xml;base64,PHN2ZyBjbGFzcz0ic3ZnLWlubGluZS0tZmEgZmEtY2hlY2sgZmEtdy0xNiIgYXJpYS1oaWRkZW49InRydWUiIGRhdGEtcHJlZml4PSJmYSIgZGF0YS1pY29uPSJjaGVjayIgcm9sZT0iaW1nIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIiBkYXRhLWZhLWkyc3ZnPSIiPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTE3My44OTggNDM5LjQwNGwtMTY2LjQtMTY2LjRjLTkuOTk3LTkuOTk3LTkuOTk3LTI2LjIwNiAwLTM2LjIwNGwzNi4yMDMtMzYuMjA0YzkuOTk3LTkuOTk4IDI2LjIwNy05Ljk5OCAzNi4yMDQgMEwxOTIgMzEyLjY5IDQzMi4wOTUgNzIuNTk2YzkuOTk3LTkuOTk3IDI2LjIwNy05Ljk5NyAzNi4yMDQgMGwzNi4yMDMgMzYuMjA0YzkuOTk3IDkuOTk3IDkuOTk3IDI2LjIwNiAwIDM2LjIwNGwtMjk0LjQgMjk0LjQwMWMtOS45OTggOS45OTctMjYuMjA3IDkuOTk3LTM2LjIwNC0uMDAxeiI+PC9wYXRoPjwvc3ZnPg==) 
}
            `;
          var aa = $("#csscompile");
          if(aa.length==0){
           
             $("body").append(`<style>${str}</style>`);
          }else{
             aa.append(str);
          }
    }
  }
})(window);