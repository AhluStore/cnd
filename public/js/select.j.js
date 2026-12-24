(function(win){
    var loaded = 0;
  function init(){
    if(loaded==0){
        loaded =1;
     
      var str = `.SelectPicker{position: fixed;bottom: 100%;z-index: 1000000000001;width: 100%;background-color: rgb(51 51 51 / 37%);height: 100%;display:none}.SelectPicker.active{display:block;bottom: 0}.SelectPicker .infobody{padding: 16px;display: -webkit-box;display: -ms-flexbox;display: flex;-webkit-box-orient: vertical;-webkit-box-direction: normal;-ms-flex-direction: column;flex-direction: column;position: absolute;bottom: 0;left: 0;height: 50%;border-radius: 16px 16px 0 0;background-color: #fff;width: 100%}.SelectPicker .infobody .body{-webkit-box-flex: 1;-ms-flex: 1;flex: 1;height: 100%;overflow-y: auto;overflow-x: hidden}.SelectPicker .infobody li{padding: 16px 8px;border-bottom: 1px solid #eee}.SelectPicker .head{display: -webkit-box;display: -ms-flexbox;display: flex;-webkit-box-orient: horizontal;-webkit-box-direction: normal;-ms-flex-direction: row;flex-direction: row;-webkit-box-pack: justify;-ms-flex-pack: justify;justify-content: space-between}.SelectPicker .infobody .search{position: relative}.SelectPicker .infobody .search span{position: absolute;top: 17%;right: 16px;z-index: 1}.SelectPicker li.active{background-color: #ccc;}`;
      var aa = $("#csscompile");
      if(aa.length==0){ 
         $("body").append(`<style>${str}</style>`);
      }else{
         aa.append(str);
      }

      $("body").append(`
    <div class="SelectPicker">
     <div class='infobody'>
      <div class="head">
        <span class="title"></span>
        <div>
            <span class="done" style = 'display:none'>Done</span>
            <span class="btn-close" onclick='$(".SelectPicker").removeClass("active")'>Đóng</span>
        </div>

      </div>
      <div class="search">
        <input type='text' placeholder="Tìm kiếm" autocomplete="false" class="form-control" />
        <span class="xclose">Xoá</span>
      </div>
      <div class="body">
        <ul></ul>
      </div>
      </div>
    </div>`);
      
    }
  }

$.fn.SelectPicker= function(options){
    return this.each(function(){
      var ele = this;
        var me  = $(ele);
         me.wrap('<div class="aselect"></div>'); 
         me.css("pointer-events","none");

         
         var data = {};    
          me.find("option").each(function () {    
            arr[this.value]=$(this).text();    
          }); 
         me.parent().on("click",function(){ 
            
            var ee=$(".SelectPicker").data("list",data);

            SelectPicker(ele);

            
         });
    });
 };
 $.SelectPicker= function(ele,options){
    (ele?$(ele).find("select"):"select").SelectPicker(options||{});
 };
  win.SelectPicker = function (select){
    init();
    var id ="ss"+(select.id || (Date.now()+"s"));

    $(select).addClass(id);

    var multiple = select.multiple;

     var SelectPicker = $(".SelectPicker").attr("data-id",id).attr("data-multiple",multiple?1:0); 
     SelectPicker.addClass("active");

     var ul = SelectPicker.find("ul").html("");

     SelectPicker.find(".head .title").html(select.placeholder||"Tìm kiếm");
     if(multiple){
       SelectPicker.find(".head .done").show();
     }
    

    var selectHtml="";
    var options = select.options;
     for(var i = 0; i < options.length; i++) {
        if(options[i].value)
        selectHtml +=  `<li class="ripple ${options[i].selected?"active":""}" data-value="${options[i].value}">${options[i].text}</li>`;

    }
      ul.html(selectHtml);

  };
  $(document).on("click",".SelectPicker li",function(){
    var b = $(this).closest(".SelectPicker");
      var multiple = b.attr("data-multiple");
      var select = $("."+b.attr("data-id"));

      select.val($(this).attr("data-value"));
      if(multiple==0){
        b.removeClass("active");

      } 
      select.trigger("change");
  });

  $(document).on("keyup",".SelectPicker .search input",function(e){
    var b = $(this).closest(".SelectPicker");

    var val = this.value; 
     var lis = b.find(".infobody li");
    if(val&&val.length>2){
     b.find(".xclose").show();
    
      val = val.toLowerCase();
      console.log(val);

       lis.each(function(i,v){
        if($(v).text().toLowerCase().includes(val)){
           $(v).show();
        }else{
           $(v).hide();
        }
       });
    }else{
      if(val=="")lis.show();
      b.find(".xclose").hide();
    } 
  });

  $(document).on("click",".SelectPicker .xclose",function(){
    var b = $(this).closest(".SelectPicker");
    $(this).hide();

    var lis = b.find(".infobody li");
    lis.show();

    // $(this).closest(".search").find("input").trigger("keyup")

  });


  
  
  // $(document).on("click","select",function(){
  //   // $(this).attr("disabled","disabled");
  //    SelectPicker(this);
  //     $(".SelectPicker").addClass("active");

  // });
})(window);