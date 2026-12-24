(function(win){
	$.EmptyTable = function(ele,data){
     (typeof ele=="string"?$(ele):ele).bindData(data);
   };
   $.fn.EmptyTable  = function(settings) {
      return this.each(function(){
        var table = $(this);
        
        var tr = table.find('thead tr');
        if(tr.length==0){
          tr = table.find('thead');
        }
        var l = tr.children().length;
        table.find('tbody').html(`<tr><td colspan="${l}"><div nodata="${settings||'Đang cập nhật dữ liệu.'}">${settings||'Đang cập nhật dữ liệu.'}</div></td></tr>`);
      
      });
   };
})(window);

(function(win){
        var rpmListClass = 'page-item',

            rpmAnchorClass = 'page-link', rpmHideClass = 'hide';

var preparePageMenus = function (current_page, pages,limit_dot, element,options) {

        if(pages<2){

          return false;

        }

        limit_dot = limit_dot||3;
 

        element.html('');

        let pageArray = [], fp = 1, lp = (pages - 1);

        let menuHtml = '';



        if (Math.abs(current_page - fp) < limit_dot) {

            pageArray = [1, 2, 3, 4, '...', lp];

        } else if (Math.abs(current_page - lp) < limit_dot) {

            pageArray = [1, '...', lp - limit_dot, lp - 2, lp - 1, lp];

        } else if (lp <= 6) {

            for (let i = 1; i <= lp; i++) {

                pageArray.push(i);

            }

        } else {

            pageArray = [1, '...', current_page - 1, current_page, current_page + 1, '...', lp];

        }



        menuHtml = '<li class="' + rpmListClass + ' prev ' + (current_page === fp ? 'disabled' : '') + '"><a class="' + rpmAnchorClass + '" href="#">'+(options.prev||"«")+'</a></li>';

        for (let i = 0; i < pageArray.length; i++) {

            if (lp <= i) {

                break;

            } else {



                if (pageArray[i] === '...') {

                    menuHtml += '<li class="' + rpmListClass + ' page-inf disabled"><a class="' + rpmAnchorClass + '" data-page_no="..." href="#">...</a></li>';

                } else {

                    menuHtml += '<li class="' + rpmListClass + ' page-' + pageArray[i] + ' ' + (pageArray[i] === current_page ? 'disabled active' : '') + '"><a class="' + rpmAnchorClass + '" data-page_no="' + pageArray[i] + '" href="#">' + pageArray[i] + '</a></li>';

                }

            }

        }

        menuHtml += '<li class="' + rpmListClass + ' next ' + (current_page === lp ? 'disabled' : '') + '"><a class="' + rpmAnchorClass + '" href="#">'+(options.next||"»")+'</a></li>';

        element.append(menuHtml);
        element.append(`<li class=""><input type="text" class="pagegoto" placeholder="Goto" value="${current_page>1?current_page:""}" size=5 /></li>`);

        return true;

    };



win.renderPagination = function (pagination,options){

   var methods ={
      hide : function(){
          pagination.hide();
      }, 
      show : function(){
          pagination.show();
      },  
      reset : function(otps){
          options = $.extend(options,otps,true);
          preparePageMenus(options.currentPage||1, options.totalPage||0,options.showDot||3,pagination,options);
      },
      goto : function(index){
          
          pagination.find(".pagegoto").val(index).trigger("change");
      }
   };
    

  pagination.off("click",".page-link").on("click",".page-link",function(e){
        e.preventDefault();
        var li = $(this).parent();
        if(!li.hasClass("disabled")){
            var i = $(this).data("page_no");
            if(i){
                i=i*1;
            }else{
                var active = pagination.find(".page-item.active").find("a");
                if(li.hasClass("next")){
                    i = (active.data("page_no")*1)+1;

                }else if(li.hasClass("prev")){
                    i = (active.data("page_no")*1)-1;
                } 
            }
            preparePageMenus(i, options.totalPage||1,options.showDot||3,pagination,options);

            options.onClickPage(i,options.totalPage);
        }
    });


   pagination.off("change",".pagegoto").on("change",".pagegoto",function(e){
        e.preventDefault();
        var goto= this.value*1;
        methods.reset({currentPage:goto});
        options.onClickPage(goto,options.totalPage);
    });


  methods.reset();
  
   
   setTimeout(function(){
    options.init();
   },200);
   return methods;
};

$.fn.renderPagination = function(opts){
    return this.each(function(){
        var me = $(this);
        var pagination = renderPagination(me,opts);
        me.data("pagination",pagination);
    });
};

 $.fn.generateRandomPagination = function(options){
    var content = '<li class="left-etc"><a href="#">&laquo;</a></li>';
    for (var i = 1; i <= options.max_value; i++)
    {
        if (i == options.selected_value)
            content += '<li class="active"><span>' + i + '</span></li>';
        else
            content += '<li><a href="">' + i + '</a></li>';
    }
    content += '<li><a href="#">&raquo;</a></li>';
    $(this).html(content);
};

// $.generateRandomPagination = function(me,options){
//     var content = '<li class="left-etc"><a href="#">&laquo;</a></li>';
//     for (var i = 1; i <= options.max_value; i++)
//     {
//         if (i == options.selected_value)
//             content += '<li class="active"><span>' + i + '</span></li>';
//         else
//             content += '<li><a href="">' + i + '</a></li>';
//     }
//     content += '<li><a href="#">&raquo;</a></li>';
//     me.html(content);
// };

//  var i = 50;
// $(".pagination").each(function(){
//     $(this).generateRandomPagination({
//         max_value: 100,
//         selected_value: i
//     });
//     i += 49;
// });


})(window);


(function(win){
  /*
    $("").buildHtmlTable({
      stt:null,
      data:[],
      columns:{
          aaa:{
            label: "AAA",
            render: function(col,value,item,index){
                return index+1;
            }
          }
      }
    });
  
    $("").buildHtmlTable({
      stt:null,
      data:function(otps,callback){
          fetch("",{body:{}}).then(function(e){return e.json();}).then(function(res){
              callback(res.data||[]);
          });
      },
      columns:{
          aaa:{
            label: "AAA",
            render: function(col,value,item,index){
                return index+1;
            }
          }
      }
    });
   */
  
   $.fn.buildHtmlTable = function(){
    return this.each(function(options){
      var me = this;
      var onk = buildHtmlTable(me,options);
      $(me).data("buildHtmlTable",onk);
    });
   };

    // Adds a header row to the table and returns the set of columns.
    // Need to do union of keys from all records as some records may not contain
    // all records.
    function addAllColumnHeaders(myList, a) {
  
      var headerTr$ = $('<tr/>');

      for (var i in myList) { 
        headerTr$.append($('<th/>').html(myList[i].label));
      }
      a.append(headerTr$);  
    }

    function render_table_ui(selector,columns){
      var nnn  =$(selector);
      var table = null;
      if(nnn[0].nodeName!="TABLE"){
        nnn.html(`<table class="${options.class||""}" id="${options.class||("tb"+Date.now())}"></table>`);
        table = nnn.find("table");
      }else{
        table = nnn;
      }

      //now check
        var thead = table.find("thead");
        if(thead.length==0){ 
            thead = $('<thead></thead>');
            table.append(thead);
            addAllColumnHeaders(columns, thead);
        }

        var tbody = table.find("tbody");
        if(tbody.length==0){ 
            tbody = $('<tbody></tbody>');
            tbody.insertAfter(thead);
        }

        var tfoot = table.find("tfoot");
        if(tfoot.length==0){ 
            tfoot = $('<tfoot></tfoot>');
            table.append(tfoot);
            addAllColumnHeaders(columns,tfoot);
        }


        tbody.html("");

        return table;
    }

    function render_data_ui(tb,options,columns,data){
      var tbody = tb.find("tbody");

        var l = data.length;

      for (var i = 0; i < l; i++) {
        var item = data[i];
        var row$ = $('<tr class="row-'+i+'" />').data("tr",item);

        //append stt
        if(columns.stt){ 
            row$.append($('<td class="c-stt" />').html(columns.stt.render("stt",i+1,item,i)));
        }

        tbody.append(row$);
        for (var a in columns) {

            var col = columns[a].id; 
            if(col=="stt"){
                continue;
            }
           
          var cellValue = item[col];
          if (cellValue == null) cellValue = "";
          if(options.columns&&options.columns[col] && typeof options.columns[col].render=='function'){
                cellValue =  options.columns[col].render(col,cellValue,item,i);
          }
          var td = $('<td class="c-'+col+'" />');
          td.html(cellValue);
          row$.append(td);
          //complete
          if(options.columns&&options.columns[col] && typeof options.columns[col].init=='function'){
              options.columns[col].init(cellValue,td,row$);
          }
        }
        
      }
    }

  function render_page_ui(tb,pages,active){
     var ul = $(`<div class="paging"></div>`);
     ul.insertAfter(tb);
     return ul;
  }

    // Builds the HTML Table out of myList.
    win.buildHtmlTable = function (selector,options) {
        

       var columns = {};

       if(!options.hasSTT && !columns.stt){
          columns.stt = {
            label: "STT",
            render: function(col,value,item,index){
                return index+1;
            }
          };
       }

      //parse columns
      if(options.columns){
        columns =  $.extend(columns,options.columns,true);
        //check
        for(var i in columns){
            if(!columns[i].id){
                columns[i].id = i;
            }
        }
      }else{
        var ee =  Object.keys(options.data.length?options.data[0]:[]);
         for (var i = 0; i < ee.length; i++) { 
            columns[ee[i]] = {label:ee[i],id:ee[i]};
            switch(ee[i]){
                case "image":
                case "img":
                    columns[ee[i]].render = function(col,value,item,index){
                        return `<img src="${value}" width="45" height="45" />`;
                    };
                break;
            }
         }


      }
      //check is ajax or data
      var isAjax = typeof options.data=="function";
      //check render table
      var table = render_table_ui(selector,columns);
 
      
     
      var request ={
        page:1,
        limit : 20
      };
      var last_request = null;

      var methods = {
         loader : function(){

         },
         reload : function(data,callback){
            table.addClass("loading");
            options.data(data,function(r){
              callback(r);
              table.removeClass("loading");
            });
         },
         getData : function(){
            return last_request;
         },
         getColumns : function(){
            return columns;
         }
      };

      function onlickpage(){
         methods.reload(request,function(res){
          last_request =res;

          var list = res.data||[];
          if(list.length<0){
            tbody.html(options.onEmpty?(typeof options.onEmpty=="function"?options.onEmpty():options.onEmpty):`<tr><td colspan="${Object.keys(columns).length}"><div>No Data</div></td></tr>`);
            return;
          }

          render_data_ui(table,options,columns,list);

          var pages = res.data.total_page|| res.data.totalPage||0;
          if(total){
            var ul=  render_page_ui(table,pages,request.page);
            ul.on("click",".pageui",function(e){
              e.preventDefault();
              var page = $(this).attr("data-p")||1;
              if(page){
                //change data
                  request.page =page;
                  onlickpage();
              }
            });
          }
          
        });
      }
      //now render
      if(isAjax){
        onlickpage();
      }else{
          render_data_ui(table,options,columns,options.data);
      }
      


      return methods;
    };

    
})(window);