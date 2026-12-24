/**
 * Router Bootraps
 * @param  {Object} win){                          var caches [description]
 * @param  {[type]} c:"home"  [description]
 * @param  {[type]} m:"index" [description]
 * @param  {[type]} params:   null                                             };              if(hash.length [description]
 * @return {[type]}           [description]
 */
var MVC = (function(win){
          var caches = {};

          var T=  function(hash){
              hash = (hash||window.location.hash).replace("#!","").replace(/\/+$/, '').split("/");
              var data = {
                uri:{},
                c:"home",
                m:"index",
                params: null
              };
              if(hash.length==1){
                data.c = hash[0];
              }else if(hash.length>1){
                data.c = hash[0];
                data.m = hash[1];
                data.params = hash.slice(2);
              }
              return data;
          };
          T.settings ={
             mainview:".mainapp",
             header:".mainappheader",
             effect:window.innerWidth<1050?"ri":"fade-in"
          };


          T.prevPage = null; 
          T.goBack = function(){

          };

          function run_cache(page,func){
             if($.magnificPopup){
                $.magnificPopup.close();
            }

            if($(".modal.in").length){
                $(".modal.in").modal("hide");
            }

              if(func)func();


                $(document).triggerHandler("page",[page]);

                // $(".mainapp").addClass(T.settings.effect);
                $("#loader").hide();


                window.goTo(page,{
                    onReady : function(p){
                         $(document).triggerHandler("on"+page.attr("data-name"),[page]);
                        //
                        $(document).triggerHandler("page_before_"+page.attr("data-name"),[page]); 
                         
                    }
                });

                

                setTimeout(function(){
                  $("html,body").removeClass("load");
                  // $(".mainapp").removeClass(T.settings.effect);
                },500);
          }
          function run(html,func){
            
            
                var app = html.hasClass(T.settings.mainview.replace(".","").replace("#",""))?html: html.find(T.settings.mainview);
                if(app.length==0){
                    if(func)func();
                    return;
                }
                var id = html.attr("id");
                // var body = app.html();
                // var header = html.find(T.settings.mainappheader).html();

                // $("html,body").addClass("load");
                // $(T.settings.mainview).attr("id",id).addClass('active').html(body);
                // $(T.settings.mainappheader).html(header);

                var page = app.addClass("pagewrapper pagetr mp").attr("data-name",id);


                $(document).triggerHandler("before_render",[page]);

                page.insertAfter($(".pagewrapper").last());


                if($.magnificPopup){
                $.magnificPopup.close();
            }

            if($(".modal.in").length){
                $(".modal.in").modal("hide");
            }

                if(func)func();


                $(document).triggerHandler("page",[page]);

                // $(".mainapp").addClass(T.settings.effect);
                $("#loader").hide();


                window.goTo(page,{
                    onReady : function(p){
                       $(document).triggerHandler("on"+page.attr("data-name"),[page]);
                        //
                        $(document).triggerHandler("page_before_"+page.attr("data-name"),[page]);

                    }
                });

                

                setTimeout(function(){
                  $("html,body").removeClass("load");
                  // $(".mainapp").removeClass(T.settings.effect);
                },500);
          }

          T.view = function(options,func,onError){
             options = $.extend({cache:0,name:Date.now()},typeof options =="object"?options:{url:options},true);


             if($(T.settings.mainview).length==0){
                if(onError){
                    onError();
                }
                return;
             }


             if(typeof T.settings.filter=="function"){
                var a = T.settings.filter(options.url);
                if(!a){
                    return;
                }
             }

             if(!options.url.match(/^http/ig)){
                options.url = options.url.replace("#!","").replace(/\/+$/, '');
                window.history.replaceState(undefined, undefined, "#!"+options.url);
                // window.history.replaceState(undefined, undefined, "https://faucet.donggiatri.com#!"+options.url);
             }

             window.scrollTo({ top: 0, behavior: 'smooth' });

             var dataname = options.url.replace(/[^a-z0-9]/ig,"");

             if($('[data-name="'+dataname+'"]').length){

                run_cache($('[data-name="'+dataname+'"]'),func);

                return;
             }
 
             var id = $(T.settings.mainview).attr("data-name");
             T.prevPage = $(T.settings.mainview);
             if(id){
                $(document).trigger("page_after_"+id,[$(T.settings.mainview)]);
             }
             
             if(options.cache){
                run( caches[options.name],func);
                return;
             } 
             fetch(options.url).then(function(r){return r.text()}).then(function(html){
                // html = $('<div>'+html+'</div>').attr("id",dataname);
                var abc = $('<div>'+html+'</div>');

                var title = abc.find("title").text();
                html = abc.find(T.settings.mainview).attr("id",dataname).attr("data-title",title);
                $("body").append(html);
                abc.remove();
                run(html,function(){
                    if(func)func();
                }); 
                if(options.cache==undefined || html.find(T.settings.mainview).attr("data-cache")==1){
                    caches[options.name] = html;
                } 
                

             }).catch(function(e){
                console.log(e);
                $("#loader").hide();
                window.open(options.url);
             });
          };
          return T;
       })();
    (function() {
    $(window).on('load', init);

    var all_links = $('.transition');
    var all_pages = $('.page');
    var prefix = ['webkit', 'moz', 'o', 'ms', ''];
    var data_prefix = 'data-';
    var is_anim = false;
    var current = 0;

    function set_current_page() {
        $(all_pages[current]).addClass('current-page');
    }

    function transition_js(data_transition,data_reverse) {
         
        var class_in = '';
        var class_out = '';

        if(data_reverse === '' || data_reverse === 'true') {
            data_transition += '-reverse';
        }

        console.log(data_transition);

        switch(data_transition) {
            case 'horizontal':
                class_out = 'slide-to-left';
                class_in = 'slide-from-right';
                break;
            case 'horizontal-reverse':
                class_out = 'slide-to-right';
                class_in = 'slide-from-left';
                break;
            case 'vertical':
                class_out = 'slide-to-top';
                class_in = 'slide-from-bottom';
                break;
            case 'vertical-reverse':
                class_out = 'slide-to-bottom';
                class_in = 'slide-from-top';
                break;
            case 'horizontal-easing':
                class_out = 'slide-to-left-easing';
                class_in = 'slide-from-right';
                break;
            case 'horizontal-easing-reverse':
                class_out = 'slide-to-right-easing';
                class_in = 'slide-from-left';
                break;
            case 'vertical-easing':
                class_out = 'slide-to-top-easing';
                class_in = 'slide-from-bottom';
                break;
            case 'vertical-easing-reverse':
                class_out = 'slide-to-bottom-easing';
                class_in = 'slide-from-top';
                break;
            case 'horizontal-fade':
                class_out = 'slide-to-fade';
                class_in = 'slide-from-right';
                break;
            case 'horizontal-fade-reverse':
                class_out = 'slide-to-fade';
                class_in = 'slide-from-left';
                break;
            case 'vertical-fade':
                class_out = 'slide-to-fade';
                class_in = 'slide-from-bottom';
                break;
            case 'vertical-fade-reverse':
                class_out = 'slide-to-fade';
                class_in = 'slide-from-top';
                break;
            default:
                class_out = 'slide-to-left';
                class_in = 'slide-from-right';
        }

        return [class_out, class_in];
    }
    function transition(link) {
        var data_transition = $(link).attr(data_prefix + 'transition');
        var data_reverse = $(link).attr(data_prefix + 'reverse');
        var class_in = '';
        var class_out = '';

        if(data_reverse === '' || data_reverse === 'true') {
            data_transition += '-reverse';
        }

        console.log(data_transition);

        switch(data_transition) {
            case 'horizontal':
                class_out = 'slide-to-left';
                class_in = 'slide-from-right';
                break;
            case 'horizontal-reverse':
                class_out = 'slide-to-right';
                class_in = 'slide-from-left';
                break;
            case 'vertical':
                class_out = 'slide-to-top';
                class_in = 'slide-from-bottom';
                break;
            case 'vertical-reverse':
                class_out = 'slide-to-bottom';
                class_in = 'slide-from-top';
                break;
            case 'horizontal-easing':
                class_out = 'slide-to-left-easing';
                class_in = 'slide-from-right';
                break;
            case 'horizontal-easing-reverse':
                class_out = 'slide-to-right-easing';
                class_in = 'slide-from-left';
                break;
            case 'vertical-easing':
                class_out = 'slide-to-top-easing';
                class_in = 'slide-from-bottom';
                break;
            case 'vertical-easing-reverse':
                class_out = 'slide-to-bottom-easing';
                class_in = 'slide-from-top';
                break;
            case 'horizontal-fade':
                class_out = 'slide-to-fade';
                class_in = 'slide-from-right';
                break;
            case 'horizontal-fade-reverse':
                class_out = 'slide-to-fade';
                class_in = 'slide-from-left';
                break;
            case 'vertical-fade':
                class_out = 'slide-to-fade';
                class_in = 'slide-from-bottom';
                break;
            case 'vertical-fade-reverse':
                class_out = 'slide-to-fade';
                class_in = 'slide-from-top';
                break;
            default:
                class_out = 'slide-to-left';
                class_in = 'slide-from-right';
        }

        return [class_out, class_in];
    }

    function set_current_index(new_current_page) {
        for(var i = 0, len = all_pages.length; i < len; i++) {
            if($(all_pages[i]).attr('id') === new_current_page.attr('id')) {
                current = i;
                return true;
            }
        }
    }

    function reset_classes(old_page, new_page, classes) {
        old_page.attr('class', classes[0]).removeClass('current-page');
        new_page.attr('class', classes[1]).addClass('current-page');
    }

    var animationend = "webkitanimationend mozanimationend oanimationend msanimationend animationend";
    function apply_animations_js(current_page, next_page, animation,func) {
        var class_out = animation[0];
        var class_in = animation[1];
        var classes = [current_page.attr('class'), next_page.attr('class')];

         
        $(".page").off(animationend);
        current_page.addClass(class_out).on(animationend, function() {
           current_page.removeClass('current-page '+class_out);
        });
        next_page.addClass(class_in+' current-page').on(animationend, function() {
              next_page.removeClass(class_in);
            is_anim = false;
            if(func)func();
        }); 
    }

    function apply_animations(current_page, next_page, animation) {
        var class_out = animation[0];
        var class_in = animation[1];
        var classes = [current_page.attr('class'), next_page.attr('class')];

  

        current_page.addClass(class_out);
        next_page.addClass(class_in);

        for(var i = 0, len = prefix.length; i < len; i++) {
            all_pages.on(prefix[i] + 'animationend', function() {
                all_pages.off(prefix[i] + 'animationend');
                is_anim = false;
                reset_classes(current_page, next_page, classes);
            });
        }
    }

    function pages(link) {
        var current_page = $(all_pages[current]); 
        var next_page = $('#' + $(link).attr(data_prefix + 'to'));
        var animation = transition(link);

        if(!is_anim) {
            is_anim = true;
            apply_animations(current_page, next_page, animation);
        }
    }

    function link_clicked() {
        all_links.on('click', function(e) {
            e.preventDefault();
            pages(this);
        });
    }

    window.goTo = function(to,options){
        var current_page = $(".page.current-page");
        var next_page = typeof to=="object"?to:$(to);
        var animation = transition_js(options&&options.transition||"horizontal-easing");

        if(!is_anim) {
            is_anim = true;
            apply_animations_js(current_page, next_page, animation,function(){
                if(options && options.onReady)options.onReady(next_page);
            });
        }
    };
    $(document).on("click","[data-back]",function(){
       var page = $(this).attr("data-back");
       if(page){
         //clear
         window.goTo(page);
       }else{
         window.goBack();
       }
    });
    window.goBack = function(options){
        var current_page = $(".page.current-page");
        if($(".page").length<=1){
            return;
        }
        var next_page = current_page.prevAll('.page').first();
        
        var animation = transition_js(options&&options.transition||"horizontal-easing");

        if(!is_anim) {
            is_anim = true;
            apply_animations_js(current_page, next_page, animation,function(){
                if(options && options.onReady)options.onReady(next_page);
                current_page.remove();
            });
        }
    }

    function init() {
       var str= `.slide-to-left{-webkit-animation:.5s both slide-to-left;animation:.5s both slide-to-left}.slide-to-right{-webkit-animation:.5s both slide-to-right;animation:.5s both slide-to-right}.slide-from-left{-webkit-animation:.5s both slide-from-left;animation:.5s both slide-from-left}.slide-from-right{-webkit-animation:.5s both slide-from-right;animation:.5s both slide-from-right}.slide-to-top{-webkit-animation:.5s both slide-to-top;animation:.5s both slide-to-top}.slide-to-bottom{-webkit-animation:.5s both slide-to-bottom;animation:.5s both slide-to-bottom}.slide-from-top{-webkit-animation:.5s both slide-from-top;animation:.5s both slide-from-top}.slide-from-bottom{-webkit-animation:.5s both slide-from-bottom;animation:.5s both slide-from-bottom}@-webkit-keyframes slide-to-left{to{-webkit-transform:translateX(-100%)}}@keyframes slide-to-left{to{-webkit-transform:translateX(-100%);transform:translateX(-100%)}}@-webkit-keyframes slide-to-right{to{-webkit-transform:translateX(100%)}}@keyframes slide-to-right{to{-webkit-transform:translateX(100%);transform:translateX(100%)}}@-webkit-keyframes slide-from-left{from{-webkit-transform:translateX(-100%)}}@keyframes slide-from-left{from{-webkit-transform:translateX(-100%);transform:translateX(-100%)}}@-webkit-keyframes slide-from-right{from{-webkit-transform:translateX(100%)}}@keyframes slide-from-right{from{-webkit-transform:translateX(100%);transform:translateX(100%)}}@-webkit-keyframes slide-to-top{to{-webkit-transform:translateY(-100%)}}@keyframes slide-to-top{to{-webkit-transform:translateY(-100%);transform:translateY(-100%)}}@-webkit-keyframes slide-to-bottom{to{-webkit-transform:translateY(100%)}}@keyframes slide-to-bottom{to{-webkit-transform:translateY(100%);transform:translateY(100%)}}@-webkit-keyframes slide-from-top{from{-webkit-transform:translateY(-100%)}}@keyframes slide-from-top{from{-webkit-transform:translateY(-100%);transform:translateY(-100%)}}@-webkit-keyframes slide-from-bottom{from{-webkit-transform:translateY(100%)}}@keyframes slide-from-bottom{from{-webkit-transform:translateY(100%);transform:translateY(100%)}}.slide-to-left-easing{-webkit-animation:.5s ease-in both slide-to-left;animation:.5s ease-in both slide-to-left;z-index:2}.slide-to-right-easing{-webkit-animation:.5s ease-in both slide-to-right;animation:.5s ease-in both slide-to-right;z-index:2}.slide-to-top-easing{-webkit-animation:.5s ease-in both slide-to-top;animation:.5s ease-in both slide-to-top;z-index:2}.slide-to-bottom-easing{-webkit-animation:.5s ease-in both slide-to-bottom;animation:.5s ease-in both slide-to-bottom;z-index:2}.slide-to-fade{-webkit-animation:.5s both fade;animation:.5s both fade;z-index:0}@-webkit-keyframes fade{to{opacity:.5}}@keyframes fade{to{opacity:.5}}
        .pagetr{    overflow-y: auto;height:100%;position:absolute!important;visibility:hidden;width:100%}.current-page{visibility:visible;z-index:1}`;
        
        var aa = $("#csscompile");
      if(aa.length==0){ 
         $("body").append(`<style>${str}</style>`);
      }else{
         aa.append(str);
      }

        set_current_page();
        link_clicked();
    }
})(window);

(function(win){ 
    function LoadCSS(e){return new Promise((function(n,t){


        var file = (e.includes("?")?e.split("?")[0]:e).split('/').pop();
        var id = file.replace(/[^0-9a-z]/ig,"");
        var o = document.querySelector("#"+id);
        if(o){
            document.head.removeChild(o);
        }
        o=document.createElement("link");
        o.id= id;
        o.rel="stylesheet",o.href=e,document.head.appendChild(o),o.onload=function(){n()}}))}
    function LoadJS(e){return new Promise((function(n,t){
        var file = (e.includes("?")?e.split("?")[0]:e).split('/').pop();
        var id = file.replace(/[^0-9a-z]/ig,""); 
        var o = document.querySelector("#"+id);
        if(o){
            document.head.removeChild(o);
        }
        o=document.createElement("script");
        o.id= id;
        o.src=e,document.head.appendChild(o),o.onload=function(){n()}}))}

    var pages ={};
    pages.tools = function(options){
        return win.alertDialog.tools(options);
    };
    
    //////////////////////////////////
    
    var hasDev = document.location.href.includes("dev=1"); 
 

    pages.data=null;
    ///////////////////////////
    var loading_page=0;
    function goTo(s){
         var modal = $("#"+s);
        if(modal.length){
            modal.css("z-index",(highestZIndex()+$(".modal").length)+"!important").modal();
        }else{
            // Toast.Center(`${s} không thể tải`);

            "comingsoon".router();
        }

    }
    var __loaded =0;
    function init(){
        if(__loaded==0){
            var str=`@media (max-width:1023px){.modal:not(.bootbox) .modal-header{display:flex;flex-direction:row-reverse}.modal:not(.bootbox) .modal-content,.modal:not(.bootbox) .modal-dialog{height:100%;display:-webkit-box;display:-ms-flexbox;display:flex;margin:0;overflow:hidden;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column}.modal:not(.bootbox) .modal-content{height:100%;width:100%;margin:0}.modal:not(.bootbox) .modal-body{-webkit-box-flex:1;-ms-flex:1;flex:1;overflow-y:auto;overflow-x:hidden}}`;
            var aa = $("#csscompile");
          if(aa.length==0){
           
             $("body").append(`<style>${str}</style>`);
          }else{
             aa.append(str);
          }
            __loaded=1;
        }
    }
    setTimeout(function(){
        var oldback = win.goBack;
        win.goBack = function(options){
            if($.magnificPopup){
                // $.magnificPopup.close();
                // return;
            }
            //one first
            var p = $(".popup-container.active");
            if(p.length){
                p.last().removeClass("active");
                return;
            }
            p = $(".frontleBottomSheetHtml");
            if(p.length){
                p.last().remove();
                return;
            }



            p =  $(".modal-flex.active");
            if(p.length){
                p.last().modal("hide");
            }else{
                if(oldback)oldback();  
            }

           
        };
    },2000);

    function tlp_bootrap(options){
        var str_h="";
        if(options.header){
            str_h=`<div class="modal-header">
              <div>
                    <button type="button" class="close" data-dismiss="modal" aria-hidden="true" title="close">x</button>
                    ${options.header.title?(typeof options.header.left=="function"?options.header.left():options.header.left):""}
              </div>
              
              <h4 class="modal-title">${options.header.title?(typeof options.header.title=="function"?options.header.title():options.header.title):"---"}</h4>
              <div class="actions">
                   ${options.header.title?(typeof options.header.right=="function"?options.header.right():options.header.right):""}
              </div>
            </div>`;
        }

        return `<div class="modal fade modal-flex ${options.id}" id="${options.id}" tabindex="-1" role="dialog" aria-labelledby="MymodalLabel" aria-hidden="true">
        <div class="modal-dialog">
          <div class="modal-content">
            ${str_h}
          <!--  -->
          <div class="modal-body">
            ${typeof options.body=="function"?options.body():options.body}
          </div>

         <div class="modal-footer">
            ${typeof options.footer=="function"?options.footer():options.footer}
         </div>`;
    }

    String.prototype.router_create = function(options){
        options = $.extend({id:null,
            show : function(e,page){

            },
            leave : function(e,page){

            },
            init : function(e,page){

            } 
        },options,true);
        var id = options.id;
        if(!id){
            console.warn("Page can not created. Error: no id page found.");
            return;
        } 
        pages[id] = tlp_bootrap(options);
        //event
        $(document).on('show.bs.modal',"#"+id,function(e){
            var page = $(e.target);
            if(e.target.loaded){
                return;
            }
            e.target.loaded =1;
            options.init.apply(this, [e,page]);
            page.trigger('init.bs.modal', [e,page]);
        }).on('shown.bs.modal',"#"+id,function(e){
            var page = $(e.target);
            e.data={

            };
            options.show.apply(this, [e,page]);
        }).on('hide.bs.modal',"#"+id,function(e){
     
        }).on('hidden.bs.modal',"#"+id,function(e){
            var page = $(e.target);
            e.data={

            };
            options.show.leave(this, [e,page]);
        });
                
    };
    /*
        Load all page with format model
    */

    String.prototype.goBack = function(data){
        var s =this.toString();
        goBack();
        s.router(data||{});
    };

    function highestZIndex(){
        return Array.from(document.querySelectorAll('body>*'))
          .map(el => parseFloat(window.getComputedStyle(el).zIndex))
          .filter(zIndex => !isNaN(zIndex))
          .reduce((max, current) => Math.max(max, current), 0);
    }

    String.prototype.router = function(data){
        var url = this.toString();
        init();
        if(loading_page){
            
            setTimeout(function(){
                loading_page =0;
            },2000);
            return;
        }
        data = data||{};
        var cache = data.cache==1?1:0;
        var go  =0; 
        var path = null;
        var ext = data.ext||"php";  
        var time = Date.now();
        var dash ="/";
        var dot =".";
        var s = null;

        var file = null,file_js=null,file_css=null; 
        if(url.includes("https://")){
            path = url.split(dash);
            var filename = path.pop().split(dot); 
            ext = filename.pop();

            path=path.join(dash)+dash;
            var basename = filename.join(dot);
            //find ID
            s = basename.replaceAll(dot,"").replaceAll("#","");

            file = url;
            file_css = path+s+dot+"css?t="+time;
            file_js = path+s+dot+"js?t="+time;
 
        }else{
             s =url.replaceAll(dot,"").replaceAll("#","");

            if(typeof global=="object"){
                path = global.appconfig&&global.appconfig.router?global.appconfig.router.url:"./view/";
            }else if( typeof appconfig=="object"){
                path = appconfig.router?appconfig.router.url:"./view/";
            }
            
            /*
            check in router or not
            routers=[
                {
                   "name":"abv",
                   "path":"/a/vb/",
                   "url":"https://domain.com/abc/"
                }
            ];
             */
            if(typeof app=='object' && typeof app.routers=="object"){
                var nnn = app.routers.filter(function(v){
                    if(v.name){
                        if(v.name.includes(s)){
                            return true;
                        }
                    }
                    if(v.path){
                        if(v.path.includes(s)){
                            return true;
                        }
                        if(s.match(new RegExp(`${v.path}`,"ig"))){
                            return true;
                        }
                    }

                    return false;
                });

                if(nnn.length){
                    path = nnn[0].url;
                }
            }


            file = path+s+dot+ext+"?t="+time;
            file_css = path+s+dot+"css?t="+time;
            file_js = path+s+dot+"js?t="+time;
        }

        


         if(data.silent){
            pages.data = data;
            fetch(file).then(function(e){
                return e.text();
            }).then(function(html){
                //store
                if(cache)pages[s] = html;

                if(window.Handlebars){
                    html = Handlebars.compile(html)(data);
                }

                 //append
                document.body.insertAdjacentHTML('beforeend',html);
                
                if(typeof $=="object"){
                     $(document).on('show.bs.modal',"#"+s,function(e){
                        var page = $(e.target);
                        if(e.target.loaded){
                            return;
                        }
                        e.target.loaded =1;
                        options.init.apply(this, [e,page]);
                        page.trigger('init.bs.modal', [e,page]); 
                    }).on('hidden.bs.modal',"#"+s,function(e){
                        // delete pages[s];
                        $(e.target).remove();
                    });
                }else{

                } 

                //try to load
                LoadJS(file_js).then(function(){
                    if(data.ready){
                        data.ready({id:s});
                    }
                }).catch(function(){ 
                    console.log("Error to load: ",file_js);
                    loading_page= 0;  
                    if(data.ready){
                        data.ready({id:s});
                    }
                });
            }).catch(function(){
                
            });
            
            LoadCSS(file_css).then(function(){
                 
            }).catch(function(){
                
            });

            return;
        }


        //get message loader
        
        if(typeof showLoader=="function"){
            showLoader();
        }else{
            var message = $("#blockUILoader").length?$("#blockUILoader").html():"Đang tải...";
            var message_timer = (data.timeout||6)*1000;

            if($.blockUI)$.blockUI({message:message,timeout:message_timer});
        }
        


        if(!hasDev){



            if(pages[s]){

                if($(".alertDialog.shareAll").length){
                    $(".alertDialog.shareAll").remove();
                }
                try{
                    pages.data = data;
                    var html = pages[s];
                    if(window.Handlebars){
                        html = Handlebars.compile(html)(data);
                    }
                    //append
                    $("body").append(html); 
                    goTo(s);
                    // pages[s]({
                    //     state : $.extend({},data,true),
                    //     on :{
                    //         hide:function(){
                    //             pages.data =null;
                    //         }
                    //     }
                    // });
                }catch(eee){
                    console.log(eee);
                    if(pages[s]){
                        // delete pages[s];
                    }
                }
            }else{
                var o = document.querySelector("#"+s);
                if(!o){
                   go  =1;     
                }else{
                    pages.data = data;
                    goTo(s);
                }
                
            }
        }else{
            $(document).off('show.bs.modal',"#"+s).off('shown.bs.modal',"#"+s).off('hide.bs.modal',"#"+s).off('hidden.bs.modal',"#"+s);
            go  =1;
        }

        if(go){
            loading_page= 1;
            
            pages.data = data;
            fetch(file).then(function(e){
                return e.text();
            }).then(function(html){
                //store
                if(cache)pages[s] = html;

                if(window.Handlebars){
                    html = Handlebars.compile(html)(data);
                }
                
                
                $(document).on('show.bs.modal',"#"+s,function(e){
                    // var page = $(e.target);
                    $.unblockUI();
                    var page = $(e.target);
                        if(e.target.loaded){
                            return;
                        }
                        e.target.loaded =1;
                        options.init.apply(this, [e,page]);
                        page.trigger('init.bs.modal', [e,page]); 
                }).on('shown.bs.modal',"#"+s,function(e){ 
                    setTimeout(function(){
                        $(e.target).addClass("load loaded");
                    },1*1000);
                }).on('hidden.bs.modal',"#"+s,function(e){
                    // delete pages[s];
                    $(e.target).remove();
                });

                //append
                $("body").append(html); 

                //try to load
                LoadJS(file_js).then(function(){
                    loading_page= 0;
                    goTo(s);
                    if(data.ready){
                        data.ready({id:s});
                    }
                }).catch(function(){
                    console.log("Error to load: ",file_js);
                    loading_page= 0;
                    loading_page= 0;
                    goTo(s);
                    if(data.ready){
                        data.ready({id:s});
                    }
                });
            }).catch(function(){
                loading_page= 0;
                // try{
                //     if(pages[s]){
                //         s.router(data);
                //         //debug
                //         delete pages[s];
                //     }else{
                //         "comingsoon".router();
                //     }
                // }catch(eee){
                //     console.log(eee);
                //     if(pages[s]){
                //         delete pages[s];
                //     }
                // }
                "comingsoon".router();
                if($.unblockUI)$.unblockUI();
            });
            
            LoadCSS(file_css).then(function(){
                 
            }).catch(function(){
                loading_page= 0;

            });
            // alert(s+" Not Found");
        }
    };

    String.prototype.routerTab = function(data){
        if(loading_page)return;
        data = data||{};

        var targetpage = data.tab;
        if(targetpage.length){

            return;
        }

        var s =this.toString().replaceAll(".","").replaceAll("#","");
        var go  =0;     

        var path = typeof appconfig=="object"&&appconfig.router?appconfig.router.url:"./view/";
        /*
        check in router or not
        routers=[
            {
               "name":"abv",
               "path":"/a/vb/",
               "url":"https://domain.com/abc/"
            }
        ];
         */
        if(typeof app=='object' && typeof app.routers=="object"){
            var nnn = app.routers.filter(function(v){
                if(v.name){
                    if(v.name.includes(s)){
                        return true;
                    }
                }
                if(v.path){
                    if(v.path.includes(s)){
                        return true;
                    }
                    if(s.match(new RegExp(`${v.path}`,"ig"))){
                        return true;
                    }
                }

                return false;
            });

            if(nnn.length){
                path = nnn[0].url;
            }
        }

        //get message loader
        
        if(typeof showLoader=="function"){
            showLoader();
        }else{
            var message = $("#blockUILoader").length?$("#blockUILoader").html():"Đang tải...";
            var message_timer = (data.timeout||6)*1000;

            if($.blockUI)$.blockUI({message:message,timeout:message_timer});
        }
        


        if(!hasDev){



            if(pages[s]){

                if($(".alertDialog.shareAll").length){
                    $(".alertDialog.shareAll").remove();
                }
                try{
                    pages.data = data;
                    var html = pages[s];
                    if(window.Handlebars){
                        html = Handlebars.compile(html)(data);
                    }
                    $(s).remove();
                    //append
                    targetpage.append(html); 
                    $(s).addClass("active");
                    
                }catch(eee){
                    console.log(eee);
                    if(pages[s]){
                        // delete pages[s];
                    }
                }
            }else{
                var o = document.querySelector("#"+s);
                if(!o){
                   go  =1;     
                }else{
                    pages.data = data;
                    $(s).addClass("active");
                }
                
            }
        }else{
            $(document).off('show.bs.modal',"#"+s).off('shown.bs.modal',"#"+s).off('hide.bs.modal',"#"+s).off('hidden.bs.modal',"#"+s);
            go  =1;
        }

        if(go){
            loading_page= 1;
            
            pages.data = data;
            fetch(path+s+".php?t="+Date.now()).then(function(e){
                return e.text();
            }).then(function(html){
                //store
                pages[s] = html;

                if(window.Handlebars){
                    html = Handlebars.compile(html)(data);
                }
                
                
                $(document).on('show.bs.modal',"#"+s,function(e){
                    // var page = $(e.target);
                    $.unblockUI();
                }).on('shown.bs.modal',"#"+s,function(e){ 
                    setTimeout(function(){
                        $(e.target).addClass("load loaded");
                    },1*1000);
                }).on('hidden.bs.modal',"#"+s,function(e){
                    // delete pages[s];
                    $(e.target).remove();
                });

                //append
                $(s).remove();
                targetpage.append(html); 

                //try to load
                LoadJS(path+s+".js?t="+Date.now()).then(function(){
                    loading_page= 0;
                    $(s).addClass("active");
                    
                }).catch(function(){
                    loading_page= 0;
                    if($.unblockUI)$.unblockUI();
                });
            }).catch(function(){
                loading_page= 0;
                 
                if($.unblockUI)$.unblockUI();
            });
            
            LoadCSS(path+s+".css?t="+Date.now()).then(function(){
                 
            }).catch(function(){
                loading_page= 0;

            });
            // alert(s+" Not Found");
        }
    };
     
    $(document).on("click",'[data-page]',function(e){
        e.preventDefault();
        
        var page = $(this).attr("data-page");
        var data = $(this).data();
        delete data.page;

        page.router(data);
    }).on("click",'[data-router]',function(e){
        e.preventDefault();
        
        var page = $(this).attr("data-router");
        var data = $(this).data();
        delete data.router;

        page.router(data);
    }).on("click",'[data-router-tab]',function(e){
        // data-router-tab="#Page"
        e.preventDefault();
        
        var page = $(this).attr("data-router-tab");
        var data = $(this).data();
        delete data["router-tab"];

        data.tab = $(this).closest(".modal").find(".modal-body");
        page.routerTab(data);
    }).on("click",'[data-toggle="modal"]',function(e){
        e.preventDefault();
        
        var page =$(this).attr(this.nodeName=="A"?"href":"data-target");
        if($(page).length==0){ 
            var data = $(this).data();
            delete data.target; 

            page.replace("#","").router(data);
        }
        
    });
    
    if(!win.ADevice){
        win.pages = pages;
    }
})(window);