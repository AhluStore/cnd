
(function(win){
    var idcallbacks={};
    win.dapp = function(data,f){
        var e = {};
        e.type=win.name;
        e.data ={};
        e.response = data;
        if(f){
            e.idcallback = f;
            e.id_ = Date.now();
            idcallbacks[e.id_] = e;
        }

        var url = document.referrer?document.referrer:(window.location.ancestorOrigins && window.location.ancestorOrigins.length?window.location.ancestorOrigins[0]:null);
 
        if(url){
             console.log("send to parent",e);
            (opener||parent).postMessage(encodeURIComponent(JSON.stringify(e)),url);
        }else{
            console.log("Can not send to parent beacuse",url);
        }
       
    };
    
    win.dapp.getUser  = function(){
        return null;
    };
    var readied = 0;
    var readys =[];
    var listens={};

    win.dapp.ready  = function(f){
        if(readied){
            f();
            return;
        }

        readys.push(f);
    };

    win.dapp.on  = function(e,f){
        if(!listens[e]){
            listens[e] = [];
        
        }
         listens[e].push(f);
    };
    win.addEventListener("message", function(event){
        var data = event.data;
        try{

            data = typeof data=="string"?JSON.parse(decodeURIComponent(data)):data;
            
            if(data._connectshop){
                

                switch(data._connectshop.type){
                    case "user":
                        var user = data._connectshop.data;
                      // console.log(data._connectshop);
                      win.dispatchEvent(new CustomEvent('userData', {
                        detail: user
                      }));

                      win.dapp.getUser = function(){
                        return user;
                      };

                      if(user){
                        alert("Bạn đang đăng nhập với : "+(user.fullname||user.name||user.email||user.phone||user.username||user.barcode));
                      }
                    break;
                }
                
                if(readied==0){
                    readied = 1;
                    readys.map(function(v){
                        v();
                    });
                    readys = null;
                }

            }else if(data[win.name]){
                var args = data[win.name];
                /**
                  same key window
                  parent
                  var type = "openroom";
                  var h={};
                    h[data.ikey] = {type:type,data:{user:user}};
                    me.postMessage(encodeURIComponent(JSON.stringify(h)),"*");
                  child frame
                  dapp.on(type,function(r){
    
                  })
                 */
                if(args.type&&listens[args.type]){
                    listens[args.type].map(function(f){
                        f(args.data);
                    });
                }
            }else if(data.id_&&typeof idcallbacks[data.id_]=="function"&&data.response){
                //callback
                 idcallbacks[data.id_](data.response);
                 delete idcallbacks[data.id_];
            }
        }catch(e){}
      
    });

    /*
    1/ in frame
    
     window.dapp.ready(function(){
        var user = window.dapp.getUser();
        
     });

    2/in window
    dapp.connect().then(function(host){
        host.send("openroom",{user:user});
    }).catch(function(e){
        alert(e);
    });

     */
    
    win.dispatchEvent(new CustomEvent('DApp', {
     detail: {}
    }));
})(window);