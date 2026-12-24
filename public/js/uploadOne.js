(function(win){
        var loaded = 0;
        function init(){
            if(loaded)return;
            loaded =1;
            var str=`.img-area[data-desc]{position: relative;z-index: 1001;}.img-area img,.img-area::before{position:absolute;top:0;left:0;height:100%}.img-area,.img-area::before{display:-webkit-box;display:-ms-flexbox}.img-area::before,.select-image{text-align:center;color:#fff;font-weight:500}.containerupload{max-width:400px;width:100%;background:#fff;padding:12px;border-radius:12px}.img-area,.select-image{width:100%;border-radius:15px}.containerupload input{display:none!important}.img-area{position:relative;height:240px;background:#f2f2f2;margin-bottom:12px;overflow:hidden;display:flex;-webkit-box-pack:center;-ms-flex-pack:center;justify-content:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column}.img-area .fa{font-size:3rem}.img-area h3{font-size:20px;font-weight:500;margin-bottom:6px}.img-area p{color:#999}.img-area p span{font-weight:600}.img-area img{width:100%;-o-object-fit:contain;object-fit:contain;-o-object-position:center;object-position:center;z-index:100}.img-area::before{content:attr(data-img);width:100%;background:rgba(0,0,0,.5);display:flex;-webkit-box-pack:center;-ms-flex-pack:center;justify-content:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;pointer-events:none;opacity:0;-webkit-transition:.3s;-o-transition:.3s;transition:.3s;z-index:200}.img-area.active:hover::before{opacity:1}.select-image{display:block;padding:16px 0;background-color:#0071ff;font-size:16px;border:none;cursor:pointer;-webkit-transition:.3s;-o-transition:.3s;transition:.3s}.select-image:hover{background-color:#005dd1}`;

            var aa = $("#csscompile");
              if(aa.length==0){ 
             $("body").append(`<style>${str}</style>`);
          }else{
             aa.append(str);
          }
   

        }

        function renderui(options){
            var id = options.name+("id"+Date.now());

            var desc =options.desc?options.desc:"Image";


            return `<div class="containerupload">
                
                ${options.name?`<input type="hidden" value="${options.value||""}" name="${options.name}" class="input${options.name}" />`:""}
                    <input type="file" id="${id}"  hidden />
                    <label for="${id}"
                    <div class="img-area" data-img="${options.value||""}">
                        <i class='fa fa-upload'></i>
                        <span class="desc" data-desc="${desc}">${desc}</span>
                        ${options.value?'<img src="'+options.value+'" />':''}
                    </div>
                    ${options.label?`<span class="select-image">${options.label}</span>`:""}
                    </label>
                </div> `;
        }

        $.fn.uploadOne = function(options){
        return this.each(function(){
            init();
            var ele = $(this);
            var settings = $.extend({
                lang :{
                    uploaded:"Uploaded",
                    error_abort:'File upload aborted',
                    error:'File upload aborted',
                },
                mutilple : 0,
                // accept:'image/*',
                value:"",
                label:"",
                desc:`<h3>Hình ảnh</h3>
                    `,
               
                // ajax:{
                //     url:null,
                //     headers :{},
                //     onProgress : function(res){},
                // }
                callback : function(res){},
                beforeData : function(formData){},
                
            },options,true);
            
            if(settings.mutilple==0){
                ele.html(renderui(settings));
            }else{
                ele.html(`<div class="plusupload">+</div>`);
            }
            
            ele.on("click",".plusupload",function(){
                $(renderui(settings)).prependTo(ele);
            });

           ele.find(".select-image").on("click",function(){
                // ele.find('input[type="file"]').click();
           });


           var methods={
                update : function(v){
                    ele.find(`.input${settings.name}`).val(v).trigger("change");
                }
            };

           var image = null;
            ele.find('input[type="file"]').on("change",function(){
                const imgArea = ele.find('.img-area')[0];
                image = this.files[0];

                if(options.accept&&!options.accept.includes(image.type.split("/"))){
                    ele.find(".desc").html(`${image.type} không được phép cho tải lên.`);
                    return;
                }

                
                  if (image.size < 2000000) {
                    const reader = new FileReader();
                    reader.onload = () => {
                      const allImg = imgArea.querySelectorAll('img');
                      allImg.forEach(item => item.remove());
                      const imgUrl = reader.result;
                      const img = document.createElement('img');
                      img.src = imgUrl;
                      imgArea.appendChild(img);
                      imgArea.classList.add('active');
                      imgArea.dataset.img = image.name;

                      settings.callback.call(methods,imgUrl);
                      //
                      if(settings.ajax){

                        const formData = new FormData();
                        formData.append("file",image);
                        if(settings.name)formData.append("name",settings.name);

                        if(settings.ajax.data){
                            for(var i in settings.ajax.data){
                                formData.append(i,settings.ajax.data[i]);
                            }
                        }
                        if(settings.beforeData){
                            settings.beforeData(formData);
                        }


                        var xhr = new XMLHttpRequest(); 

                        xhr.upload.addEventListener('progress', function(e){
                            var per = parseInt(e.loaded / e.total);
                           if(settings.ajax.onProgress){
                             settings.ajax.onProgress(per,e);
                           }

                           ele.find(".desc").html(per+"%");
                        });
                        xhr.addEventListener('load', function(){
                          var r = xhr.responseText; 
                            try{
                               r= JSON.parse(r);

                               methods.update(typeof r=="object"?r.url:r);
                           }catch(e){}
                           settings.callback(r);

                           // ele.find(".desc").html(ele.find(".desc").attr("data-desc"));
                           ele.find(".desc").html(settings.lang.uploaded);
                        });
                        xhr.addEventListener('error', function(){
                          settings.error(settings.lang.error);
                          ele.find(".desc").html(settings.lang.error);
                        });
                        xhr.addEventListener('abort', function(){
                          settings.error(settings.lang.error_abort);
                          ele.find(".desc").html(settings.lang.error);
                        });
                        xhr.open('POST',settings.ajax.url, true);


                        var headers = settings.ajax.headers||{};
                     
                        //action on hook
                         
                        for(var ii in headers){
                           xhr.setRequestHeader(ii, headers[ii]);
                        }  
                              
                        
                         
                        xhr.send(formData);
              
            
                    }
                    };
                    reader.readAsDataURL(image);
                  } else {
                    var s = "Image size more than 2MB";
                    ele.find(".desc").html(s);

                    if(options.error){
                        options.error(s);
                    }else{
                        alert(s);
                    }
                    
                  }
           });

            
            ele.data("uploadOne",methods);


            
        });
    };
    })(window);
    /*
    box.find(".driver_front").uploadOne({ 
    callback : function(res){
        //base 64
    },
     name : "driver_front",
     desc:`<h3>New Image</h3>
                    `
   });


    //with ajax
    box.find(".driver_front").uploadOne({
    ajax : {
        headers :{
            "auth-token":user.passkey
        },
        url : "upload.php",
        onProgress : function(res){
            console.log(res);
        }
    },
    callback : function(res){

    },
     name : "driver_front",
     desc:`<h3>New Image</h3>
                    `
   });


     */